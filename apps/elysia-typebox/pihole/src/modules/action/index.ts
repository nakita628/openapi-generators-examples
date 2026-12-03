import { Elysia, t } from 'elysia'
import { ActionModel } from './model'

export const action = new Elysia()
  .post('/action/gravity', ({ query }) => { throw new Error('Not implemented') }, {
    query: ActionModel.action_gravityQuery,
    response: {
      200: t.Void(),
      401: ActionModel.action_gravityResponse401,
      409: ActionModel.action_gravityResponse409,
    },
    detail: {
      tags: ['Actions'],
      summary: 'Run gravity',
      description:
        "Update Pi-hole's adlists by running `pihole -g`. The output of the process is streamed with chunked encoding. Use the optional `color` query parameter to include ANSI color escape codes in the output. Only one run can be in progress at a time, a request while one is running is refused with 409.\n",
      operationId: 'action_gravity',
    },
  })
  .post('/action/restartdns', () => { throw new Error('Not implemented') }, {
    response: {
      200: ActionModel.action_restartdnsResponse200,
      401: ActionModel.action_restartdnsResponse401,
    },
    detail: {
      tags: ['Actions'],
      summary: 'Restart pihole-FTL',
      description: 'Restarts the pihole-FTL service\n',
      operationId: 'action_restartdns',
    },
  })
  .post('/action/flush/logs', () => { throw new Error('Not implemented') }, {
    response: {
      200: ActionModel.action_flushlogsResponse200,
      401: ActionModel.action_flushlogsResponse401,
    },
    detail: {
      tags: ['Actions'],
      summary: 'Flush the DNS logs',
      description:
        "Flushes the DNS logs. This includes emptying the DNS log file and purging the most recent 24 hours from both the database and FTL's internal memory.\n",
      operationId: 'action_flushlogs',
    },
  })
  .post('/action/flush/arp', () => { throw new Error('Not implemented') }, {
    response: {
      200: ActionModel.action_flusharpResponse200,
      401: ActionModel.action_flusharpResponse401,
      403: ActionModel.action_flusharpResponse403,
    },
    detail: {
      tags: ['Actions'],
      summary: 'Flush the network table',
      description:
        "Deprecated! Use '/action/flush/network' instead.\nFlushes the network table. This includes removing both all known devices and their associated addresses.\n",
      operationId: 'action_flusharp',
    },
  })
  .post('/action/flush/network', () => { throw new Error('Not implemented') }, {
    response: {
      200: ActionModel.action_flushnetworkResponse200,
      401: ActionModel.action_flushnetworkResponse401,
      403: ActionModel.action_flushnetworkResponse403,
    },
    detail: {
      tags: ['Actions'],
      summary: 'Flush the network table',
      description:
        'Flushes the network table. This includes removing both all known devices and their associated addresses.\n',
      operationId: 'action_flushnetwork',
    },
  })
