import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const EventSchema = z
  .object({
    internal_id: z
      .ulid()
      .meta({
        description: 'Unique identifier used to represent this event internally and to the API.',
      }),
    accountID: z.uuid().meta({ description: 'Your account ID' }),
    environmentID: z.uuid().meta({ description: 'Your environment ID' }),
    source: z
      .string()
      .meta({ description: 'The origin of the event, eg. "key" for an event key.' }),
    sourceID: z
      .uuid()
      .meta({ description: 'The ID of the key used to deliver the event' })
      .exactOptional(),
    receivedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the event was received by Inngest' }),
    id: z.string().meta({ description: 'The `id` field specified in the event' }),
    name: z.string().meta({ description: 'The `name` field specified in the event' }),
    data: z.object({}).meta({ description: 'The `data` field specified in the event' }),
    user: z
      .object({})
      .nullable()
      .meta({ description: 'The `user` field specified in the event' })
      .exactOptional(),
    ts: z.int().meta({ description: 'The `ts` field specified in the event' }),
    v: z
      .string()
      .nullable()
      .meta({ description: 'The `v` field specified in the event' })
      .exactOptional(),
  })
  .meta({
    description: 'An event and metadata attached to the event returned from an API response',
  })

export type Event = z.infer<typeof EventSchema>

export const FunctionRunSchema = z.object({
  run_id: z.string().meta({ description: 'The ID of the function run' }),
  run_started_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'When the function run was scheduled' }),
  ended_at: z
    .string()
    .nullable()
    .meta({
      description:
        'If the function has ended, the end time.  A function has ended if the status is not Running.',
    })
    .exactOptional(),
  status: z.enum(['Running', 'Completed', 'Failed', 'Cancelled']).meta({ readOnly: true }),
  output: z
    .string()
    .nullable()
    .meta({
      description:
        'Data returned from the function handler. The data structure returned will match what the function returns.',
    })
    .exactOptional(),
  function_id: z.string(),
  function_version: z.int(),
  environment_id: z.string(),
  event_id: z
    .string()
    .nullable()
    .meta({
      description:
        'The internal ID of the triggering event, if the function was initialized via an event',
    })
    .exactOptional(),
  batch_id: z
    .string()
    .nullable()
    .meta({
      description: 'The ID of the batch, if this function was initialized via a batch of events',
    })
    .exactOptional(),
  original_run_id: z
    .string()
    .nullable()
    .meta({ description: 'The run ID of the original run, if this is a replay' })
    .exactOptional(),
  cron: z
    .string()
    .nullable()
    .meta({
      description:
        'The cron used to initialize this scheduled function, if the function was initialized via a cron',
    })
    .exactOptional(),
})

export type FunctionRun = z.infer<typeof FunctionRunSchema>

export const JobSchema = z
  .object({
    at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time the job is scheduled to run' })
      .exactOptional(),
    position: z
      .int()
      .min(0)
      .meta({ description: 'The position of the job within the function queue' })
      .exactOptional(),
    attempt: z.int().min(0).meta({ description: 'The attempt number of the job' }).exactOptional(),
  })
  .meta({ description: 'A single job returned when listing jobs within a run ID' })

export type Job = z.infer<typeof JobSchema>

export const CancellationSchema = z.object({
  id: z.string(),
  environment_id: z.string(),
  function_internal_id: z.string(),
  function_id: z.string(),
  started_before: z.iso.datetime({ offset: true }),
  started_after: z.iso.datetime({ offset: true }).exactOptional(),
  if: z.string().exactOptional(),
})

export type Cancellation = z.infer<typeof CancellationSchema>

export const WebhookSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'A custom descripter for the webhook endpoint' })
      .exactOptional(),
    transform: z
      .string()
      .meta({
        description:
          'A JavaScript transform function that accepts the inbound request components and returns an object in the Inngest event payload format.',
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        name: 'Clerk',
        transform:
          'function transform(evt) { return { name: `clerk/${evt.type}`, data: evt.data }; }',
      },
    ],
  })

export type Webhook = z.infer<typeof WebhookSchema>

export const XInngestEnvParamsSchema = z.string()

export const YourSigningKeySecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  description: 'The signing key from your environment',
}

