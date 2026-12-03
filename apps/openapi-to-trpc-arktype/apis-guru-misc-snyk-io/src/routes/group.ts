import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const groupRouter = t.router({
  postGroupGroupIdAudit: t.procedure
    .input(
      type({
        groupId: 'string',
        'from?': 'string',
        'to?': 'string',
        'page?': 'number',
        'sortOrder?': 'string',
        'filters?': type({
          'email?': type('string').describe(
            "User email address. Will fetch only audit logs originated from this user's actions. Ignored if the userId filter is set.",
          ),
          'event?': type
            .enumerated(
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
            )
            .describe(
              'Will return only logs for this specific event. Only one of event and excludeEvent may be specified in a request.',
            ),
          'excludeEvent?': type
            .enumerated(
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
            )
            .describe(
              'Will return logs except logs for this event. Only one of event and excludeEvent may be specified in a request.',
            ),
          'projectId?': type('string').describe('Will return only logs for this specific project.'),
          'userId?': type('string').describe(
            "User public ID. Will fetch only audit logs originated from this user's actions.",
          ),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupGroupIdMembers: t.procedure
    .input(type({ groupId: 'string' }))
    .output(type('unknown[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupGroupIdOrgOrgIdMembers: t.procedure
    .input(
      type({
        groupId: 'string',
        orgId: 'string',
        'role?': type('string').describe('The role of the user, "admin" or "collaborator".'),
        'userId?': type('string').describe('The id of the user.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupGroupIdOrgs: t.procedure
    .input(type({ groupId: 'string', 'perPage?': 'number', 'page?': 'number', 'name?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupGroupIdRoles: t.procedure.input(type({ groupId: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGroupGroupIdSettings: t.procedure.input(type({ groupId: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putGroupGroupIdSettings: t.procedure.input(type({ groupId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGroupGroupIdTags: t.procedure
    .input(type({ groupId: 'string', 'perPage?': 'number', 'page?': 'number' }))
    .output(type({ 'tags?': 'unknown[]' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupGroupIdTagsDelete: t.procedure
    .input(
      type({
        groupId: 'string',
        'force?': type('boolean').describe(
          'force delete tag that has entities (default is `false`).',
        ),
        'key?': type('string').describe('Valid tag key.'),
        'value?': type('string').describe('Valid tag value.'),
      }),
    )
    .output(
      type({
        'force?': type('boolean').describe(
          'force delete tag that has entities (default is `false`).',
        ),
        'key?': type('string').describe('Valid tag key.'),
        'value?': type('string').describe('Valid tag value.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
