import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateUserHierarchyGroupResponseSchema,
  DescribeUserHierarchyGroupResponseSchema,
  TagValueSchema,
} from '../components'

const t = initTRPC.create()

export const userHierarchyGroupsRouter = t.router({
  putUserHierarchyGroupsInstanceId: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        Name: type('string').describe(
          'The name of the user hierarchy group. Must not be more than 100 characters.',
        ),
        'ParentGroupId?': type('string').describe(
          'The identifier for the parent hierarchy group. The user hierarchy is created at level one if the parent group ID is null.',
        ),
        'Tags?': type({ '[string]': TagValueSchema }).describe(
          'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        ),
      }),
    )
    .output(CreateUserHierarchyGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserHierarchyGroupsInstanceIdHierarchyGroupId: t.procedure
    .input(
      type({
        HierarchyGroupId: 'string',
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      }),
    )
    .output(DescribeUserHierarchyGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserHierarchyGroupsInstanceIdHierarchyGroupId: t.procedure
    .input(
      type({
        HierarchyGroupId: 'string',
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserHierarchyGroupsInstanceIdHierarchyGroupIdName: t.procedure
    .input(
      type({
        HierarchyGroupId: 'string',
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        Name: type('string').describe(
          'The name of the hierarchy group. Must not be more than 100 characters.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
