import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  SigninDelegateGroupSchema,
  MembershipItemSchema,
  StringSchema,
  NonEmptyStringSchema,
  UpdateUserRequestItemSchema,
  SensitiveStringSchema,
  EmailAddressSchema,
  RoomRetentionSettingsSchema,
  ConversationRetentionSettingsSchema,
  BooleanSchema,
  TelephonySettingsSchema,
} from '../components'

export const accountsHandler = new Hono()
  .post(
    '/accounts/:accountId/users/:userId#operation=associate-phone-number',
    sValidator('param', type({ accountId: 'string', userId: 'string' })),
    sValidator('query', type({ operation: "'associate-phone-number'" })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        E164PhoneNumber: type('string')
          .and(/^\+?[1-9]\d{1,14}$/)
          .describe('The phone number, in E.164 format.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId#operation=associate-signin-delegate-groups',
    sValidator('param', type({ accountId: type('string').and(/.*\S.*/) })),
    sValidator('query', type({ operation: "'associate-signin-delegate-groups'" })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        SigninDelegateGroups: type(SigninDelegateGroupSchema)
          .array()
          .describe('The sign-in delegate groups.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/rooms/:roomId/memberships#operation=batch-create',
    sValidator(
      'param',
      type({ accountId: type('string').and(/.*\S.*/), roomId: type('string').and(/.*\S.*/) }),
    ),
    sValidator('query', type({ operation: "'batch-create'" })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        MembershipItemList: type(type(MembershipItemSchema).array())
          .and(type('unknown[] <= 50'))
          .describe('The list of membership items.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/users#operation=suspend',
    sValidator('param', type({ accountId: type('string').and(/.*\S.*/) })),
    sValidator('query', type({ operation: "'suspend'" })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        UserIdList: type(type(NonEmptyStringSchema).array())
          .and(type('unknown[] <= 50'))
          .describe('The request containing the user IDs to suspend.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/users#operation=unsuspend',
    sValidator('param', type({ accountId: type('string').and(/.*\S.*/) })),
    sValidator('query', type({ operation: "'unsuspend'" })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        UserIdList: type(type(NonEmptyStringSchema).array())
          .and(type('unknown[] <= 50'))
          .describe('The request containing the user IDs to unsuspend.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/users',
    sValidator('param', type({ accountId: type('string').and(/.*\S.*/) })),
    sValidator(
      'query',
      type({
        'user-email?': type('string').and(/.+@.+\..+/),
        'user-type?': "'PrivateUser' | 'SharedDevice'",
        'max-results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 200'),
        'next-token?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/users',
    sValidator('param', type({ accountId: type('string').and(/.*\S.*/) })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        UpdateUserRequestItems: type(type(UpdateUserRequestItemSchema).array())
          .and(type('unknown[] <= 20'))
          .describe('The request containing the user IDs and details to update.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts',
    sValidator(
      'query',
      type({
        'name?': type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'user-email?': type('string').and(/.+@.+\..+/),
        'next-token?': 'string',
        'max-results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 200'),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts',
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        Name: type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The name of the Amazon Chime account.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/bots',
    sValidator('param', type({ accountId: type('string').and(/.*\S.*/) })),
    sValidator(
      'query',
      type({
        'max-results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 99'),
        'next-token?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/bots',
    sValidator('param', type({ accountId: type('string').and(/.*\S.*/) })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        DisplayName: type('string').describe('The bot display name.'),
        'Domain?': type('string')
          .and(/.*\S.*/)
          .describe('The domain of the Amazon Chime Enterprise account.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/rooms',
    sValidator('param', type({ accountId: type('string').and(/.*\S.*/) })),
    sValidator(
      'query',
      type({
        'member-id?': 'string',
        'max-results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 99'),
        'next-token?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/rooms',
    sValidator('param', type({ accountId: type('string').and(/.*\S.*/) })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        Name: type('string').describe('The room name.'),
        'ClientRequestToken?': type('string')
          .and(/[-_a-zA-Z0-9]*/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The idempotency token for the request.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/rooms/:roomId/memberships',
    sValidator(
      'param',
      type({ accountId: type('string').and(/.*\S.*/), roomId: type('string').and(/.*\S.*/) }),
    ),
    sValidator(
      'query',
      type({
        'max-results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 99'),
        'next-token?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/rooms/:roomId/memberships',
    sValidator(
      'param',
      type({ accountId: type('string').and(/.*\S.*/), roomId: type('string').and(/.*\S.*/) }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        MemberId: type('string')
          .and(/.*\S.*/)
          .describe('The Amazon Chime member ID (user ID or bot ID).'),
        'Role?': type("'Administrator' | 'Member'").describe('The role of the member.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/users#operation=create',
    sValidator('param', type({ accountId: type('string').and(/.*\S.*/) })),
    sValidator('query', type({ operation: "'create'" })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'Username?': type('string').describe('The user name.'),
        'Email?': type('string')
          .and(/.+@.+\..+/)
          .describe("The user's email address."),
        'UserType?': type("'PrivateUser' | 'SharedDevice'").describe('The user type.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId',
    sValidator('param', type({ accountId: type('string').and(/.*\S.*/) })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId',
    sValidator('param', type({ accountId: type('string').and(/.*\S.*/) })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'Name?': type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The new name for the specified Amazon Chime account.'),
        'DefaultLicense?': type("'Basic' | 'Plus' | 'Pro' | 'ProTrial'").describe(
          'The default license applied when you add users to an Amazon Chime account.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:accountId',
    sValidator('param', type({ accountId: type('string').and(/.*\S.*/) })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/bots/:botId/events-configuration',
    sValidator(
      'param',
      type({ accountId: type('string').and(/.*\S.*/), botId: type('string').and(/.*\S.*/) }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:accountId/bots/:botId/events-configuration',
    sValidator(
      'param',
      type({ accountId: type('string').and(/.*\S.*/), botId: type('string').and(/.*\S.*/) }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'OutboundEventsHTTPSEndpoint?': type('string').describe(
          'HTTPS endpoint that allows the bot to receive outgoing events.',
        ),
        'LambdaFunctionArn?': type('string').describe(
          'Lambda function ARN that allows the bot to receive outgoing events.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:accountId/bots/:botId/events-configuration',
    sValidator(
      'param',
      type({ accountId: type('string').and(/.*\S.*/), botId: type('string').and(/.*\S.*/) }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/rooms/:roomId',
    sValidator(
      'param',
      type({ accountId: type('string').and(/.*\S.*/), roomId: type('string').and(/.*\S.*/) }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/rooms/:roomId',
    sValidator(
      'param',
      type({ accountId: type('string').and(/.*\S.*/), roomId: type('string').and(/.*\S.*/) }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator('json', type({ 'Name?': type('string').describe('The room name.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:accountId/rooms/:roomId',
    sValidator(
      'param',
      type({ accountId: type('string').and(/.*\S.*/), roomId: type('string').and(/.*\S.*/) }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/rooms/:roomId/memberships/:memberId',
    sValidator(
      'param',
      type({
        accountId: type('string').and(/.*\S.*/),
        roomId: type('string').and(/.*\S.*/),
        memberId: type('string').and(/.*\S.*/),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({ 'Role?': type("'Administrator' | 'Member'").describe('The role of the member.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:accountId/rooms/:roomId/memberships/:memberId',
    sValidator(
      'param',
      type({
        accountId: type('string').and(/.*\S.*/),
        roomId: type('string').and(/.*\S.*/),
        memberId: type('string').and(/.*\S.*/),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/users/:userId#operation=disassociate-phone-number',
    sValidator('param', type({ accountId: 'string', userId: 'string' })),
    sValidator('query', type({ operation: "'disassociate-phone-number'" })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId#operation=disassociate-signin-delegate-groups',
    sValidator('param', type({ accountId: type('string').and(/.*\S.*/) })),
    sValidator('query', type({ operation: "'disassociate-signin-delegate-groups'" })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        GroupNames: type(type(StringSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('The sign-in delegate group names.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/settings',
    sValidator('param', type({ accountId: type('string').and(/.*\S.*/) })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:accountId/settings',
    sValidator('param', type({ accountId: type('string').and(/.*\S.*/) })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        AccountSettings: type({
          'DisableRemoteControl?': type(BooleanSchema).and(
            type('unknown').describe(
              'Setting that stops or starts remote control of shared screens during meetings.',
            ),
          ),
          'EnableDialOut?': type(BooleanSchema).and(
            type('unknown').describe(
              'Setting that allows meeting participants to choose the <b>Call me at a phone number</b> option. For more information, see <a href="https://docs.aws.amazon.com/chime/latest/ug/chime-join-meeting.html">Join a Meeting without the Amazon Chime App</a>.',
            ),
          ),
        }).describe(
          'Settings related to the Amazon Chime account. This includes settings that start or stop remote control of shared screens, or start or stop the dial-out option in the Amazon Chime web application. For more information about these settings, see <a href="https://docs.aws.amazon.com/chime/latest/ag/policies.html">Use the Policies Page</a> in the <i>Amazon Chime Administration Guide</i>.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/bots/:botId',
    sValidator(
      'param',
      type({ accountId: type('string').and(/.*\S.*/), botId: type('string').and(/.*\S.*/) }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/bots/:botId',
    sValidator(
      'param',
      type({ accountId: type('string').and(/.*\S.*/), botId: type('string').and(/.*\S.*/) }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'Disabled?': type('boolean').describe(
          'When true, stops the specified bot from running in your account.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/retention-settings',
    sValidator('param', type({ accountId: type('string').and(/.*\S.*/) })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:accountId/retention-settings',
    sValidator('param', type({ accountId: type('string').and(/.*\S.*/) })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        RetentionSettings: type({
          'RoomRetentionSettings?': type(RoomRetentionSettingsSchema).and(
            type('unknown').describe('The chat room retention settings.'),
          ),
          'ConversationRetentionSettings?': type(ConversationRetentionSettingsSchema).and(
            type('unknown').describe('The chat conversation retention settings.'),
          ),
        }).describe(
          'The retention settings for an Amazon Chime Enterprise account that determine how long to retain items such as chat-room messages and chat-conversation messages.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/users/:userId',
    sValidator(
      'param',
      type({ accountId: type('string').and(/.*\S.*/), userId: type('string').and(/.*\S.*/) }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/users/:userId',
    sValidator(
      'param',
      type({ accountId: type('string').and(/.*\S.*/), userId: type('string').and(/.*\S.*/) }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'LicenseType?': type("'Basic' | 'Plus' | 'Pro' | 'ProTrial'").describe(
          'The user license type to update. This must be a supported license type for the Amazon Chime account that the user belongs to.',
        ),
        'UserType?': type("'PrivateUser' | 'SharedDevice'").describe('The user type.'),
        'AlexaForBusinessMetadata?': type({
          'IsAlexaForBusinessEnabled?': type(BooleanSchema).and(
            type('unknown').describe('Starts or stops Alexa for Business.'),
          ),
          'AlexaForBusinessRoomArn?': type(SensitiveStringSchema).and(
            type('unknown').describe('The ARN of the room resource.'),
          ),
        }).describe(
          'The Alexa for Business metadata associated with an Amazon Chime user, used to integrate Alexa for Business with a device.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/users/:userId/settings',
    sValidator('param', type({ accountId: 'string', userId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:accountId/users/:userId/settings',
    sValidator('param', type({ accountId: 'string', userId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        UserSettings: type({
          'Telephony?': type(TelephonySettingsSchema).and(
            type('unknown').describe('The telephony settings associated with the user.'),
          ),
        }).describe(
          'Settings associated with an Amazon Chime user, including inbound and outbound calling and text messaging.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/users#operation=add',
    sValidator('param', type({ accountId: type('string').and(/.*\S.*/) })),
    sValidator('query', type({ operation: "'add'" })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        UserEmailList: type(type(EmailAddressSchema).array())
          .and(type('unknown[] <= 50'))
          .describe('The user email addresses to which to send the email invitation.'),
        'UserType?': type("'PrivateUser' | 'SharedDevice'").describe('The user type.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/users/:userId#operation=logout',
    sValidator(
      'param',
      type({ accountId: type('string').and(/.*\S.*/), userId: type('string').and(/.*\S.*/) }),
    ),
    sValidator('query', type({ operation: "'logout'" })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/conversations/:conversationId/messages/:messageId#operation=redact',
    sValidator(
      'param',
      type({
        accountId: type('string').and(/.*\S.*/),
        conversationId: type('string').and(/.*\S.*/),
        messageId: type('string').and(/.*\S.*/),
      }),
    ),
    sValidator('query', type({ operation: "'redact'" })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/rooms/:roomId/messages/:messageId#operation=redact',
    sValidator(
      'param',
      type({
        accountId: type('string').and(/.*\S.*/),
        roomId: type('string').and(/.*\S.*/),
        messageId: type('string').and(/.*\S.*/),
      }),
    ),
    sValidator('query', type({ operation: "'redact'" })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/bots/:botId#operation=regenerate-security-token',
    sValidator(
      'param',
      type({ accountId: type('string').and(/.*\S.*/), botId: type('string').and(/.*\S.*/) }),
    ),
    sValidator('query', type({ operation: "'regenerate-security-token'" })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/users/:userId#operation=reset-personal-pin',
    sValidator(
      'param',
      type({ accountId: type('string').and(/.*\S.*/), userId: type('string').and(/.*\S.*/) }),
    ),
    sValidator('query', type({ operation: "'reset-personal-pin'" })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
