import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const apiKeysHandler = new Hono()
  .get(
    '/api_keys',
    sValidator(
      'query',
      type({
        'type?': type('string').narrow(
          (data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
        ),
        subject: type('string').and(/^(user|org|mch|scim)_\w{27}$/),
        'include_invalid?': "'true' | 'false'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1 & number <= 100'),
        'offset?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .to('number >= 0'),
          ).or('null'),
        ),
        'query?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api_keys',
    sValidator(
      'json',
      type({
        'type?': type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
        name: type('string')
          .and(/^(\S(.*\S)?)?$/)
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters')),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        ).or('null'),
        subject: type('string').and(/^(user|org|mch|scim)_\w{27}$/),
        'claims?': 'unknown | null',
        'scopes?': 'string[]',
        'created_by?': type(type('string').and(/^user_\w{27}$/)).or('null'),
        'seconds_until_expiration?': 'number > 0 & number <= 2147483647 | null',
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api_keys/:apiKeyID',
    sValidator('param', type({ apiKeyID: type('string').and(/^(ak|api_key)_[0-9A-Fa-f]{32}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api_keys/:apiKeyID',
    sValidator('param', type({ apiKeyID: type('string').and(/^(ak|api_key)_[0-9A-Fa-f]{32}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api_keys/:apiKeyID',
    sValidator('param', type({ apiKeyID: type('string').and(/^(ak|api_key)_[0-9A-Fa-f]{32}$/) })),
    sValidator(
      'json',
      type({
        'claims?': 'unknown | null',
        'scopes?': 'string[]',
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        ).or('null'),
        'subject?': type('string').and(/^(user|org|mch|scim)_\w{27}$/),
        'seconds_until_expiration?': 'number > 0 & number <= 2147483647 | null',
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api_keys/:apiKeyID/secret',
    sValidator('param', type({ apiKeyID: type('string').and(/^(ak|api_key)_[0-9A-Fa-f]{32}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api_keys/:apiKeyID/revoke',
    sValidator('param', type({ apiKeyID: type('string').and(/^(ak|api_key)_[0-9A-Fa-f]{32}$/) })),
    sValidator('json', type({ 'revocation_reason?': 'string | null', '+': 'reject' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api_keys/verify',
    sValidator('json', type({ secret: 'string', '+': 'reject' })),
    (c) => { throw new Error('Not implemented') },
  )
