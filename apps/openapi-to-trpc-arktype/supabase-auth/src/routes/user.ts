import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { UserSchemaSchema } from '../components'

const t = initTRPC.create()

export const userRouter = t.router({
  getUser: t.procedure.output(UserSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putUser: t.procedure
    .input(
      type({
        'email?': 'string.email',
        'phone?': 'string',
        'password?': 'string',
        'nonce?': 'string',
        'data?': type({}),
        'app_metadata?': type({}),
        'channel?': "'sms' | 'whatsapp'",
      }),
    )
    .output(UserSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserIdentitiesAuthorize: t.procedure
    .input(
      type({
        provider: type('string').and(/^[a-zA-Z0-9]+$/),
        scopes: type('string').and(/[^ ]+( +[^ ]+)*/),
        'redirect_to?': 'string.url',
        'code_challenge_method?': "'plain' | 's256'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserIdentitiesIdentityId: t.procedure
    .input(type({ identityId: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserOauthGrants: t.procedure
    .output(
      type(
        type({
          'client?': type({
            'id?': type('string.uuid').describe('Unique client identifier'),
            'name?': type('string').describe('Human-readable name of the client application'),
            'uri?': type('string.url').describe("URL of the client application's homepage"),
            'logo_uri?': type('string.url').describe("URL of the client application's logo"),
          }).describe('OAuth client details'),
          'scopes?': type('string[]').describe('List of scopes granted to this client'),
          'granted_at?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Timestamp when grant was authorized'),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserOauthGrants: t.procedure.input(type({ client_id: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
