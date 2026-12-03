import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GroupDetailsSchema,
  OCSMetaSchema,
  UserDetailsGroupDisplaynameSchema,
  UserDetailsSchema,
} from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  getOcsV2PhpCloudApps: t.procedure
    .input(type({ 'filter?': "'enabled' | 'disabled' | null" }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ apps: 'string[]' }) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudAppsApp: t.procedure
    .input(type({ app: 'string' }))
    .output(
      type({
        ocs: type({ meta: OCSMetaSchema, data: type({ '[string]': type(type({})).or('null') }) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpCloudAppsApp: t.procedure
    .input(type({ app: 'string' }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpCloudAppsApp: t.procedure
    .input(type({ app: 'string' }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudGroupsGroupIdSubadmins: t.procedure
    .input(type({ groupId: type('string').and(/^.+$/) }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'string[]' }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudGroups: t.procedure
    .input(
      type({
        'search?': 'string',
        'limit?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('null'),
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ groups: 'string[]' }) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpCloudGroups: t.procedure
    .input(
      type({
        groupid: type('string').describe('ID of the group'),
        'displayname?': type('string').describe('Display name of the group'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudGroupsGroupId: t.procedure
    .input(type({ groupId: type('string').and(/^.+$/) }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ users: 'string[]' }) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpCloudGroupsGroupId: t.procedure
    .input(
      type({
        groupId: type('string').and(/^.+$/),
        key: type('string').describe("Key to update, only 'displayname'"),
        value: type('string').describe('New value for the key'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpCloudGroupsGroupId: t.procedure
    .input(type({ groupId: type('string').and(/^.+$/) }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudUsersRecent: t.procedure
    .input(
      type({
        'search?': 'string',
        'limit?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('null'),
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'enabled?': 'boolean | null',
      }),
    )
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({
            users: type({ '[string]': type(UserDetailsSchema).or(type({ id: 'string' })) }),
          }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudUsersUserIdSubadmins: t.procedure
    .input(type({ userId: 'string' }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'string[]' }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpCloudUsersUserIdSubadmins: t.procedure
    .input(type({ userId: 'string', groupid: type('string').describe('ID of the group') }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpCloudUsersUserIdSubadmins: t.procedure
    .input(type({ userId: 'string', groupid: 'string' }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsProvisioningApiApiV1ConfigApps: t.procedure
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ data: 'string[]' }) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsProvisioningApiApiV1ConfigAppsApp: t.procedure
    .input(type({ app: 'string' }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ data: 'string[]' }) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppKey: t.procedure
    .input(type({ app: 'string', key: 'string', 'defaultValue?': 'string' }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ data: 'string' }) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppKey: t.procedure
    .input(
      type({
        app: 'string',
        key: 'string',
        value: type('string').describe('New value for the key'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppKey: t.procedure
    .input(type({ app: 'string', key: 'string' }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudGroupsDetails: t.procedure
    .input(
      type({
        'search?': 'string',
        'limit?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('null'),
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({ groups: type(GroupDetailsSchema).array() }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudGroupsGroupIdUsers: t.procedure
    .input(type({ groupId: type('string').and(/^.+$/) }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ users: 'string[]' }) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudGroupsGroupIdUsersDetails: t.procedure
    .input(
      type({
        groupId: type('string').and(/^.+$/),
        'search?': 'string',
        'limit?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('null'),
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'enabled?': 'boolean | null',
      }),
    )
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({
            users: type({ '[string]': type(UserDetailsSchema).or(type({ id: 'string' })) }),
            groups: type(UserDetailsGroupDisplaynameSchema).array(),
          }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudUsers: t.procedure
    .input(
      type({
        'search?': 'string',
        'limit?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('null'),
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ users: 'string[]' }) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpCloudUsers: t.procedure
    .input(
      type({
        userid: type('string').describe('ID of the user'),
        'password?': type('string').describe('Password of the user'),
        'displayName?': type('string').describe('Display name of the user'),
        'email?': type('string').describe('Email of the user'),
        'groups?': type('string[]').describe('Groups of the user'),
        'subadmin?': type('string[]').describe('Groups where the user is subadmin'),
        'quota?': type('string').describe('Quota of the user'),
        'language?': type('string').describe('Language of the user'),
        'manager?': type('string | null').describe('Manager of the user'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ id: 'string' }) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudUsersDetails: t.procedure
    .input(
      type({
        'search?': 'string',
        'limit?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('null'),
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'enabled?': 'boolean | null',
      }),
    )
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({
            users: type({ '[string]': type(UserDetailsSchema).or(type({ id: 'string' })) }),
            groups: type(UserDetailsGroupDisplaynameSchema).array(),
          }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudUsersDisabled: t.procedure
    .input(
      type({
        'search?': 'string',
        'limit?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('null'),
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({
            users: type({ '[string]': type(UserDetailsSchema).or(type({ id: 'string' })) }),
          }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpCloudUsersSearchByPhone: t.procedure
    .input(
      type({
        location: type('string').describe('Location of the phone number (for country code)'),
        search: type({ '[string]': 'string[]' }).describe('Phone numbers to search for'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ '[string]': 'string' }) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudUsersUserId: t.procedure
    .input(type({ userId: 'string' }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: UserDetailsSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpCloudUsersUserId: t.procedure
    .input(
      type({
        userId: 'string',
        key: type('string').describe('Key that will be updated'),
        value: type('string').describe('New value for the key'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpCloudUsersUserId: t.procedure
    .input(type({ userId: 'string' }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOcsV2PhpCloudUsersUserId: t.procedure
    .input(
      type({
        userId: 'string',
        'displayName?': type('string | null').describe('New display name (null = no change)'),
        'password?': type('string | null').describe('New password (null = no change)'),
        'email?': type('string | null').describe(
          "New primary email (null = no change, '' = clear)",
        ),
        'quota?': type('string | null').describe('New quota e.g. "5 GB" (null = no change)'),
        'language?': type('string | null').describe('Language code e.g. "de" (null = no change)'),
        'manager?': type('string | null').describe(
          "Manager user ID (null = no change, '' = clear)",
        ),
        'groups?': type('string[] | null').describe(
          'Group IDs to assign (null = no change, [] = remove all)',
        ),
        'subadminGroups?': type('string[] | null').describe(
          'Subadmin group IDs (null = no change, [] = remove all)',
        ),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: UserDetailsSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudUser: t.procedure
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: UserDetailsSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudUserFields: t.procedure
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'string[]' }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudUserFieldsUserId: t.procedure
    .input(type({ userId: 'string' }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'string[]' }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudUserApps: t.procedure
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ apps: 'string[]' }) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpCloudUsersUserIdCollectionName: t.procedure
    .input(
      type({
        userId: 'string',
        collectionName: type('string').and(/^(?!enable$|disable$)[a-zA-Z0-9_]*$/),
        key: type('string').describe('Key that will be updated'),
        value: type('string').describe('New value for the key'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpCloudUsersUserIdWipe: t.procedure
    .input(type({ userId: 'string' }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpCloudUsersUserIdEnable: t.procedure
    .input(type({ userId: 'string' }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpCloudUsersUserIdDisable: t.procedure
    .input(type({ userId: 'string' }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudUsersUserIdGroups: t.procedure
    .input(type({ userId: 'string' }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ groups: 'string[]' }) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpCloudUsersUserIdGroups: t.procedure
    .input(type({ userId: 'string', 'groupid?': type('string').describe('ID of the group') }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpCloudUsersUserIdGroups: t.procedure
    .input(type({ userId: 'string', groupid: 'string' }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudUsersUserIdGroupsDetails: t.procedure
    .input(type({ userId: 'string' }))
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({ groups: type(GroupDetailsSchema).array() }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudUsersUserIdSubadminsDetails: t.procedure
    .input(type({ userId: 'string' }))
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({ groups: type(GroupDetailsSchema).array() }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpCloudUsersUserIdWelcome: t.procedure
    .input(type({ userId: 'string' }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsProvisioningApiApiV1ConfigUsersAppIdConfigKey: t.procedure
    .input(
      type({
        appId: 'string',
        configKey: 'string',
        configValue: type('string').describe('New value'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsProvisioningApiApiV1ConfigUsersAppIdConfigKey: t.procedure
    .input(type({ appId: 'string', configKey: 'string' }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsProvisioningApiApiV1ConfigUsersAppId: t.procedure
    .input(
      type({
        appId: 'string',
        configs: type({ '[string]': 'string' }).describe('Key-value pairs of the preferences'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsProvisioningApiApiV1ConfigUsersAppId: t.procedure
    .input(type({ appId: 'string', 'configKeys[]': 'string[]' }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
