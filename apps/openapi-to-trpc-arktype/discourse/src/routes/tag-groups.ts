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
          'tag_names?': 'unknown[]',
          'parent_tag_name?': 'unknown[]',
          'one_per_topic?': 'boolean',
          'permissions?': type({ 'everyone?': 'number.integer' }),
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
          'tag_names?': 'unknown[]',
          'parent_tag_name?': 'unknown[]',
          'one_per_topic?': 'boolean',
          'permissions?': type({ 'everyone?': 'number.integer' }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
