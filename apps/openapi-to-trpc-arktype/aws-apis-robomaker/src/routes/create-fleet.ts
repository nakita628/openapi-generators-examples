import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CreateFleetResponseSchema, TagValueSchema } from '../components'

const t = initTRPC.create()

export const createFleetRouter = t.router({
  postCreateFleet: t.procedure
    .input(
      type({
        name: type('string')
          .and(/[a-zA-Z0-9_\-]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The name of the fleet.'),
        'tags?': type({ '[string]': TagValueSchema }).describe(
          'A map that contains tag keys and tag values that are attached to the fleet.',
        ),
      }),
    )
    .output(CreateFleetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
