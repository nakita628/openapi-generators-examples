import { t, type UnwrapSchema } from 'elysia'

export const V1Model = {
  ListEventsQuery: t.Object({
    received_before: t.Optional(t.String()),
    received_after: t.Optional(t.String({ default: '1H ago, as an RFC3339 timestamp' })),
    limit: t.Optional(t.Number({ minimum: 1, maximum: 100 })),
    name: t.Optional(t.String()),
    cursor: t.Optional(t.String()),
  }),
  ListEventsHeaders: t.Object({ 'x-inngest-env': t.Optional(t.String()) }),
  ListEventsResponse200: t.Object({
    data: t.Array(
      t.Object(
        {
          internal_id: t.String({
            pattern: '^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$',
            description:
              'Unique identifier used to represent this event internally and to the API.',
          }),
          accountID: t.String({ format: 'uuid', description: 'Your account ID' }),
          environmentID: t.String({ format: 'uuid', description: 'Your environment ID' }),
          source: t.String({ description: 'The origin of the event, eg. "key" for an event key.' }),
          sourceID: t.Optional(
            t.String({
              format: 'uuid',
              description: 'The ID of the key used to deliver the event',
            }),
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
  }),
  ListEventsResponse401: t.Object({
    error: t.Optional(t.String()),
    data: t.Optional(t.Union([t.Union([t.Object({}), t.String()]), t.Null()])),
    status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  GetEventParams: t.Object({ internalID: t.String() }),
  GetEventHeaders: t.Object({ 'x-inngest-env': t.Optional(t.String()) }),
  GetEventResponse200: t.Object({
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
  }),
  GetEventResponse404: t.Object({
    error: t.Optional(t.String()),
    data: t.Optional(t.Union([t.Union([t.Object({}), t.String()]), t.Null()])),
    status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  ListEventRunsParams: t.Object({ internalID: t.String() }),
  ListEventRunsHeaders: t.Object({ 'x-inngest-env': t.Optional(t.String()) }),
  ListEventRunsResponse200: t.Object({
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
  }),
  ListEventRunsResponse404: t.Object({
    error: t.Optional(t.String()),
    data: t.Optional(t.Union([t.Union([t.Object({}), t.String()]), t.Null()])),
    status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  GetRunParams: t.Object({ runID: t.String() }),
  GetRunHeaders: t.Object({ 'x-inngest-env': t.Optional(t.String()) }),
  GetRunResponse200: t.Object({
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
  }),
  GetRunResponse404: t.Object({
    error: t.Optional(t.String()),
    data: t.Optional(t.Union([t.Union([t.Object({}), t.String()]), t.Null()])),
    status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  CancelRunParams: t.Object({ runID: t.String() }),
  CancelRunHeaders: t.Object({ 'x-inngest-env': t.Optional(t.String()) }),
  GetRunJobsParams: t.Object({ runID: t.String() }),
  GetRunJobsHeaders: t.Object({ 'x-inngest-env': t.Optional(t.String()) }),
  GetRunJobsResponse200: t.Object({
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
  }),
  ResumeSignalHeaders: t.Object({ 'x-inngest-env': t.Optional(t.String()) }),
  ResumeSignalBody: t.Object({
    signal: t.Optional(
      t.String({
        description:
          'The signal to resume.  This is a unique string, and represents a single run waiting for the signal via `step.waitForSignal`.',
      }),
    ),
    data: t.Optional(
      t.Union([
        t.Object({}, { description: 'The data to be sent to the waiting function run.' }),
        t.Array(t.Unknown(), { description: 'The data to be sent to the waiting function run.' }),
        t.Integer({
          maximum: 9007199254740991,
          description: 'The data to be sent to the waiting function run.',
        }),
        t.Number({ description: 'The data to be sent to the waiting function run.' }),
        t.String({ description: 'The data to be sent to the waiting function run.' }),
        t.Boolean({ description: 'The data to be sent to the waiting function run.' }),
      ]),
    ),
  }),
  ResumeSignalResponse200: t.Object({ run_id: t.Optional(t.String()) }),
  ResumeSignalResponse401: t.Object({
    error: t.Optional(t.String()),
    data: t.Optional(t.Union([t.Union([t.Object({}), t.String()]), t.Null()])),
    status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  ListCancellationsHeaders: t.Object({ 'x-inngest-env': t.Optional(t.String()) }),
  ListCancellationsResponse200: t.Object({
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
  }),
  CreateCancellationHeaders: t.Object({ 'x-inngest-env': t.Optional(t.String()) }),
  CreateCancellationBody: t.Object({
    app_id: t.String({
      description:
        'The client ID specified via the SDK for the app, eg: `new Inngest({ id: "this-id" })`',
    }),
    function_id: t.String({ description: 'The function ID specified in the SDK' }),
    started_before: t.Date(),
    started_after: t.Optional(t.Date()),
    if: t.Optional(t.String()),
  }),
  CreateCancellationResponse200: t.Object({
    data: t.Optional(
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
    error: t.Optional(t.String()),
  }),
  DeleteCancellationParams: t.Object({ id: t.String() }),
  DeleteCancellationHeaders: t.Object({ 'x-inngest-env': t.Optional(t.String()) }),
  ListWebhooksResponse200: t.Unknown(),
  CreateWebhookBody: t.Unknown(),
  CreateWebhookResponse200: t.Unknown(),
  GetWebhookParams: t.Object({ id: t.String() }),
  GetWebhookResponse200: t.Unknown(),
  UpdateWebhookParams: t.Object({ id: t.String() }),
  UpdateWebhookResponse200: t.Unknown(),
  DeleteWebhookParams: t.Object({ id: t.String() }),
  DeleteWebhookResponse200: t.Object({
    data: t.Optional(
      t.Object({
        id: t.Optional(
          t.String({ format: 'uuid', description: 'Unique identifier of the webhook endpoint' }),
        ),
      }),
    ),
  }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
