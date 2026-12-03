import { t } from 'elysia'

export const EventListResponseSchema = t.Object({
  data: t.Array(
    t.Object(
      {
        internal_id: t.String({
          pattern: '^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$',
          description: 'Unique identifier used to represent this event internally and to the API.',
        }),
        accountID: t.String({ format: 'uuid', description: 'Your account ID' }),
        environmentID: t.String({ format: 'uuid', description: 'Your environment ID' }),
        source: t.String({ description: 'The origin of the event, eg. "key" for an event key.' }),
        sourceID: t.Optional(
          t.String({ format: 'uuid', description: 'The ID of the key used to deliver the event' }),
        ),
        receivedAt: t.Date({ description: 'When the event was received by Inngest' }),
        id: t.String({ description: 'The `id` field specified in the event' }),
        name: t.String({ description: 'The `name` field specified in the event' }),
        data: t.Object({}, { description: 'The `data` field specified in the event' }),
        user: t.Optional(
          t.Union([
            t.Object({}, { description: 'The `user` field specified in the event' }),
            t.Null(),
          ]),
        ),
        ts: t.Integer({
          maximum: 9007199254740991,
          description: 'The `ts` field specified in the event',
        }),
        v: t.Optional(
          t.Union([t.String({ description: 'The `v` field specified in the event' }), t.Null()]),
        ),
      },
      {
        title: 'Event',
        description: 'An event and metadata attached to the event returned from an API response',
      },
    ),
  ),
  metadata: t.Object({
    fetchedAt: t.String(),
    cachedUntil: t.Optional(t.Union([t.String(), t.Null()])),
  }),
})

