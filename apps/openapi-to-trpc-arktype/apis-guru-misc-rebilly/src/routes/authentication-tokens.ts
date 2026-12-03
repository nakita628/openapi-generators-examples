import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AclSchema,
  AuthenticationTokenSchema,
  CustomerJWTSchema,
  CustomerLinkSchema,
  ResourceIdSchema,
  ServerTimestampSchema,
} from '../components'

const t = initTRPC.create()

export const authenticationTokensRouter = t.router({
  getAuthenticationTokens: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 0 & number.integer <= 1000',
        'offset?': 'number.integer >= 0',
      }),
    )
    .output(type(AuthenticationTokenSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthenticationTokens: t.procedure
    .input(AuthenticationTokenSchema)
    .output(AuthenticationTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticationTokensToken: t.procedure
    .input(type({ token: 'string' }))
    .output(AuthenticationTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthenticationTokensToken: t.procedure.input(type({ token: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthenticationTokensTokenExchange: t.procedure
    .input(
      type({
        token: 'string',
        '_links?': type(type(CustomerLinkSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('The links related to resource.'),
        'acl?': AclSchema,
        'createdTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Session created time.'),
        'customClaims?': 'unknown',
        'customerId?': ResourceIdSchema.describe("The customer's ID."),
        'expiredTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Session expired time. Defaults to one hour.'),
        'id?': ResourceIdSchema.describe('The session identifier string.'),
        'invalidate?': type('boolean').describe(
          'Whether to invalidate token after exchange or not.',
        ),
        'oneTimePassword?': type('string')
          .and(/^[0-9]{6}$/)
          .describe('The one time password sent via an email. Should contain digits only.'),
        'type?': type("'customer'").describe('Session type.'),
        'updatedTime?': ServerTimestampSchema.describe('Session updated time.'),
      }),
    )
    .output(CustomerJWTSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
