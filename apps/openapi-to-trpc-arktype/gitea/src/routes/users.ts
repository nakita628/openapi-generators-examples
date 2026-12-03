import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccessTokenSchema,
  ActivitySchema,
  GPGKeySchema,
  OrganizationPermissionsSchema,
  OrganizationSchema,
  ProjectSchema,
  PublicKeySchema,
  RepositorySchema,
  UserHeatmapDataSchema,
  UserSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsersSearch: t.procedure
    .input(
      type({
        'q?': 'string',
        'uid?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(type({ 'data?': type(UserSchema).array(), 'ok?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsername: t.procedure
    .input(type({ username: 'string' }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameActivitiesFeeds: t.procedure
    .input(
      type({
        username: 'string',
        'only-performed-by?': 'boolean',
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(type(ActivitySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameFollowers: t.procedure
    .input(type({ username: 'string', 'page?': 'number.integer', 'limit?': 'number.integer' }))
    .output(type(UserSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameFollowing: t.procedure
    .input(type({ username: 'string', 'page?': 'number.integer', 'limit?': 'number.integer' }))
    .output(type(UserSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameFollowingTarget: t.procedure
    .input(type({ username: 'string', target: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameGpgKeys: t.procedure
    .input(type({ username: 'string', 'page?': 'number.integer', 'limit?': 'number.integer' }))
    .output(type(GPGKeySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameHeatmap: t.procedure
    .input(type({ username: 'string' }))
    .output(type(UserHeatmapDataSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameKeys: t.procedure
    .input(
      type({
        username: 'string',
        'fingerprint?': 'string',
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(type(PublicKeySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameOrgs: t.procedure
    .input(type({ username: 'string', 'page?': 'number.integer', 'limit?': 'number.integer' }))
    .output(type(OrganizationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameOrgsOrgPermissions: t.procedure
    .input(type({ username: 'string', org: 'string' }))
    .output(OrganizationPermissionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameProjects: t.procedure
    .input(
      type({
        username: 'string',
        'state?': "'open' | 'closed' | 'all'",
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(type(ProjectSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameRepos: t.procedure
    .input(type({ username: 'string', 'page?': 'number.integer', 'limit?': 'number.integer' }))
    .output(type(RepositorySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameStarred: t.procedure
    .input(type({ username: 'string', 'page?': 'number.integer', 'limit?': 'number.integer' }))
    .output(type(RepositorySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameSubscriptions: t.procedure
    .input(type({ username: 'string', 'page?': 'number.integer', 'limit?': 'number.integer' }))
    .output(type(RepositorySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameTokens: t.procedure
    .input(type({ username: 'string', 'page?': 'number.integer', 'limit?': 'number.integer' }))
    .output(type(AccessTokenSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUsernameTokens: t.procedure
    .input(type({ username: 'string', name: 'string', 'scopes?': 'string[]' }))
    .output(AccessTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUsernameTokensToken: t.procedure
    .input(type({ username: 'string', token: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
