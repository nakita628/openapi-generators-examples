import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator(
      'query',
      type({
        'payorId?': 'string.uuid',
        'name?': 'string',
        'country?': 'string',
        'currency?': 'string',
        'type?': FundingAccountTypeV2Schema,
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'sort?': type('string').and(/[a-zA-Z]+[:desc|:asc]/),
        'sensitive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/fundingAccounts', sValidator('json', CreateFundingAccountRequestV2Schema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/fundingAccounts/:fundingAccountId',
    sValidator('param', type({ fundingAccountId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'sensitive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/payors/:payorId', sValidator('param', type({ payorId: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/sourceAccounts',
    sValidator(
      'query',
      type({
        'physicalAccountName?': 'string',
        'physicalAccountId?': 'string.uuid',
        'payorId?': 'string.uuid',
        'fundingAccountId?': 'string.uuid',
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'sort?': type('string').and(/[fundingRef|name|balance]+[:desc|:asc]/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sourceAccounts/:sourceAccountId',
    sValidator('param', type({ sourceAccountId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/sourceAccounts/:sourceAccountId/fundingRequest',
    sValidator('param', type({ sourceAccountId: 'string.uuid' })),
    sValidator('json', FundingRequestV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/sourceAccounts/:sourceAccountId/transfers',
    sValidator('param', type({ sourceAccountId: 'string.uuid' })),
    sValidator('json', TransferRequestV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/supportedCountries', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/users',
    sValidator(
      'query',
      type({
        'type?': UserTypeSchema,
        'status?': UserStatusSchema,
        'entityId?': 'string.uuid',
        'payeeType?': PayeeTypeSchema,
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'sort?': type('string').and(/[a-zA-Z]+[:desc|:asc]/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/users/invite', sValidator('json', InviteUserRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v2/users/registration/sms', sValidator('json', RegisterSmsRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/v2/users/self', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/users/self/mfa/unregister',
    sValidator('header', type({ 'authorization?': 'string' })),
    sValidator('json', SelfMFATypeUnregisterRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/users/self/password', sValidator('json', SelfUpdatePasswordRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v2/users/self/password/validate', sValidator('json', PasswordRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/users/self/userDetailsUpdate',
    sValidator('json', PayeeUserSelfUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/users/:userId', sValidator('param', type({ userId: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .delete('/v2/users/:userId', sValidator('param', type({ userId: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/users/:userId/disable',
    sValidator('param', type({ userId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/users/:userId/enable', sValidator('param', type({ userId: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/users/:userId/mfa/unregister',
    sValidator('param', type({ userId: 'string.uuid' })),
    sValidator('json', UnregisterMFARequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/users/:userId/roleUpdate',
    sValidator('param', type({ userId: 'string.uuid' })),
    sValidator('json', RoleUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/users/:userId/tokens',
    sValidator('param', type({ userId: 'string.uuid' })),
    sValidator('json', ResendTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/users/:userId/unlock', sValidator('param', type({ userId: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/users/:userId/userDetailsUpdate',
    sValidator('param', type({ userId: 'string.uuid' })),
    sValidator('json', UserDetailsUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
