import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('param', v.object({ accountId: v.string(), userId: v.string() })),
    sValidator('query', v.object({ operation: v.literal('associate-phone-number') })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        E164PhoneNumber: v.pipe(
          v.pipe(v.string(), v.regex(/^\+?[1-9]\d{1,14}$/)),
          v.description('The phone number, in E.164 format.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId#operation=associate-signin-delegate-groups',
    sValidator('param', v.object({ accountId: v.pipe(v.string(), v.regex(/.*\S.*/)) })),
    sValidator('query', v.object({ operation: v.literal('associate-signin-delegate-groups') })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        SigninDelegateGroups: v.pipe(
          v.array(SigninDelegateGroupSchema),
          v.description('The sign-in delegate groups.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/rooms/:roomId/memberships#operation=batch-create',
    sValidator(
      'param',
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        roomId: v.pipe(v.string(), v.regex(/.*\S.*/)),
      }),
    ),
    sValidator('query', v.object({ operation: v.literal('batch-create') })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        MembershipItemList: v.pipe(
          v.pipe(v.array(MembershipItemSchema), v.maxLength(50)),
          v.description('The list of membership items.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/users#operation=suspend',
    sValidator('param', v.object({ accountId: v.pipe(v.string(), v.regex(/.*\S.*/)) })),
    sValidator('query', v.object({ operation: v.literal('suspend') })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        UserIdList: v.pipe(
          v.pipe(v.array(NonEmptyStringSchema), v.maxLength(50)),
          v.description('The request containing the user IDs to suspend.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/users#operation=unsuspend',
    sValidator('param', v.object({ accountId: v.pipe(v.string(), v.regex(/.*\S.*/)) })),
    sValidator('query', v.object({ operation: v.literal('unsuspend') })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        UserIdList: v.pipe(
          v.pipe(v.array(NonEmptyStringSchema), v.maxLength(50)),
          v.description('The request containing the user IDs to unsuspend.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/users',
    sValidator('param', v.object({ accountId: v.pipe(v.string(), v.regex(/.*\S.*/)) })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'user-email': v.pipe(v.string(), v.regex(/.+@.+\..+/)),
          'user-type': v.picklist(['PrivateUser', 'SharedDevice']),
          'max-results': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(200),
          ),
          'next-token': v.string(),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/users',
    sValidator('param', v.object({ accountId: v.pipe(v.string(), v.regex(/.*\S.*/)) })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        UpdateUserRequestItems: v.pipe(
          v.pipe(v.array(UpdateUserRequestItemSchema), v.maxLength(20)),
          v.description('The request containing the user IDs and details to update.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts',
    sValidator(
      'query',
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(100)),
          'user-email': v.pipe(v.string(), v.regex(/.+@.+\..+/)),
          'next-token': v.string(),
          'max-results': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(200),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        Name: v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(100)),
          v.description('The name of the Amazon Chime account.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/bots',
    sValidator('param', v.object({ accountId: v.pipe(v.string(), v.regex(/.*\S.*/)) })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'max-results': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 99 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(99),
          ),
          'next-token': v.string(),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/bots',
    sValidator('param', v.object({ accountId: v.pipe(v.string(), v.regex(/.*\S.*/)) })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        DisplayName: v.pipe(v.string(), v.description('The bot display name.')),
        Domain: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/)),
            v.description('The domain of the Amazon Chime Enterprise account.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/rooms',
    sValidator('param', v.object({ accountId: v.pipe(v.string(), v.regex(/.*\S.*/)) })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'member-id': v.string(),
          'max-results': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 99 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(99),
          ),
          'next-token': v.string(),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/rooms',
    sValidator('param', v.object({ accountId: v.pipe(v.string(), v.regex(/.*\S.*/)) })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        Name: v.pipe(v.string(), v.description('The room name.')),
        ClientRequestToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[-_a-zA-Z0-9]*/), v.minCodePoints(2), v.maxCodePoints(64)),
            v.description('The idempotency token for the request.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/rooms/:roomId/memberships',
    sValidator(
      'param',
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        roomId: v.pipe(v.string(), v.regex(/.*\S.*/)),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          'max-results': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 99 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(99),
          ),
          'next-token': v.string(),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/rooms/:roomId/memberships',
    sValidator(
      'param',
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        roomId: v.pipe(v.string(), v.regex(/.*\S.*/)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        MemberId: v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/)),
          v.description('The Amazon Chime member ID (user ID or bot ID).'),
        ),
        Role: v.optional(
          v.pipe(v.picklist(['Administrator', 'Member']), v.description('The role of the member.')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/users#operation=create',
    sValidator('param', v.object({ accountId: v.pipe(v.string(), v.regex(/.*\S.*/)) })),
    sValidator('query', v.object({ operation: v.literal('create') })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          Username: v.pipe(v.string(), v.description('The user name.')),
          Email: v.pipe(
            v.pipe(v.string(), v.regex(/.+@.+\..+/)),
            v.description("The user's email address."),
          ),
          UserType: v.pipe(
            v.picklist(['PrivateUser', 'SharedDevice']),
            v.description('The user type.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId',
    sValidator('param', v.object({ accountId: v.pipe(v.string(), v.regex(/.*\S.*/)) })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId',
    sValidator('param', v.object({ accountId: v.pipe(v.string(), v.regex(/.*\S.*/)) })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          Name: v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(100)),
            v.description('The new name for the specified Amazon Chime account.'),
          ),
          DefaultLicense: v.pipe(
            v.picklist(['Basic', 'Plus', 'Pro', 'ProTrial']),
            v.description(
              'The default license applied when you add users to an Amazon Chime account.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:accountId',
    sValidator('param', v.object({ accountId: v.pipe(v.string(), v.regex(/.*\S.*/)) })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/bots/:botId/events-configuration',
    sValidator(
      'param',
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        botId: v.pipe(v.string(), v.regex(/.*\S.*/)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:accountId/bots/:botId/events-configuration',
    sValidator(
      'param',
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        botId: v.pipe(v.string(), v.regex(/.*\S.*/)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          OutboundEventsHTTPSEndpoint: v.pipe(
            v.string(),
            v.description('HTTPS endpoint that allows the bot to receive outgoing events.'),
          ),
          LambdaFunctionArn: v.pipe(
            v.string(),
            v.description('Lambda function ARN that allows the bot to receive outgoing events.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:accountId/bots/:botId/events-configuration',
    sValidator(
      'param',
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        botId: v.pipe(v.string(), v.regex(/.*\S.*/)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/rooms/:roomId',
    sValidator(
      'param',
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        roomId: v.pipe(v.string(), v.regex(/.*\S.*/)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/rooms/:roomId',
    sValidator(
      'param',
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        roomId: v.pipe(v.string(), v.regex(/.*\S.*/)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(v.object({ Name: v.pipe(v.string(), v.description('The room name.')) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:accountId/rooms/:roomId',
    sValidator(
      'param',
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        roomId: v.pipe(v.string(), v.regex(/.*\S.*/)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/rooms/:roomId/memberships/:memberId',
    sValidator(
      'param',
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        roomId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        memberId: v.pipe(v.string(), v.regex(/.*\S.*/)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          Role: v.pipe(
            v.picklist(['Administrator', 'Member']),
            v.description('The role of the member.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:accountId/rooms/:roomId/memberships/:memberId',
    sValidator(
      'param',
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        roomId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        memberId: v.pipe(v.string(), v.regex(/.*\S.*/)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/users/:userId#operation=disassociate-phone-number',
    sValidator('param', v.object({ accountId: v.string(), userId: v.string() })),
    sValidator('query', v.object({ operation: v.literal('disassociate-phone-number') })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId#operation=disassociate-signin-delegate-groups',
    sValidator('param', v.object({ accountId: v.pipe(v.string(), v.regex(/.*\S.*/)) })),
    sValidator('query', v.object({ operation: v.literal('disassociate-signin-delegate-groups') })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        GroupNames: v.pipe(
          v.pipe(v.array(StringSchema), v.minLength(1)),
          v.description('The sign-in delegate group names.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/settings',
    sValidator('param', v.object({ accountId: v.pipe(v.string(), v.regex(/.*\S.*/)) })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:accountId/settings',
    sValidator('param', v.object({ accountId: v.pipe(v.string(), v.regex(/.*\S.*/)) })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        AccountSettings: v.pipe(
          v.partial(
            v.object({
              DisableRemoteControl: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Setting that stops or starts remote control of shared screens during meetings.',
                  ),
                ),
              ]),
              EnableDialOut: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Setting that allows meeting participants to choose the <b>Call me at a phone number</b> option. For more information, see <a href="https://docs.aws.amazon.com/chime/latest/ug/chime-join-meeting.html">Join a Meeting without the Amazon Chime App</a>.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Settings related to the Amazon Chime account. This includes settings that start or stop remote control of shared screens, or start or stop the dial-out option in the Amazon Chime web application. For more information about these settings, see <a href="https://docs.aws.amazon.com/chime/latest/ag/policies.html">Use the Policies Page</a> in the <i>Amazon Chime Administration Guide</i>.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/bots/:botId',
    sValidator(
      'param',
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        botId: v.pipe(v.string(), v.regex(/.*\S.*/)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/bots/:botId',
    sValidator(
      'param',
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        botId: v.pipe(v.string(), v.regex(/.*\S.*/)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          Disabled: v.pipe(
            v.boolean(),
            v.description('When true, stops the specified bot from running in your account.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/retention-settings',
    sValidator('param', v.object({ accountId: v.pipe(v.string(), v.regex(/.*\S.*/)) })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:accountId/retention-settings',
    sValidator('param', v.object({ accountId: v.pipe(v.string(), v.regex(/.*\S.*/)) })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        RetentionSettings: v.pipe(
          v.partial(
            v.object({
              RoomRetentionSettings: v.intersect([
                RoomRetentionSettingsSchema,
                v.pipe(v.any(), v.description('The chat room retention settings.')),
              ]),
              ConversationRetentionSettings: v.intersect([
                ConversationRetentionSettingsSchema,
                v.pipe(v.any(), v.description('The chat conversation retention settings.')),
              ]),
            }),
          ),
          v.description(
            'The retention settings for an Amazon Chime Enterprise account that determine how long to retain items such as chat-room messages and chat-conversation messages.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/users/:userId',
    sValidator(
      'param',
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        userId: v.pipe(v.string(), v.regex(/.*\S.*/)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/users/:userId',
    sValidator(
      'param',
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        userId: v.pipe(v.string(), v.regex(/.*\S.*/)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          LicenseType: v.pipe(
            v.picklist(['Basic', 'Plus', 'Pro', 'ProTrial']),
            v.description(
              'The user license type to update. This must be a supported license type for the Amazon Chime account that the user belongs to.',
            ),
          ),
          UserType: v.pipe(
            v.picklist(['PrivateUser', 'SharedDevice']),
            v.description('The user type.'),
          ),
          AlexaForBusinessMetadata: v.pipe(
            v.partial(
              v.object({
                IsAlexaForBusinessEnabled: v.intersect([
                  BooleanSchema,
                  v.pipe(v.any(), v.description('Starts or stops Alexa for Business.')),
                ]),
                AlexaForBusinessRoomArn: v.intersect([
                  SensitiveStringSchema,
                  v.pipe(v.any(), v.description('The ARN of the room resource.')),
                ]),
              }),
            ),
            v.description(
              'The Alexa for Business metadata associated with an Amazon Chime user, used to integrate Alexa for Business with a device.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/users/:userId/settings',
    sValidator('param', v.object({ accountId: v.string(), userId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:accountId/users/:userId/settings',
    sValidator('param', v.object({ accountId: v.string(), userId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        UserSettings: v.pipe(
          v.partial(
            v.object({
              Telephony: v.intersect([
                TelephonySettingsSchema,
                v.pipe(v.any(), v.description('The telephony settings associated with the user.')),
              ]),
            }),
          ),
          v.description(
            'Settings associated with an Amazon Chime user, including inbound and outbound calling and text messaging.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/users#operation=add',
    sValidator('param', v.object({ accountId: v.pipe(v.string(), v.regex(/.*\S.*/)) })),
    sValidator('query', v.object({ operation: v.literal('add') })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        UserEmailList: v.pipe(
          v.pipe(v.array(EmailAddressSchema), v.maxLength(50)),
          v.description('The user email addresses to which to send the email invitation.'),
        ),
        UserType: v.optional(
          v.pipe(v.picklist(['PrivateUser', 'SharedDevice']), v.description('The user type.')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/users/:userId#operation=logout',
    sValidator(
      'param',
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        userId: v.pipe(v.string(), v.regex(/.*\S.*/)),
      }),
    ),
    sValidator('query', v.object({ operation: v.literal('logout') })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/conversations/:conversationId/messages/:messageId#operation=redact',
    sValidator(
      'param',
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        conversationId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        messageId: v.pipe(v.string(), v.regex(/.*\S.*/)),
      }),
    ),
    sValidator('query', v.object({ operation: v.literal('redact') })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/rooms/:roomId/messages/:messageId#operation=redact',
    sValidator(
      'param',
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        roomId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        messageId: v.pipe(v.string(), v.regex(/.*\S.*/)),
      }),
    ),
    sValidator('query', v.object({ operation: v.literal('redact') })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/bots/:botId#operation=regenerate-security-token',
    sValidator(
      'param',
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        botId: v.pipe(v.string(), v.regex(/.*\S.*/)),
      }),
    ),
    sValidator('query', v.object({ operation: v.literal('regenerate-security-token') })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/users/:userId#operation=reset-personal-pin',
    sValidator(
      'param',
      v.object({
        accountId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        userId: v.pipe(v.string(), v.regex(/.*\S.*/)),
      }),
    ),
    sValidator('query', v.object({ operation: v.literal('reset-personal-pin') })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
