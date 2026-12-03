import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccessTokenResponseSchema,
  AccessTokenValidationRequestSchema,
  AuthResponseSchema,
  CategorySchema,
  CreatePayorLinkRequestSchema,
  CreateWebhookRequestSchema,
  FundingResponseSchema,
  GetFundingsResponseSchema,
  GetPayoutStatisticsSchema,
  PageResourceFundingPayorStatusAuditResponseFundingPayorStatusAuditResponseSchema,
  PaymentChannelRulesResponseSchema,
  PaymentDeltaResponseV1Schema,
  PayorBrandingResponseSchema,
  PayorCreateApiKeyResponseSchema,
  PayorLinksResponseSchema,
  PayorV1Schema,
  PingResponseSchema,
  ResetPasswordRequestSchema,
  SupportedCountriesResponseSchema,
  WebhookResponseSchema,
  WebhooksResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1Authenticate: t.procedure
    .input(type({ 'grant_type?': 'string' }))
    .output(AuthResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DeltasFundings: t.procedure
    .input(
      type({
        payorId: 'string.uuid',
        updatedSince: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(PageResourceFundingPayorStatusAuditResponseFundingPayorStatusAuditResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DeltasPayments: t.procedure
    .input(
      type({
        payorId: 'string.uuid',
        updatedSince: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(PaymentDeltaResponseV1Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FundingsFundingId: t.procedure
    .input(type({ fundingId: 'string.uuid' }))
    .output(FundingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Logout: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PasswordReset: t.procedure.input(ResetPasswordRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PaymentChannelRules: t.procedure.output(PaymentChannelRulesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PaymentauditFundings: t.procedure
    .input(
      type({
        payorId: 'string.uuid',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'sort?': 'string',
      }),
    )
    .output(GetFundingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentauditPayoutStatistics: t.procedure
    .input(type({ 'payorId?': 'string.uuid' }))
    .output(GetPayoutStatisticsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentsPaymentIdWithdraw: t.procedure
    .input(
      type({
        paymentId: 'string.uuid',
        reason: type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Reason for withdrawal'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PayorLinks: t.procedure
    .input(
      type({
        'descendantsOfPayor?': 'string.uuid',
        'parentOfPayor?': 'string.uuid',
        'fields?': 'string',
      }),
    )
    .output(PayorLinksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PayorLinks: t.procedure.input(CreatePayorLinkRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PayorsPayorId: t.procedure
    .input(type({ payorId: 'string.uuid' }))
    .output(PayorV1Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PayorsPayorIdApplications: t.procedure
    .input(
      type({
        payorId: 'string.uuid',
        'description?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
            .narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            ),
        )
          .or('null')
          .describe('Description of the application.'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The name of the application.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PayorsPayorIdApplicationsApplicationIdKeys: t.procedure
    .input(
      type({
        payorId: 'string.uuid',
        applicationId: 'string.uuid',
        'description?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
            .narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            ),
        )
          .or('null')
          .describe('Description of the key.'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('A name for the key.'),
        roles: type(
          type(type("'velo.payor.admin' | 'velo.payor.support'").describe('Name of role')).array(),
        )
          .and(type('unknown[] == 1'))
          .describe(
            '<p>A role to assign to the key.</p>\n<p>If you want your API key to have write access then assign the role velo.payor.admin</p>\n<p>A later version will change this property from a list to string</p>\n',
          ),
      }),
    )
    .output(PayorCreateApiKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PayorsPayorIdBranding: t.procedure
    .input(type({ payorId: 'string.uuid' }))
    .output(PayorBrandingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PayorsPayorIdBrandingLogos: t.procedure
    .input(type({ payorId: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PayorsPayorIdReminderEmailsUpdate: t.procedure
    .input(type({ payorId: 'string.uuid', reminderEmailsOptOut: 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceAccountsSourceAccountIdNotifications: t.procedure
    .input(
      type({
        sourceAccountId: 'string.uuid',
        minimumBalance: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 9999999999n || ctx.mustBe('at most 9999999999'))
          .describe('Amount to set as minimum balance in minor units'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SupportedCountries: t.procedure.output(SupportedCountriesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1Validate: t.procedure
    .input(AccessTokenValidationRequestSchema)
    .output(AccessTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Webhooks: t.procedure
    .input(
      type({
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        payorId: 'string.uuid',
      }),
    )
    .output(WebhooksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Webhooks: t.procedure.input(CreateWebhookRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1WebhooksWebhookId: t.procedure
    .input(type({ webhookId: 'string.uuid' }))
    .output(WebhookResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WebhooksWebhookId: t.procedure
    .input(
      type({
        webhookId: 'string.uuid',
        'authorizationHeader?': type(
          type('string')
            .and(/.*/)
            .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
            .narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            ),
        )
          .or('null')
          .describe('the authorization header to include with the notification.'),
        'categories?': type(type(CategorySchema).array())
          .or('null')
          .describe('The notification categories to enable.'),
        'enabled?': type('boolean').describe('whether the webhook is enabled.'),
        'webhookUrl?': type('string')
          .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
          .describe('the webhook URL to use.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WebhooksWebhookIdPing: t.procedure
    .input(type({ webhookId: 'string.uuid' }))
    .output(PingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
