import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EnforcedTlsRequestResponseSchema,
  EventWebhookResponseSchema,
  EventWebhookUpdateOauthRequestSchema,
  ParseSettingSchema,
  UserProfileSchema,
  UserScheduledSendStatusSchema,
} from '../components'

const t = initTRPC.create()

export const userRouter = t.router({
  getUserAccount: t.procedure
    .output(
      type({
        reputation: type('number').describe('The sender reputation for this user.'),
        type: type("'free' | 'paid'").describe('The type of account for this user.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserCredits: t.procedure
    .output(
      type({
        last_reset: type('string').describe('The date that your credit balance was last reset.'),
        next_reset: type('string').describe(
          'The next date that your credit balance will be reset.',
        ),
        overage: type('number.integer').describe(
          'The number of overdrawn credits for your account.',
        ),
        remain: type('number.integer').describe(
          'The remaining number of credits available on your account.',
        ),
        reset_frequency: type('string').describe(
          'The frequency at which your credit balance will be reset.',
        ),
        total: type('number.integer').describe(
          'The total number of credits assigned to your account.',
        ),
        used: type('number.integer').describe('The number of credits that you have used.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserEmail: t.procedure
    .output(
      type({
        email: type('string.email').describe(
          'The email address currently on file for your account.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserEmail: t.procedure
    .input(
      type({
        'email?': type('string').describe(
          'The new email address that you would like to use for your account.',
        ),
      }),
    )
    .output(
      type({
        email: type('string.email').describe('The current email address on file for your account.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserPassword: t.procedure
    .input(
      type({
        new_password: type('string').describe(
          'The new password you would like to use for your account.',
        ),
        old_password: type('string').describe('The old password for your account.'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserProfile: t.procedure
    .output(
      type({
        address: type('string').describe("The user's address."),
        'address2?': type('string').describe("The second line of the user's address."),
        city: type('string').describe("The user's city."),
        company: type('string').describe("The name of the user's company."),
        country: type('string').describe("The user's country."),
        first_name: type('string').describe("The user's first name."),
        last_name: type('string').describe("The user's last name."),
        phone: type('string').describe("The user's phone number."),
        state: type('string').describe("The user's state."),
        website: type('string').describe("The user's website URL."),
        zip: type('string').describe("The user's zip code."),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserProfile: t.procedure
    .input(UserProfileSchema)
    .output(UserProfileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserScheduledSends: t.procedure
    .output(type(UserScheduledSendStatusSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserScheduledSends: t.procedure
    .input(
      type({
        batch_id: type('string')
          .and(/^[a-zA-Z0-9]/)
          .describe('The batch ID is the identifier that your scheduled mail sends share.'),
        status: type("'pause' | 'cancel'").describe(
          'The status of the send you would like to implement. This can be pause or cancel. To delete a pause or cancel status see DELETE /v3/user/scheduled_sends/{batch_id}',
        ),
      }),
    )
    .output(UserScheduledSendStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserScheduledSendsBatchId: t.procedure
    .input(type({ batch_id: 'string' }))
    .output(type(UserScheduledSendStatusSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserScheduledSendsBatchId: t.procedure.input(type({ batch_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchUserScheduledSendsBatchId: t.procedure
    .input(
      type({
        batch_id: 'string',
        status: type("'cancel' | 'pause'").describe(
          'The status you would like the scheduled send to have.',
        ),
      }),
    )
    .output(type('unknown | null'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserSettingsEnforcedTls: t.procedure.output(EnforcedTlsRequestResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchUserSettingsEnforcedTls: t.procedure
    .input(EnforcedTlsRequestResponseSchema)
    .output(EnforcedTlsRequestResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUsername: t.procedure
    .output(
      type({
        user_id: type('number.integer').describe('The user ID for your account.'),
        username: type('string').describe('Your account username.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUsername: t.procedure
    .input(
      type({
        'username?': type('string').describe(
          'The new username you would like to use for your account.',
        ),
      }),
    )
    .output(
      type({ username: type('string').describe('The current username on file for your account.') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserWebhooksEventSettings: t.procedure.output(EventWebhookResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchUserWebhooksEventSettings: t.procedure
    .input(EventWebhookUpdateOauthRequestSchema)
    .output(EventWebhookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserWebhooksEventSettingsSigned: t.procedure
    .output(
      type({
        public_key: type('string').describe(
          'The public key you can use to verify the Twilio SendGrid signature.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserWebhooksEventSettingsSigned: t.procedure
    .input(type({ enabled: 'boolean' }))
    .output(
      type({
        public_key: type('string').describe(
          'The public key you can use to verify the Twilio SendGrid signature.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserWebhooksEventTest: t.procedure
    .input(
      type({
        'oauth_client_id?': type('string').describe(
          'The client ID Twilio SendGrid sends to your OAuth server or service provider to generate an OAuth access token. When passing data in this field, you must also include the oauth_client_secret and oauth_token_url fields.',
        ),
        'oauth_client_secret?': type('string').describe(
          'This secret is needed only once to create an access token. SendGrid will store this secret, allowing you to update your Client ID and Token URL without passing the secret to SendGrid again.  When passing data in this field, you must also include the oauth_client_id and oauth_token_url fields.',
        ),
        'oauth_token_url?': type('string').describe(
          'The URL where Twilio SendGrid sends the Client ID and Client Secret to generate an access token. This should be your OAuth server or service provider.  When passing data in this field, you must also include the oauth_client_id and oauth_client_secret fields.',
        ),
        'url?': type('string').describe(
          'The URL where you would like the test notification to be sent.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserWebhooksParseSettings: t.procedure
    .output(
      type({
        'result?': type(ParseSettingSchema)
          .array()
          .describe('The list of your current inbound parse settings.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserWebhooksParseSettings: t.procedure
    .input(ParseSettingSchema)
    .output(ParseSettingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserWebhooksParseSettingsHostname: t.procedure
    .input(type({ hostname: 'string' }))
    .output(ParseSettingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserWebhooksParseSettingsHostname: t.procedure
    .input(type({ hostname: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserWebhooksParseSettingsHostname: t.procedure
    .input(
      type({
        hostname: 'string',
        'send_raw?': type('boolean').describe(
          'Indicates if you would like SendGrid to post the original MIME-type content of your parsed email. When this parameter is set to `true`, SendGrid will send a JSON payload of the content of your email.',
        ),
        'spam_check?': type('boolean').describe(
          'Indicates if you would like SendGrid to check the content parsed from your emails for spam before POSTing them to your domain.',
        ),
        'url?': type('string').describe(
          'The public URL where you would like SendGrid to POST the data parsed from your email. Any emails sent with the given hostname provided (whose MX records have been updated to point to SendGrid) will be parsed and POSTed to this URL.',
        ),
      }),
    )
    .output(ParseSettingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserWebhooksParseStats: t.procedure
    .input(
      type({
        'limit?': 'string',
        'offset?': 'string',
        'aggregated_by?': "'day' | 'week' | 'month'",
        start_date: 'string',
        'end_date?': 'string',
      }),
    )
    .output(
      type(
        type({
          date: type('string').describe('The date that the stats were collected.'),
          stats: type(
            type({
              'metrics?': type({
                received: type('number').describe(
                  'The number of emails received and parsed by the Parse Webhook.',
                ),
              }),
            }),
          )
            .array()
            .describe('The Parse Webhook usage statistics.'),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
