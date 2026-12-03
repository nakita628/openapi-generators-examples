import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator('param', Type.Object({ accountId: Type.String(), userId: Type.String() })),
    tbValidator('query', Type.Object({ operation: Type.Literal('associate-phone-number') })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        E164PhoneNumber: Type.String({
          pattern: '^\\+?[1-9]\\d{1,14}$',
          description: 'The phone number, in E.164 format.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId#operation=associate-signin-delegate-groups',
    tbValidator('param', Type.Object({ accountId: Type.String({ pattern: '.*\\S.*' }) })),
    tbValidator(
      'query',
      Type.Object({ operation: Type.Literal('associate-signin-delegate-groups') }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        SigninDelegateGroups: Type.Array(SigninDelegateGroupSchema, {
          description: 'The sign-in delegate groups.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/rooms/:roomId/memberships#operation=batch-create',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String({ pattern: '.*\\S.*' }),
        roomId: Type.String({ pattern: '.*\\S.*' }),
      }),
    ),
    tbValidator('query', Type.Object({ operation: Type.Literal('batch-create') })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        MembershipItemList: Type.Array(MembershipItemSchema, {
          maxItems: 50,
          description: 'The list of membership items.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/users#operation=suspend',
    tbValidator('param', Type.Object({ accountId: Type.String({ pattern: '.*\\S.*' }) })),
    tbValidator('query', Type.Object({ operation: Type.Literal('suspend') })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        UserIdList: Type.Array(NonEmptyStringSchema, {
          maxItems: 50,
          description: 'The request containing the user IDs to suspend.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/users#operation=unsuspend',
    tbValidator('param', Type.Object({ accountId: Type.String({ pattern: '.*\\S.*' }) })),
    tbValidator('query', Type.Object({ operation: Type.Literal('unsuspend') })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        UserIdList: Type.Array(NonEmptyStringSchema, {
          maxItems: 50,
          description: 'The request containing the user IDs to unsuspend.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/users',
    tbValidator('param', Type.Object({ accountId: Type.String({ pattern: '.*\\S.*' }) })),
    tbValidator(
      'query',
      Type.Object({
        'user-email': Type.Optional(Type.String({ pattern: '.+@.+\\..+' })),
        'user-type': Type.Optional(
          Type.Union([Type.Literal('PrivateUser'), Type.Literal('SharedDevice')]),
        ),
        'max-results': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'next-token': Type.Optional(Type.String()),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/users',
    tbValidator('param', Type.Object({ accountId: Type.String({ pattern: '.*\\S.*' }) })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        UpdateUserRequestItems: Type.Array(UpdateUserRequestItemSchema, {
          maxItems: 20,
          description: 'The request containing the user IDs and details to update.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts',
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 100 })),
        'user-email': Type.Optional(Type.String({ pattern: '.+@.+\\..+' })),
        'next-token': Type.Optional(Type.String()),
        'max-results': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Name: Type.String({
          pattern: '.*\\S.*',
          minLength: 1,
          maxLength: 100,
          description: 'The name of the Amazon Chime account.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/bots',
    tbValidator('param', Type.Object({ accountId: Type.String({ pattern: '.*\\S.*' }) })),
    tbValidator(
      'query',
      Type.Object({
        'max-results': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 99,
              () => 'must be <= 99',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'next-token': Type.Optional(Type.String()),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/bots',
    tbValidator('param', Type.Object({ accountId: Type.String({ pattern: '.*\\S.*' }) })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        DisplayName: Type.String({ description: 'The bot display name.' }),
        Domain: Type.Optional(
          Type.String({
            pattern: '.*\\S.*',
            description: 'The domain of the Amazon Chime Enterprise account.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/rooms',
    tbValidator('param', Type.Object({ accountId: Type.String({ pattern: '.*\\S.*' }) })),
    tbValidator(
      'query',
      Type.Object({
        'member-id': Type.Optional(Type.String()),
        'max-results': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 99,
              () => 'must be <= 99',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'next-token': Type.Optional(Type.String()),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/rooms',
    tbValidator('param', Type.Object({ accountId: Type.String({ pattern: '.*\\S.*' }) })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Name: Type.String({ description: 'The room name.' }),
        ClientRequestToken: Type.Optional(
          Type.String({
            pattern: '[-_a-zA-Z0-9]*',
            minLength: 2,
            maxLength: 64,
            description: 'The idempotency token for the request.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/rooms/:roomId/memberships',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String({ pattern: '.*\\S.*' }),
        roomId: Type.String({ pattern: '.*\\S.*' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        'max-results': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 99,
              () => 'must be <= 99',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'next-token': Type.Optional(Type.String()),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/rooms/:roomId/memberships',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String({ pattern: '.*\\S.*' }),
        roomId: Type.String({ pattern: '.*\\S.*' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        MemberId: Type.String({
          pattern: '.*\\S.*',
          description: 'The Amazon Chime member ID (user ID or bot ID).',
        }),
        Role: Type.Optional(
          Type.Union([Type.Literal('Administrator'), Type.Literal('Member')], {
            description: 'The role of the member.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/users#operation=create',
    tbValidator('param', Type.Object({ accountId: Type.String({ pattern: '.*\\S.*' }) })),
    tbValidator('query', Type.Object({ operation: Type.Literal('create') })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Username: Type.Optional(Type.String({ description: 'The user name.' })),
        Email: Type.Optional(
          Type.String({ pattern: '.+@.+\\..+', description: "The user's email address." }),
        ),
        UserType: Type.Optional(
          Type.Union([Type.Literal('PrivateUser'), Type.Literal('SharedDevice')], {
            description: 'The user type.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId',
    tbValidator('param', Type.Object({ accountId: Type.String({ pattern: '.*\\S.*' }) })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId',
    tbValidator('param', Type.Object({ accountId: Type.String({ pattern: '.*\\S.*' }) })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Name: Type.Optional(
          Type.String({
            pattern: '.*\\S.*',
            minLength: 1,
            maxLength: 100,
            description: 'The new name for the specified Amazon Chime account.',
          }),
        ),
        DefaultLicense: Type.Optional(
          Type.Union(
            [
              Type.Literal('Basic'),
              Type.Literal('Plus'),
              Type.Literal('Pro'),
              Type.Literal('ProTrial'),
            ],
            {
              description:
                'The default license applied when you add users to an Amazon Chime account.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:accountId',
    tbValidator('param', Type.Object({ accountId: Type.String({ pattern: '.*\\S.*' }) })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/bots/:botId/events-configuration',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String({ pattern: '.*\\S.*' }),
        botId: Type.String({ pattern: '.*\\S.*' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:accountId/bots/:botId/events-configuration',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String({ pattern: '.*\\S.*' }),
        botId: Type.String({ pattern: '.*\\S.*' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        OutboundEventsHTTPSEndpoint: Type.Optional(
          Type.String({
            description: 'HTTPS endpoint that allows the bot to receive outgoing events.',
          }),
        ),
        LambdaFunctionArn: Type.Optional(
          Type.String({
            description: 'Lambda function ARN that allows the bot to receive outgoing events.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:accountId/bots/:botId/events-configuration',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String({ pattern: '.*\\S.*' }),
        botId: Type.String({ pattern: '.*\\S.*' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/rooms/:roomId',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String({ pattern: '.*\\S.*' }),
        roomId: Type.String({ pattern: '.*\\S.*' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/rooms/:roomId',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String({ pattern: '.*\\S.*' }),
        roomId: Type.String({ pattern: '.*\\S.*' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({ Name: Type.Optional(Type.String({ description: 'The room name.' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:accountId/rooms/:roomId',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String({ pattern: '.*\\S.*' }),
        roomId: Type.String({ pattern: '.*\\S.*' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/rooms/:roomId/memberships/:memberId',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String({ pattern: '.*\\S.*' }),
        roomId: Type.String({ pattern: '.*\\S.*' }),
        memberId: Type.String({ pattern: '.*\\S.*' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Role: Type.Optional(
          Type.Union([Type.Literal('Administrator'), Type.Literal('Member')], {
            description: 'The role of the member.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:accountId/rooms/:roomId/memberships/:memberId',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String({ pattern: '.*\\S.*' }),
        roomId: Type.String({ pattern: '.*\\S.*' }),
        memberId: Type.String({ pattern: '.*\\S.*' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/users/:userId#operation=disassociate-phone-number',
    tbValidator('param', Type.Object({ accountId: Type.String(), userId: Type.String() })),
    tbValidator('query', Type.Object({ operation: Type.Literal('disassociate-phone-number') })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId#operation=disassociate-signin-delegate-groups',
    tbValidator('param', Type.Object({ accountId: Type.String({ pattern: '.*\\S.*' }) })),
    tbValidator(
      'query',
      Type.Object({ operation: Type.Literal('disassociate-signin-delegate-groups') }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        GroupNames: Type.Array(StringSchema, {
          minItems: 1,
          description: 'The sign-in delegate group names.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/settings',
    tbValidator('param', Type.Object({ accountId: Type.String({ pattern: '.*\\S.*' }) })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:accountId/settings',
    tbValidator('param', Type.Object({ accountId: Type.String({ pattern: '.*\\S.*' }) })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        AccountSettings: Type.Object(
          {
            DisableRemoteControl: Type.Optional(
              Type.Intersect([
                BooleanSchema,
                Type.Any({
                  description:
                    'Setting that stops or starts remote control of shared screens during meetings.',
                }),
              ]),
            ),
            EnableDialOut: Type.Optional(
              Type.Intersect([
                BooleanSchema,
                Type.Any({
                  description:
                    'Setting that allows meeting participants to choose the <b>Call me at a phone number</b> option. For more information, see <a href="https://docs.aws.amazon.com/chime/latest/ug/chime-join-meeting.html">Join a Meeting without the Amazon Chime App</a>.',
                }),
              ]),
            ),
          },
          {
            description:
              'Settings related to the Amazon Chime account. This includes settings that start or stop remote control of shared screens, or start or stop the dial-out option in the Amazon Chime web application. For more information about these settings, see <a href="https://docs.aws.amazon.com/chime/latest/ag/policies.html">Use the Policies Page</a> in the <i>Amazon Chime Administration Guide</i>.',
          },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/bots/:botId',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String({ pattern: '.*\\S.*' }),
        botId: Type.String({ pattern: '.*\\S.*' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/bots/:botId',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String({ pattern: '.*\\S.*' }),
        botId: Type.String({ pattern: '.*\\S.*' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Disabled: Type.Optional(
          Type.Boolean({
            description: 'When true, stops the specified bot from running in your account.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/retention-settings',
    tbValidator('param', Type.Object({ accountId: Type.String({ pattern: '.*\\S.*' }) })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:accountId/retention-settings',
    tbValidator('param', Type.Object({ accountId: Type.String({ pattern: '.*\\S.*' }) })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        RetentionSettings: Type.Object(
          {
            RoomRetentionSettings: Type.Optional(
              Type.Intersect([
                RoomRetentionSettingsSchema,
                Type.Any({ description: 'The chat room retention settings.' }),
              ]),
            ),
            ConversationRetentionSettings: Type.Optional(
              Type.Intersect([
                ConversationRetentionSettingsSchema,
                Type.Any({ description: 'The chat conversation retention settings.' }),
              ]),
            ),
          },
          {
            description:
              'The retention settings for an Amazon Chime Enterprise account that determine how long to retain items such as chat-room messages and chat-conversation messages.',
          },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/users/:userId',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String({ pattern: '.*\\S.*' }),
        userId: Type.String({ pattern: '.*\\S.*' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/users/:userId',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String({ pattern: '.*\\S.*' }),
        userId: Type.String({ pattern: '.*\\S.*' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        LicenseType: Type.Optional(
          Type.Union(
            [
              Type.Literal('Basic'),
              Type.Literal('Plus'),
              Type.Literal('Pro'),
              Type.Literal('ProTrial'),
            ],
            {
              description:
                'The user license type to update. This must be a supported license type for the Amazon Chime account that the user belongs to.',
            },
          ),
        ),
        UserType: Type.Optional(
          Type.Union([Type.Literal('PrivateUser'), Type.Literal('SharedDevice')], {
            description: 'The user type.',
          }),
        ),
        AlexaForBusinessMetadata: Type.Optional(
          Type.Object(
            {
              IsAlexaForBusinessEnabled: Type.Optional(
                Type.Intersect([
                  BooleanSchema,
                  Type.Any({ description: 'Starts or stops Alexa for Business.' }),
                ]),
              ),
              AlexaForBusinessRoomArn: Type.Optional(
                Type.Intersect([
                  SensitiveStringSchema,
                  Type.Any({ description: 'The ARN of the room resource.' }),
                ]),
              ),
            },
            {
              description:
                'The Alexa for Business metadata associated with an Amazon Chime user, used to integrate Alexa for Business with a device.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/users/:userId/settings',
    tbValidator('param', Type.Object({ accountId: Type.String(), userId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:accountId/users/:userId/settings',
    tbValidator('param', Type.Object({ accountId: Type.String(), userId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        UserSettings: Type.Object(
          {
            Telephony: Type.Optional(
              Type.Intersect([
                TelephonySettingsSchema,
                Type.Any({ description: 'The telephony settings associated with the user.' }),
              ]),
            ),
          },
          {
            description:
              'Settings associated with an Amazon Chime user, including inbound and outbound calling and text messaging.',
          },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/users#operation=add',
    tbValidator('param', Type.Object({ accountId: Type.String({ pattern: '.*\\S.*' }) })),
    tbValidator('query', Type.Object({ operation: Type.Literal('add') })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        UserEmailList: Type.Array(EmailAddressSchema, {
          maxItems: 50,
          description: 'The user email addresses to which to send the email invitation.',
        }),
        UserType: Type.Optional(
          Type.Union([Type.Literal('PrivateUser'), Type.Literal('SharedDevice')], {
            description: 'The user type.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/users/:userId#operation=logout',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String({ pattern: '.*\\S.*' }),
        userId: Type.String({ pattern: '.*\\S.*' }),
      }),
    ),
    tbValidator('query', Type.Object({ operation: Type.Literal('logout') })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/conversations/:conversationId/messages/:messageId#operation=redact',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String({ pattern: '.*\\S.*' }),
        conversationId: Type.String({ pattern: '.*\\S.*' }),
        messageId: Type.String({ pattern: '.*\\S.*' }),
      }),
    ),
    tbValidator('query', Type.Object({ operation: Type.Literal('redact') })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/rooms/:roomId/messages/:messageId#operation=redact',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String({ pattern: '.*\\S.*' }),
        roomId: Type.String({ pattern: '.*\\S.*' }),
        messageId: Type.String({ pattern: '.*\\S.*' }),
      }),
    ),
    tbValidator('query', Type.Object({ operation: Type.Literal('redact') })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/bots/:botId#operation=regenerate-security-token',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String({ pattern: '.*\\S.*' }),
        botId: Type.String({ pattern: '.*\\S.*' }),
      }),
    ),
    tbValidator('query', Type.Object({ operation: Type.Literal('regenerate-security-token') })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/users/:userId#operation=reset-personal-pin',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String({ pattern: '.*\\S.*' }),
        userId: Type.String({ pattern: '.*\\S.*' }),
      }),
    ),
    tbValidator('query', Type.Object({ operation: Type.Literal('reset-personal-pin') })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
