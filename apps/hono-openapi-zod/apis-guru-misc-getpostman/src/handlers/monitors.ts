import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.object({
                  monitors: z
                    .array(
                      z.object({
                        id: z
                          .string()
                          .meta({ examples: ['1e6b6c77-2031-42d0-9948-76d7251b2dd1'] })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({ examples: ['Batman & Sherlock Holmes Monitor'] })
                          .exactOptional(),
                        owner: z
                          .string()
                          .meta({ examples: ['5852'] })
                          .exactOptional(),
                        uid: z
                          .string()
                          .meta({ examples: ['5852-1e6b6c77-2031-42d0-9948-76d7251b2dd1'] })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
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
                z.object({
                  monitor: z
                    .object({
                      id: z
                        .string()
                        .meta({ examples: ['1e6b6dfd-7ba4-4590-9ee1-5948102d7797'] })
                        .exactOptional(),
                      name: z
                        .string()
                        .meta({ examples: ['Monitor Name'] })
                        .exactOptional(),
                      uid: z
                        .string()
                        .meta({ examples: ['5852-1e6b6dfd-7ba4-4590-9ee1-5948102d7797'] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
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
                z.object({
                  error: z
                    .object({
                      details: z
                        .object({
                          param: z
                            .string()
                            .meta({ examples: ['monitor'] })
                            .exactOptional(),
                        })
                        .exactOptional(),
                      message: z
                        .string()
                        .meta({ examples: ['Parameter is missing in the request.'] })
                        .exactOptional(),
                      name: z
                        .string()
                        .meta({ examples: ['paramMissingError'] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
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
      z.object({
        monitor: z
          .object({
            collection: z
              .string()
              .meta({ examples: ['5852-8d05dd85-222c-1452-553b-e76a531b71ed'] })
              .exactOptional(),
            environment: z
              .string()
              .meta({ examples: ['5852-8a4c21ea-2a36-40d1-a82d-d717fac9d6ef'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['This is a Monitor Name'] })
              .exactOptional(),
            schedule: z
              .object({
                cron: z
                  .string()
                  .meta({ examples: ['0 0 * * *'] })
                  .exactOptional(),
                timezone: z
                  .string()
                  .meta({ examples: ['Asia/Kolkata'] })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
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
                z.object({
                  monitor: z
                    .object({
                      collectionUid: z
                        .string()
                        .meta({ examples: ['5852-8d05dd85-222c-1452-553b-e76a531b71ed'] })
                        .exactOptional(),
                      distribution: z.array(z.any()).exactOptional(),
                      environmentUid: z
                        .string()
                        .meta({ examples: ['5851-8d05dd85-222c-1452-553b-e76a531b71ed'] })
                        .exactOptional(),
                      id: z
                        .string()
                        .meta({ examples: ['1e6b6cc1-c760-48e0-968f-4bfaeeae9af1'] })
                        .exactOptional(),
                      lastRun: z
                        .object({
                          finishedAt: z
                            .string()
                            .meta({ examples: ['2020-03-25T15:45:31.340Z'] })
                            .exactOptional(),
                          startedAt: z
                            .string()
                            .meta({ examples: ['2020-03-25T15:45:29.218Z'] })
                            .exactOptional(),
                          stats: z
                            .object({
                              assertions: z
                                .object({
                                  failed: z
                                    .number()
                                    .meta({ examples: [1] })
                                    .exactOptional(),
                                  total: z
                                    .number()
                                    .meta({ examples: [8] })
                                    .exactOptional(),
                                })
                                .exactOptional(),
                              requests: z
                                .object({
                                  total: z
                                    .number()
                                    .meta({ examples: [4] })
                                    .exactOptional(),
                                })
                                .exactOptional(),
                            })
                            .exactOptional(),
                          status: z
                            .string()
                            .meta({ examples: ['failed'] })
                            .exactOptional(),
                        })
                        .exactOptional(),
                      name: z
                        .string()
                        .meta({ examples: ['Postman Echo Monitor'] })
                        .exactOptional(),
                      notifications: z
                        .object({
                          onError: z
                            .array(
                              z.object({
                                email: z
                                  .string()
                                  .meta({ examples: ['john.appleseed@example.com'] })
                                  .exactOptional(),
                              }),
                            )
                            .exactOptional(),
                          onFailure: z
                            .array(
                              z.object({
                                email: z
                                  .string()
                                  .meta({ examples: ['john.appleseed@example.com'] })
                                  .exactOptional(),
                              }),
                            )
                            .exactOptional(),
                        })
                        .exactOptional(),
                      options: z
                        .object({
                          followRedirects: z
                            .boolean()
                            .meta({ examples: [true] })
                            .exactOptional(),
                          requestDelay: z
                            .number()
                            .meta({ examples: [0] })
                            .exactOptional(),
                          requestTimeout: z
                            .number()
                            .meta({ examples: [3000] })
                            .exactOptional(),
                          strictSSL: z
                            .boolean()
                            .meta({ examples: [true] })
                            .exactOptional(),
                        })
                        .exactOptional(),
                      owner: z
                        .string()
                        .meta({ examples: ['5852'] })
                        .exactOptional(),
                      schedule: z
                        .object({
                          cron: z
                            .string()
                            .meta({ examples: ['0 0 * * * *'] })
                            .exactOptional(),
                          nextRun: z
                            .string()
                            .meta({ examples: ['2016-11-30T09:30:00.000Z'] })
                            .exactOptional(),
                          timezone: z
                            .string()
                            .meta({ examples: ['Asia/Calcutta'] })
                            .exactOptional(),
                        })
                        .exactOptional(),
                      uid: z
                        .string()
                        .meta({ examples: ['5852-1e6b6cc1-c760-48e0-968f-4bfaeeae9af1'] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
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
                z.object({
                  error: z
                    .object({
                      message: z
                        .string()
                        .meta({ examples: ['The specified monitor does not exist.'] })
                        .exactOptional(),
                      name: z
                        .string()
                        .meta({ examples: ['instanceNotFoundError'] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Monitor Not Found',
        },
      },
      summary: 'Single Monitor',
      tags: ['Monitors'],
    }),
    validator('param', z.object({ monitor_uid: z.string() })),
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
                z.object({
                  monitor: z
                    .object({
                      id: z
                        .string()
                        .meta({ examples: ['1e6b6e2a-c2ad-4090-b750-0df4e6624352'] })
                        .exactOptional(),
                      name: z
                        .string()
                        .meta({ examples: ['Updated Monitor Name'] })
                        .exactOptional(),
                      uid: z
                        .string()
                        .meta({ examples: ['5852-1e6b6e2a-c2ad-4090-b750-0df4e6624352'] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Monitor Updated',
        },
      },
      summary: 'Update Monitor',
      tags: ['Monitors'],
    }),
    validator('param', z.object({ monitor_uid: z.string() })),
    validator(
      'json',
      z.object({
        monitor: z
          .object({
            name: z
              .string()
              .meta({ examples: ['Updated Monitor Name'] })
              .exactOptional(),
            schedule: z
              .object({
                cron: z
                  .string()
                  .meta({ examples: ['*/5 * * * *'] })
                  .exactOptional(),
                timezone: z
                  .string()
                  .meta({ examples: ['America/Chicago'] })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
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
                z.object({
                  monitor: z
                    .object({
                      id: z
                        .string()
                        .meta({ examples: ['1e6b8957-35f9-42a0-8d2f-f03d7085b3d2'] })
                        .exactOptional(),
                      uid: z
                        .string()
                        .meta({ examples: ['5852-1e6b8957-35f9-42a0-8d2f-f03d7085b3d2'] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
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
                z.object({
                  error: z
                    .object({
                      message: z
                        .string()
                        .meta({ examples: ['The specified monitor does not exist.'] })
                        .exactOptional(),
                      name: z
                        .string()
                        .meta({ examples: ['instanceNotFoundError'] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Monitor Not Found',
        },
      },
      summary: 'Delete Monitor',
      tags: ['Monitors'],
    }),
    validator('param', z.object({ monitor_uid: z.string() })),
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
                z.object({
                  run: z
                    .object({
                      executions: z
                        .array(
                          z.object({
                            id: z
                              .number()
                              .meta({ examples: [1] })
                              .exactOptional(),
                            item: z
                              .object({
                                id: z
                                  .string()
                                  .meta({ examples: ['b5e8d7dd-909c-4ba7-aef4-8609bc50b586'] })
                                  .exactOptional(),
                                name: z
                                  .string()
                                  .meta({ examples: ['Sample POST Request'] })
                                  .exactOptional(),
                              })
                              .exactOptional(),
                            request: z
                              .object({
                                body: z
                                  .object({
                                    contentLength: z
                                      .number()
                                      .meta({ examples: [18] })
                                      .exactOptional(),
                                    mode: z
                                      .string()
                                      .meta({ examples: ['raw'] })
                                      .exactOptional(),
                                  })
                                  .exactOptional(),
                                headers: z
                                  .object({
                                    accept: z
                                      .string()
                                      .meta({ examples: ['*/*'] })
                                      .exactOptional(),
                                    'accept-encoding': z
                                      .string()
                                      .meta({ examples: ['gzip, deflate'] })
                                      .exactOptional(),
                                    'content-length': z
                                      .number()
                                      .meta({ examples: [18] })
                                      .exactOptional(),
                                    'content-type': z
                                      .string()
                                      .meta({ examples: ['application/json'] })
                                      .exactOptional(),
                                  })
                                  .exactOptional(),
                                method: z
                                  .string()
                                  .meta({ examples: ['POST'] })
                                  .exactOptional(),
                                timestamp: z
                                  .string()
                                  .meta({ examples: ['2016-12-04T14:30:26.025Z'] })
                                  .exactOptional(),
                                url: z
                                  .string()
                                  .meta({ examples: ['echo.getpostman.com/post'] })
                                  .exactOptional(),
                              })
                              .exactOptional(),
                            response: z
                              .object({
                                body: z
                                  .object({
                                    contentLength: z
                                      .number()
                                      .meta({ examples: [298] })
                                      .exactOptional(),
                                  })
                                  .exactOptional(),
                                code: z
                                  .number()
                                  .meta({ examples: [200] })
                                  .exactOptional(),
                                headers: z
                                  .object({
                                    connection: z
                                      .string()
                                      .meta({ examples: ['keep-alive'] })
                                      .exactOptional(),
                                    'content-encoding': z
                                      .string()
                                      .meta({ examples: ['gzip'] })
                                      .exactOptional(),
                                    'content-type': z
                                      .string()
                                      .meta({ examples: ['application/json'] })
                                      .exactOptional(),
                                    date: z
                                      .string()
                                      .meta({ examples: ['Sun, 04 Dec 2016 14:30:26 GMT'] })
                                      .exactOptional(),
                                    'transfer-encoding': z
                                      .string()
                                      .meta({ examples: ['chunked'] })
                                      .exactOptional(),
                                  })
                                  .exactOptional(),
                                responseSize: z
                                  .number()
                                  .meta({ examples: [298] })
                                  .exactOptional(),
                                responseTime: z
                                  .number()
                                  .meta({ examples: [26] })
                                  .exactOptional(),
                              })
                              .exactOptional(),
                          }),
                        )
                        .exactOptional(),
                      failures: z
                        .array(
                          z.object({
                            assertion: z
                              .object({
                                'Status code is 400': z
                                  .boolean()
                                  .meta({ examples: [false] })
                                  .exactOptional(),
                              })
                              .exactOptional(),
                            executionId: z
                              .number()
                              .meta({ examples: [2] })
                              .exactOptional(),
                            message: z
                              .string()
                              .meta({ examples: ["Expected 'Status code is 400' to be truthy"] })
                              .exactOptional(),
                            name: z
                              .string()
                              .meta({ examples: ['AssertionError'] })
                              .exactOptional(),
                          }),
                        )
                        .exactOptional(),
                      info: z
                        .object({
                          collectionUid: z
                            .string()
                            .meta({ examples: ['5852-1d3daef4-2037-4584-ab86-bafd8c8f8a55'] })
                            .exactOptional(),
                          finishedAt: z
                            .string()
                            .meta({ examples: ['2016-12-04T14:30:26.000Z'] })
                            .exactOptional(),
                          jobId: z
                            .string()
                            .meta({ examples: ['1e6ba2e3-1aaf-4c10-bd5f-905943284b2a'] })
                            .exactOptional(),
                          monitorId: z
                            .string()
                            .meta({ examples: ['1e6b8970-fd13-4480-b011-b3b3e3cd271d'] })
                            .exactOptional(),
                          name: z
                            .string()
                            .meta({ examples: ['Sample Collection monitor 1 #56'] })
                            .exactOptional(),
                          startedAt: z
                            .string()
                            .meta({ examples: ['2016-12-04T14:30:25.000Z'] })
                            .exactOptional(),
                          status: z
                            .string()
                            .meta({ examples: ['failed'] })
                            .exactOptional(),
                        })
                        .exactOptional(),
                      stats: z
                        .object({
                          assertions: z
                            .object({
                              failed: z
                                .number()
                                .meta({ examples: [1] })
                                .exactOptional(),
                              total: z
                                .number()
                                .meta({ examples: [1] })
                                .exactOptional(),
                            })
                            .exactOptional(),
                          requests: z
                            .object({
                              failed: z
                                .number()
                                .meta({ examples: [1] })
                                .exactOptional(),
                              total: z
                                .number()
                                .meta({ examples: [3] })
                                .exactOptional(),
                            })
                            .exactOptional(),
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Monitor Run with Errors',
        },
      },
      summary: 'Run a Monitor',
      tags: ['Monitors'],
    }),
    validator('param', z.object({ monitor_uid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
