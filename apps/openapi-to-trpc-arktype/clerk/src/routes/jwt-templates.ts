import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DeletedObjectSchema, JWTTemplateSchema } from '../components'

const t = initTRPC.create()

export const jwtTemplatesRouter = t.router({
  getJwtTemplates: t.procedure
    .input(
      type({
        'paginated?': 'boolean',
        'limit?': 'number.integer >= 1 & number.integer <= 500',
        'offset?': 'number.integer >= 0',
      }),
    )
    .output(type(JWTTemplateSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJwtTemplates: t.procedure
    .input(
      type({
        name: type('string').describe('JWT template name'),
        claims: type({}).describe('JWT template claims in JSON format'),
        'lifetime?': type('number.integer >= 30 & number.integer <= 315360000 | null').describe(
          'JWT lifetime',
        ),
        'allowed_clock_skew?': type('number.integer >= 0 & number.integer <= 300 | null').describe(
          'JWT allowed clock skew',
        ),
        'custom_signing_key?': type('boolean').describe(
          'Whether a custom signing key/algorithm is also provided for this template',
        ),
        'signing_algorithm?': type('string | null').describe(
          'The custom signing algorithm to use when minting JWTs. Required if `custom_signing_key` is `true`.',
        ),
        'signing_key?': type('string | null').describe(
          'The custom signing private key to use when minting JWTs. Required if `custom_signing_key` is `true`.',
        ),
      }),
    )
    .output(JWTTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJwtTemplatesTemplateId: t.procedure
    .input(type({ template_id: 'string' }))
    .output(JWTTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteJwtTemplatesTemplateId: t.procedure
    .input(type({ template_id: 'string' }))
    .output(DeletedObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchJwtTemplatesTemplateId: t.procedure
    .input(
      type({
        template_id: 'string',
        name: type('string').describe('JWT template name'),
        claims: type({}).describe('JWT template claims in JSON format'),
        'lifetime?': type('number.integer >= 30 & number.integer <= 315360000 | null').describe(
          'JWT lifetime',
        ),
        'allowed_clock_skew?': type('number.integer >= 0 & number.integer <= 300 | null').describe(
          'JWT allowed clock skew',
        ),
        'custom_signing_key?': type('boolean').describe(
          'Whether a custom signing key/algorithm is also provided for this template',
        ),
        'signing_algorithm?': type('string | null').describe(
          'The custom signing algorithm to use when minting JWTs. Required if `custom_signing_key` is `true`.',
        ),
        'signing_key?': type('string | null').describe(
          'The custom signing private key to use when minting JWTs. Required if `custom_signing_key` is `true`.',
        ),
      }),
    )
    .output(JWTTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
