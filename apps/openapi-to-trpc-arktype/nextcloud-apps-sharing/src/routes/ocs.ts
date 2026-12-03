import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  OCSMetaSchema,
  RecipientSchema,
  ShareSchema,
  StateSchema,
  UserStatusSchema,
} from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  getOcsV2PhpAppsSharingApiV1Recipients: t.procedure
    .input(
      type({
        'filterRecipientTypeClasses[]?': type(
          type(
            type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
          ).array(),
        ).or('null'),
        query: 'string',
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'id?': 'string | null',
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(RecipientSchema).array() }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSharingApiV1Secret: t.procedure
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'string' }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSharingApiV1Share: t.procedure
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: ShareSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSharingApiV1ShareIdState: t.procedure
    .input(type({ id: 'string', state: StateSchema.describe('New state of the share') }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: ShareSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSharingApiV1ShareIdUserStatus: t.procedure
    .input(
      type({
        id: 'string',
        userStatus: UserStatusSchema.describe('New user status for the share'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: ShareSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSharingApiV1ShareIdSource: t.procedure
    .input(
      type({
        id: 'string',
        class: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Type class of the source'),
        value: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Value of the source'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: ShareSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSharingApiV1ShareIdSource: t.procedure
    .input(
      type({
        id: 'string',
        class: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        value: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: ShareSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSharingApiV1ShareIdRecipient: t.procedure
    .input(
      type({
        id: 'string',
        class: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Type class of the recipient'),
        value: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Value of the recipient'),
        'instance?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .or('null')
          .describe('Instance of the recipient'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: ShareSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSharingApiV1ShareIdRecipient: t.procedure
    .input(
      type({
        id: 'string',
        class: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        value: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'instance?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).or('null'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: ShareSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSharingApiV1ShareIdRecipientSecret: t.procedure
    .input(
      type({
        id: 'string',
        class: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Type class of the recipient'),
        value: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Value of the recipient'),
        'instance?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .or('null')
          .describe('Instance of the recipient'),
        secret: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Secret of the recipient'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: ShareSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSharingApiV1ShareIdProperty: t.procedure
    .input(
      type({
        id: 'string',
        class: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Type class of the property'),
        'value?': type('string | null').describe('Value of the property'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: ShareSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSharingApiV1ShareIdPermission: t.procedure
    .input(
      type({
        id: 'string',
        class: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Type class of the permission'),
        enabled: type('boolean').describe('Enabled state of the permission'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: ShareSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSharingApiV1ShareIdRecipientPermission: t.procedure
    .input(
      type({
        id: 'string',
        recipientClass: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Type class of the recipient'),
        recipientValue: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Value of the recipient'),
        'recipientInstance?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .or('null')
          .describe('Instance of the recipient'),
        permissionClass: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Type class of the permission'),
        enabled: type('boolean').describe('Enabled state of the permission'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: ShareSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSharingApiV1ShareIdPermissionPreset: t.procedure
    .input(
      type({
        id: 'string',
        permissionPresetClass: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('New permission preset of the share'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: ShareSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSharingApiV1ShareId: t.procedure
    .input(
      type({
        id: 'string',
        'secret?': type('string | null').describe('Secret of the share'),
        'arguments?': type({ '[string]': type({}) }).describe('Arguments for accessing the share'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: ShareSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSharingApiV1ShareId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOcsV2PhpAppsSharingApiV1Shares: t.procedure
    .input(
      type({
        'filterSourceTypeClass?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).or('null'),
        'filterSourceTypeValue?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).or('null'),
        'filterState?': type(StateSchema).or('null'),
        'filterUserStatus?': type(UserStatusSchema).or('null'),
        'lastShareID?': 'string | null',
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(ShareSchema).array() }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
