import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GroupCategorySchema, GroupNewSchema, GroupSchema } from '../components'

const t = initTRPC.create()

export const groupsRouter = t.router({
  getGroups: t.procedure
    .output(
      type({
        action: type("'listGroups'").describe('The id of the action'),
        data: type({ groups: type(GroupSchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroups: t.procedure
    .input(GroupNewSchema)
    .output(
      type({
        action: type("'createGroup'").describe('The id of the action'),
        data: type({ groups: type(GroupSchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroupsCategories: t.procedure
    .input(GroupCategorySchema)
    .output(
      type({
        action: type("'CreateGroupCategory'").describe('The id of the action'),
        data: type({ groupCategories: type(GroupCategorySchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsCategoriesGroupCategoryId: t.procedure
    .input(type({ groupCategoryId: type('string.uuid').describe('Group category id') }))
    .output(
      type({
        action: type("'GetGroupCategoryDetails'").describe('The id of the action'),
        data: type({ groupCategories: type(GroupCategorySchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsCategoriesGroupCategoryId: t.procedure
    .input(
      type({
        groupCategoryId: type('string.uuid').describe('Group category id'),
        'description?': type('string').describe('Group category description'),
        name: type('string').describe('Name of the group category'),
        parent: type('string.uuid').describe('The parent category of the groups'),
      }),
    )
    .output(
      type({
        action: type("'UpdateGroupCategory'").describe('The id of the action'),
        data: type({ groupCategories: type(GroupCategorySchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsCategoriesGroupCategoryId: t.procedure
    .input(type({ groupCategoryId: type('string.uuid').describe('Group category id') }))
    .output(
      type({
        action: type("'DeleteGroupCategory'").describe('The id of the action'),
        data: type({ groupCategories: type(GroupCategorySchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsTree: t.procedure
    .output(
      type({
        action: type("'GetGroupTree'").describe('The id of the action'),
        data: type({ groupCategories: type({}).describe('Group tree') }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupId: t.procedure
    .input(type({ groupId: 'string.uuid' }))
    .output(
      type({
        action: type("'groupDetails'").describe('The id of the action'),
        data: type({ groups: type(GroupSchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsGroupId: t.procedure
    .input(
      type({
        groupId: 'string.uuid',
        'category?': type('string.uuid').describe("Id of the new group's category"),
        'description?': type('string').describe('Group description'),
        'displayName?': type('string').describe('Name of the group'),
        'dynamic?': type('boolean').describe(
          'Should the group be dynamically refreshed (if not, it is a static group)',
        ),
        'enabled?': type('boolean').describe('Enable or disable the group'),
        'query?': type({
          'composition?': type("'and' | 'or'").describe(
            'Boolean operator to use between each  `where` criteria.',
          ),
          'select?': type('string').describe(
            'What kind of data we want to include. Here we can get policy servers/relay by setting `nodeAndPolicyServer`. Only used if `where` is defined.',
          ),
          'where?': type(
            type({
              'attribute?': type('string').describe('Attribute to compare'),
              'comparator?': type('string').describe('Comparator to use'),
              'objectType?': type('string').describe('Type of the object'),
              'value?': type('string').describe('Value to compare against'),
            }),
          )
            .array()
            .describe('List of criteria'),
        }).describe('The criteria defining the group. If not provided, the group will be empty.'),
      }),
    )
    .output(
      type({
        action: type("'updateGroup'").describe('The id of the action'),
        data: type({ groups: type(GroupSchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsGroupId: t.procedure
    .input(type({ groupId: 'string.uuid' }))
    .output(
      type({
        action: type("'deleteGroup'").describe('The id of the action'),
        data: type({ groups: type(GroupSchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsGroupIdReload: t.procedure
    .input(type({ groupId: 'string.uuid' }))
    .output(
      type({
        action: type("'reloadGroup'").describe('The id of the action'),
        data: type({ groups: type(GroupSchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
