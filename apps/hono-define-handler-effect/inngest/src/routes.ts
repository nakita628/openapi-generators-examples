import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const EventSchema = Schema.Struct({
  internal_id: Schema.String.check(Schema.isULID()).annotate({
    description: 'Unique identifier used to represent this event internally and to the API.',
  }),
  accountID: Schema.String.check(Schema.isUUID()).annotate({ description: 'Your account ID' }),
  environmentID: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Your environment ID',
  }),
  source: Schema.String.annotate({
    description: 'The origin of the event, eg. "key" for an event key.',
  }),
  sourceID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The ID of the key used to deliver the event',
    }),
  ),
  receivedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'When the event was received by Inngest' }),
  id: Schema.String.annotate({ description: 'The `id` field specified in the event' }),
  name: Schema.String.annotate({ description: 'The `name` field specified in the event' }),
  data: Schema.Struct({}).annotate({ description: 'The `data` field specified in the event' }),
  user: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description: 'The `user` field specified in the event',
    }),
  ),
  ts: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The `ts` field specified in the event',
  }),
  v: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The `v` field specified in the event' }),
  ),
}).annotate({
  description: 'An event and metadata attached to the event returned from an API response',
})

export type Event = Schema.Schema.Type<typeof EventSchema>

export const FunctionRunSchema = Schema.Struct({
  run_id: Schema.String.annotate({ description: 'The ID of the function run' }),
  run_started_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'When the function run was scheduled' }),
  ended_at: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'If the function has ended, the end time.  A function has ended if the status is not Running.',
    }),
  ),
  status: Schema.Literals(['Running', 'Completed', 'Failed', 'Cancelled']).annotate({
    readOnly: true,
  }),
  output: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Data returned from the function handler. The data structure returned will match what the function returns.',
    }),
  ),
  function_id: Schema.String,
  function_version: Schema.Number.check(Schema.isInt()),
  environment_id: Schema.String,
  event_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The internal ID of the triggering event, if the function was initialized via an event',
    }),
  ),
  batch_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The ID of the batch, if this function was initialized via a batch of events',
    }),
  ),
  original_run_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The run ID of the original run, if this is a replay',
    }),
  ),
  cron: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The cron used to initialize this scheduled function, if the function was initialized via a cron',
    }),
  ),
})

export type FunctionRun = Schema.Schema.Type<typeof FunctionRunSchema>

export const JobSchema = Schema.Struct({
  at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The time the job is scheduled to run' }),
  ),
  position: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'The position of the job within the function queue',
    }),
  ),
  attempt: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'The attempt number of the job',
    }),
  ),
}).annotate({ description: 'A single job returned when listing jobs within a run ID' })

export type Job = Schema.Schema.Type<typeof JobSchema>

export const CancellationSchema = Schema.Struct({
  id: Schema.String,
  environment_id: Schema.String,
  function_internal_id: Schema.String,
  function_id: Schema.String,
  started_before: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  started_after: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  if: Schema.optionalKey(Schema.String),
})

export type Cancellation = Schema.Schema.Type<typeof CancellationSchema>

export const WebhookSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'A custom descripter for the webhook endpoint' }),
  ),
  transform: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A JavaScript transform function that accepts the inbound request components and returns an object in the Inngest event payload format.',
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      name: 'Clerk',
      transform:
        'function transform(evt) { return { name: `clerk/${evt.type}`, data: evt.data }; }',
    },
  ],
})

export type Webhook = Schema.Schema.Type<typeof WebhookSchema>

export const XInngestEnvParamsSchema = Schema.String

export const YourSigningKeySecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  description: 'The signing key from your environment',
}

export const CreateOrUpdateWebhookRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        data: Schema.optionalKey(
          Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.check(Schema.isUUID()).annotate({
                description: 'Unique identifier of the webhook endpoint',
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({
                description: 'A custom descripter for the webhook endpoint',
              }),
            ),
            url: Schema.optionalKey(
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                description: 'Unique URL endpoint',
              }),
            ),
            transform: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A JavaScript transform function that accepts the inbound request components and returns an object in the Inngest event payload format.',
              }),
            ),
          }),
        ),
      }),
    },
  },
}

