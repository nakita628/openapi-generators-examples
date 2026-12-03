import { t, type UnwrapSchema } from 'elysia'
import {
  ExportedInstanceGroupSchema,
  InstanceGroupSchema,
  InstanceGroupWithWorkspacesSchema,
} from '../../components/schemas'

export const GroupsModel = {
  listInstanceGroupsResponse200: t.Array(InstanceGroupSchema),
  listInstanceGroupsWithWorkspacesResponse200: t.Array(InstanceGroupWithWorkspacesSchema),
  getInstanceGroupParams: t.Object({ name: t.String() }),
  createInstanceGroupBody: t.Object({
    name: t.String(),
    summary: t.Optional(t.String()),
    external_id: t.Optional(
      t.String({
        description:
          'IdP group the SSO groups claim links this group to: a group id or a full path such as /operators/network-team. Blank or omitted leaves it unlinked.',
      }),
    ),
  }),
  updateInstanceGroupParams: t.Object({ name: t.String() }),
  updateInstanceGroupBody: t.Object({
    new_summary: t.String(),
    instance_role: t.Optional(
      t.Union([
        t.String({
          description:
            "Instance-level role for group members. 'superadmin', 'devops', 'user' or empty to clear.",
        }),
        t.Null(),
      ]),
    ),
    external_id: t.Optional(
      t.String({
        description:
          'IdP group the SSO groups claim links this group to: a group id or a full path such as /operators/network-team. Omitted keeps the current link, blank clears it. Refused on a group SCIM provisioned.',
      }),
    ),
  }),
  deleteInstanceGroupParams: t.Object({ name: t.String() }),
  addUserToInstanceGroupParams: t.Object({ name: t.String() }),
  addUserToInstanceGroupBody: t.Object({ email: t.String() }),
  removeUserFromInstanceGroupParams: t.Object({ name: t.String() }),
  removeUserFromInstanceGroupBody: t.Object({ email: t.String() }),
  exportInstanceGroupsResponse200: t.Array(ExportedInstanceGroupSchema),
  overwriteInstanceGroupsBody: t.Array(ExportedInstanceGroupSchema),
} as const

export type GroupsModel = { [k in keyof typeof GroupsModel]: UnwrapSchema<(typeof GroupsModel)[k]> }
