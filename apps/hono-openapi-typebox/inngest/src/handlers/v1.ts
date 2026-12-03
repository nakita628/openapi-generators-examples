import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { WebhookSchema } from '../components'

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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Array(
                      Type.Object(
                        {
                          internal_id: Type.String({
                            description:
                              'Unique identifier used to represent this event internally and to the API.',
                          }),
                          accountID: Type.String({
                            format: 'uuid',
                            description: 'Your account ID',
                          }),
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
                          name: Type.String({
                            description: 'The `name` field specified in the event',
                          }),
                          data: Type.Object(
                            {},
                            { description: 'The `data` field specified in the event' },
                          ),
                          user: Type.Optional(
                            Type.Union([
                              Type.Object(
                                {},
                                { description: 'The `user` field specified in the event' },
                              ),
                              Type.Null(),
                            ]),
                          ),
                          ts: Type.Integer({
                            description: 'The `ts` field specified in the event',
                          }),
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
        },
        '401': {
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
        },
      },
      tags: ['Events'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          received_before: Type.Optional(Type.String()),
          received_after: Type.Optional(
            Type.String({ default: '1H ago, as an RFC3339 timestamp' }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          name: Type.Optional(Type.String()),
          cursor: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-inngest-env': Type.Optional(Type.String()) })),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Object(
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
                        name: Type.String({
                          description: 'The `name` field specified in the event',
                        }),
                        data: Type.Object(
                          {},
                          { description: 'The `data` field specified in the event' },
                        ),
                        user: Type.Optional(
                          Type.Union([
                            Type.Object(
                              {},
                              { description: 'The `user` field specified in the event' },
                            ),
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
        },
        '404': {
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
        },
      },
      operationId: 'GetEvent',
      description: 'Retrieve a single event within your environment, given its internal ID',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ internalID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-inngest-env': Type.Optional(Type.String()) })),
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
        },
        '404': {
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
        },
      },
      operationId: 'ListEventRuns',
      description: 'Returns function runs initialized by the given event',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ internalID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-inngest-env': Type.Optional(Type.String()) })),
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
        },
        '404': {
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
        },
      },
      operationId: 'GetRun',
      description: 'Returns a single function run by its run ID',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ runID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-inngest-env': Type.Optional(Type.String()) })),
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
    validator('param', toStandardSchemaV1(Type.Object({ runID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-inngest-env': Type.Optional(Type.String()) })),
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
                            Type.Integer({
                              minimum: 0,
                              description: 'The attempt number of the job',
                            }),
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
        },
      },
      operationId: 'GetRunJobs',
      description:
        "An endpoint to fetch a subset of the function run's jobs within the function_id queue, in order of earliest to latest. This primarily allows you to see the order of the run's jobs within the function queue.\n\nA single function enqueues all function run jobs wihtin the same queue.  This endpoint fetches a subset of jobs for a given function run.\n\nThis endpoint is rate limited and cached for 5 seconds.",
      tags: ['Function runs'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ runID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-inngest-env': Type.Optional(Type.String()) })),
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
                toStandardSchemaV1(Type.Object({ run_id: Type.Optional(Type.String()) })),
              ),
            },
          },
        },
        '401': {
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
        },
      },
      tags: ['Signals'],
      security: [{ 'your-signing-key': [] }],
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-inngest-env': Type.Optional(Type.String()) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          signal: Type.Optional(
            Type.String({
              description:
                'The signal to resume.  This is a unique string, and represents a single run waiting for the signal via `step.waitForSignal`.',
            }),
          ),
          data: Type.Optional(
            Type.String({ description: 'The data to be sent to the waiting function run.' }),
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
        },
      },
      operationId: 'ListCancellations',
      description: 'Returns all cancellations in your environment',
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-inngest-env': Type.Optional(Type.String()) })),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(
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
                    error: Type.Optional(Type.String()),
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
      toStandardSchemaV1(Type.Object({ 'x-inngest-env': Type.Optional(Type.String()) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          app_id: Type.String({
            description:
              'The client ID specified via the SDK for the app, eg: `new Inngest({ id: "this-id" })`',
          }),
          function_id: Type.String({ description: 'The function ID specified in the SDK' }),
          started_before: Type.String({ format: 'date-time' }),
          started_after: Type.Optional(Type.String({ format: 'date-time' })),
          if: Type.Optional(Type.String()),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-inngest-env': Type.Optional(Type.String()) })),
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
    validator('json', toStandardSchemaV1(CreateOrUpdateWebhookRequestBody)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(WebhookSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