export const EventListResponse = {
  description: 'The response when listing events.',
  content: {
    'application/json': {
      schema: Schema.Struct({
        data: Schema.Array(
          Schema.Struct({
            internal_id: Schema.String.check(Schema.isULID()).annotate({
              description:
                'Unique identifier used to represent this event internally and to the API.',
            }),
            accountID: Schema.String.check(Schema.isUUID()).annotate({
              description: 'Your account ID',
            }),
            environmentID: Schema.String.check(Schema.isUUID()).annotate({
              description: 'Your environment ID',
            }),
            source: Schema.String.annotate({
              description: 'The origin of the event, eg. "key" for an event key.',
            }),
            sourceID: Schema.optionalKey(
              Schema.String.check(Schema.isUUID()).annotate({
                description: 'The ID of the key used to deliver the event',
              }),
            ),
            receivedAt: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'When the event was received by Inngest' }),
            id: Schema.String.annotate({ description: 'The `id` field specified in the event' }),
            name: Schema.String.annotate({
              description: 'The `name` field specified in the event',
            }),
            data: Schema.Struct({}).annotate({
              description: 'The `data` field specified in the event',
            }),
            user: Schema.optionalKey(
              Schema.NullOr(Schema.Struct({})).annotate({
                description: 'The `user` field specified in the event',
              }),
            ),
            ts: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The `ts` field specified in the event',
            }),
            v: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The `v` field specified in the event',
              }),
            ),
          }).annotate({
            description:
              'An event and metadata attached to the event returned from an API response',
          }),
        ),
        metadata: Schema.Struct({
          fetchedAt: Schema.String,
          cachedUntil: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      }),
    },
  },
}
export const ErrorResponse = {
  description: 'An error from the API',
  content: {
    'application/json': {
      schema: Schema.Struct({
        error: Schema.optionalKey(Schema.String),
        data: Schema.optionalKey(Schema.NullOr(Schema.String)),
        status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      }),
    },
  },
}
export const EventResponse = {
  description: 'The response when fetching an event',
  content: {
    'application/json': {
      schema: Schema.Struct({
        data: Schema.Struct({
          internal_id: Schema.String.check(Schema.isULID()).annotate({
            description:
              'Unique identifier used to represent this event internally and to the API.',
          }),
          accountID: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Your account ID',
          }),
          environmentID: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Your environment ID',
          }),
          source: Schema.String.annotate({
            description: 'The origin of the event, eg. "key" for an event key.',
          }),
          sourceID: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'The ID of the key used to deliver the event',
            }),
          ),
          receivedAt: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'When the event was received by Inngest' }),
          id: Schema.String.annotate({ description: 'The `id` field specified in the event' }),
          name: Schema.String.annotate({ description: 'The `name` field specified in the event' }),
          data: Schema.Struct({}).annotate({
            description: 'The `data` field specified in the event',
          }),
          user: Schema.optionalKey(
            Schema.NullOr(Schema.Struct({})).annotate({
              description: 'The `user` field specified in the event',
            }),
          ),
          ts: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The `ts` field specified in the event',
          }),
          v: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The `v` field specified in the event',
            }),
          ),
        }).annotate({
          description: 'An event and metadata attached to the event returned from an API response',
        }),
        metadata: Schema.Struct({
          fetchedAt: Schema.String,
          cachedUntil: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      }),
    },
  },
}
export const FunctionRunResponse = {
  description: 'The response when fetching a function run',
  content: {
    'application/json': {
      schema: Schema.Struct({
        data: Schema.Struct({
          run_id: Schema.String.annotate({ description: 'The ID of the function run' }),
          run_started_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'When the function run was scheduled' }),
          ended_at: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'If the function has ended, the end time.  A function has ended if the status is not Running.',
            }),
          ),
          status: Schema.Literals(['Running', 'Completed', 'Failed', 'Cancelled']).annotate({
            readOnly: true,
          }),
          output: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Data returned from the function handler. The data structure returned will match what the function returns.',
            }),
          ),
          function_id: Schema.String,
          function_version: Schema.Number.check(Schema.isInt()),
          environment_id: Schema.String,
          event_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The internal ID of the triggering event, if the function was initialized via an event',
            }),
          ),
          batch_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The ID of the batch, if this function was initialized via a batch of events',
            }),
          ),
          original_run_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The run ID of the original run, if this is a replay',
            }),
          ),
          cron: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The cron used to initialize this scheduled function, if the function was initialized via a cron',
            }),
          ),
        }),
        metadata: Schema.Struct({
          fetchedAt: Schema.String,
          cachedUntil: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      }),
    },
  },
}
export const FunctionRunListResponse = {
  description: 'The response when fetching function runs',
  content: {
    'application/json': {
      schema: Schema.Struct({
        data: Schema.Array(
          Schema.Struct({
            run_id: Schema.String.annotate({ description: 'The ID of the function run' }),
            run_started_at: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'When the function run was scheduled' }),
            ended_at: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'If the function has ended, the end time.  A function has ended if the status is not Running.',
              }),
            ),
            status: Schema.Literals(['Running', 'Completed', 'Failed', 'Cancelled']).annotate({
              readOnly: true,
            }),
            output: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'Data returned from the function handler. The data structure returned will match what the function returns.',
              }),
            ),
            function_id: Schema.String,
            function_version: Schema.Number.check(Schema.isInt()),
            environment_id: Schema.String,
            event_id: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'The internal ID of the triggering event, if the function was initialized via an event',
              }),
            ),
            batch_id: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'The ID of the batch, if this function was initialized via a batch of events',
              }),
            ),
            original_run_id: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The run ID of the original run, if this is a replay',
              }),
            ),
            cron: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'The cron used to initialize this scheduled function, if the function was initialized via a cron',
              }),
            ),
          }),
        ),
        metadata: Schema.Struct({
          fetchedAt: Schema.String,
          cachedUntil: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      }),
    },
  },
}
export const JobListResponse = {
  description: 'The response when fetching function runs',
  content: {
    'application/json': {
      schema: Schema.Struct({
        data: Schema.Array(
          Schema.Struct({
            at: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'The time the job is scheduled to run' }),
            ),
            position: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                description: 'The position of the job within the function queue',
              }),
            ),
            attempt: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                description: 'The attempt number of the job',
              }),
            ),
          }).annotate({ description: 'A single job returned when listing jobs within a run ID' }),
        ),
        metadata: Schema.Struct({
          fetchedAt: Schema.String,
          cachedUntil: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      }),
    },
  },
}
export const CancellationListResponse = {
  description: 'The response when listing cancellations',
  content: {
    'application/json': {
      schema: Schema.Struct({
        data: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              id: Schema.String,
              environment_id: Schema.String,
              function_internal_id: Schema.String,
              function_id: Schema.String,
              started_before: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              started_after: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              if: Schema.optionalKey(Schema.String),
            }),
          ),
        ),
      }),
    },
  },
}
export const WebhookResponse = {
  description: 'A webhook endpoint configuration',
  content: {
    'application/json': {
      schema: Schema.Struct({
        data: Schema.optionalKey(
          Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.check(Schema.isUUID()).annotate({
                description: 'Unique identifier of the webhook endpoint',
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({
                description: 'A custom descripter for the webhook endpoint',
              }),
            ),
            url: Schema.optionalKey(
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                description: 'Unique URL endpoint',
              }),
            ),
            transform: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A JavaScript transform function that accepts the inbound request components and returns an object in the Inngest event payload format.',
              }),
            ),
            created_at: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            updated_at: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          }),
        ),
      }),
    },
  },
}

