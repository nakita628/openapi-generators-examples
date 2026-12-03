import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PolicyDescriptorTypeSchema } from '../components'

export const actionAssumeRoleWithWebIdentityHandler = new Hono()
  .get(
    '/#Action=AssumeRoleWithWebIdentity',
    sValidator(
      'query',
      type({
        RoleArn: type('string')
          .and(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]+/)
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        RoleSessionName: type('string')
          .and(/[\w+=,.@-]*/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        WebIdentityToken: type('string')
          .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
          .narrow(
            (data, ctx) => [...data].length <= 20000 || ctx.mustBe('at most 20000 characters'),
          ),
        'ProviderId?': type('string')
          .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'PolicyArns?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(PolicyDescriptorTypeSchema).array(),
        ),
        'Policy?': type('string')
          .and(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'DurationSeconds?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 900 & number.integer <= 43200'),
        Action: "'AssumeRoleWithWebIdentity'",
        Version: "'2011-06-15'",
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=AssumeRoleWithWebIdentity',
    sValidator('query', type({ Action: "'AssumeRoleWithWebIdentity'", Version: "'2011-06-15'" })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
