import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        payorId: z.uuid().exactOptional(),
        name: z.string().exactOptional(),
        country: z
          .string()
          .meta({ examples: ['US'] })
          .exactOptional(),
        currency: z
          .string()
          .meta({ examples: ['USD'] })
          .exactOptional(),
        type: FundingAccountTypeV2Schema.exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
        sort: z
          .string()
          .regex(/[a-zA-Z]+[:desc|:asc]/)
          .default('accountName:asc')
          .exactOptional(),
        sensitive: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/fundingAccounts', sValidator('json', CreateFundingAccountRequestV2Schema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/fundingAccounts/:fundingAccountId',
    sValidator('param', z.object({ fundingAccountId: z.uuid() })),
    sValidator('query', z.object({ sensitive: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/payors/:payorId', sValidator('param', z.object({ payorId: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/sourceAccounts',
    sValidator(
      'query',
      z.object({
        physicalAccountName: z.string().exactOptional(),
        physicalAccountId: z.uuid().exactOptional(),
        payorId: z.uuid().exactOptional(),
        fundingAccountId: z.uuid().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
        sort: z
          .string()
          .regex(/[fundingRef|name|balance]+[:desc|:asc]/)
          .default('fundingRef:asc')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sourceAccounts/:sourceAccountId',
    sValidator('param', z.object({ sourceAccountId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/sourceAccounts/:sourceAccountId/fundingRequest',
    sValidator('param', z.object({ sourceAccountId: z.uuid() })),
    sValidator('json', FundingRequestV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/sourceAccounts/:sourceAccountId/transfers',
    sValidator('param', z.object({ sourceAccountId: z.uuid() })),
    sValidator('json', TransferRequestV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/supportedCountries', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/users',
    sValidator(
      'query',
      z.object({
        type: UserTypeSchema.exactOptional(),
        status: UserStatusSchema.exactOptional(),
        entityId: z.uuid().exactOptional(),
        payeeType: PayeeTypeSchema.exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
        sort: z
          .string()
          .regex(/[a-zA-Z]+[:desc|:asc]/)
          .default('email:asc')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/users/invite', sValidator('json', InviteUserRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v2/users/registration/sms', sValidator('json', RegisterSmsRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/v2/users/self', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/users/self/mfa/unregister',
    sValidator('header', z.object({ authorization: z.string().exactOptional() })),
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
  .get('/v2/users/:userId', sValidator('param', z.object({ userId: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .delete('/v2/users/:userId', sValidator('param', z.object({ userId: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .post('/v2/users/:userId/disable', sValidator('param', z.object({ userId: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .post('/v2/users/:userId/enable', sValidator('param', z.object({ userId: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/users/:userId/mfa/unregister',
    sValidator('param', z.object({ userId: z.uuid() })),
    sValidator('json', UnregisterMFARequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/users/:userId/roleUpdate',
    sValidator('param', z.object({ userId: z.uuid() })),
    sValidator('json', RoleUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/users/:userId/tokens',
    sValidator('param', z.object({ userId: z.uuid() })),
    sValidator('json', ResendTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/users/:userId/unlock', sValidator('param', z.object({ userId: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/users/:userId/userDetailsUpdate',
    sValidator('param', z.object({ userId: z.uuid() })),
    sValidator('json', UserDetailsUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
