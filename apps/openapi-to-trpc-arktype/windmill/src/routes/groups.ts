import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ExportedInstanceGroupSchema,
  InstanceGroupSchema,
  InstanceGroupWithWorkspacesSchema,
} from '../components'

const t = initTRPC.create()

export const groupsRouter = t.router({
  getGroupsList: t.procedure.output(type(InstanceGroupSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGroupsListWithWorkspaces: t.procedure
    .output(type(InstanceGroupWithWorkspacesSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGetName: t.procedure
    .input(type({ name: 'string' }))
    .output(InstanceGroupWithWorkspacesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsCreate: t.procedure
    .input(
      type({
        name: 'string',
        'summary?': 'string',
        'external_id?': type('string').describe(
          'IdP group the SSO groups claim links this group to: a group id or a full path such as /operators/network-team. Blank or omitted leaves it unlinked.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsUpdateName: t.procedure
    .input(
      type({
        name: 'string',
        new_summary: 'string',
        'instance_role?': type('string | null').describe(
          "Instance-level role for group members. 'superadmin', 'devops', 'user' or empty to clear.",
        ),
        'external_id?': type('string').describe(
          'IdP group the SSO groups claim links this group to: a group id or a full path such as /operators/network-team. Omitted keeps the current link, blank clears it. Refused on a group SCIM provisioned.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsDeleteName: t.procedure.input(type({ name: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postGroupsAdduserName: t.procedure
    .input(type({ name: 'string', email: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsRemoveuserName: t.procedure
    .input(type({ name: 'string', email: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsExport: t.procedure.output(type(ExportedInstanceGroupSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postGroupsOverwrite: t.procedure.input(type(ExportedInstanceGroupSchema).array()).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
