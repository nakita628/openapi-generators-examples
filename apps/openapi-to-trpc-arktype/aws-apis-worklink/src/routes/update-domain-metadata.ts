import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { UpdateDomainMetadataResponseSchema } from '../components'

const t = initTRPC.create()

export const updateDomainMetadataRouter = t.router({
  postUpdateDomainMetadata: t.procedure
    .input(
      type({
        FleetArn: type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The ARN of the fleet.'),
        DomainName: type('string')
          .and(/^[a-zA-Z0-9]?((?!-)([A-Za-z0-9-]*[A-Za-z0-9])\.)+[a-zA-Z0-9]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 253 || ctx.mustBe('at most 253 characters'))
          .describe('The name of the domain.'),
        'DisplayName?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The name to display.'),
      }),
    )
    .output(UpdateDomainMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
