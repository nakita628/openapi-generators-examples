import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const dbaasSettingsMysqlRouter = t.router({
  getDbaasSettingsMysql: t.procedure
    .output(
      type({
        'settings?': type({
          'mysql?': type({
            'properties?': type({}),
            'additionalProperties?': 'boolean',
            'type?': 'string',
            'title?': 'string',
          }).describe('mysql.conf configuration values'),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