export const CreateOrUpdateWebhookRequestBody = {
  content: {
    'application/json': {
      schema: z.object({
        data: z
          .object({
            id: z
              .uuid()
              .meta({ description: 'Unique identifier of the webhook endpoint' })
              .exactOptional(),
            name: z
              .string()
              .meta({ description: 'A custom descripter for the webhook endpoint' })
              .exactOptional(),
            url: z.url().meta({ description: 'Unique URL endpoint' }).exactOptional(),
            transform: z
              .string()
              .meta({
                description:
                  'A JavaScript transform function that accepts the inbound request components and returns an object in the Inngest event payload format.',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    },
  },
}

export const EventListResponse = {
  description: 'The response when listing events.',
  content: {
    'application/json': {
      schema: z.object({
        data: z.array(
          z
            .object({
              internal_id: z
                .ulid()
                .meta({
                  description:
                    'Unique identifier used to represent this event internally and to the API.',
                }),
              accountID: z.uuid().meta({ description: 'Your account ID' }),
              environmentID: z.uuid().meta({ description: 'Your environment ID' }),
              source: z
                .string()
                .meta({ description: 'The origin of the event, eg. "key" for an event key.' }),
              sourceID: z
                .uuid()
                .meta({ description: 'The ID of the key used to deliver the event' })
                .exactOptional(),
              receivedAt: z.iso
                .datetime({ offset: true })
                .meta({ description: 'When the event was received by Inngest' }),
              id: z.string().meta({ description: 'The `id` field specified in the event' }),
              name: z.string().meta({ description: 'The `name` field specified in the event' }),
              data: z.object({}).meta({ description: 'The `data` field specified in the event' }),
              user: z
                .object({})
                .nullable()
                .meta({ description: 'The `user` field specified in the event' })
                .exactOptional(),
              ts: z.int().meta({ description: 'The `ts` field specified in the event' }),
              v: z
                .string()
                .nullable()
                .meta({ description: 'The `v` field specified in the event' })
                .exactOptional(),
            })
            .meta({
              description:
                'An event and metadata attached to the event returned from an API response',
            }),
        ),
        metadata: z.object({
          fetchedAt: z.string(),
          cachedUntil: z.string().nullable().exactOptional(),
        }),
      }),
    },
  },
}
export const ErrorResponse = {
  description: 'An error from the API',
  content: {
    'application/json': {
      schema: z.object({
        error: z.string().exactOptional(),
        data: z.string().nullable().exactOptional(),
        status: z.int().exactOptional(),
      }),
    },
  },
}
export const EventResponse = {
  description: 'The response when fetching an event',
  content: {
    'application/json': {
      schema: z.object({
        data: z
          .object({
            internal_id: z
              .ulid()
              .meta({
                description:
                  'Unique identifier used to represent this event internally and to the API.',
              }),
            accountID: z.uuid().meta({ description: 'Your account ID' }),
            environmentID: z.uuid().meta({ description: 'Your environment ID' }),
            source: z
              .string()
              .meta({ description: 'The origin of the event, eg. "key" for an event key.' }),
            sourceID: z
              .uuid()
              .meta({ description: 'The ID of the key used to deliver the event' })
              .exactOptional(),
            receivedAt: z.iso
              .datetime({ offset: true })
              .meta({ description: 'When the event was received by Inngest' }),
            id: z.string().meta({ description: 'The `id` field specified in the event' }),
            name: z.string().meta({ description: 'The `name` field specified in the event' }),
            data: z.object({}).meta({ description: 'The `data` field specified in the event' }),
            user: z
              .object({})
              .nullable()
              .meta({ description: 'The `user` field specified in the event' })
              .exactOptional(),
            ts: z.int().meta({ description: 'The `ts` field specified in the event' }),
            v: z
              .string()
              .nullable()
              .meta({ description: 'The `v` field specified in the event' })
              .exactOptional(),
          })
          .meta({
            description:
              'An event and metadata attached to the event returned from an API response',
          }),
        metadata: z.object({
          fetchedAt: z.string(),
          cachedUntil: z.string().nullable().exactOptional(),
        }),
      }),
    },
  },
}
export const FunctionRunResponse = {
  description: 'The response when fetching a function run',
  content: {
    'application/json': {
      schema: z.object({
        data: z.object({
          run_id: z.string().meta({ description: 'The ID of the function run' }),
          run_started_at: z.iso
            .datetime({ offset: true })
            .meta({ description: 'When the function run was scheduled' }),
          ended_at: z
            .string()
            .nullable()
            .meta({
              description:
                'If the function has ended, the end time.  A function has ended if the status is not Running.',
            })
            .exactOptional(),
          status: z.enum(['Running', 'Completed', 'Failed', 'Cancelled']).meta({ readOnly: true }),
          output: z
            .string()
            .nullable()
            .meta({
              description:
                'Data returned from the function handler. The data structure returned will match what the function returns.',
            })
            .exactOptional(),
          function_id: z.string(),
          function_version: z.int(),
          environment_id: z.string(),
          event_id: z
            .string()
            .nullable()
            .meta({
              description:
                'The internal ID of the triggering event, if the function was initialized via an event',
            })
            .exactOptional(),
          batch_id: z
            .string()
            .nullable()
            .meta({
              description:
                'The ID of the batch, if this function was initialized via a batch of events',
            })
            .exactOptional(),
          original_run_id: z
            .string()
            .nullable()
            .meta({ description: 'The run ID of the original run, if this is a replay' })
            .exactOptional(),
          cron: z
            .string()
            .nullable()
            .meta({
              description:
                'The cron used to initialize this scheduled function, if the function was initialized via a cron',
            })
            .exactOptional(),
        }),
        metadata: z.object({
          fetchedAt: z.string(),
          cachedUntil: z.string().nullable().exactOptional(),
        }),
      }),
    },
  },
}
export const FunctionRunListResponse = {
  description: 'The response when fetching function runs',
  content: {
    'application/json': {
      schema: z.object({
        data: z.array(
          z.object({
            run_id: z.string().meta({ description: 'The ID of the function run' }),
            run_started_at: z.iso
              .datetime({ offset: true })
              .meta({ description: 'When the function run was scheduled' }),
            ended_at: z
              .string()
              .nullable()
              .meta({
                description:
                  'If the function has ended, the end time.  A function has ended if the status is not Running.',
              })
              .exactOptional(),
            status: z
              .enum(['Running', 'Completed', 'Failed', 'Cancelled'])
              .meta({ readOnly: true }),
            output: z
              .string()
              .nullable()
              .meta({
                description:
                  'Data returned from the function handler. The data structure returned will match what the function returns.',
              })
              .exactOptional(),
            function_id: z.string(),
            function_version: z.int(),
            environment_id: z.string(),
            event_id: z
              .string()
              .nullable()
              .meta({
                description:
                  'The internal ID of the triggering event, if the function was initialized via an event',
              })
              .exactOptional(),
            batch_id: z
              .string()
              .nullable()
              .meta({
                description:
                  'The ID of the batch, if this function was initialized via a batch of events',
              })
              .exactOptional(),
            original_run_id: z
              .string()
              .nullable()
              .meta({ description: 'The run ID of the original run, if this is a replay' })
              .exactOptional(),
            cron: z
              .string()
              .nullable()
              .meta({
                description:
                  'The cron used to initialize this scheduled function, if the function was initialized via a cron',
              })
              .exactOptional(),
          }),
        ),
        metadata: z.object({
          fetchedAt: z.string(),
          cachedUntil: z.string().nullable().exactOptional(),
        }),
      }),
    },
  },
}
export const JobListResponse = {
  description: 'The response when fetching function runs',
  content: {
    'application/json': {
      schema: z.object({
        data: z.array(
          z
            .object({
              at: z.iso
                .datetime({ offset: true })
                .meta({ description: 'The time the job is scheduled to run' })
                .exactOptional(),
              position: z
                .int()
                .min(0)
                .meta({ description: 'The position of the job within the function queue' })
                .exactOptional(),
              attempt: z
                .int()
                .min(0)
                .meta({ description: 'The attempt number of the job' })
                .exactOptional(),
            })
            .meta({ description: 'A single job returned when listing jobs within a run ID' }),
        ),
        metadata: z.object({
          fetchedAt: z.string(),
          cachedUntil: z.string().nullable().exactOptional(),
        }),
      }),
    },
  },
}
export const CancellationListResponse = {
  description: 'The response when listing cancellations',
  content: {
    'application/json': {
      schema: z.object({
        data: z
          .array(
            z.object({
              id: z.string(),
              environment_id: z.string(),
              function_internal_id: z.string(),
              function_id: z.string(),
              started_before: z.iso.datetime({ offset: true }),
              started_after: z.iso.datetime({ offset: true }).exactOptional(),
              if: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    },
  },
}
export const WebhookResponse = {
  description: 'A webhook endpoint configuration',
  content: {
    'application/json': {
      schema: z.object({
        data: z
          .object({
            id: z
              .uuid()
              .meta({ description: 'Unique identifier of the webhook endpoint' })
              .exactOptional(),
            name: z
              .string()
              .meta({ description: 'A custom descripter for the webhook endpoint' })
              .exactOptional(),
            url: z.url().meta({ description: 'Unique URL endpoint' }).exactOptional(),
            transform: z
              .string()
              .meta({
                description:
                  'A JavaScript transform function that accepts the inbound request components and returns an object in the Inngest event payload format.',
              })
              .exactOptional(),
            created_at: z.iso.datetime({ offset: true }).exactOptional(),
            updated_at: z.iso.datetime({ offset: true }).exactOptional(),
          })
          .exactOptional(),
      }),
    },
  },
}

export const getV1EventsHandler = defineHandler({
  query: z.object({
    received_before: z.string().exactOptional(),
    received_after: z.string().default('1H ago, as an RFC3339 timestamp').exactOptional(),
    limit: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(1).max(100),
      )
      .exactOptional(),
    name: z.string().exactOptional(),
    cursor: z.string().exactOptional(),
  }),
  header: z.object({ 'x-inngest-env': z.string().exactOptional() }),
  response: z.object({
    data: z.array(
      z
        .object({
          internal_id: z
            .ulid()
            .meta({
              description:
                'Unique identifier used to represent this event internally and to the API.',
            }),
          accountID: z.uuid().meta({ description: 'Your account ID' }),
          environmentID: z.uuid().meta({ description: 'Your environment ID' }),
          source: z
            .string()
            .meta({ description: 'The origin of the event, eg. "key" for an event key.' }),
          sourceID: z
            .uuid()
            .meta({ description: 'The ID of the key used to deliver the event' })
            .exactOptional(),
          receivedAt: z.iso
            .datetime({ offset: true })
            .meta({ description: 'When the event was received by Inngest' }),
          id: z.string().meta({ description: 'The `id` field specified in the event' }),
          name: z.string().meta({ description: 'The `name` field specified in the event' }),
          data: z.object({}).meta({ description: 'The `data` field specified in the event' }),
          user: z
            .object({})
            .nullable()
            .meta({ description: 'The `user` field specified in the event' })
            .exactOptional(),
          ts: z.int().meta({ description: 'The `ts` field specified in the event' }),
          v: z
            .string()
            .nullable()
            .meta({ description: 'The `v` field specified in the event' })
            .exactOptional(),
        })
        .meta({
          description: 'An event and metadata attached to the event returned from an API response',
        }),
    ),
    metadata: z.object({
      fetchedAt: z.string(),
      cachedUntil: z.string().nullable().exactOptional(),
    }),
  }),
})

export const getV1EventsInternalIDHandler = defineHandler({
  param: z.object({ internalID: z.string() }),
  header: z.object({ 'x-inngest-env': z.string().exactOptional() }),
  response: z.object({
    data: z
      .object({
        internal_id: z
          .ulid()
          .meta({
            description:
              'Unique identifier used to represent this event internally and to the API.',
          }),
        accountID: z.uuid().meta({ description: 'Your account ID' }),
        environmentID: z.uuid().meta({ description: 'Your environment ID' }),
        source: z
          .string()
          .meta({ description: 'The origin of the event, eg. "key" for an event key.' }),
        sourceID: z
          .uuid()
          .meta({ description: 'The ID of the key used to deliver the event' })
          .exactOptional(),
        receivedAt: z.iso
          .datetime({ offset: true })
          .meta({ description: 'When the event was received by Inngest' }),
        id: z.string().meta({ description: 'The `id` field specified in the event' }),
        name: z.string().meta({ description: 'The `name` field specified in the event' }),
        data: z.object({}).meta({ description: 'The `data` field specified in the event' }),
        user: z
          .object({})
          .nullable()
          .meta({ description: 'The `user` field specified in the event' })
          .exactOptional(),
        ts: z.int().meta({ description: 'The `ts` field specified in the event' }),
        v: z
          .string()
          .nullable()
          .meta({ description: 'The `v` field specified in the event' })
          .exactOptional(),
      })
      .meta({
        description: 'An event and metadata attached to the event returned from an API response',
      }),
    metadata: z.object({
      fetchedAt: z.string(),
      cachedUntil: z.string().nullable().exactOptional(),
    }),
  }),
})

export const getV1EventsInternalIDRunsHandler = defineHandler({
  param: z.object({ internalID: z.string() }),
  header: z.object({ 'x-inngest-env': z.string().exactOptional() }),
  response: z.object({
    data: z.array(
      z.object({
        run_id: z.string().meta({ description: 'The ID of the function run' }),
        run_started_at: z.iso
          .datetime({ offset: true })
          .meta({ description: 'When the function run was scheduled' }),
        ended_at: z
          .string()
          .nullable()
          .meta({
            description:
              'If the function has ended, the end time.  A function has ended if the status is not Running.',
          })
          .exactOptional(),
        status: z.enum(['Running', 'Completed', 'Failed', 'Cancelled']).meta({ readOnly: true }),
        output: z
          .string()
          .nullable()
          .meta({
            description:
              'Data returned from the function handler. The data structure returned will match what the function returns.',
          })
          .exactOptional(),
        function_id: z.string(),
        function_version: z.int(),
        environment_id: z.string(),
        event_id: z
          .string()
          .nullable()
          .meta({
            description:
              'The internal ID of the triggering event, if the function was initialized via an event',
          })
          .exactOptional(),
        batch_id: z
          .string()
          .nullable()
          .meta({
            description:
              'The ID of the batch, if this function was initialized via a batch of events',
          })
          .exactOptional(),
        original_run_id: z
          .string()
          .nullable()
          .meta({ description: 'The run ID of the original run, if this is a replay' })
          .exactOptional(),
        cron: z
          .string()
          .nullable()
          .meta({
            description:
              'The cron used to initialize this scheduled function, if the function was initialized via a cron',
          })
          .exactOptional(),
      }),
    ),
    metadata: z.object({
      fetchedAt: z.string(),
      cachedUntil: z.string().nullable().exactOptional(),
    }),
  }),
})

export const getV1RunsRunIDHandler = defineHandler({
  param: z.object({ runID: z.string() }),
  header: z.object({ 'x-inngest-env': z.string().exactOptional() }),
  response: z.object({
    data: z.object({
      run_id: z.string().meta({ description: 'The ID of the function run' }),
      run_started_at: z.iso
        .datetime({ offset: true })
        .meta({ description: 'When the function run was scheduled' }),
      ended_at: z
        .string()
        .nullable()
        .meta({
          description:
            'If the function has ended, the end time.  A function has ended if the status is not Running.',
        })
        .exactOptional(),
      status: z.enum(['Running', 'Completed', 'Failed', 'Cancelled']).meta({ readOnly: true }),
      output: z
        .string()
        .nullable()
        .meta({
          description:
            'Data returned from the function handler. The data structure returned will match what the function returns.',
        })
        .exactOptional(),
      function_id: z.string(),
      function_version: z.int(),
      environment_id: z.string(),
      event_id: z
        .string()
        .nullable()
        .meta({
          description:
            'The internal ID of the triggering event, if the function was initialized via an event',
        })
        .exactOptional(),
      batch_id: z
        .string()
        .nullable()
        .meta({
          description:
            'The ID of the batch, if this function was initialized via a batch of events',
        })
        .exactOptional(),
      original_run_id: z
        .string()
        .nullable()
        .meta({ description: 'The run ID of the original run, if this is a replay' })
        .exactOptional(),
      cron: z
        .string()
        .nullable()
        .meta({
          description:
            'The cron used to initialize this scheduled function, if the function was initialized via a cron',
        })
        .exactOptional(),
    }),
    metadata: z.object({
      fetchedAt: z.string(),
      cachedUntil: z.string().nullable().exactOptional(),
    }),
  }),
})

export const deleteV1RunsRunIDHandler = defineHandler({
  param: z.object({ runID: z.string() }),
  header: z.object({ 'x-inngest-env': z.string().exactOptional() }),
})

export const getV1RunsRunIDJobsHandler = defineHandler({
  param: z.object({ runID: z.string() }),
  header: z.object({ 'x-inngest-env': z.string().exactOptional() }),
  response: z.object({
    data: z.array(
      z
        .object({
          at: z.iso
            .datetime({ offset: true })
            .meta({ description: 'The time the job is scheduled to run' })
            .exactOptional(),
          position: z
            .int()
            .min(0)
            .meta({ description: 'The position of the job within the function queue' })
            .exactOptional(),
          attempt: z
            .int()
            .min(0)
            .meta({ description: 'The attempt number of the job' })
            .exactOptional(),
        })
        .meta({ description: 'A single job returned when listing jobs within a run ID' }),
    ),
    metadata: z.object({
      fetchedAt: z.string(),
      cachedUntil: z.string().nullable().exactOptional(),
    }),
  }),
})

export const postV1SignalsHandler = defineHandler({
  header: z.object({ 'x-inngest-env': z.string().exactOptional() }),
  json: z.object({
    signal: z
      .string()
      .meta({
        description:
          'The signal to resume.  This is a unique string, and represents a single run waiting for the signal via `step.waitForSignal`.',
      })
      .exactOptional(),
    data: z
      .string()
      .meta({ description: 'The data to be sent to the waiting function run.' })
      .exactOptional(),
  }),
  response: z.object({ run_id: z.string().exactOptional() }),
})

export const getV1CancellationsHandler = defineHandler({
  header: z.object({ 'x-inngest-env': z.string().exactOptional() }),
  response: z.object({
    data: z
      .array(
        z.object({
          id: z.string(),
          environment_id: z.string(),
          function_internal_id: z.string(),
          function_id: z.string(),
          started_before: z.iso.datetime({ offset: true }),
          started_after: z.iso.datetime({ offset: true }).exactOptional(),
          if: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export const postV1CancellationsHandler = defineHandler({
  header: z.object({ 'x-inngest-env': z.string().exactOptional() }),
  json: z.object({
    app_id: z
      .string()
      .meta({
        description:
          'The client ID specified via the SDK for the app, eg: `new Inngest({ id: "this-id" })`',
      }),
    function_id: z.string().meta({ description: 'The function ID specified in the SDK' }),
    started_before: z.iso.datetime({ offset: true }),
    started_after: z.iso.datetime({ offset: true }).exactOptional(),
    if: z.string().exactOptional(),
  }),
  response: z.object({
    data: z
      .object({
        id: z.string(),
        environment_id: z.string(),
        function_internal_id: z.string(),
        function_id: z.string(),
        started_before: z.iso.datetime({ offset: true }),
        started_after: z.iso.datetime({ offset: true }).exactOptional(),
        if: z.string().exactOptional(),
      })
      .exactOptional(),
    error: z.string().exactOptional(),
  }),
})

export const deleteV1CancellationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'x-inngest-env': z.string().exactOptional() }),
})

export const getV1WebhooksHandler = defineHandler({ response: z.lazy(() => WebhookResponse) })

export const postV1WebhooksHandler = defineHandler({
  json: z.lazy(() => CreateOrUpdateWebhookRequestBody),
  response: z.lazy(() => WebhookResponse),
})

export const getV1WebhooksIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: z.lazy(() => WebhookResponse),
})

export const putV1WebhooksIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: WebhookSchema,
  response: z.lazy(() => WebhookResponse),
})

export const deleteV1WebhooksIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: z.object({
    data: z
      .object({
        id: z
          .uuid()
          .meta({ description: 'Unique identifier of the webhook endpoint' })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})
