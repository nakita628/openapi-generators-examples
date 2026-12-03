import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const dbaasSettingsGrafanaRouter = t.router({
  getDbaasSettingsGrafana: t.procedure
    .output(
      type({
        'settings?': type({
          'grafana?': type({
            'properties?': type({}),
            'additionalProperties?': 'boolean',
            'type?': 'string',
            'title?': 'string',
          }).describe('Grafana configuration values'),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
