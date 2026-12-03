import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const tagGroupsRouter = t.router({
  getTagGroupsIdJson: t.procedure
    .input(type({ id: 'string' }))
    .output(
      type({
        'tag_group?': type({
          'id?': 'number.integer',
          'name?': 'string',
          'one_per_topic?': 'boolean',
          'parent_tag_name?': 'unknown[]',
          'permissions?': type({ 'everyone?': 'number.integer' }),
          'tag_names?': 'unknown[]',
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTagGroupsIdJson: t.procedure
    .input(type({ id: 'string', 'name?': 'string' }))
    .output(
      type({
        'success?': 'string',
        'tag_group?': type({
          'id?': 'number.integer',
          'name?': 'string',
          'one_per_topic?': 'boolean',
          'parent_tag_name?': 'unknown[]',
          'permissions?': type({ 'everyone?': 'number.integer' }),
          'tag_names?': 'unknown[]',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
