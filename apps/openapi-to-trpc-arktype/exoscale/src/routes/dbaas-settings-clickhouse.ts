import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const dbaasSettingsClickhouseRouter = t.router({
  getDbaasSettingsClickhouse: t.procedure
    .output(
      type({
        'settings?': type({
          'clickhouse?': type({
            'properties?': type({}),
            'additionalProperties?': 'boolean',
            'type?': 'string',
            'title?': 'string',
          }).describe('ClickHouse configuration values'),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
