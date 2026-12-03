import { t, type UnwrapSchema } from 'elysia'
import {
  GroupDetailsSchema,
  OCSMetaSchema,
  UserDetailsSchema,
  UserDetailsGroupDisplaynameSchema,
} from '../../components/schemas'

export const OcsModel = {
  appsGetAppsQuery: t.Object({
    filter: t.Optional(
      t.Union([t.UnionEnum(['enabled', 'disabled'], { default: null }), t.Null()]),
    ),
  }),
  appsGetAppsHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  appsGetAppsResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ apps: t.Array(t.String()) }) }),
  }),
  appsGetAppsResponse401: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  appsGetAppsResponse403: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  appsGetAppInfoParams: t.Object({ app: t.String() }),
  appsGetAppInfoHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  appsGetAppInfoResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Record(t.String(), t.Union([t.Object({}), t.Null()])),
    }),
  }),
  appsGetAppInfoResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  appsGetAppInfoResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  appsEnableParams: t.Object({ app: t.String() }),
  appsEnableHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  appsEnableResponse200: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  appsEnableResponse401: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  appsEnableResponse403: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  appsDisableParams: t.Object({ app: t.String() }),
  appsDisableHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  appsDisableResponse200: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  appsDisableResponse401: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  appsDisableResponse403: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  groupsGetSubAdminsOfGroupParams: t.Object({ groupId: t.String({ pattern: '^.+$' }) }),
  groupsGetSubAdminsOfGroupHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  groupsGetSubAdminsOfGroupResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Array(t.String()) }),
  }),
  groupsGetSubAdminsOfGroupResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  groupsGetSubAdminsOfGroupResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  groupsGetGroupsQuery: t.Object({
    search: t.Optional(t.String({ default: '' })),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({ format: 'int64', maximum: 9007199254740991, default: null }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    offset: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
  }),
  groupsGetGroupsHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  groupsGetGroupsResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ groups: t.Array(t.String()) }) }),
  }),
  groupsGetGroupsResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  groupsAddGroupHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  groupsAddGroupBody: t.Object({
    groupid: t.String({ description: 'ID of the group' }),
    displayname: t.Optional(t.String({ description: 'Display name of the group', default: '' })),
  }),
  groupsAddGroupResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  groupsAddGroupResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  groupsAddGroupResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  groupsGetGroupParams: t.Object({ groupId: t.String({ pattern: '^.+$' }) }),
  groupsGetGroupHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  groupsGetGroupResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ users: t.Array(t.String()) }) }),
  }),
  groupsGetGroupResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  groupsUpdateGroupParams: t.Object({ groupId: t.String({ pattern: '^.+$' }) }),
  groupsUpdateGroupHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  groupsUpdateGroupBody: t.Object({
    key: t.String({ description: "Key to update, only 'displayname'" }),
    value: t.String({ description: 'New value for the key' }),
  }),
  groupsUpdateGroupResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  groupsUpdateGroupResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  groupsUpdateGroupResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  groupsDeleteGroupParams: t.Object({ groupId: t.String({ pattern: '^.+$' }) }),
  groupsDeleteGroupHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  groupsDeleteGroupResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  groupsDeleteGroupResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  groupsDeleteGroupResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  usersGetLastLoggedInUsersQuery: t.Object({
    search: t.Optional(t.String({ default: '' })),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({ format: 'int64', maximum: 9007199254740991, default: null }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    offset: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    enabled: t.Optional(
      t
        .Transform(t.Union([t.Literal('null'), t.Union([t.Boolean({ default: null }), t.Null()])]))
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  usersGetLastLoggedInUsersHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  usersGetLastLoggedInUsersResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        users: t.Record(t.String(), t.Union([UserDetailsSchema, t.Object({ id: t.String() })])),
      }),
    }),
  }),
  usersGetLastLoggedInUsersResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  usersGetLastLoggedInUsersResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  usersGetUserSubAdminGroupsParams: t.Object({ userId: t.String() }),
  usersGetUserSubAdminGroupsHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  usersGetUserSubAdminGroupsResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Array(t.String()) }),
  }),
  usersGetUserSubAdminGroupsResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  usersGetUserSubAdminGroupsResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  usersAddSubAdminParams: t.Object({ userId: t.String() }),
  usersAddSubAdminHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  usersAddSubAdminBody: t.Object({ groupid: t.String({ description: 'ID of the group' }) }),
  usersAddSubAdminResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  usersAddSubAdminResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  usersAddSubAdminResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  usersRemoveSubAdminParams: t.Object({ userId: t.String() }),
  usersRemoveSubAdminQuery: t.Object({ groupid: t.String() }),
  usersRemoveSubAdminHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  usersRemoveSubAdminResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  usersRemoveSubAdminResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  usersRemoveSubAdminResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  appConfigGetAppsHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  appConfigGetAppsResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ data: t.Array(t.String()) }) }),
  }),
  appConfigGetAppsResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  appConfigGetAppsResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  appConfigGetKeysParams: t.Object({ app: t.String() }),
  appConfigGetKeysHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  appConfigGetKeysResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ data: t.Array(t.String()) }) }),
  }),
  appConfigGetKeysResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  appConfigGetKeysResponse403: t.Union([
    t.Object({
      ocs: t.Object({
        meta: OCSMetaSchema,
        data: t.Object({ data: t.Object({ message: t.String() }) }),
      }),
    }),
    t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  ]),
  appConfigGetValueParams: t.Object({ app: t.String(), key: t.String() }),
  appConfigGetValueQuery: t.Object({ defaultValue: t.Optional(t.String({ default: '' })) }),
  appConfigGetValueHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  appConfigGetValueResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ data: t.String() }) }),
  }),
  appConfigGetValueResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  appConfigGetValueResponse403: t.Union([
    t.Object({
      ocs: t.Object({
        meta: OCSMetaSchema,
        data: t.Object({ data: t.Object({ message: t.String() }) }),
      }),
    }),
    t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  ]),
  appConfigSetValueParams: t.Object({ app: t.String(), key: t.String() }),
  appConfigSetValueHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  appConfigSetValueBody: t.Object({ value: t.String({ description: 'New value for the key' }) }),
  appConfigSetValueResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  appConfigSetValueResponse400: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ data: t.Object({ message: t.String() }) }),
    }),
  }),
  appConfigSetValueResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  appConfigSetValueResponse403: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ data: t.Object({ message: t.String() }) }),
    }),
  }),
  appConfigDeleteKeyParams: t.Object({ app: t.String(), key: t.String() }),
  appConfigDeleteKeyHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  appConfigDeleteKeyResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  appConfigDeleteKeyResponse400: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ data: t.Object({ message: t.String() }) }),
    }),
  }),
  appConfigDeleteKeyResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  appConfigDeleteKeyResponse403: t.Union([
    t.Object({
      ocs: t.Object({
        meta: OCSMetaSchema,
        data: t.Object({ data: t.Object({ message: t.String() }) }),
      }),
    }),
    t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  ]),
  groupsGetGroupsDetailsQuery: t.Object({
    search: t.Optional(t.String({ default: '' })),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({ format: 'int64', maximum: 9007199254740991, default: null }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    offset: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
  }),
  groupsGetGroupsDetailsHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  groupsGetGroupsDetailsResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ groups: t.Array(GroupDetailsSchema) }) }),
  }),
  groupsGetGroupsDetailsResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  groupsGetGroupUsersParams: t.Object({ groupId: t.String({ pattern: '^.+$' }) }),
  groupsGetGroupUsersHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  groupsGetGroupUsersResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ users: t.Array(t.String()) }) }),
  }),
  groupsGetGroupUsersResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  groupsGetGroupUsersResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  groupsGetGroupUsersResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  groupsGetGroupUsersDetailsParams: t.Object({ groupId: t.String({ pattern: '^.+$' }) }),
  groupsGetGroupUsersDetailsQuery: t.Object({
    search: t.Optional(t.String({ default: '' })),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({ format: 'int64', maximum: 9007199254740991, default: null }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    offset: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    enabled: t.Optional(
      t
        .Transform(t.Union([t.Literal('null'), t.Union([t.Boolean({ default: null }), t.Null()])]))
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  groupsGetGroupUsersDetailsHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  groupsGetGroupUsersDetailsResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        users: t.Record(t.String(), t.Union([UserDetailsSchema, t.Object({ id: t.String() })])),
        groups: t.Array(UserDetailsGroupDisplaynameSchema),
      }),
    }),
  }),
  groupsGetGroupUsersDetailsResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  usersGetUsersQuery: t.Object({
    search: t.Optional(t.String({ default: '' })),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({ format: 'int64', maximum: 9007199254740991, default: null }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    offset: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
  }),
  usersGetUsersHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  usersGetUsersResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ users: t.Array(t.String()) }) }),
  }),
  usersGetUsersResponse401: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  usersAddUserHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  usersAddUserBody: t.Object({
    userid: t.String({ description: 'ID of the user' }),
    password: t.Optional(t.String({ description: 'Password of the user', default: '' })),
    displayName: t.Optional(t.String({ description: 'Display name of the user', default: '' })),
    email: t.Optional(t.String({ description: 'Email of the user', default: '' })),
    groups: t.Optional(t.Array(t.String(), { description: 'Groups of the user', default: [] })),
    subadmin: t.Optional(
      t.Array(t.String(), { description: 'Groups where the user is subadmin', default: [] }),
    ),
    quota: t.Optional(t.String({ description: 'Quota of the user', default: '' })),
    language: t.Optional(t.String({ description: 'Language of the user', default: '' })),
    manager: t.Optional(
      t.Union([t.String({ description: 'Manager of the user', default: null }), t.Null()]),
    ),
  }),
  usersAddUserResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ id: t.String() }) }),
  }),
  usersAddUserResponse401: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  usersAddUserResponse403: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  usersGetUsersDetailsQuery: t.Object({
    search: t.Optional(t.String({ default: '' })),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({ format: 'int64', maximum: 9007199254740991, default: null }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    offset: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    enabled: t.Optional(
      t
        .Transform(t.Union([t.Literal('null'), t.Union([t.Boolean({ default: null }), t.Null()])]))
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  usersGetUsersDetailsHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  usersGetUsersDetailsResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        users: t.Record(t.String(), t.Union([UserDetailsSchema, t.Object({ id: t.String() })])),
        groups: t.Array(UserDetailsGroupDisplaynameSchema),
      }),
    }),
  }),
  usersGetUsersDetailsResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  usersGetDisabledUsersDetailsQuery: t.Object({
    search: t.Optional(t.String({ default: '' })),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({ format: 'int64', maximum: 9007199254740991, default: null }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    offset: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
  }),
  usersGetDisabledUsersDetailsHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  usersGetDisabledUsersDetailsResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        users: t.Record(t.String(), t.Union([UserDetailsSchema, t.Object({ id: t.String() })])),
      }),
    }),
  }),
  usersGetDisabledUsersDetailsResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  usersSearchByPhoneNumbersHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  usersSearchByPhoneNumbersBody: t.Object({
    location: t.String({ description: 'Location of the phone number (for country code)' }),
    search: t.Record(t.String(), t.Array(t.String()), {
      description: 'Phone numbers to search for',
    }),
  }),
  usersSearchByPhoneNumbersResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Record(t.String(), t.String()) }),
  }),
  usersSearchByPhoneNumbersResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  usersSearchByPhoneNumbersResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  usersGetUserParams: t.Object({ userId: t.String() }),
  usersGetUserHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  usersGetUserResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: UserDetailsSchema }),
  }),
  usersGetUserResponse401: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  usersEditUserParams: t.Object({ userId: t.String() }),
  usersEditUserHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  usersEditUserBody: t.Object({
    key: t.String({ description: 'Key that will be updated' }),
    value: t.String({ description: 'New value for the key' }),
  }),
  usersEditUserResponse200: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  usersEditUserResponse401: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  usersDeleteUserParams: t.Object({ userId: t.String() }),
  usersDeleteUserHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  usersDeleteUserResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  usersDeleteUserResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  usersEditUserMultiFieldParams: t.Object({ userId: t.String() }),
  usersEditUserMultiFieldHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  usersEditUserMultiFieldBody: t.Object({
    displayName: t.Optional(
      t.Union([
        t.String({ description: 'New display name (null = no change)', default: null }),
        t.Null(),
      ]),
    ),
    password: t.Optional(
      t.Union([
        t.String({ description: 'New password (null = no change)', default: null }),
        t.Null(),
      ]),
    ),
    email: t.Optional(
      t.Union([
        t.String({
          description: "New primary email (null = no change, '' = clear)",
          default: null,
        }),
        t.Null(),
      ]),
    ),
    quota: t.Optional(
      t.Union([
        t.String({ description: 'New quota e.g. "5 GB" (null = no change)', default: null }),
        t.Null(),
      ]),
    ),
    language: t.Optional(
      t.Union([
        t.String({ description: 'Language code e.g. "de" (null = no change)', default: null }),
        t.Null(),
      ]),
    ),
    manager: t.Optional(
      t.Union([
        t.String({ description: "Manager user ID (null = no change, '' = clear)", default: null }),
        t.Null(),
      ]),
    ),
    groups: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description: 'Group IDs to assign (null = no change, [] = remove all)',
          default: null,
        }),
        t.Null(),
      ]),
    ),
    subadminGroups: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description: 'Subadmin group IDs (null = no change, [] = remove all)',
          default: null,
        }),
        t.Null(),
      ]),
    ),
  }),
  usersEditUserMultiFieldResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: UserDetailsSchema }),
  }),
  usersEditUserMultiFieldResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  usersEditUserMultiFieldResponse422: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ errors: t.Record(t.String(), t.String()) }),
    }),
  }),
  usersGetCurrentUserHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  usersGetCurrentUserResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: UserDetailsSchema }),
  }),
  usersGetCurrentUserResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  usersGetEditableFieldsHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  usersGetEditableFieldsResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Array(t.String()) }),
  }),
  usersGetEditableFieldsResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  usersGetEditableFieldsForUserParams: t.Object({ userId: t.String() }),
  usersGetEditableFieldsForUserHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  usersGetEditableFieldsForUserResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Array(t.String()) }),
  }),
  usersGetEditableFieldsForUserResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  usersGetEnabledAppsHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  usersGetEnabledAppsResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ apps: t.Array(t.String()) }) }),
  }),
  usersGetEnabledAppsResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  usersEditUserMultiValueParams: t.Object({
    userId: t.String(),
    collectionName: t.String({ pattern: '^(?!enable$|disable$)[a-zA-Z0-9_]*$' }),
  }),
  usersEditUserMultiValueHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  usersEditUserMultiValueBody: t.Object({
    key: t.String({ description: 'Key that will be updated' }),
    value: t.String({ description: 'New value for the key' }),
  }),
  usersEditUserMultiValueResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  usersEditUserMultiValueResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  usersWipeUserDevicesParams: t.Object({ userId: t.String() }),
  usersWipeUserDevicesHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  usersWipeUserDevicesResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  usersWipeUserDevicesResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  usersEnableUserParams: t.Object({ userId: t.String() }),
  usersEnableUserHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  usersEnableUserResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  usersEnableUserResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  usersDisableUserParams: t.Object({ userId: t.String() }),
  usersDisableUserHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  usersDisableUserResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  usersDisableUserResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  usersGetUsersGroupsParams: t.Object({ userId: t.String() }),
  usersGetUsersGroupsHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  usersGetUsersGroupsResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ groups: t.Array(t.String()) }) }),
  }),
  usersGetUsersGroupsResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  usersAddToGroupParams: t.Object({ userId: t.String() }),
  usersAddToGroupHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  usersAddToGroupBody: t.Object({
    groupid: t.Optional(t.String({ description: 'ID of the group', default: '' })),
  }),
  usersAddToGroupResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  usersAddToGroupResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  usersRemoveFromGroupParams: t.Object({ userId: t.String() }),
  usersRemoveFromGroupQuery: t.Object({ groupid: t.String() }),
  usersRemoveFromGroupHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  usersRemoveFromGroupResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  usersRemoveFromGroupResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  usersGetUsersGroupsDetailsParams: t.Object({ userId: t.String() }),
  usersGetUsersGroupsDetailsHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  usersGetUsersGroupsDetailsResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ groups: t.Array(GroupDetailsSchema) }) }),
  }),
  usersGetUsersGroupsDetailsResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  usersGetUserSubAdminGroupsDetailsParams: t.Object({ userId: t.String() }),
  usersGetUserSubAdminGroupsDetailsHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  usersGetUserSubAdminGroupsDetailsResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ groups: t.Array(GroupDetailsSchema) }) }),
  }),
  usersGetUserSubAdminGroupsDetailsResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  usersResendWelcomeMessageParams: t.Object({ userId: t.String() }),
  usersResendWelcomeMessageHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  usersResendWelcomeMessageResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  usersResendWelcomeMessageResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  preferencesSetPreferenceParams: t.Object({ appId: t.String(), configKey: t.String() }),
  preferencesSetPreferenceHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  preferencesSetPreferenceBody: t.Object({ configValue: t.String({ description: 'New value' }) }),
  preferencesSetPreferenceResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  preferencesSetPreferenceResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  preferencesSetPreferenceResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  preferencesDeletePreferenceParams: t.Object({ appId: t.String(), configKey: t.String() }),
  preferencesDeletePreferenceHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  preferencesDeletePreferenceResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  preferencesDeletePreferenceResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  preferencesDeletePreferenceResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  preferencesSetMultiplePreferencesParams: t.Object({ appId: t.String() }),
  preferencesSetMultiplePreferencesHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  preferencesSetMultiplePreferencesBody: t.Object({
    configs: t.Record(t.String(), t.String(), {
      description: 'Key-value pairs of the preferences',
    }),
  }),
  preferencesSetMultiplePreferencesResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  preferencesSetMultiplePreferencesResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  preferencesSetMultiplePreferencesResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  preferencesDeleteMultiplePreferenceParams: t.Object({ appId: t.String() }),
  preferencesDeleteMultiplePreferenceQuery: t.Object({ 'configKeys[]': t.Array(t.String()) }),
  preferencesDeleteMultiplePreferenceHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  preferencesDeleteMultiplePreferenceResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  preferencesDeleteMultiplePreferenceResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  preferencesDeleteMultiplePreferenceResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
} as const

export type OcsModel = { [k in keyof typeof OcsModel]: UnwrapSchema<(typeof OcsModel)[k]> }
