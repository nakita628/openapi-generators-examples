import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AuthKeyIdSchema,
  AuthKeySchema,
  DateRestSearchFilterSchema,
  IsReadOnlySchema,
  LimitSearchFilterSchema,
  OrganisationIdSchema,
  PageSearchFilterSchema,
  UUIDSchema,
  UserIdSchema,
} from '../components'

const t = initTRPC.create()

export const authKeysRouter = t.router({
  getAuthKeys: t.procedure
    .output(
      type(
        type({
          'AuthKey?': AuthKeySchema,
          'User?': type({ 'id?': UserIdSchema, 'email?': 'string.email' }),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthKeys: t.procedure
    .input(
      type({
        'page?': PageSearchFilterSchema,
        'limit?': LimitSearchFilterSchema,
        'id?': AuthKeyIdSchema,
        'uuid?': UUIDSchema,
        'authkey_start?': type('string').describe(
          'Search term matching the first 4 characters of the authkey',
        ),
        'authkey_end?': type('string').describe(
          'Search term matching the last 4 characters of the authkey',
        ),
        'created?': DateRestSearchFilterSchema,
        'expiration?': DateRestSearchFilterSchema,
        'read_only?': IsReadOnlySchema,
        'user_id?': UserIdSchema,
        'comment?': 'string',
        'allowed_ips?': type('string').describe('Stringified JSON array of the IP addresses.'),
        'last_used?': DateRestSearchFilterSchema,
      }),
    )
    .output(
      type(
        type({
          'AuthKey?': AuthKeySchema,
          'User?': type({ 'id?': UserIdSchema, 'email?': 'string.email' }),
        }),
      ).array(),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthKeysAddUserId: t.procedure
    .input(
      type({
        userId: UserIdSchema,
        'uuid?': UUIDSchema,
        'read_only?': IsReadOnlySchema,
        'user_id?': UserIdSchema,
        'comment?': 'string',
        'allowed_ips?': type(type(type('string').describe('IP address')).array()).or('null'),
      }),
    )
    .output(type({ 'AuthKey?': AuthKeySchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthKeysViewAuthKeyId: t.procedure
    .input(type({ authKeyId: type(AuthKeyIdSchema).or(UUIDSchema) }))
    .output(
      type({
        'AuthKey?': AuthKeySchema,
        'User?': type({
          'id?': UserIdSchema,
          'org_id?': type(OrganisationIdSchema).or('null'),
          'email?': 'string.email | null',
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthKeysEditAuthKeyId: t.procedure
    .input(
      type({
        authKeyId: type(AuthKeyIdSchema).or(UUIDSchema),
        'read_only?': IsReadOnlySchema,
        'comment?': 'string',
        'allowed_ips?': type(type(type('string').describe('IP address')).array()).or('null'),
      }),
    )
    .output(
      type({
        'AuthKey?': AuthKeySchema,
        'User?': type({
          'id?': UserIdSchema,
          'org_id?': type(OrganisationIdSchema).or('null'),
          'email?': 'string.email | null',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthKeysDeleteAuthKeyId: t.procedure
    .input(type({ authKeyId: type(AuthKeyIdSchema).or(UUIDSchema) }))
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
