import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const EventSchema = Type.Object(
  {
    internal_id: Type.String({
      description: 'Unique identifier used to represent this event internally and to the API.',
    }),
    accountID: Type.String({ format: 'uuid', description: 'Your account ID' }),
    environmentID: Type.String({ format: 'uuid', description: 'Your environment ID' }),
    source: Type.String({ description: 'The origin of the event, eg. "key" for an event key.' }),
    sourceID: Type.Optional(
      Type.String({ format: 'uuid', description: 'The ID of the key used to deliver the event' }),
    ),
    receivedAt: Type.String({
      format: 'date-time',
      description: 'When the event was received by Inngest',
    }),
    id: Type.String({ description: 'The `id` field specified in the event' }),
    name: Type.String({ description: 'The `name` field specified in the event' }),
    data: Type.Object({}, { description: 'The `data` field specified in the event' }),
    user: Type.Optional(
      Type.Union([
        Type.Object({}, { description: 'The `user` field specified in the event' }),
        Type.Null(),
      ]),
    ),
    ts: Type.Integer({ description: 'The `ts` field specified in the event' }),
    v: Type.Optional(
      Type.Union([
        Type.String({ description: 'The `v` field specified in the event' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'Event',
    description: 'An event and metadata attached to the event returned from an API response',
  },
)

export type Event = Static<typeof EventSchema>

export const FunctionRunSchema = Type.Object(
  {
    run_id: Type.String({ description: 'The ID of the function run' }),
    run_started_at: Type.String({
      format: 'date-time',
      description: 'When the function run was scheduled',
    }),
    ended_at: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'If the function has ended, the end time.  A function has ended if the status is not Running.',
        }),
        Type.Null(),
      ]),
    ),
    status: Type.Union(
      [
        Type.Literal('Running'),
        Type.Literal('Completed'),
        Type.Literal('Failed'),
        Type.Literal('Cancelled'),
      ],
      { readOnly: true },
    ),
    output: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Data returned from the function handler. The data structure returned will match what the function returns.',
        }),
        Type.Null(),
      ]),
    ),
    function_id: Type.String(),
    function_version: Type.Integer(),
    environment_id: Type.String(),
    event_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The internal ID of the triggering event, if the function was initialized via an event',
        }),
        Type.Null(),
      ]),
    ),
    batch_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The ID of the batch, if this function was initialized via a batch of events',
        }),
        Type.Null(),
      ]),
    ),
    original_run_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'The run ID of the original run, if this is a replay' }),
        Type.Null(),
      ]),
    ),
    cron: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The cron used to initialize this scheduled function, if the function was initialized via a cron',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'Function-run' },
)

export type FunctionRun = Static<typeof FunctionRunSchema>

export const JobSchema = Type.Object(
  {
    at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The time the job is scheduled to run' }),
    ),
    position: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'The position of the job within the function queue',
      }),
    ),
    attempt: Type.Optional(
      Type.Integer({ minimum: 0, description: 'The attempt number of the job' }),
    ),
  },
  { ref: 'Job', description: 'A single job returned when listing jobs within a run ID' },
)

export type Job = Static<typeof JobSchema>

export const CancellationSchema = Type.Object(
  {
    id: Type.String(),
    environment_id: Type.String(),
    function_internal_id: Type.String(),
    function_id: Type.String(),
    started_before: Type.String({ format: 'date-time' }),
    started_after: Type.Optional(Type.String({ format: 'date-time' })),
    if: Type.Optional(Type.String()),
  },
  { ref: 'Cancellation' },
)

export type Cancellation = Static<typeof CancellationSchema>

export const WebhookSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'A custom descripter for the webhook endpoint' }),
    ),
    transform: Type.Optional(
      Type.String({
        description:
          'A JavaScript transform function that accepts the inbound request components and returns an object in the Inngest event payload format.',
      }),
    ),
  },
  {
    ref: 'Webhook',
    examples: [
      {
        name: 'Clerk',
        transform:
          'function transform(evt) { return { name: `clerk/${evt.type}`, data: evt.data }; }',
      },
    ],
  },
)

export type Webhook = Static<typeof WebhookSchema>

export const XInngestEnvParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const YourSigningKeySecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  description: 'The signing key from your environment',
}

export const CreateOrUpdateWebhookRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(
              Type.Object({
                id: Type.Optional(
                  Type.String({
                    format: 'uuid',
                    description: 'Unique identifier of the webhook endpoint',
                  }),
                ),
                name: Type.Optional(
                  Type.String({ description: 'A custom descripter for the webhook endpoint' }),
                ),
                url: Type.Optional(Type.String({ description: 'Unique URL endpoint' })),
                transform: Type.Optional(
                  Type.String({
                    description:
                      'A JavaScript transform function that accepts the inbound request components and returns an object in the Inngest event payload format.',
                  }),
                ),
              }),
            ),
          }),
        ),
      ),
    },
  },
}

