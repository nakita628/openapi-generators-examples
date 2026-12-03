import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { WebhookSchema } from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/events',
    describeRoute({
      summary: 'List events',
      description: 'Fetches recent events from your environment.',
      operationId: 'ListEvents',
      responses: {
        '200': {
          description: 'The response when listing events.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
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
                        id: Schema.String.annotate({
                          description: 'The `id` field specified in the event',
                        }),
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
                ),
              ),
            },
          },
        },
        '401': {
          description: 'An error from the API',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(Schema.String),
                    data: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  }),
                ),
              ),
            },
          },
        },
      },
      tags: ['Events'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-inngest-env': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/events/:internalID',
    describeRoute({
      summary: 'Get an event',
      tags: ['Events'],
      responses: {
        '200': {
          description: 'The response when fetching an event',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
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
                      id: Schema.String.annotate({
                        description: 'The `id` field specified in the event',
                      }),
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
                    metadata: Schema.Struct({
                      fetchedAt: Schema.String,
                      cachedUntil: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'An error from the API',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(Schema.String),
                    data: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  }),
                ),
              ),
            },
          },
        },
      },
      operationId: 'GetEvent',
      description: 'Retrieve a single event within your environment, given its internal ID',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ internalID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-inngest-env': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/events/:internalID/runs',
    describeRoute({
      summary: 'List event function runs',
      tags: ['Events'],
      responses: {
        '200': {
          description: 'The response when fetching function runs',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.Array(
                      Schema.Struct({
                        run_id: Schema.String.annotate({
                          description: 'The ID of the function run',
                        }),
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
                        status: Schema.Literals([
                          'Running',
                          'Completed',
                          'Failed',
                          'Cancelled',
                        ]).annotate({ readOnly: true }),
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
              ),
            },
          },
        },
        '404': {
          description: 'An error from the API',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(Schema.String),
                    data: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  }),
                ),
              ),
            },
          },
        },
      },
      operationId: 'ListEventRuns',
      description: 'Returns function runs initialized by the given event',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ internalID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-inngest-env': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/runs/:runID',
    describeRoute({
      summary: 'Get a function run',
      tags: ['Function runs'],
      responses: {
        '200': {
          description: 'The response when fetching a function run',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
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
                      status: Schema.Literals([
                        'Running',
                        'Completed',
                        'Failed',
                        'Cancelled',
                      ]).annotate({ readOnly: true }),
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
              ),
            },
          },
        },
        '404': {
          description: 'An error from the API',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(Schema.String),
                    data: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  }),
                ),
              ),
            },
          },
        },
      },
      operationId: 'GetRun',
      description: 'Returns a single function run by its run ID',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ runID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-inngest-env': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/runs/:runID',
    describeRoute({
      summary: 'Cancel a function run',
      operationId: 'CancelRun',
      responses: { '200': { description: 'OK' }, '204': { description: 'No Content' } },
      description:
        'Cancels a running function immediately.  No new steps will run after a function is cancelled.',
      tags: ['Function runs'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ runID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-inngest-env': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/runs/:runID/jobs',
    describeRoute({
      summary: 'Fetch function run jobs',
      responses: {
        '200': {
          description: 'The response when fetching function runs',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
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
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                          ).annotate({
                            description: 'The position of the job within the function queue',
                          }),
                        ),
                        attempt: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                          ).annotate({ description: 'The attempt number of the job' }),
                        ),
                      }).annotate({
                        description: 'A single job returned when listing jobs within a run ID',
                      }),
                    ),
                    metadata: Schema.Struct({
                      fetchedAt: Schema.String,
                      cachedUntil: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
      operationId: 'GetRunJobs',
      description:
        "An endpoint to fetch a subset of the function run's jobs within the function_id queue, in order of earliest to latest. This primarily allows you to see the order of the run's jobs within the function queue.\n\nA single function enqueues all function run jobs wihtin the same queue.  This endpoint fetches a subset of jobs for a given function run.\n\nThis endpoint is rate limited and cached for 5 seconds.",
      tags: ['Function runs'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ runID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-inngest-env': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/signals',
    describeRoute({
      summary: 'Resume signal',
      description: 'Sends data to resume a given signal',
      operationId: 'ResumeSignal',
      responses: {
        '200': {
          description: 'The run ID of the run resumed.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ run_id: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'An error from the API',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(Schema.String),
                    data: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  }),
                ),
              ),
            },
          },
        },
      },
      tags: ['Signals'],
      security: [{ 'your-signing-key': [] }],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-inngest-env': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          signal: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The signal to resume.  This is a unique string, and represents a single run waiting for the signal via `step.waitForSignal`.',
            }),
          ),
          data: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The data to be sent to the waiting function run.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/cancellations',
    describeRoute({
      summary: 'List cancellations',
      tags: ['Cancellations'],
      responses: {
        '200': {
          description: 'The response when listing cancellations',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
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
              ),
            },
          },
        },
      },
      operationId: 'ListCancellations',
      description: 'Returns all cancellations in your environment',
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-inngest-env': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/cancellations',
    describeRoute({
      summary: 'Create a cancellation',
      tags: ['Cancellations'],
      operationId: 'CreateCancellation',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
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
              ),
            },
          },
        },
      },
      description:
        'Creates a bulk cancellation, cancelling all functions in the given time range matching an optional expression',
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-inngest-env': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_id: Schema.String.annotate({
            description:
              'The client ID specified via the SDK for the app, eg: `new Inngest({ id: "this-id" })`',
          }),
          function_id: Schema.String.annotate({
            description: 'The function ID specified in the SDK',
          }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/cancellations/:id',
    describeRoute({
      summary: 'Delete a cancellation',
      tags: ['Cancellations'],
      responses: { '200': { description: 'Cancellation deleted' } },
      operationId: 'DeleteCancellation',
      description:
        'Delete a cancellation, preventing the cancellation from stopping function runs between the given dates with a given expression.',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-inngest-env': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/webhooks',
    describeRoute({
      operationId: 'ListWebhooks',
      summary: 'Get webhooks',
      description: 'Get all webhook endpoints in the given environment.',
      tags: ['Webhooks'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: { $ref: '#/components/responses/Webhook' },
              examples: {
                clerk: {
                  value: {
                    data: [
                      {
                        id: '5e627760-ce58-4068-861e-bcfe5161382e',
                        name: 'Clerk',
                        transform:
                          'function transform(evt) { return { name: `clerk/${evt.type}`, data: evt.data }; }',
                        url: 'https://inn.gs/e/eRqRM2PcvLbQ8mwmnCq7SnjD3mclZrk5WGBpB-AbIkJY0cBZpiceni8ktSDF3WCjarOHOkciliKjrXLoi7fHqw',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/webhooks',
    describeRoute({
      operationId: 'CreateWebhook',
      summary: 'Create webhook',
      description: 'Create a new webhook endpoint with the given configuration.',
      tags: ['Webhooks'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: { $ref: '#/components/responses/Webhook' },
              examples: {
                clerk: {
                  value: {
                    data: {
                      id: '5e627760-ce58-4068-861e-bcfe5161382e',
                      name: 'Clerk',
                      transform:
                        'function transform(evt) { return { name: `clerk/${evt.type}`, data: evt.data }; }',
                      url: 'https://inn.gs/e/eRqRM2PcvLbQ8mwmnCq7SnjD3mclZrk5WGBpB-AbIkJY0cBZpiceni8ktSDF3WCjarOHOkciliKjrXLoi7fHqw',
                    },
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.suspend(() => CreateOrUpdateWebhookRequestBody)),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/webhooks/:id',
    describeRoute({
      operationId: 'GetWebhook',
      summary: 'Get webhook',
      description: "Get a webhook endpoint's configuration",
      tags: ['Webhooks'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: { $ref: '#/components/responses/Webhook' },
              examples: {
                clerk: {
                  value: {
                    data: {
                      id: '5e627760-ce58-4068-861e-bcfe5161382e',
                      name: 'Clerk',
                      transform:
                        'function transform(evt) { return { name: `clerk/${evt.type}`, data: evt.data }; }',
                      url: 'https://inn.gs/e/eRqRM2PcvLbQ8mwmnCq7SnjD3mclZrk5WGBpB-AbIkJY0cBZpiceni8ktSDF3WCjarOHOkciliKjrXLoi7fHqw',
                    },
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/webhooks/:id',
    describeRoute({
      operationId: 'UpdateWebhook',
      summary: 'Update webhook',
      description: "Update a webhook endpoint's configuration",
      tags: ['Webhooks'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: { $ref: '#/components/responses/Webhook' },
              examples: {
                clerk: {
                  value: {
                    data: {
                      id: '5e627760-ce58-4068-861e-bcfe5161382e',
                      name: 'Clerk',
                      transform:
                        'function transform(evt) { return { name: `clerk/${evt.type}`, data: evt.data }; }',
                      url: 'https://inn.gs/e/eRqRM2PcvLbQ8mwmnCq7SnjD3mclZrk5WGBpB-AbIkJY0cBZpiceni8ktSDF3WCjarOHOkciliKjrXLoi7fHqw',
                    },
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(WebhookSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/webhooks/:id',
    describeRoute({
      operationId: 'DeleteWebhook',
      summary: 'Delete webhook',
      description: 'Delete a webhook endpoint',
      tags: ['Webhooks'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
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
              ),
              example: { data: { id: '5e627760-ce58-4068-861e-bcfe5161382e' } },
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
