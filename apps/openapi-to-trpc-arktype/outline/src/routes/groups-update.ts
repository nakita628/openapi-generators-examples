import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GroupSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const groupsUpdateRouter = t.router({
  postGroupsUpdate: t.procedure
    .input(
      type({
        id: 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
        'icon?': type('string | null').describe('An icon or emoji to use as the group icon.'),
        'color?': type(type('string').and(/^#[0-9A-Fa-f]{6}$/))
          .or('null')
          .describe('The color of the group icon in hex format.'),
      }),
    )
    .output(type({ 'data?': GroupSchema, 'policies?': type(PolicySchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