export const EventListResponse = {
  description: 'The response when listing events.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Array(
              Type.Object(
                {
                  internal_id: Type.String({
                    description:
                      'Unique identifier used to represent this event internally and to the API.',
                  }),
                  accountID: Type.String({ format: 'uuid', description: 'Your account ID' }),
                  environmentID: Type.String({
                    format: 'uuid',
                    description: 'Your environment ID',
                  }),
                  source: Type.String({
                    description: 'The origin of the event, eg. "key" for an event key.',
                  }),
                  sourceID: Type.Optional(
                    Type.String({
                      format: 'uuid',
                      description: 'The ID of the key used to deliver the event',
                    }),
                  ),
                  receivedAt: Type.String({
                    format: 'date-time',
                    description: 'When the event was received by Inngest',
                  }),
                  id: Type.String({ description: 'The `id` field specified in the event' }),
                  name: Type.String({ description: 'The `name` field specified in the event' }),
                  data: Type.Object({}, { description: 'The `data` field specified in the event' }),
                  user: Type.Optional(
                    Type.Union([
                      Type.Object({}, { description: 'The `user` field specified in the event' }),
                      Type.Null(),
                    ]),
                  ),
                  ts: Type.Integer({ description: 'The `ts` field specified in the event' }),
                  v: Type.Optional(
                    Type.Union([
                      Type.String({ description: 'The `v` field specified in the event' }),
                      Type.Null(),
                    ]),
                  ),
                },
                {
                  description:
                    'An event and metadata attached to the event returned from an API response',
                },
              ),
            ),
            metadata: Type.Object({
              fetchedAt: Type.String(),
              cachedUntil: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            }),
          }),
        ),
      ),
    },
  },
}
export const ErrorResponse = {
  description: 'An error from the API',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            error: Type.Optional(Type.String()),
            data: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            status: Type.Optional(Type.Integer()),
          }),
        ),
      ),
    },
  },
}
export const EventResponse = {
  description: 'The response when fetching an event',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Object(
              {
                internal_id: Type.String({
                  description:
                    'Unique identifier used to represent this event internally and to the API.',
                }),
                accountID: Type.String({ format: 'uuid', description: 'Your account ID' }),
                environmentID: Type.String({ format: 'uuid', description: 'Your environment ID' }),
                source: Type.String({
                  description: 'The origin of the event, eg. "key" for an event key.',
                }),
                sourceID: Type.Optional(
                  Type.String({
                    format: 'uuid',
                    description: 'The ID of the key used to deliver the event',
                  }),
                ),
                receivedAt: Type.String({
                  format: 'date-time',
                  description: 'When the event was received by Inngest',
                }),
                id: Type.String({ description: 'The `id` field specified in the event' }),
                name: Type.String({ description: 'The `name` field specified in the event' }),
                data: Type.Object({}, { description: 'The `data` field specified in the event' }),
                user: Type.Optional(
                  Type.Union([
                    Type.Object({}, { description: 'The `user` field specified in the event' }),
                    Type.Null(),
                  ]),
                ),
                ts: Type.Integer({ description: 'The `ts` field specified in the event' }),
                v: Type.Optional(
                  Type.Union([
                    Type.String({ description: 'The `v` field specified in the event' }),
                    Type.Null(),
                  ]),
                ),
              },
              {
                description:
                  'An event and metadata attached to the event returned from an API response',
              },
            ),
            metadata: Type.Object({
              fetchedAt: Type.String(),
              cachedUntil: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            }),
          }),
        ),
      ),
    },
  },
}
export const FunctionRunResponse = {
  description: 'The response when fetching a function run',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Object({
              run_id: Type.String({ description: 'The ID of the function run' }),
              run_started_at: Type.String({
                format: 'date-time',
                description: 'When the function run was scheduled',
              }),
              ended_at: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      'If the function has ended, the end time.  A function has ended if the status is not Running.',
                  }),
                  Type.Null(),
                ]),
              ),
              status: Type.Union(
                [
                  Type.Literal('Running'),
                  Type.Literal('Completed'),
                  Type.Literal('Failed'),
                  Type.Literal('Cancelled'),
                ],
                { readOnly: true },
              ),
              output: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      'Data returned from the function handler. The data structure returned will match what the function returns.',
                  }),
                  Type.Null(),
                ]),
              ),
              function_id: Type.String(),
              function_version: Type.Integer(),
              environment_id: Type.String(),
              event_id: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      'The internal ID of the triggering event, if the function was initialized via an event',
                  }),
                  Type.Null(),
                ]),
              ),
              batch_id: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      'The ID of the batch, if this function was initialized via a batch of events',
                  }),
                  Type.Null(),
                ]),
              ),
              original_run_id: Type.Optional(
                Type.Union([
                  Type.String({
                    description: 'The run ID of the original run, if this is a replay',
                  }),
                  Type.Null(),
                ]),
              ),
              cron: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      'The cron used to initialize this scheduled function, if the function was initialized via a cron',
                  }),
                  Type.Null(),
                ]),
              ),
            }),
            metadata: Type.Object({
              fetchedAt: Type.String(),
              cachedUntil: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            }),
          }),
        ),
      ),
    },
  },
}
export const FunctionRunListResponse = {
  description: 'The response when fetching function runs',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Array(
              Type.Object({
                run_id: Type.String({ description: 'The ID of the function run' }),
                run_started_at: Type.String({
                  format: 'date-time',
                  description: 'When the function run was scheduled',
                }),
                ended_at: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'If the function has ended, the end time.  A function has ended if the status is not Running.',
                    }),
                    Type.Null(),
                  ]),
                ),
                status: Type.Union(
                  [
                    Type.Literal('Running'),
                    Type.Literal('Completed'),
                    Type.Literal('Failed'),
                    Type.Literal('Cancelled'),
                  ],
                  { readOnly: true },
                ),
                output: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'Data returned from the function handler. The data structure returned will match what the function returns.',
                    }),
                    Type.Null(),
                  ]),
                ),
                function_id: Type.String(),
                function_version: Type.Integer(),
                environment_id: Type.String(),
                event_id: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'The internal ID of the triggering event, if the function was initialized via an event',
                    }),
                    Type.Null(),
                  ]),
                ),
                batch_id: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'The ID of the batch, if this function was initialized via a batch of events',
                    }),
                    Type.Null(),
                  ]),
                ),
                original_run_id: Type.Optional(
                  Type.Union([
                    Type.String({
                      description: 'The run ID of the original run, if this is a replay',
                    }),
                    Type.Null(),
                  ]),
                ),
                cron: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'The cron used to initialize this scheduled function, if the function was initialized via a cron',
                    }),
                    Type.Null(),
                  ]),
                ),
              }),
            ),
            metadata: Type.Object({
              fetchedAt: Type.String(),
              cachedUntil: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            }),
          }),
        ),
      ),
    },
  },
}
export const JobListResponse = {
  description: 'The response when fetching function runs',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Array(
              Type.Object(
                {
                  at: Type.Optional(
                    Type.String({
                      format: 'date-time',
                      description: 'The time the job is scheduled to run',
                    }),
                  ),
                  position: Type.Optional(
                    Type.Integer({
                      minimum: 0,
                      description: 'The position of the job within the function queue',
                    }),
                  ),
                  attempt: Type.Optional(
                    Type.Integer({ minimum: 0, description: 'The attempt number of the job' }),
                  ),
                },
                { description: 'A single job returned when listing jobs within a run ID' },
              ),
            ),
            metadata: Type.Object({
              fetchedAt: Type.String(),
              cachedUntil: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            }),
          }),
        ),
      ),
    },
  },
}
export const CancellationListResponse = {
  description: 'The response when listing cancellations',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(
              Type.Array(
                Type.Object({
                  id: Type.String(),
                  environment_id: Type.String(),
                  function_internal_id: Type.String(),
                  function_id: Type.String(),
                  started_before: Type.String({ format: 'date-time' }),
                  started_after: Type.Optional(Type.String({ format: 'date-time' })),
                  if: Type.Optional(Type.String()),
                }),
              ),
            ),
          }),
        ),
      ),
    },
  },
}
export const WebhookResponse = {
  description: 'A webhook endpoint configuration',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(
              Type.Object({
                id: Type.Optional(
                  Type.String({
                    format: 'uuid',
                    description: 'Unique identifier of the webhook endpoint',
                  }),
                ),
                name: Type.Optional(
                  Type.String({ description: 'A custom descripter for the webhook endpoint' }),
                ),
                url: Type.Optional(Type.String({ description: 'Unique URL endpoint' })),
                transform: Type.Optional(
                  Type.String({
                    description:
                      'A JavaScript transform function that accepts the inbound request components and returns an object in the Inngest event payload format.',
                  }),
                ),
                created_at: Type.Optional(Type.String({ format: 'date-time' })),
                updated_at: Type.Optional(Type.String({ format: 'date-time' })),
              }),
            ),
          }),
        ),
      ),
    },
  },
}
