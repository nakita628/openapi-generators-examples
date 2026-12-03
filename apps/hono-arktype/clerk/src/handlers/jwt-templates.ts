import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const jwtTemplatesHandler = new Hono()
  .get(
    '/jwt_templates',
    sValidator(
      'query',
      type({
        'paginated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/jwt_templates',
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/jwt_templates/:template_id',
    sValidator('param', type({ template_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/jwt_templates/:template_id',
    sValidator('param', type({ template_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/jwt_templates/:template_id',
    sValidator('param', type({ template_id: 'string' })),
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