export const ErrorResponseSchema = t.Object({
  error: t.Optional(t.String()),
  data: t.Optional(t.Union([t.Union([t.Object({}), t.String()]), t.Null()])),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const EventResponseSchema = t.Object({
  data: t.Object(
    {
      internal_id: t.String({
        pattern: '^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$',
        description: 'Unique identifier used to represent this event internally and to the API.',
      }),
      accountID: t.String({ format: 'uuid', description: 'Your account ID' }),
      environmentID: t.String({ format: 'uuid', description: 'Your environment ID' }),
      source: t.String({ description: 'The origin of the event, eg. "key" for an event key.' }),
      sourceID: t.Optional(
        t.String({ format: 'uuid', description: 'The ID of the key used to deliver the event' }),
      ),
      receivedAt: t.Date({ description: 'When the event was received by Inngest' }),
      id: t.String({ description: 'The `id` field specified in the event' }),
      name: t.String({ description: 'The `name` field specified in the event' }),
      data: t.Object({}, { description: 'The `data` field specified in the event' }),
      user: t.Optional(
        t.Union([
          t.Object({}, { description: 'The `user` field specified in the event' }),
          t.Null(),
        ]),
      ),
      ts: t.Integer({
        maximum: 9007199254740991,
        description: 'The `ts` field specified in the event',
      }),
      v: t.Optional(
        t.Union([t.String({ description: 'The `v` field specified in the event' }), t.Null()]),
      ),
    },
    {
      title: 'Event',
      description: 'An event and metadata attached to the event returned from an API response',
    },
  ),
  metadata: t.Object({
    fetchedAt: t.String(),
    cachedUntil: t.Optional(t.Union([t.String(), t.Null()])),
  }),
})

export const FunctionRunResponseSchema = t.Object({
  data: t.Object({
    run_id: t.String({ description: 'The ID of the function run' }),
    run_started_at: t.Date({ description: 'When the function run was scheduled' }),
    ended_at: t.Optional(
      t.Union([
        t.String({
          description:
            'If the function has ended, the end time.  A function has ended if the status is not Running.',
        }),
        t.Null(),
      ]),
    ),
    status: t.Readonly(
      t.UnionEnum(['Running', 'Completed', 'Failed', 'Cancelled'], {
        readOnly: true,
        default: undefined,
      }),
    ),
    output: t.Optional(
      t.Union([
        t.Union([
          t.Object(
            {},
            {
              description:
                'Data returned from the function handler. The data structure returned will match what the function returns.',
            },
          ),
          t.Array(t.Unknown(), {
            description:
              'Data returned from the function handler. The data structure returned will match what the function returns.',
          }),
          t.Number({
            description:
              'Data returned from the function handler. The data structure returned will match what the function returns.',
          }),
          t.String({
            description:
              'Data returned from the function handler. The data structure returned will match what the function returns.',
          }),
          t.Boolean({
            description:
              'Data returned from the function handler. The data structure returned will match what the function returns.',
          }),
        ]),
        t.Null(),
      ]),
    ),
    function_id: t.String(),
    function_version: t.Integer({ maximum: 9007199254740991 }),
    environment_id: t.String(),
    event_id: t.Optional(
      t.Union([
        t.String({
          description:
            'The internal ID of the triggering event, if the function was initialized via an event',
        }),
        t.Null(),
      ]),
    ),
    batch_id: t.Optional(
      t.Union([
        t.String({
          description:
            'The ID of the batch, if this function was initialized via a batch of events',
        }),
        t.Null(),
      ]),
    ),
    original_run_id: t.Optional(
      t.Union([
        t.String({ description: 'The run ID of the original run, if this is a replay' }),
        t.Null(),
      ]),
    ),
    cron: t.Optional(
      t.Union([
        t.String({
          description:
            'The cron used to initialize this scheduled function, if the function was initialized via a cron',
        }),
        t.Null(),
      ]),
    ),
  }),
  metadata: t.Object({
    fetchedAt: t.String(),
    cachedUntil: t.Optional(t.Union([t.String(), t.Null()])),
  }),
})

export const FunctionRunListResponseSchema = t.Object({
  data: t.Array(
    t.Object({
      run_id: t.String({ description: 'The ID of the function run' }),
      run_started_at: t.Date({ description: 'When the function run was scheduled' }),
      ended_at: t.Optional(
        t.Union([
          t.String({
            description:
              'If the function has ended, the end time.  A function has ended if the status is not Running.',
          }),
          t.Null(),
        ]),
      ),
      status: t.Readonly(
        t.UnionEnum(['Running', 'Completed', 'Failed', 'Cancelled'], {
          readOnly: true,
          default: undefined,
        }),
      ),
      output: t.Optional(
        t.Union([
          t.Union([
            t.Object(
              {},
              {
                description:
                  'Data returned from the function handler. The data structure returned will match what the function returns.',
              },
            ),
            t.Array(t.Unknown(), {
              description:
                'Data returned from the function handler. The data structure returned will match what the function returns.',
            }),
            t.Number({
              description:
                'Data returned from the function handler. The data structure returned will match what the function returns.',
            }),
            t.String({
              description:
                'Data returned from the function handler. The data structure returned will match what the function returns.',
            }),
            t.Boolean({
              description:
                'Data returned from the function handler. The data structure returned will match what the function returns.',
            }),
          ]),
          t.Null(),
        ]),
      ),
      function_id: t.String(),
      function_version: t.Integer({ maximum: 9007199254740991 }),
      environment_id: t.String(),
      event_id: t.Optional(
        t.Union([
          t.String({
            description:
              'The internal ID of the triggering event, if the function was initialized via an event',
          }),
          t.Null(),
        ]),
      ),
      batch_id: t.Optional(
        t.Union([
          t.String({
            description:
              'The ID of the batch, if this function was initialized via a batch of events',
          }),
          t.Null(),
        ]),
      ),
      original_run_id: t.Optional(
        t.Union([
          t.String({ description: 'The run ID of the original run, if this is a replay' }),
          t.Null(),
        ]),
      ),
      cron: t.Optional(
        t.Union([
          t.String({
            description:
              'The cron used to initialize this scheduled function, if the function was initialized via a cron',
          }),
          t.Null(),
        ]),
      ),
    }),
  ),
  metadata: t.Object({
    fetchedAt: t.String(),
    cachedUntil: t.Optional(t.Union([t.String(), t.Null()])),
  }),
})

export const JobListResponseSchema = t.Object({
  data: t.Array(
    t.Object(
      {
        at: t.Optional(t.Date({ description: 'The time the job is scheduled to run' })),
        position: t.Optional(
          t.Integer({
            minimum: 0,
            maximum: 9007199254740991,
            description: 'The position of the job within the function queue',
          }),
        ),
        attempt: t.Optional(
          t.Integer({
            minimum: 0,
            maximum: 9007199254740991,
            description: 'The attempt number of the job',
          }),
        ),
      },
      { title: 'Job', description: 'A single job returned when listing jobs within a run ID' },
    ),
  ),
  metadata: t.Object({
    fetchedAt: t.String(),
    cachedUntil: t.Optional(t.Union([t.String(), t.Null()])),
  }),
})

export const CancellationListResponseSchema = t.Object({
  data: t.Optional(
    t.Array(
      t.Object(
        {
          id: t.String(),
          environment_id: t.String(),
          function_internal_id: t.String(),
          function_id: t.String(),
          started_before: t.Date(),
          started_after: t.Optional(t.Date()),
          if: t.Optional(t.String()),
        },
        { title: 'Cancellation' },
      ),
    ),
  ),
})

export const WebhookResponseSchema = t.Object({
  data: t.Optional(
    t.Object({
      id: t.Optional(
        t.String({ format: 'uuid', description: 'Unique identifier of the webhook endpoint' }),
      ),
      name: t.Optional(t.String({ description: 'A custom descripter for the webhook endpoint' })),
      url: t.Optional(t.String({ format: 'url', description: 'Unique URL endpoint' })),
      transform: t.Optional(
        t.String({
          description:
            'A JavaScript transform function that accepts the inbound request components and returns an object in the Inngest event payload format.',
        }),
      ),
      created_at: t.Optional(t.Date()),
      updated_at: t.Optional(t.Date()),
    }),
  ),
})
