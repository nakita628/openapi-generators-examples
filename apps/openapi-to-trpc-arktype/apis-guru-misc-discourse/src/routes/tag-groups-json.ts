import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const tagGroupsJsonRouter = t.router({
  getTagGroupsJson: t.procedure
    .output(
      type({
        'tag_groups?': type(
          type({
            'id?': 'number.integer',
            'name?': 'string',
            'one_per_topic?': 'boolean',
            'parent_tag_name?': 'unknown[]',
            'permissions?': type({ 'staff?': 'number.integer' }),
            'tag_names?': 'unknown[]',
          }),
        ).array(),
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
          one_per_topic: 'boolean',
          parent_tag_name: 'unknown[]',
          permissions: type({}),
          tag_names: 'unknown[]',
        }),
        '+': 'reject',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
