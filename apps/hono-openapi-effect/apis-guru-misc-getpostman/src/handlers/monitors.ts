import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const monitorsHandler = new Hono()
  .get(
    '/monitors',
    describeRoute({
      description:
        'The `/monitors` endpoint returns a list of all [monitors](https://monitor.getpostman.com/) that are accessible by you.\n\nThe response contains an array of monitors information containing the `name`, `id`, `owner` and `uid` of each monitor.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'allMonitors',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful Response': {
                  value: {
                    monitors: [
                      {
                        id: '1e6b6c77-2031-42d0-9948-76d7251b2dd1',
                        name: 'Batman & Sherlock Holmes Monitor',
                        owner: '5852',
                        uid: '5852-1e6b6c77-2031-42d0-9948-76d7251b2dd1',
                      },
                      {
                        id: '1e6b6cb7-f13d-4000-acb7-0695757174a8',
                        name: 'Team Level Monitor',
                        owner: '5886',
                        uid: '5886-1e6b6cb7-f13d-4000-acb7-0695757174a8',
                      },
                      {
                        id: '1e6b6cc1-c760-48e0-968f-4bfaeeae9af1',
                        name: 'Postman Echo Monitor',
                        owner: '5852',
                        uid: '5852-1e6b6cc1-c760-48e0-968f-4bfaeeae9af1',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    monitors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: ['1e6b6c77-2031-42d0-9948-76d7251b2dd1'],
                            }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: ['Batman & Sherlock Holmes Monitor'],
                            }),
                          ),
                          owner: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['5852'] }),
                          ),
                          uid: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: ['5852-1e6b6c77-2031-42d0-9948-76d7251b2dd1'],
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Successful Response',
        },
      },
      summary: 'All Monitors',
      tags: ['Monitors'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/monitors',
    describeRoute({
      description:
        'This endpoint allows you to create a monitor.\n\nSome sample `cron` values are:\n\n| Frequency                  | Cron Pattern   |\n|-----------------------|----------------|\n| Every 5 minutes       | `*/5 * * * *`  |\n| Every 30 minutes     | `*/30 * * * *` |\n| Every Hour         | `0 */1 * * *`  |\n| Every 6 Hours      | `0 */6 * * *`  |\n| Every day at 5pm    | `0 17 * * *`   |\n| Every Monday at 12pm  | `0 12 * * MON` |\n| Every weekday (Monday - Friday) at 6am | `0 6 * * MON-FRI` |\n\nNote: Currently, you can only create monitors at some limited schedules. You can head to [Postman Monitors](https://monitor.getpostman.com) to see the allowed schedules. \n\nFor more information about the format of the `timezone` value, check this [list of time zones.](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones)\n\nYou can also specify the context of a workspace to create a monitor in directly by passing the `workspace` as a query param.\n\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'createMonitor',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Create Monitor in a Workspace': {
                  value: {
                    monitor: {
                      id: '1e6b6dfd-7ba4-4590-9ee1-5948102d7797',
                      name: 'Monitor Name',
                      uid: '5852-1e6b6dfd-7ba4-4590-9ee1-5948102d7797',
                    },
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    monitor: Schema.optionalKey(
                      Schema.Struct({
                        id: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['1e6b6dfd-7ba4-4590-9ee1-5948102d7797'],
                          }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['Monitor Name'] }),
                        ),
                        uid: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['5852-1e6b6dfd-7ba4-4590-9ee1-5948102d7797'],
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Create Monitor in a Workspace',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                'Parameter Missing': {
                  value: {
                    error: {
                      details: { param: 'monitor' },
                      message: 'Parameter is missing in the request.',
                      name: 'paramMissingError',
                    },
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.Struct({
                        details: Schema.optionalKey(
                          Schema.Struct({
                            param: Schema.optionalKey(
                              Schema.String.annotate({ jsonSchemaExamples: ['monitor'] }),
                            ),
                          }),
                        ),
                        message: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['Parameter is missing in the request.'],
                          }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['paramMissingError'] }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Parameter Missing',
        },
      },
      summary: 'Create Monitor',
      tags: ['Monitors'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          monitor: Schema.optionalKey(
            Schema.Struct({
              collection: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['5852-8d05dd85-222c-1452-553b-e76a531b71ed'],
                }),
              ),
              environment: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['5852-8a4c21ea-2a36-40d1-a82d-d717fac9d6ef'],
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['This is a Monitor Name'] }),
              ),
              schedule: Schema.optionalKey(
                Schema.Struct({
                  cron: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['0 0 * * *'] }),
                  ),
                  timezone: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Asia/Kolkata'] }),
                  ),
                }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/monitors/:monitor_uid',
    describeRoute({
      description:
        'This endpoint fetches you basic information about the monitor using its `uid`.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'singleMonitor',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful Response': {
                  value: {
                    monitor: {
                      collectionUid: '5852-8d05dd85-222c-1452-553b-e76a531b71ed',
                      distribution: [],
                      environmentUid: '5851-8d05dd85-222c-1452-553b-e76a531b71ed',
                      id: '1e6b6cc1-c760-48e0-968f-4bfaeeae9af1',
                      lastRun: {
                        finishedAt: '2020-03-25T15:45:31.340Z',
                        startedAt: '2020-03-25T15:45:29.218Z',
                        stats: { assertions: { failed: 1, total: 8 }, requests: { total: 4 } },
                        status: 'failed',
                      },
                      name: 'Postman Echo Monitor',
                      notifications: {
                        onError: [{ email: 'john.appleseed@example.com' }],
                        onFailure: [{ email: 'john.appleseed@example.com' }],
                      },
                      options: {
                        followRedirects: true,
                        requestDelay: 0,
                        requestTimeout: 3000,
                        strictSSL: true,
                      },
                      owner: '5852',
                      schedule: {
                        cron: '0 0 * * * *',
                        nextRun: '2016-11-30T09:30:00.000Z',
                        timezone: 'Asia/Calcutta',
                      },
                      uid: '5852-1e6b6cc1-c760-48e0-968f-4bfaeeae9af1',
                    },
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    monitor: Schema.optionalKey(
                      Schema.Struct({
                        collectionUid: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['5852-8d05dd85-222c-1452-553b-e76a531b71ed'],
                          }),
                        ),
                        distribution: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                        environmentUid: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['5851-8d05dd85-222c-1452-553b-e76a531b71ed'],
                          }),
                        ),
                        id: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['1e6b6cc1-c760-48e0-968f-4bfaeeae9af1'],
                          }),
                        ),
                        lastRun: Schema.optionalKey(
                          Schema.Struct({
                            finishedAt: Schema.optionalKey(
                              Schema.String.annotate({
                                jsonSchemaExamples: ['2020-03-25T15:45:31.340Z'],
                              }),
                            ),
                            startedAt: Schema.optionalKey(
                              Schema.String.annotate({
                                jsonSchemaExamples: ['2020-03-25T15:45:29.218Z'],
                              }),
                            ),
                            stats: Schema.optionalKey(
                              Schema.Struct({
                                assertions: Schema.optionalKey(
                                  Schema.Struct({
                                    failed: Schema.optionalKey(
                                      Schema.Number.annotate({ jsonSchemaExamples: [1] }),
                                    ),
                                    total: Schema.optionalKey(
                                      Schema.Number.annotate({ jsonSchemaExamples: [8] }),
                                    ),
                                  }),
                                ),
                                requests: Schema.optionalKey(
                                  Schema.Struct({
                                    total: Schema.optionalKey(
                                      Schema.Number.annotate({ jsonSchemaExamples: [4] }),
                                    ),
                                  }),
                                ),
                              }),
                            ),
                            status: Schema.optionalKey(
                              Schema.String.annotate({ jsonSchemaExamples: ['failed'] }),
                            ),
                          }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['Postman Echo Monitor'] }),
                        ),
                        notifications: Schema.optionalKey(
                          Schema.Struct({
                            onError: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  email: Schema.optionalKey(
                                    Schema.String.annotate({
                                      jsonSchemaExamples: ['john.appleseed@example.com'],
                                    }),
                                  ),
                                }),
                              ),
                            ),
                            onFailure: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  email: Schema.optionalKey(
                                    Schema.String.annotate({
                                      jsonSchemaExamples: ['john.appleseed@example.com'],
                                    }),
                                  ),
                                }),
                              ),
                            ),
                          }),
                        ),
                        options: Schema.optionalKey(
                          Schema.Struct({
                            followRedirects: Schema.optionalKey(
                              Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                            ),
                            requestDelay: Schema.optionalKey(
                              Schema.Number.annotate({ jsonSchemaExamples: [0] }),
                            ),
                            requestTimeout: Schema.optionalKey(
                              Schema.Number.annotate({ jsonSchemaExamples: [3000] }),
                            ),
                            strictSSL: Schema.optionalKey(
                              Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                            ),
                          }),
                        ),
                        owner: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['5852'] }),
                        ),
                        schedule: Schema.optionalKey(
                          Schema.Struct({
                            cron: Schema.optionalKey(
                              Schema.String.annotate({ jsonSchemaExamples: ['0 0 * * * *'] }),
                            ),
                            nextRun: Schema.optionalKey(
                              Schema.String.annotate({
                                jsonSchemaExamples: ['2016-11-30T09:30:00.000Z'],
                              }),
                            ),
                            timezone: Schema.optionalKey(
                              Schema.String.annotate({ jsonSchemaExamples: ['Asia/Calcutta'] }),
                            ),
                          }),
                        ),
                        uid: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['5852-1e6b6cc1-c760-48e0-968f-4bfaeeae9af1'],
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Successful Response',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                'Monitor Not Found': {
                  value: {
                    error: {
                      message: 'The specified monitor does not exist.',
                      name: 'instanceNotFoundError',
                    },
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.Struct({
                        message: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['The specified monitor does not exist.'],
                          }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['instanceNotFoundError'] }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Monitor Not Found',
        },
      },
      summary: 'Single Monitor',
      tags: ['Monitors'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ monitor_uid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/monitors/:monitor_uid',
    describeRoute({
      description:
        'This endpoint allows you to update a monitor using its `uid`. Only the monitor name and its schedule can be updated.\n\nSome example `cron` values are:\n\n| Frequency                  | Cron Pattern   |\n|-----------------------|----------------|\n| Every 5 minutes       | `*/5 * * * *`  |\n| Every 30 minutes     | `*/30 * * * *` |\n| Every Hour         | `0 */1 * * *`  |\n| Every 6 Hours      | `0 */6 * * *`  |\n| Every day at 5pm    | `0 17 * * *`   |\n| Every Monday at 12pm  | `0 12 * * MON` |\n| Every weekday (Monday - Friday) at 6am | `0 6 * * MON-FRI` |\n\nNote: Currently, you can only create monitors at some limited schedules. You can head to [Postman Monitors](https://monitor.getpostman.com) to see the allowed schedules. \n\nFor more information about the format of the `timezone` value, check this [list of time zones.](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones)\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'updateMonitor',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Monitor Updated': {
                  value: {
                    monitor: {
                      id: '1e6b6e2a-c2ad-4090-b750-0df4e6624352',
                      name: 'Updated Monitor Name',
                      uid: '5852-1e6b6e2a-c2ad-4090-b750-0df4e6624352',
                    },
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    monitor: Schema.optionalKey(
                      Schema.Struct({
                        id: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['1e6b6e2a-c2ad-4090-b750-0df4e6624352'],
                          }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['Updated Monitor Name'] }),
                        ),
                        uid: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['5852-1e6b6e2a-c2ad-4090-b750-0df4e6624352'],
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Monitor Updated',
        },
      },
      summary: 'Update Monitor',
      tags: ['Monitors'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ monitor_uid: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          monitor: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Updated Monitor Name'] }),
              ),
              schedule: Schema.optionalKey(
                Schema.Struct({
                  cron: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['*/5 * * * *'] }),
                  ),
                  timezone: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['America/Chicago'] }),
                  ),
                }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/monitors/:monitor_uid',
    describeRoute({
      description:
        'This endpoint can be used to delete an existing monitor using its `uid`.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'deleteMonitor',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Monitor Deleted': {
                  value: {
                    monitor: {
                      id: '1e6b8957-35f9-42a0-8d2f-f03d7085b3d2',
                      uid: '5852-1e6b8957-35f9-42a0-8d2f-f03d7085b3d2',
                    },
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    monitor: Schema.optionalKey(
                      Schema.Struct({
                        id: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['1e6b8957-35f9-42a0-8d2f-f03d7085b3d2'],
                          }),
                        ),
                        uid: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['5852-1e6b8957-35f9-42a0-8d2f-f03d7085b3d2'],
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Monitor Deleted',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                'Monitor Not Found': {
                  value: {
                    error: {
                      message: 'The specified monitor does not exist.',
                      name: 'instanceNotFoundError',
                    },
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.Struct({
                        message: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['The specified monitor does not exist.'],
                          }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['instanceNotFoundError'] }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Monitor Not Found',
        },
      },
      summary: 'Delete Monitor',
      tags: ['Monitors'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ monitor_uid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/monitors/:monitor_uid/run',
    describeRoute({
      description:
        'This endpoint will run the monitor instantly and wait for the monitor to run completely. It responds with the run results.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'runAMonitor',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Monitor Run with Errors': {
                  value: {
                    run: {
                      executions: [
                        {
                          id: 1,
                          item: {
                            id: 'b5e8d7dd-909c-4ba7-aef4-8609bc50b586',
                            name: 'Sample POST Request',
                          },
                          request: {
                            body: { contentLength: 18, mode: 'raw' },
                            headers: {
                              accept: '*/*',
                              'accept-encoding': 'gzip, deflate',
                              'content-length': 18,
                              'content-type': 'application/json',
                            },
                            method: 'POST',
                            timestamp: '2016-12-04T14:30:26.025Z',
                            url: 'echo.getpostman.com/post',
                          },
                          response: {
                            body: { contentLength: 298 },
                            code: 200,
                            headers: {
                              connection: 'keep-alive',
                              'content-encoding': 'gzip',
                              'content-type': 'application/json',
                              date: 'Sun, 04 Dec 2016 14:30:26 GMT',
                              'transfer-encoding': 'chunked',
                            },
                            responseSize: 298,
                            responseTime: 26,
                          },
                        },
                        {
                          assertions: { 'Status code is 400': false },
                          id: 2,
                          item: {
                            id: 'f790d046-755d-44f5-a416-b825e18dfd9d',
                            name: 'Sample GET Request',
                          },
                          request: {
                            body: { contentLength: 0, mode: 'formdata' },
                            headers: { accept: '*/*', 'accept-encoding': 'gzip, deflate' },
                            method: 'GET',
                            timestamp: '2016-12-04T14:30:26.093Z',
                            url: 'echo.getpostman.com/get',
                          },
                          response: {
                            body: { contentLength: 280 },
                            code: 200,
                            headers: {
                              connection: 'keep-alive',
                              'content-encoding': 'gzip',
                              'content-type': 'application/json',
                              date: 'Sun, 04 Dec 2016 14:30:26 GMT',
                              'transfer-encoding': 'chunked',
                            },
                            responseSize: 280,
                            responseTime: 46,
                          },
                        },
                        {
                          id: 3,
                          item: {
                            id: '336e6e17-6d3e-4b8f-a48f-b7e75cf13afb',
                            name: 'This is the second request',
                          },
                          request: {
                            body: { contentLength: 0, mode: 'formdata' },
                            headers: {
                              accept: '*/*',
                              'accept-encoding': 'gzip, deflate',
                              'content-length': 18,
                            },
                            method: 'POST',
                            timestamp: '2016-12-04T14:30:26.477Z',
                            url: 'echo.getpostman.com/post',
                          },
                          response: {
                            body: { contentLength: 345 },
                            code: 200,
                            headers: {
                              connection: 'keep-alive',
                              'content-encoding': 'gzip',
                              'content-type': 'application/json',
                              date: 'Sun, 04 Dec 2016 14:30:26 GMT',
                              'transfer-encoding': 'chunked',
                            },
                            responseSize: 345,
                            responseTime: 9,
                          },
                        },
                      ],
                      failures: [
                        {
                          assertion: { 'Status code is 400': false },
                          executionId: 2,
                          message: "Expected 'Status code is 400' to be truthy",
                          name: 'AssertionError',
                        },
                      ],
                      info: {
                        collectionUid: '5852-1d3daef4-2037-4584-ab86-bafd8c8f8a55',
                        finishedAt: '2016-12-04T14:30:26.000Z',
                        jobId: '1e6ba2e3-1aaf-4c10-bd5f-905943284b2a',
                        monitorId: '1e6b8970-fd13-4480-b011-b3b3e3cd271d',
                        name: 'Sample Collection monitor 1 #56',
                        startedAt: '2016-12-04T14:30:25.000Z',
                        status: 'failed',
                      },
                      stats: {
                        assertions: { failed: 1, total: 1 },
                        requests: { failed: 1, total: 3 },
                      },
                    },
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    run: Schema.optionalKey(
                      Schema.Struct({
                        executions: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              id: Schema.optionalKey(
                                Schema.Number.annotate({ jsonSchemaExamples: [1] }),
                              ),
                              item: Schema.optionalKey(
                                Schema.Struct({
                                  id: Schema.optionalKey(
                                    Schema.String.annotate({
                                      jsonSchemaExamples: ['b5e8d7dd-909c-4ba7-aef4-8609bc50b586'],
                                    }),
                                  ),
                                  name: Schema.optionalKey(
                                    Schema.String.annotate({
                                      jsonSchemaExamples: ['Sample POST Request'],
                                    }),
                                  ),
                                }),
                              ),
                              request: Schema.optionalKey(
                                Schema.Struct({
                                  body: Schema.optionalKey(
                                    Schema.Struct({
                                      contentLength: Schema.optionalKey(
                                        Schema.Number.annotate({ jsonSchemaExamples: [18] }),
                                      ),
                                      mode: Schema.optionalKey(
                                        Schema.String.annotate({ jsonSchemaExamples: ['raw'] }),
                                      ),
                                    }),
                                  ),
                                  headers: Schema.optionalKey(
                                    Schema.Struct({
                                      accept: Schema.optionalKey(
                                        Schema.String.annotate({ jsonSchemaExamples: ['*/*'] }),
                                      ),
                                      'accept-encoding': Schema.optionalKey(
                                        Schema.String.annotate({
                                          jsonSchemaExamples: ['gzip, deflate'],
                                        }),
                                      ),
                                      'content-length': Schema.optionalKey(
                                        Schema.Number.annotate({ jsonSchemaExamples: [18] }),
                                      ),
                                      'content-type': Schema.optionalKey(
                                        Schema.String.annotate({
                                          jsonSchemaExamples: ['application/json'],
                                        }),
                                      ),
                                    }),
                                  ),
                                  method: Schema.optionalKey(
                                    Schema.String.annotate({ jsonSchemaExamples: ['POST'] }),
                                  ),
                                  timestamp: Schema.optionalKey(
                                    Schema.String.annotate({
                                      jsonSchemaExamples: ['2016-12-04T14:30:26.025Z'],
                                    }),
                                  ),
                                  url: Schema.optionalKey(
                                    Schema.String.annotate({
                                      jsonSchemaExamples: ['echo.getpostman.com/post'],
                                    }),
                                  ),
                                }),
                              ),
                              response: Schema.optionalKey(
                                Schema.Struct({
                                  body: Schema.optionalKey(
                                    Schema.Struct({
                                      contentLength: Schema.optionalKey(
                                        Schema.Number.annotate({ jsonSchemaExamples: [298] }),
                                      ),
                                    }),
                                  ),
                                  code: Schema.optionalKey(
                                    Schema.Number.annotate({ jsonSchemaExamples: [200] }),
                                  ),
                                  headers: Schema.optionalKey(
                                    Schema.Struct({
                                      connection: Schema.optionalKey(
                                        Schema.String.annotate({
                                          jsonSchemaExamples: ['keep-alive'],
                                        }),
                                      ),
                                      'content-encoding': Schema.optionalKey(
                                        Schema.String.annotate({ jsonSchemaExamples: ['gzip'] }),
                                      ),
                                      'content-type': Schema.optionalKey(
                                        Schema.String.annotate({
                                          jsonSchemaExamples: ['application/json'],
                                        }),
                                      ),
                                      date: Schema.optionalKey(
                                        Schema.String.annotate({
                                          jsonSchemaExamples: ['Sun, 04 Dec 2016 14:30:26 GMT'],
                                        }),
                                      ),
                                      'transfer-encoding': Schema.optionalKey(
                                        Schema.String.annotate({ jsonSchemaExamples: ['chunked'] }),
                                      ),
                                    }),
                                  ),
                                  responseSize: Schema.optionalKey(
                                    Schema.Number.annotate({ jsonSchemaExamples: [298] }),
                                  ),
                                  responseTime: Schema.optionalKey(
                                    Schema.Number.annotate({ jsonSchemaExamples: [26] }),
                                  ),
                                }),
                              ),
                            }),
                          ),
                        ),
                        failures: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              assertion: Schema.optionalKey(
                                Schema.Struct({
                                  'Status code is 400': Schema.optionalKey(
                                    Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                                  ),
                                }),
                              ),
                              executionId: Schema.optionalKey(
                                Schema.Number.annotate({ jsonSchemaExamples: [2] }),
                              ),
                              message: Schema.optionalKey(
                                Schema.String.annotate({
                                  jsonSchemaExamples: [
                                    "Expected 'Status code is 400' to be truthy",
                                  ],
                                }),
                              ),
                              name: Schema.optionalKey(
                                Schema.String.annotate({ jsonSchemaExamples: ['AssertionError'] }),
                              ),
                            }),
                          ),
                        ),
                        info: Schema.optionalKey(
                          Schema.Struct({
                            collectionUid: Schema.optionalKey(
                              Schema.String.annotate({
                                jsonSchemaExamples: ['5852-1d3daef4-2037-4584-ab86-bafd8c8f8a55'],
                              }),
                            ),
                            finishedAt: Schema.optionalKey(
                              Schema.String.annotate({
                                jsonSchemaExamples: ['2016-12-04T14:30:26.000Z'],
                              }),
                            ),
                            jobId: Schema.optionalKey(
                              Schema.String.annotate({
                                jsonSchemaExamples: ['1e6ba2e3-1aaf-4c10-bd5f-905943284b2a'],
                              }),
                            ),
                            monitorId: Schema.optionalKey(
                              Schema.String.annotate({
                                jsonSchemaExamples: ['1e6b8970-fd13-4480-b011-b3b3e3cd271d'],
                              }),
                            ),
                            name: Schema.optionalKey(
                              Schema.String.annotate({
                                jsonSchemaExamples: ['Sample Collection monitor 1 #56'],
                              }),
                            ),
                            startedAt: Schema.optionalKey(
                              Schema.String.annotate({
                                jsonSchemaExamples: ['2016-12-04T14:30:25.000Z'],
                              }),
                            ),
                            status: Schema.optionalKey(
                              Schema.String.annotate({ jsonSchemaExamples: ['failed'] }),
                            ),
                          }),
                        ),
                        stats: Schema.optionalKey(
                          Schema.Struct({
                            assertions: Schema.optionalKey(
                              Schema.Struct({
                                failed: Schema.optionalKey(
                                  Schema.Number.annotate({ jsonSchemaExamples: [1] }),
                                ),
                                total: Schema.optionalKey(
                                  Schema.Number.annotate({ jsonSchemaExamples: [1] }),
                                ),
                              }),
                            ),
                            requests: Schema.optionalKey(
                              Schema.Struct({
                                failed: Schema.optionalKey(
                                  Schema.Number.annotate({ jsonSchemaExamples: [1] }),
                                ),
                                total: Schema.optionalKey(
                                  Schema.Number.annotate({ jsonSchemaExamples: [3] }),
                                ),
                              }),
                            ),
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Monitor Run with Errors',
        },
      },
      summary: 'Run a Monitor',
      tags: ['Monitors'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ monitor_uid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