export const getV1EventsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      received_before: Schema.optionalKey(Schema.String),
      received_after: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('1H ago, as an RFC3339 timestamp')),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      name: Schema.optionalKey(Schema.String),
      cursor: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-inngest-env': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.Array(
        Schema.Struct({
          internal_id: Schema.String.check(Schema.isULID()).annotate({
            description:
              'Unique identifier used to represent this event internally and to the API.',
          }),
          accountID: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Your account ID',
          }),
          environmentID: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Your environment ID',
          }),
          source: Schema.String.annotate({
            description: 'The origin of the event, eg. "key" for an event key.',
          }),
          sourceID: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'The ID of the key used to deliver the event',
            }),
          ),
          receivedAt: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'When the event was received by Inngest' }),
          id: Schema.String.annotate({ description: 'The `id` field specified in the event' }),
          name: Schema.String.annotate({ description: 'The `name` field specified in the event' }),
          data: Schema.Struct({}).annotate({
            description: 'The `data` field specified in the event',
          }),
          user: Schema.optionalKey(
            Schema.NullOr(Schema.Struct({})).annotate({
              description: 'The `user` field specified in the event',
            }),
          ),
          ts: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The `ts` field specified in the event',
          }),
          v: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The `v` field specified in the event',
            }),
          ),
        }).annotate({
          description: 'An event and metadata attached to the event returned from an API response',
        }),
      ),
      metadata: Schema.Struct({
        fetchedAt: Schema.String,
        cachedUntil: Schema.optionalKey(Schema.NullOr(Schema.String)),
      }),
    }),
  ),
})

