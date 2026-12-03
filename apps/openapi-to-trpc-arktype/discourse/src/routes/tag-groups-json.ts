import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const tagGroupsJsonRouter = t.router({
  getTagGroupsJson: t.procedure
    .output(
      type({
        tag_groups: type(
          type({
            id: 'number.integer',
            name: 'string',
            tags: type(
              type({ id: 'number.integer', name: 'string', slug: 'string', '+': 'reject' }),
            ).array(),
            parent_tag: type(
              type({ id: 'number.integer', name: 'string', slug: 'string', '+': 'reject' }),
            ).array(),
            one_per_topic: 'boolean',
            permissions: type({ '[string]': 'number.integer' }),
            '+': 'reject',
          }),
        ).array(),
        '+': 'reject',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagGroupsJson: t.procedure
    .input(type({ name: 'string', '+': 'reject' }))
    .output(
      type({
        tag_group: type({
          id: 'number.integer',
          name: 'string',
          tags: type(type({ id: 'number.integer', name: 'string', slug: 'string' })).array(),
          parent_tag: type(type({ id: 'number.integer', name: 'string', slug: 'string' })).array(),
          one_per_topic: 'boolean',
          permissions: type({}),
        }),
        '+': 'reject',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
