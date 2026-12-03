import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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
                toStandardSchemaV1(
                  Type.Object({
                    monitors: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.Optional(
                            Type.String({ examples: ['1e6b6c77-2031-42d0-9948-76d7251b2dd1'] }),
                          ),
                          name: Type.Optional(
                            Type.String({ examples: ['Batman & Sherlock Holmes Monitor'] }),
                          ),
                          owner: Type.Optional(Type.String({ examples: ['5852'] })),
                          uid: Type.Optional(
                            Type.String({
                              examples: ['5852-1e6b6c77-2031-42d0-9948-76d7251b2dd1'],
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
                toStandardSchemaV1(
                  Type.Object({
                    monitor: Type.Optional(
                      Type.Object({
                        id: Type.Optional(
                          Type.String({ examples: ['1e6b6dfd-7ba4-4590-9ee1-5948102d7797'] }),
                        ),
                        name: Type.Optional(Type.String({ examples: ['Monitor Name'] })),
                        uid: Type.Optional(
                          Type.String({ examples: ['5852-1e6b6dfd-7ba4-4590-9ee1-5948102d7797'] }),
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
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(
                      Type.Object({
                        details: Type.Optional(
                          Type.Object({
                            param: Type.Optional(Type.String({ examples: ['monitor'] })),
                          }),
                        ),
                        message: Type.Optional(
                          Type.String({ examples: ['Parameter is missing in the request.'] }),
                        ),
                        name: Type.Optional(Type.String({ examples: ['paramMissingError'] })),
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
      toStandardSchemaV1(
        Type.Object({
          monitor: Type.Optional(
            Type.Object({
              collection: Type.Optional(
                Type.String({ examples: ['5852-8d05dd85-222c-1452-553b-e76a531b71ed'] }),
              ),
              environment: Type.Optional(
                Type.String({ examples: ['5852-8a4c21ea-2a36-40d1-a82d-d717fac9d6ef'] }),
              ),
              name: Type.Optional(Type.String({ examples: ['This is a Monitor Name'] })),
              schedule: Type.Optional(
                Type.Object({
                  cron: Type.Optional(Type.String({ examples: ['0 0 * * *'] })),
                  timezone: Type.Optional(Type.String({ examples: ['Asia/Kolkata'] })),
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
                toStandardSchemaV1(
                  Type.Object({
                    monitor: Type.Optional(
                      Type.Object({
                        collectionUid: Type.Optional(
                          Type.String({ examples: ['5852-8d05dd85-222c-1452-553b-e76a531b71ed'] }),
                        ),
                        distribution: Type.Optional(Type.Array(Type.Any())),
                        environmentUid: Type.Optional(
                          Type.String({ examples: ['5851-8d05dd85-222c-1452-553b-e76a531b71ed'] }),
                        ),
                        id: Type.Optional(
                          Type.String({ examples: ['1e6b6cc1-c760-48e0-968f-4bfaeeae9af1'] }),
                        ),
                        lastRun: Type.Optional(
                          Type.Object({
                            finishedAt: Type.Optional(
                              Type.String({ examples: ['2020-03-25T15:45:31.340Z'] }),
                            ),
                            startedAt: Type.Optional(
                              Type.String({ examples: ['2020-03-25T15:45:29.218Z'] }),
                            ),
                            stats: Type.Optional(
                              Type.Object({
                                assertions: Type.Optional(
                                  Type.Object({
                                    failed: Type.Optional(Type.Number({ examples: [1] })),
                                    total: Type.Optional(Type.Number({ examples: [8] })),
                                  }),
                                ),
                                requests: Type.Optional(
                                  Type.Object({
                                    total: Type.Optional(Type.Number({ examples: [4] })),
                                  }),
                                ),
                              }),
                            ),
                            status: Type.Optional(Type.String({ examples: ['failed'] })),
                          }),
                        ),
                        name: Type.Optional(Type.String({ examples: ['Postman Echo Monitor'] })),
                        notifications: Type.Optional(
                          Type.Object({
                            onError: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  email: Type.Optional(
                                    Type.String({ examples: ['john.appleseed@example.com'] }),
                                  ),
                                }),
                              ),
                            ),
                            onFailure: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  email: Type.Optional(
                                    Type.String({ examples: ['john.appleseed@example.com'] }),
                                  ),
                                }),
                              ),
                            ),
                          }),
                        ),
                        options: Type.Optional(
                          Type.Object({
                            followRedirects: Type.Optional(Type.Boolean({ examples: [true] })),
                            requestDelay: Type.Optional(Type.Number({ examples: [0] })),
                            requestTimeout: Type.Optional(Type.Number({ examples: [3000] })),
                            strictSSL: Type.Optional(Type.Boolean({ examples: [true] })),
                          }),
                        ),
                        owner: Type.Optional(Type.String({ examples: ['5852'] })),
                        schedule: Type.Optional(
                          Type.Object({
                            cron: Type.Optional(Type.String({ examples: ['0 0 * * * *'] })),
                            nextRun: Type.Optional(
                              Type.String({ examples: ['2016-11-30T09:30:00.000Z'] }),
                            ),
                            timezone: Type.Optional(Type.String({ examples: ['Asia/Calcutta'] })),
                          }),
                        ),
                        uid: Type.Optional(
                          Type.String({ examples: ['5852-1e6b6cc1-c760-48e0-968f-4bfaeeae9af1'] }),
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
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(
                      Type.Object({
                        message: Type.Optional(
                          Type.String({ examples: ['The specified monitor does not exist.'] }),
                        ),
                        name: Type.Optional(Type.String({ examples: ['instanceNotFoundError'] })),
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
    validator('param', toStandardSchemaV1(Type.Object({ monitor_uid: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    monitor: Type.Optional(
                      Type.Object({
                        id: Type.Optional(
                          Type.String({ examples: ['1e6b6e2a-c2ad-4090-b750-0df4e6624352'] }),
                        ),
                        name: Type.Optional(Type.String({ examples: ['Updated Monitor Name'] })),
                        uid: Type.Optional(
                          Type.String({ examples: ['5852-1e6b6e2a-c2ad-4090-b750-0df4e6624352'] }),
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
    validator('param', toStandardSchemaV1(Type.Object({ monitor_uid: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          monitor: Type.Optional(
            Type.Object({
              name: Type.Optional(Type.String({ examples: ['Updated Monitor Name'] })),
              schedule: Type.Optional(
                Type.Object({
                  cron: Type.Optional(Type.String({ examples: ['*/5 * * * *'] })),
                  timezone: Type.Optional(Type.String({ examples: ['America/Chicago'] })),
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
                toStandardSchemaV1(
                  Type.Object({
                    monitor: Type.Optional(
                      Type.Object({
                        id: Type.Optional(
                          Type.String({ examples: ['1e6b8957-35f9-42a0-8d2f-f03d7085b3d2'] }),
                        ),
                        uid: Type.Optional(
                          Type.String({ examples: ['5852-1e6b8957-35f9-42a0-8d2f-f03d7085b3d2'] }),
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
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(
                      Type.Object({
                        message: Type.Optional(
                          Type.String({ examples: ['The specified monitor does not exist.'] }),
                        ),
                        name: Type.Optional(Type.String({ examples: ['instanceNotFoundError'] })),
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
    validator('param', toStandardSchemaV1(Type.Object({ monitor_uid: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    run: Type.Optional(
                      Type.Object({
                        executions: Type.Optional(
                          Type.Array(
                            Type.Object({
                              id: Type.Optional(Type.Number({ examples: [1] })),
                              item: Type.Optional(
                                Type.Object({
                                  id: Type.Optional(
                                    Type.String({
                                      examples: ['b5e8d7dd-909c-4ba7-aef4-8609bc50b586'],
                                    }),
                                  ),
                                  name: Type.Optional(
                                    Type.String({ examples: ['Sample POST Request'] }),
                                  ),
                                }),
                              ),
                              request: Type.Optional(
                                Type.Object({
                                  body: Type.Optional(
                                    Type.Object({
                                      contentLength: Type.Optional(Type.Number({ examples: [18] })),
                                      mode: Type.Optional(Type.String({ examples: ['raw'] })),
                                    }),
                                  ),
                                  headers: Type.Optional(
                                    Type.Object({
                                      accept: Type.Optional(Type.String({ examples: ['*/*'] })),
                                      'accept-encoding': Type.Optional(
                                        Type.String({ examples: ['gzip, deflate'] }),
                                      ),
                                      'content-length': Type.Optional(
                                        Type.Number({ examples: [18] }),
                                      ),
                                      'content-type': Type.Optional(
                                        Type.String({ examples: ['application/json'] }),
                                      ),
                                    }),
                                  ),
                                  method: Type.Optional(Type.String({ examples: ['POST'] })),
                                  timestamp: Type.Optional(
                                    Type.String({ examples: ['2016-12-04T14:30:26.025Z'] }),
                                  ),
                                  url: Type.Optional(
                                    Type.String({ examples: ['echo.getpostman.com/post'] }),
                                  ),
                                }),
                              ),
                              response: Type.Optional(
                                Type.Object({
                                  body: Type.Optional(
                                    Type.Object({
                                      contentLength: Type.Optional(
                                        Type.Number({ examples: [298] }),
                                      ),
                                    }),
                                  ),
                                  code: Type.Optional(Type.Number({ examples: [200] })),
                                  headers: Type.Optional(
                                    Type.Object({
                                      connection: Type.Optional(
                                        Type.String({ examples: ['keep-alive'] }),
                                      ),
                                      'content-encoding': Type.Optional(
                                        Type.String({ examples: ['gzip'] }),
                                      ),
                                      'content-type': Type.Optional(
                                        Type.String({ examples: ['application/json'] }),
                                      ),
                                      date: Type.Optional(
                                        Type.String({
                                          examples: ['Sun, 04 Dec 2016 14:30:26 GMT'],
                                        }),
                                      ),
                                      'transfer-encoding': Type.Optional(
                                        Type.String({ examples: ['chunked'] }),
                                      ),
                                    }),
                                  ),
                                  responseSize: Type.Optional(Type.Number({ examples: [298] })),
                                  responseTime: Type.Optional(Type.Number({ examples: [26] })),
                                }),
                              ),
                            }),
                          ),
                        ),
                        failures: Type.Optional(
                          Type.Array(
                            Type.Object({
                              assertion: Type.Optional(
                                Type.Object({
                                  'Status code is 400': Type.Optional(
                                    Type.Boolean({ examples: [false] }),
                                  ),
                                }),
                              ),
                              executionId: Type.Optional(Type.Number({ examples: [2] })),
                              message: Type.Optional(
                                Type.String({
                                  examples: ["Expected 'Status code is 400' to be truthy"],
                                }),
                              ),
                              name: Type.Optional(Type.String({ examples: ['AssertionError'] })),
                            }),
                          ),
                        ),
                        info: Type.Optional(
                          Type.Object({
                            collectionUid: Type.Optional(
                              Type.String({
                                examples: ['5852-1d3daef4-2037-4584-ab86-bafd8c8f8a55'],
                              }),
                            ),
                            finishedAt: Type.Optional(
                              Type.String({ examples: ['2016-12-04T14:30:26.000Z'] }),
                            ),
                            jobId: Type.Optional(
                              Type.String({ examples: ['1e6ba2e3-1aaf-4c10-bd5f-905943284b2a'] }),
                            ),
                            monitorId: Type.Optional(
                              Type.String({ examples: ['1e6b8970-fd13-4480-b011-b3b3e3cd271d'] }),
                            ),
                            name: Type.Optional(
                              Type.String({ examples: ['Sample Collection monitor 1 #56'] }),
                            ),
                            startedAt: Type.Optional(
                              Type.String({ examples: ['2016-12-04T14:30:25.000Z'] }),
                            ),
                            status: Type.Optional(Type.String({ examples: ['failed'] })),
                          }),
                        ),
                        stats: Type.Optional(
                          Type.Object({
                            assertions: Type.Optional(
                              Type.Object({
                                failed: Type.Optional(Type.Number({ examples: [1] })),
                                total: Type.Optional(Type.Number({ examples: [1] })),
                              }),
                            ),
                            requests: Type.Optional(
                              Type.Object({
                                failed: Type.Optional(Type.Number({ examples: [1] })),
                                total: Type.Optional(Type.Number({ examples: [3] })),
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
    validator('param', toStandardSchemaV1(Type.Object({ monitor_uid: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