export const getV1EventsInternalIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ internalID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-inngest-env': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.Struct({
        internal_id: Schema.String.check(Schema.isULID()).annotate({
          description: 'Unique identifier used to represent this event internally and to the API.',
        }),
        accountID: Schema.String.check(Schema.isUUID()).annotate({
          description: 'Your account ID',
        }),
        environmentID: Schema.String.check(Schema.isUUID()).annotate({
          description: 'Your environment ID',
        }),
        source: Schema.String.annotate({
          description: 'The origin of the event, eg. "key" for an event key.',
        }),
        sourceID: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'The ID of the key used to deliver the event',
          }),
        ),
        receivedAt: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: 'When the event was received by Inngest' }),
        id: Schema.String.annotate({ description: 'The `id` field specified in the event' }),
        name: Schema.String.annotate({ description: 'The `name` field specified in the event' }),
        data: Schema.Struct({}).annotate({
          description: 'The `data` field specified in the event',
        }),
        user: Schema.optionalKey(
          Schema.NullOr(Schema.Struct({})).annotate({
            description: 'The `user` field specified in the event',
          }),
        ),
        ts: Schema.Number.check(Schema.isInt()).annotate({
          description: 'The `ts` field specified in the event',
        }),
        v: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'The `v` field specified in the event',
          }),
        ),
      }).annotate({
        description: 'An event and metadata attached to the event returned from an API response',
      }),
      metadata: Schema.Struct({
        fetchedAt: Schema.String,
        cachedUntil: Schema.optionalKey(Schema.NullOr(Schema.String)),
      }),
    }),
  ),
})

export const getV1EventsInternalIDRunsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ internalID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-inngest-env': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.Array(
        Schema.Struct({
          run_id: Schema.String.annotate({ description: 'The ID of the function run' }),
          run_started_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'When the function run was scheduled' }),
          ended_at: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'If the function has ended, the end time.  A function has ended if the status is not Running.',
            }),
          ),
          status: Schema.Literals(['Running', 'Completed', 'Failed', 'Cancelled']).annotate({
            readOnly: true,
          }),
          output: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Data returned from the function handler. The data structure returned will match what the function returns.',
            }),
          ),
          function_id: Schema.String,
          function_version: Schema.Number.check(Schema.isInt()),
          environment_id: Schema.String,
          event_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The internal ID of the triggering event, if the function was initialized via an event',
            }),
          ),
          batch_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The ID of the batch, if this function was initialized via a batch of events',
            }),
          ),
          original_run_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The run ID of the original run, if this is a replay',
            }),
          ),
          cron: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The cron used to initialize this scheduled function, if the function was initialized via a cron',
            }),
          ),
        }),
      ),
      metadata: Schema.Struct({
        fetchedAt: Schema.String,
        cachedUntil: Schema.optionalKey(Schema.NullOr(Schema.String)),
      }),
    }),
  ),
})

