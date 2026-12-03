import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AccessTokenResponseSchemaSchema, GoTrueSecuritySchema } from '../components'

const t = initTRPC.create()

export const tokenRouter = t.router({
  postToken: t.procedure
    .input(
      type({
        grant_type: "'password' | 'refresh_token' | 'id_token' | 'pkce' | 'web3'",
        'refresh_token?': 'string',
        'password?': 'string',
        'email?': 'string.email',
        'phone?': 'string',
        'id_token?': 'string',
        'access_token?': type('string').describe(
          'Provide only when `grant_type` is `id_token` and the provided ID token requires the presence of an access token to be accepted (usually by having an `at_hash` claim).',
        ),
        'nonce?': 'string',
        'provider?': "'google' | 'apple' | 'azure' | 'facebook' | 'keycloak'",
        'client_id?': 'string',
        'issuer?': type('string').describe(
          'If `provider` is `azure` then you can specify any Azure OIDC issuer string here, which will be used for verification.',
        ),
        'gotrue_meta_security?': GoTrueSecuritySchema,
        'auth_code?': 'string.uuid',
        'code_verifier?': 'string',
        'message?': type('string').describe(
          'Signed message for Web3 authentication following the Sign in with Solana (SIWS) or Sign in with Ethereum (SIWE) standard. Must include: `Issued At`, `URI`, `Version`.\n',
        ),
        'signature?': type('string').describe(
          'The signature of the message for Web3 authentication. \nFor Solana: Base64 or Base64-URL encoded. \nFor Ethereum: hexadecimal string with 0x prefix.\n',
        ),
        'chain?': type("'solana' | 'ethereum'").describe(
          'What blockchain is the Web3 message and signature for.',
        ),
      }),
    )
    .output(AccessTokenResponseSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
