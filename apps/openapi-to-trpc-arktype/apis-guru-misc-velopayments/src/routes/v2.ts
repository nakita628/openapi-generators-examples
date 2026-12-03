import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateFundingAccountRequestV2Schema,
  FundingAccountResponseV2Schema,
  FundingAccountTypeV2Schema,
  InviteUserRequestSchema,
  ListFundingAccountsResponseV2Schema,
  ListSourceAccountResponseV2Schema,
  MFATypeSchema,
  PagedUserResponseSchema,
  PasswordRequestSchema,
  PayeeTypeSchema,
  PayeeUserSelfUpdateRequestSchema,
  PayorV2Schema,
  RegisterSmsRequestSchema,
  SelfMFATypeUnregisterRequestSchema,
  SelfUpdatePasswordRequestSchema,
  SourceAccountResponseV2Schema,
  SupportedCountriesResponseV2Schema,
  SupportedCurrencyResponseV2Schema,
  UserResponseSchema,
  UserStatusSchema,
  UserTypeSchema,
  ValidatePasswordResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  getV2Currencies: t.procedure.output(SupportedCurrencyResponseV2Schema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2FundingAccounts: t.procedure
    .input(
      type({
        'payorId?': 'string.uuid',
        'name?': 'string',
        'country?': 'string',
        'currency?': 'string',
        'type?': FundingAccountTypeV2Schema,
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'sort?': type('string').and(/[a-zA-Z]+[:desc|:asc]/),
        'sensitive?': 'boolean',
      }),
    )
    .output(ListFundingAccountsResponseV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2FundingAccounts: t.procedure.input(CreateFundingAccountRequestV2Schema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2FundingAccountsFundingAccountId: t.procedure
    .input(type({ fundingAccountId: 'string.uuid', 'sensitive?': 'boolean' }))
    .output(FundingAccountResponseV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PayorsPayorId: t.procedure
    .input(type({ payorId: 'string.uuid' }))
    .output(PayorV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SourceAccounts: t.procedure
    .input(
      type({
        'physicalAccountName?': 'string',
        'physicalAccountId?': 'string.uuid',
        'payorId?': 'string.uuid',
        'fundingAccountId?': 'string.uuid',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'sort?': type('string').and(/[fundingRef|name|balance]+[:desc|:asc]/),
      }),
    )
    .output(ListSourceAccountResponseV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SourceAccountsSourceAccountId: t.procedure
    .input(type({ sourceAccountId: 'string.uuid' }))
    .output(SourceAccountResponseV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SourceAccountsSourceAccountIdFundingRequest: t.procedure
    .input(
      type({
        sourceAccountId: 'string.uuid',
        amount: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 9999999999n || ctx.mustBe('at most 9999999999'))
          .describe('Amount to fund, decimal implied'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SourceAccountsSourceAccountIdTransfers: t.procedure
    .input(
      type({
        sourceAccountId: 'string.uuid',
        amount: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 9999999999n || ctx.mustBe('at most 9999999999'))
          .describe('Amount to transfer, in minor units'),
        currency: type('string').narrow(
          (data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'),
        ),
        toSourceAccountId: type('string.uuid').describe(
          "The 'to' source account id, which will be credited",
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SupportedCountries: t.procedure.output(SupportedCountriesResponseV2Schema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2Users: t.procedure
    .input(
      type({
        'type?': UserTypeSchema,
        'status?': UserStatusSchema,
        'entityId?': 'string.uuid',
        'payeeType?': PayeeTypeSchema,
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'sort?': type('string').and(/[a-zA-Z]+[:desc|:asc]/),
      }),
    )
    .output(PagedUserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UsersInvite: t.procedure.input(InviteUserRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2UsersRegistrationSms: t.procedure.input(RegisterSmsRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2UsersSelf: t.procedure.output(UserResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2UsersSelfMfaUnregister: t.procedure
    .input(SelfMFATypeUnregisterRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UsersSelfPassword: t.procedure.input(SelfUpdatePasswordRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2UsersSelfPasswordValidate: t.procedure
    .input(PasswordRequestSchema)
    .output(ValidatePasswordResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UsersSelfUserDetailsUpdate: t.procedure
    .input(PayeeUserSelfUpdateRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UsersUserId: t.procedure
    .input(type({ userId: 'string.uuid' }))
    .output(UserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2UsersUserId: t.procedure.input(type({ userId: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2UsersUserIdDisable: t.procedure.input(type({ userId: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2UsersUserIdEnable: t.procedure.input(type({ userId: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2UsersUserIdMfaUnregister: t.procedure
    .input(
      type({
        userId: 'string.uuid',
        mfaType: type("'YUBIKEY' | 'TOTP'").describe('The type of the MFA device'),
        'verificationCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length === 6 || ctx.mustBe('exactly 6 characters'),
          ),
        )
          .or('null')
          .describe(
            "<p>Optional property that MUST be suppied when manually verifying a user</p>\n<p>The user's smsNumber is registered via a separate endpoint and an OTP sent to them</p>\n",
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UsersUserIdRoleUpdate: t.procedure
    .input(
      type({
        userId: 'string.uuid',
        roles: type('string[]').describe(
          '<p>The role(s) for the user</p>\n<p>The role must exist</p>\n<p>The role can be a custom role or a system role but the invoker must have the permissions to assign the role</p>\n<p>System roles are: backoffice.admin, payor.master_admin, payor.admin, payor.support</p>\n',
        ),
        'verificationCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length === 6 || ctx.mustBe('exactly 6 characters'),
          ),
        )
          .or('null')
          .describe(
            "<p>Optional property that MUST be suppied when manually verifying a user</p>\n<p>The user's smsNumber is registered via a separate endpoint and an OTP sent to them</p>\n",
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UsersUserIdTokens: t.procedure
    .input(
      type({
        userId: 'string.uuid',
        tokenType: type("'INVITE_MFA_USER' | 'MFA_REGISTRATION'").describe(
          'The type of the token to resend',
        ),
        'verificationCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length === 6 || ctx.mustBe('exactly 6 characters'),
          ),
        )
          .or('null')
          .describe(
            "<p>Optional property that MUST be suppied when manually verifying a user</p>\n<p>The user's smsNumber is registered via a separate endpoint and an OTP sent to them</p>\n",
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UsersUserIdUnlock: t.procedure.input(type({ userId: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2UsersUserIdUserDetailsUpdate: t.procedure
    .input(
      type({
        userId: 'string.uuid',
        'email?': type('string.email | null').describe('the email address of the user'),
        'firstName?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        ).or('null'),
        'lastName?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        ).or('null'),
        'mfaType?': MFATypeSchema,
        'primaryContactNumber?': type(type('string').and(/^\+[1-9]\d{1,14}$/))
          .or('null')
          .describe('The main contact number for the user\n'),
        'secondaryContactNumber?': type(type('string').and(/^\+[1-9]\d{1,14}$/))
          .or('null')
          .describe('The secondary contact number for the user\n'),
        'smsNumber?': type(type('string').and(/^\+[1-9]\d{1,14}$/))
          .or('null')
          .describe('The phone number of a device that the user can receive sms messages on\n'),
        'verificationCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length === 6 || ctx.mustBe('exactly 6 characters'),
          ),
        )
          .or('null')
          .describe(
            "<p>Optional property that MUST be suppied when manually verifying a user</p>\n<p>The user's smsNumber is registered via a separate endpoint and an OTP sent to them</p>\n",
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
