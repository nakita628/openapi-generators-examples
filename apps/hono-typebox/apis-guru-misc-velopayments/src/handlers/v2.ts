import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  CreateFundingAccountRequestV2Schema,
  FundingAccountTypeV2Schema,
  FundingRequestV2Schema,
  InviteUserRequestSchema,
  PasswordRequestSchema,
  PayeeTypeSchema,
  PayeeUserSelfUpdateRequestSchema,
  RegisterSmsRequestSchema,
  ResendTokenRequestSchema,
  RoleUpdateRequestSchema,
  SelfMFATypeUnregisterRequestSchema,
  SelfUpdatePasswordRequestSchema,
  TransferRequestV2Schema,
  UnregisterMFARequestSchema,
  UserDetailsUpdateRequestSchema,
  UserStatusSchema,
  UserTypeSchema,
} from '../components'

export const v2Handler = new Hono()
  .get('/v2/currencies', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/fundingAccounts',
    tbValidator(
      'query',
      Type.Object({
        payorId: Type.Optional(Type.String({ format: 'uuid' })),
        name: Type.Optional(Type.String()),
        country: Type.Optional(Type.String({ examples: ['US'] })),
        currency: Type.Optional(Type.String({ examples: ['USD'] })),
        type: Type.Optional(FundingAccountTypeV2Schema),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.String({ pattern: '[a-zA-Z]+[:desc|:asc]', default: 'accountName:asc' }),
        ),
        sensitive: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/fundingAccounts', tbValidator('json', CreateFundingAccountRequestV2Schema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/fundingAccounts/:fundingAccountId',
    tbValidator('param', Type.Object({ fundingAccountId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        sensitive: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payors/:payorId',
    tbValidator('param', Type.Object({ payorId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sourceAccounts',
    tbValidator(
      'query',
      Type.Object({
        physicalAccountName: Type.Optional(Type.String()),
        physicalAccountId: Type.Optional(Type.String({ format: 'uuid' })),
        payorId: Type.Optional(Type.String({ format: 'uuid' })),
        fundingAccountId: Type.Optional(Type.String({ format: 'uuid' })),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.String({
            pattern: '[fundingRef|name|balance]+[:desc|:asc]',
            default: 'fundingRef:asc',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sourceAccounts/:sourceAccountId',
    tbValidator('param', Type.Object({ sourceAccountId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/sourceAccounts/:sourceAccountId/fundingRequest',
    tbValidator('param', Type.Object({ sourceAccountId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', FundingRequestV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/sourceAccounts/:sourceAccountId/transfers',
    tbValidator('param', Type.Object({ sourceAccountId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', TransferRequestV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/supportedCountries', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/users',
    tbValidator(
      'query',
      Type.Object({
        type: Type.Optional(UserTypeSchema),
        status: Type.Optional(UserStatusSchema),
        entityId: Type.Optional(Type.String({ format: 'uuid' })),
        payeeType: Type.Optional(PayeeTypeSchema),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.String({ pattern: '[a-zA-Z]+[:desc|:asc]', default: 'email:asc' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/users/invite', tbValidator('json', InviteUserRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v2/users/registration/sms', tbValidator('json', RegisterSmsRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/v2/users/self', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/users/self/mfa/unregister',
    tbValidator('header', Type.Object({ authorization: Type.Optional(Type.String()) })),
    tbValidator('json', SelfMFATypeUnregisterRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/users/self/password', tbValidator('json', SelfUpdatePasswordRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v2/users/self/password/validate', tbValidator('json', PasswordRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/users/self/userDetailsUpdate',
    tbValidator('json', PayeeUserSelfUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/users/:userId',
    tbValidator('param', Type.Object({ userId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/users/:userId',
    tbValidator('param', Type.Object({ userId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/users/:userId/disable',
    tbValidator('param', Type.Object({ userId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/users/:userId/enable',
    tbValidator('param', Type.Object({ userId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/users/:userId/mfa/unregister',
    tbValidator('param', Type.Object({ userId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', UnregisterMFARequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/users/:userId/roleUpdate',
    tbValidator('param', Type.Object({ userId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', RoleUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/users/:userId/tokens',
    tbValidator('param', Type.Object({ userId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', ResendTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/users/:userId/unlock',
    tbValidator('param', Type.Object({ userId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/users/:userId/userDetailsUpdate',
    tbValidator('param', Type.Object({ userId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', UserDetailsUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
