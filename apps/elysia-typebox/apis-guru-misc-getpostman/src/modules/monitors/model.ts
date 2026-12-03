import { t, type UnwrapSchema } from 'elysia'

export const MonitorsModel = {
  allMonitorsResponse200: t.Object({
    monitors: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.String({ example: '1e6b6c77-2031-42d0-9948-76d7251b2dd1' })),
          name: t.Optional(t.String({ example: 'Batman & Sherlock Holmes Monitor' })),
          owner: t.Optional(t.String({ example: '5852' })),
          uid: t.Optional(t.String({ example: '5852-1e6b6c77-2031-42d0-9948-76d7251b2dd1' })),
        }),
      ),
    ),
  }),
  createMonitorBody: t.Object({
    monitor: t.Optional(
      t.Object({
        collection: t.Optional(t.String({ example: '5852-8d05dd85-222c-1452-553b-e76a531b71ed' })),
        environment: t.Optional(t.String({ example: '5852-8a4c21ea-2a36-40d1-a82d-d717fac9d6ef' })),
        name: t.Optional(t.String({ example: 'This is a Monitor Name' })),
        schedule: t.Optional(
          t.Object({
            cron: t.Optional(t.String({ example: '0 0 * * *' })),
            timezone: t.Optional(t.String({ example: 'Asia/Kolkata' })),
          }),
        ),
      }),
    ),
  }),
  createMonitorResponse200: t.Object({
    monitor: t.Optional(
      t.Object({
        id: t.Optional(t.String({ example: '1e6b6dfd-7ba4-4590-9ee1-5948102d7797' })),
        name: t.Optional(t.String({ example: 'Monitor Name' })),
        uid: t.Optional(t.String({ example: '5852-1e6b6dfd-7ba4-4590-9ee1-5948102d7797' })),
      }),
    ),
  }),
  createMonitorResponse400: t.Object({
    error: t.Optional(
      t.Object({
        details: t.Optional(t.Object({ param: t.Optional(t.String({ example: 'monitor' })) })),
        message: t.Optional(t.String({ example: 'Parameter is missing in the request.' })),
        name: t.Optional(t.String({ example: 'paramMissingError' })),
      }),
    ),
  }),
  singleMonitorParams: t.Object({ monitor_uid: t.String() }),
  singleMonitorResponse200: t.Object({
    monitor: t.Optional(
      t.Object({
        collectionUid: t.Optional(
          t.String({ example: '5852-8d05dd85-222c-1452-553b-e76a531b71ed' }),
        ),
        distribution: t.Optional(t.Array(t.Unknown())),
        environmentUid: t.Optional(
          t.String({ example: '5851-8d05dd85-222c-1452-553b-e76a531b71ed' }),
        ),
        id: t.Optional(t.String({ example: '1e6b6cc1-c760-48e0-968f-4bfaeeae9af1' })),
        lastRun: t.Optional(
          t.Object({
            finishedAt: t.Optional(t.String({ example: '2020-03-25T15:45:31.340Z' })),
            startedAt: t.Optional(t.String({ example: '2020-03-25T15:45:29.218Z' })),
            stats: t.Optional(
              t.Object({
                assertions: t.Optional(
                  t.Object({
                    failed: t.Optional(t.Number({ example: 1 })),
                    total: t.Optional(t.Number({ example: 8 })),
                  }),
                ),
                requests: t.Optional(t.Object({ total: t.Optional(t.Number({ example: 4 })) })),
              }),
            ),
            status: t.Optional(t.String({ example: 'failed' })),
          }),
        ),
        name: t.Optional(t.String({ example: 'Postman Echo Monitor' })),
        notifications: t.Optional(
          t.Object({
            onError: t.Optional(
              t.Array(
                t.Object({
                  email: t.Optional(t.String({ example: 'john.appleseed@example.com' })),
                }),
              ),
            ),
            onFailure: t.Optional(
              t.Array(
                t.Object({
                  email: t.Optional(t.String({ example: 'john.appleseed@example.com' })),
                }),
              ),
            ),
          }),
        ),
        options: t.Optional(
          t.Object({
            followRedirects: t.Optional(t.Boolean({ example: true })),
            requestDelay: t.Optional(t.Number({ example: 0 })),
            requestTimeout: t.Optional(t.Number({ example: 3000 })),
            strictSSL: t.Optional(t.Boolean({ example: true })),
          }),
        ),
        owner: t.Optional(t.String({ example: '5852' })),
        schedule: t.Optional(
          t.Object({
            cron: t.Optional(t.String({ example: '0 0 * * * *' })),
            nextRun: t.Optional(t.String({ example: '2016-11-30T09:30:00.000Z' })),
            timezone: t.Optional(t.String({ example: 'Asia/Calcutta' })),
          }),
        ),
        uid: t.Optional(t.String({ example: '5852-1e6b6cc1-c760-48e0-968f-4bfaeeae9af1' })),
      }),
    ),
  }),
  singleMonitorResponse404: t.Object({
    error: t.Optional(
      t.Object({
        message: t.Optional(t.String({ example: 'The specified monitor does not exist.' })),
        name: t.Optional(t.String({ example: 'instanceNotFoundError' })),
      }),
    ),
  }),
  updateMonitorParams: t.Object({ monitor_uid: t.String() }),
  updateMonitorBody: t.Object({
    monitor: t.Optional(
      t.Object({
        name: t.Optional(t.String({ example: 'Updated Monitor Name' })),
        schedule: t.Optional(
          t.Object({
            cron: t.Optional(t.String({ example: '*/5 * * * *' })),
            timezone: t.Optional(t.String({ example: 'America/Chicago' })),
          }),
        ),
      }),
    ),
  }),
  updateMonitorResponse200: t.Object({
    monitor: t.Optional(
      t.Object({
        id: t.Optional(t.String({ example: '1e6b6e2a-c2ad-4090-b750-0df4e6624352' })),
        name: t.Optional(t.String({ example: 'Updated Monitor Name' })),
        uid: t.Optional(t.String({ example: '5852-1e6b6e2a-c2ad-4090-b750-0df4e6624352' })),
      }),
    ),
  }),
  deleteMonitorParams: t.Object({ monitor_uid: t.String() }),
  deleteMonitorResponse200: t.Object({
    monitor: t.Optional(
      t.Object({
        id: t.Optional(t.String({ example: '1e6b8957-35f9-42a0-8d2f-f03d7085b3d2' })),
        uid: t.Optional(t.String({ example: '5852-1e6b8957-35f9-42a0-8d2f-f03d7085b3d2' })),
      }),
    ),
  }),
  deleteMonitorResponse404: t.Object({
    error: t.Optional(
      t.Object({
        message: t.Optional(t.String({ example: 'The specified monitor does not exist.' })),
        name: t.Optional(t.String({ example: 'instanceNotFoundError' })),
      }),
    ),
  }),
  runAMonitorParams: t.Object({ monitor_uid: t.String() }),
  runAMonitorResponse200: t.Object({
    run: t.Optional(
      t.Object({
        executions: t.Optional(
          t.Array(
            t.Object({
              id: t.Optional(t.Number({ example: 1 })),
              item: t.Optional(
                t.Object({
                  id: t.Optional(t.String({ example: 'b5e8d7dd-909c-4ba7-aef4-8609bc50b586' })),
                  name: t.Optional(t.String({ example: 'Sample POST Request' })),
                }),
              ),
              request: t.Optional(
                t.Object({
                  body: t.Optional(
                    t.Object({
                      contentLength: t.Optional(t.Number({ example: 18 })),
                      mode: t.Optional(t.String({ example: 'raw' })),
                    }),
                  ),
                  headers: t.Optional(
                    t.Object({
                      accept: t.Optional(t.String({ example: '*/*' })),
                      'accept-encoding': t.Optional(t.String({ example: 'gzip, deflate' })),
                      'content-length': t.Optional(t.Number({ example: 18 })),
                      'content-type': t.Optional(t.String({ example: 'application/json' })),
                    }),
                  ),
                  method: t.Optional(t.String({ example: 'POST' })),
                  timestamp: t.Optional(t.String({ example: '2016-12-04T14:30:26.025Z' })),
                  url: t.Optional(t.String({ example: 'echo.getpostman.com/post' })),
                }),
              ),
              response: t.Optional(
                t.Object({
                  body: t.Optional(
                    t.Object({ contentLength: t.Optional(t.Number({ example: 298 })) }),
                  ),
                  code: t.Optional(t.Number({ example: 200 })),
                  headers: t.Optional(
                    t.Object({
                      connection: t.Optional(t.String({ example: 'keep-alive' })),
                      'content-encoding': t.Optional(t.String({ example: 'gzip' })),
                      'content-type': t.Optional(t.String({ example: 'application/json' })),
                      date: t.Optional(t.String({ example: 'Sun, 04 Dec 2016 14:30:26 GMT' })),
                      'transfer-encoding': t.Optional(t.String({ example: 'chunked' })),
                    }),
                  ),
                  responseSize: t.Optional(t.Number({ example: 298 })),
                  responseTime: t.Optional(t.Number({ example: 26 })),
                }),
              ),
            }),
          ),
        ),
        failures: t.Optional(
          t.Array(
            t.Object({
              assertion: t.Optional(
                t.Object({ 'Status code is 400': t.Optional(t.Boolean({ example: false })) }),
              ),
              executionId: t.Optional(t.Number({ example: 2 })),
              message: t.Optional(
                t.String({ example: "Expected 'Status code is 400' to be truthy" }),
              ),
              name: t.Optional(t.String({ example: 'AssertionError' })),
            }),
          ),
        ),
        info: t.Optional(
          t.Object({
            collectionUid: t.Optional(
              t.String({ example: '5852-1d3daef4-2037-4584-ab86-bafd8c8f8a55' }),
            ),
            finishedAt: t.Optional(t.String({ example: '2016-12-04T14:30:26.000Z' })),
            jobId: t.Optional(t.String({ example: '1e6ba2e3-1aaf-4c10-bd5f-905943284b2a' })),
            monitorId: t.Optional(t.String({ example: '1e6b8970-fd13-4480-b011-b3b3e3cd271d' })),
            name: t.Optional(t.String({ example: 'Sample Collection monitor 1 #56' })),
            startedAt: t.Optional(t.String({ example: '2016-12-04T14:30:25.000Z' })),
            status: t.Optional(t.String({ example: 'failed' })),
          }),
        ),
        stats: t.Optional(
          t.Object({
            assertions: t.Optional(
              t.Object({
                failed: t.Optional(t.Number({ example: 1 })),
                total: t.Optional(t.Number({ example: 1 })),
              }),
            ),
            requests: t.Optional(
              t.Object({
                failed: t.Optional(t.Number({ example: 1 })),
                total: t.Optional(t.Number({ example: 3 })),
              }),
            ),
          }),
        ),
      }),
    ),
  }),
} as const

export type MonitorsModel = {
  [k in keyof typeof MonitorsModel]: UnwrapSchema<(typeof MonitorsModel)[k]>
}