export const getV1RunsRunIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ runID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-inngest-env': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.Struct({
        run_id: Schema.String.annotate({ description: 'The ID of the function run' }),
        run_started_at: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: 'When the function run was scheduled' }),
        ended_at: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'If the function has ended, the end time.  A function has ended if the status is not Running.',
          }),
        ),
        status: Schema.Literals(['Running', 'Completed', 'Failed', 'Cancelled']).annotate({
          readOnly: true,
        }),
        output: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'Data returned from the function handler. The data structure returned will match what the function returns.',
          }),
        ),
        function_id: Schema.String,
        function_version: Schema.Number.check(Schema.isInt()),
        environment_id: Schema.String,
        event_id: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'The internal ID of the triggering event, if the function was initialized via an event',
          }),
        ),
        batch_id: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'The ID of the batch, if this function was initialized via a batch of events',
          }),
        ),
        original_run_id: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'The run ID of the original run, if this is a replay',
          }),
        ),
        cron: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'The cron used to initialize this scheduled function, if the function was initialized via a cron',
          }),
        ),
      }),
      metadata: Schema.Struct({
        fetchedAt: Schema.String,
        cachedUntil: Schema.optionalKey(Schema.NullOr(Schema.String)),
      }),
    }),
  ),
})

export const deleteV1RunsRunIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ runID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-inngest-env': Schema.optionalKey(Schema.String) }),
  ),
})

export const getV1RunsRunIDJobsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ runID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-inngest-env': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.Array(
        Schema.Struct({
          at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'The time the job is scheduled to run' }),
          ),
          position: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              description: 'The position of the job within the function queue',
            }),
          ),
          attempt: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              description: 'The attempt number of the job',
            }),
          ),
        }).annotate({ description: 'A single job returned when listing jobs within a run ID' }),
      ),
      metadata: Schema.Struct({
        fetchedAt: Schema.String,
        cachedUntil: Schema.optionalKey(Schema.NullOr(Schema.String)),
      }),
    }),
  ),
})

export const postV1SignalsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-inngest-env': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      signal: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The signal to resume.  This is a unique string, and represents a single run waiting for the signal via `step.waitForSignal`.',
        }),
      ),
      data: Schema.optionalKey(
        Schema.String.annotate({ description: 'The data to be sent to the waiting function run.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ run_id: Schema.optionalKey(Schema.String) })),
})

export const getV1CancellationsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-inngest-env': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.String,
            environment_id: Schema.String,
            function_internal_id: Schema.String,
            function_id: Schema.String,
            started_before: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            started_after: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            if: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
    }),
  ),
})

export const postV1CancellationsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-inngest-env': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      app_id: Schema.String.annotate({
        description:
          'The client ID specified via the SDK for the app, eg: `new Inngest({ id: "this-id" })`',
      }),
      function_id: Schema.String.annotate({ description: 'The function ID specified in the SDK' }),
      started_before: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      started_after: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      if: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Struct({
          id: Schema.String,
          environment_id: Schema.String,
          function_internal_id: Schema.String,
          function_id: Schema.String,
          started_before: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          started_after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          if: Schema.optionalKey(Schema.String),
        }),
      ),
      error: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteV1CancellationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-inngest-env': Schema.optionalKey(Schema.String) }),
  ),
})

export const getV1WebhooksHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.suspend(() => WebhookResponse)),
})

export const postV1WebhooksHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.suspend(() => CreateOrUpdateWebhookRequestBody)),
  response: Schema.toStandardSchemaV1(Schema.suspend(() => WebhookResponse)),
})

export const getV1WebhooksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.suspend(() => WebhookResponse)),
})

export const putV1WebhooksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(WebhookSchema),
  response: Schema.toStandardSchemaV1(Schema.suspend(() => WebhookResponse)),
})

export const deleteV1WebhooksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique identifier of the webhook endpoint',
            }),
          ),
        }),
      ),
    }),
  ),
})
