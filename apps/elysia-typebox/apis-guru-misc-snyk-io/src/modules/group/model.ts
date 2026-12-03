import { t, type UnwrapSchema } from 'elysia'

export const GroupModel = {
  GetGroupLevelAuditLogsParams: t.Object({ groupId: t.String() }),
  GetGroupLevelAuditLogsQuery: t.Object({
    from: t.Optional(t.String()),
    to: t.Optional(t.String()),
    page: t.Optional(t.Number()),
    sortOrder: t.Optional(t.String()),
  }),
  GetGroupLevelAuditLogsBody: t.Object(
    {
      filters: t.Optional(
        t.Object({
          email: t.Optional(
            t.String({
              description:
                "User email address. Will fetch only audit logs originated from this user's actions. Ignored if the userId filter is set.",
            }),
          ),
          event: t.Optional(
            t.UnionEnum(
              [
                'api.access',
                'group.cloud_config.settings.edit',
                'group.create',
                'group.delete',
                'group.edit',
                'group.feature_flags.edit',
                'group.notification_settings.edit',
                'group.org.add',
                'group.org.remove',
                'group.policy.create',
                'group.policy.delete',
                'group.policy.edit',
                'group.request_access_settings.edit',
                'group.role.create',
                'group.role.edit',
                'group.service_account.create',
                'group.service_account.delete',
                'group.service_account.edit',
                'group.settings.edit',
                'group.settings.feature_flag.edit',
                'group.sso.auth0_connection.create',
                'group.sso.auth0_connection.edit',
                'group.sso.create',
                'group.sso.edit',
                'group.tag.create',
                'group.tag.delete',
                'group.user.add',
                'group.user.provision.accept',
                'group.user.provision.create',
                'group.user.provision.delete',
                'group.user.remove',
                'group.user.role.edit',
              ],
              {
                description:
                  'Will return only logs for this specific event. Only one of event and excludeEvent may be specified in a request.',
                default: undefined,
              },
            ),
          ),
          excludeEvent: t.Optional(
            t.UnionEnum(
              [
                'api.access',
                'group.cloud_config.settings.edit',
                'group.create',
                'group.delete',
                'group.edit',
                'group.feature_flags.edit',
                'group.notification_settings.edit',
                'group.org.add',
                'group.org.remove',
                'group.policy.create',
                'group.policy.delete',
                'group.policy.edit',
                'group.request_access_settings.edit',
                'group.role.create',
                'group.role.edit',
                'group.service_account.create',
                'group.service_account.delete',
                'group.service_account.edit',
                'group.settings.edit',
                'group.settings.feature_flag.edit',
                'group.sso.auth0_connection.create',
                'group.sso.auth0_connection.edit',
                'group.sso.create',
                'group.sso.edit',
                'group.tag.create',
                'group.tag.delete',
                'group.user.add',
                'group.user.provision.accept',
                'group.user.provision.create',
                'group.user.provision.delete',
                'group.user.remove',
                'group.user.role.edit',
              ],
              {
                description:
                  'Will return logs except logs for this event. Only one of event and excludeEvent may be specified in a request.',
                default: undefined,
              },
            ),
          ),
          projectId: t.Optional(
            t.String({ description: 'Will return only logs for this specific project.' }),
          ),
          userId: t.Optional(
            t.String({
              description:
                "User public ID. Will fetch only audit logs originated from this user's actions.",
            }),
          ),
        }),
      ),
    },
    { example: { filters: { event: 'api.access', excludeEvent: 'api.access' } } },
  ),
  ListAllMembersInAGroupParams: t.Object({ groupId: t.String() }),
  AddAMemberToAnOrganizationWithinAGroupParams: t.Object({
    groupId: t.String(),
    orgId: t.String(),
  }),
  AddAMemberToAnOrganizationWithinAGroupBody: t.Object(
    {
      role: t.Optional(
        t.String({ description: 'The role of the user, "admin" or "collaborator".' }),
      ),
      userId: t.Optional(t.String({ description: 'The id of the user.' })),
    },
    { example: { role: '', userId: '' } },
  ),
  ListAllOrganizationsInAGroupParams: t.Object({ groupId: t.String() }),
  ListAllOrganizationsInAGroupQuery: t.Object({
    perPage: t.Optional(t.Number({ default: 100 })),
    page: t.Optional(t.Number()),
    name: t.Optional(t.String()),
  }),
  ListAllRolesInAGroupParams: t.Object({ groupId: t.String() }),
  ViewGroupSettingsParams: t.Object({ groupId: t.String() }),
  UpdateGroupSettingsParams: t.Object({ groupId: t.String() }),
  ListAllTagsInAGroupParams: t.Object({ groupId: t.String() }),
  ListAllTagsInAGroupQuery: t.Object({
    perPage: t.Optional(t.Number()),
    page: t.Optional(t.Number()),
  }),
  DeleteTagFromGroupParams: t.Object({ groupId: t.String() }),
  DeleteTagFromGroupBody: t.Object(
    {
      force: t.Optional(
        t.Boolean({ description: 'force delete tag that has entities (default is `false`).' }),
      ),
      key: t.Optional(t.String({ description: 'Valid tag key.' })),
      value: t.Optional(t.String({ description: 'Valid tag value.' })),
    },
    { example: { force: false, key: '', value: '' } },
  ),
} as const

export type GroupModel = { [k in keyof typeof GroupModel]: UnwrapSchema<(typeof GroupModel)[k]> }
