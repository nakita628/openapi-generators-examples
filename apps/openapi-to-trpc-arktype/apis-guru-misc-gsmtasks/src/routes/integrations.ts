import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { IntegrationRequestSchema } from '../components'

const t = initTRPC.create()

export const integrationsRouter = t.router({
  postIntegrations: t.procedure
    .input(
      type({
        'format?': "'json' | 'xlsx'",
        account: 'string.url',
        id: 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'notes?': 'string',
        user: 'string.url',
      }),
    )
    .output(IntegrationRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
