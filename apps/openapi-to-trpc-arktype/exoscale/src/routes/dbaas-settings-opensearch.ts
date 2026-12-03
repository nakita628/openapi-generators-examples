import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const dbaasSettingsOpensearchRouter = t.router({
  getDbaasSettingsOpensearch: t.procedure
    .output(
      type({
        'settings?': type({
          'opensearch?': type({
            'properties?': type({}),
            'additionalProperties?': 'boolean',
            'type?': 'string',
            'title?': 'string',
          }).describe('OpenSearch configuration values'),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
