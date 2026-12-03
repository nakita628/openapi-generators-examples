import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GroupSchema } from '../components'

const t = initTRPC.create()

export const groupsRouter = t.router({
  getGroups: t.procedure
    .input(
      type({
        'name?': 'string',
        'latitude?': 'number',
        'longitude?': 'number',
        'distance?': 'number >= 0 & number <= 150',
        'country?': 'string',
        'region?': 'string',
        'postal_code?': 'string',
        'page?': 'number.integer >= 1',
        'per_page?': 'number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(
      type({
        'end_index?': type('number.integer').describe(
          'The index of the last group being returned (an integer between start_index and num_groups).',
        ),
        'groups?': type(GroupSchema).array(),
        'num_groups?': type('number.integer').describe('The total number of groups available.'),
        'num_pages?': type('number.integer').describe('The total number of pages available.'),
        'page?': type('number.integer').describe('The page number of the groups being returned.'),
        'per_page?': type('number.integer').describe(
          'The number of groups being returned per page.',
        ),
        'start_index?': type('number.integer').describe(
          'The index of the first group being returned (an integer between 1 and num_groups).',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsMultiple: t.procedure
    .input(type({ group_ids: 'string' }))
    .output(type(GroupSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsSubscribe: t.procedure
    .output(
      type({
        'groups?': type(GroupSchema)
          .array()
          .describe(
            "Updated data about the groups and the current users' membership to each group.",
          ),
        'over_group_limit?': type('boolean').describe(
          "When this is true, it means that some of the membership requests weren't processed in order to keep the user from going over the 12 group limit (the membership field of the groups can be used to determine which requests were processed).\n",
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupId: t.procedure
    .input(type({ group_id: 'string' }))
    .output(GroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsGroupIdAnswers: t.procedure
    .input(type({ group_id: 'string', body: type({ '[string]': 'string' }) }))
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsGroupIdContact: t.procedure.input(type({ group_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postGroupsGroupIdUnsubscribe: t.procedure
    .input(type({ group_id: 'string' }))
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
