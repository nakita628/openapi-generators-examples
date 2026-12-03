import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const appRouter = t.router({
  getAppIdLogs: t.procedure
    .input(
      type({
        id: 'string',
        'method?': 'string',
        'logLevel?': 'string',
        'startDate?': 'string',
        'endDate?': 'string',
        'offset?': 'number',
        'count?': 'number',
        'sort?': 'string',
      }),
    )
    .output(
      type({
        'offset?': 'number.integer',
        'logs?': type(
          type({
            '_id?': 'string',
            'appId?': 'string',
            'method?': 'string',
            'entries?': type(
              type({
                'caller?': 'string',
                'severity?': 'string',
                'method?': 'string',
                'timestamp?': 'string',
                'args?': 'string[]',
              }),
            ).array(),
            'startTime?': 'string',
            'endTime?': 'string',
            'totalTime?': 'number.integer',
            '_createdAt?': 'string',
            'instanceId?': 'string',
            '_updatedAt?': 'string',
          }),
        ).array(),
        'count?': 'number.integer',
        'total?': 'number.integer',
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
