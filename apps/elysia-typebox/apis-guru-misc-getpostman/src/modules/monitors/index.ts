import { Elysia } from 'elysia'
import { MonitorsModel } from './model'

export const monitors = new Elysia()
  .get('/monitors', () => { throw new Error('Not implemented') }, {
    response: { 200: MonitorsModel.allMonitorsResponse200 },
    detail: {
      tags: ['Monitors'],
      summary: 'All Monitors',
      description:
        'The `/monitors` endpoint returns a list of all [monitors](https://monitor.getpostman.com/) that are accessible by you.\n\nThe response contains an array of monitors information containing the `name`, `id`, `owner` and `uid` of each monitor.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'allMonitors',
    },
  })
  .post('/monitors', ({ body }) => { throw new Error('Not implemented') }, {
    body: MonitorsModel.createMonitorBody,
    response: {
      200: MonitorsModel.createMonitorResponse200,
      400: MonitorsModel.createMonitorResponse400,
    },
    detail: {
      tags: ['Monitors'],
      summary: 'Create Monitor',
      description:
        'This endpoint allows you to create a monitor.\n\nSome sample `cron` values are:\n\n| Frequency                  | Cron Pattern   |\n|-----------------------|----------------|\n| Every 5 minutes       | `*/5 * * * *`  |\n| Every 30 minutes     | `*/30 * * * *` |\n| Every Hour         | `0 */1 * * *`  |\n| Every 6 Hours      | `0 */6 * * *`  |\n| Every day at 5pm    | `0 17 * * *`   |\n| Every Monday at 12pm  | `0 12 * * MON` |\n| Every weekday (Monday - Friday) at 6am | `0 6 * * MON-FRI` |\n\nNote: Currently, you can only create monitors at some limited schedules. You can head to [Postman Monitors](https://monitor.getpostman.com) to see the allowed schedules. \n\nFor more information about the format of the `timezone` value, check this [list of time zones.](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones)\n\nYou can also specify the context of a workspace to create a monitor in directly by passing the `workspace` as a query param.\n\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'createMonitor',
    },
  })
  .get('/monitors/:monitor_uid', ({ params }) => { throw new Error('Not implemented') }, {
    params: MonitorsModel.singleMonitorParams,
    response: {
      200: MonitorsModel.singleMonitorResponse200,
      404: MonitorsModel.singleMonitorResponse404,
    },
    detail: {
      tags: ['Monitors'],
      summary: 'Single Monitor',
      description:
        'This endpoint fetches you basic information about the monitor using its `uid`.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'singleMonitor',
    },
  })
  .put('/monitors/:monitor_uid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MonitorsModel.updateMonitorParams,
    body: MonitorsModel.updateMonitorBody,
    response: { 200: MonitorsModel.updateMonitorResponse200 },
    detail: {
      tags: ['Monitors'],
      summary: 'Update Monitor',
      description:
        'This endpoint allows you to update a monitor using its `uid`. Only the monitor name and its schedule can be updated.\n\nSome example `cron` values are:\n\n| Frequency                  | Cron Pattern   |\n|-----------------------|----------------|\n| Every 5 minutes       | `*/5 * * * *`  |\n| Every 30 minutes     | `*/30 * * * *` |\n| Every Hour         | `0 */1 * * *`  |\n| Every 6 Hours      | `0 */6 * * *`  |\n| Every day at 5pm    | `0 17 * * *`   |\n| Every Monday at 12pm  | `0 12 * * MON` |\n| Every weekday (Monday - Friday) at 6am | `0 6 * * MON-FRI` |\n\nNote: Currently, you can only create monitors at some limited schedules. You can head to [Postman Monitors](https://monitor.getpostman.com) to see the allowed schedules. \n\nFor more information about the format of the `timezone` value, check this [list of time zones.](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones)\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'updateMonitor',
    },
  })
  .delete('/monitors/:monitor_uid', ({ params }) => { throw new Error('Not implemented') }, {
    params: MonitorsModel.deleteMonitorParams,
    response: {
      200: MonitorsModel.deleteMonitorResponse200,
      404: MonitorsModel.deleteMonitorResponse404,
    },
    detail: {
      tags: ['Monitors'],
      summary: 'Delete Monitor',
      description:
        'This endpoint can be used to delete an existing monitor using its `uid`.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'deleteMonitor',
    },
  })
  .post('/monitors/:monitor_uid/run', ({ params }) => { throw new Error('Not implemented') }, {
    params: MonitorsModel.runAMonitorParams,
    response: { 200: MonitorsModel.runAMonitorResponse200 },
    detail: {
      tags: ['Monitors'],
      summary: 'Run a Monitor',
      description:
        'This endpoint will run the monitor instantly and wait for the monitor to run completely. It responds with the run results.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'runAMonitor',
    },
  })
