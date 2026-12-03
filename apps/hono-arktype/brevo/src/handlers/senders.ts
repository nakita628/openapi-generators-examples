import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const sendersHandler = new Hono()
  .get('/senders', sValidator('query', type({ 'ip?': 'string', 'domain?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/senders',
    sValidator(
      'json',
      type({
        email: type('string.email').describe(
          'From email to use for the sender. A verification email will be\nsent to this address.',
        ),
        'ips?': type(
          type({
            domain: type('string').describe('Domain of the IP'),
            ip: type('string').describe('Dedicated IP available in your account'),
            'weight?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
              .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100'))
              .describe(
                "Weight to apply to the IP. Sum of all IP weights must be\n100. Should be passed for either ALL or NONE of the IPs.\nIf it's not passed, the sending will be equally balanced\non all IPs.",
              ),
          }),
        )
          .array()
          .describe(
            '**Mandatory in case of dedicated IP**. IPs to associate to the\nsender. Not required for standard accounts.',
          ),
        name: type('string').describe('From Name to use for the sender'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/senders/domains', (c) => { throw new Error('Not implemented') })
  .post(
    '/senders/domains',
    sValidator(
      'json',
      type({
        name: type(
          /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
        ).describe('Domain name to be added'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/senders/domains/:domainName',
    sValidator('param', type({ domainName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/senders/domains/:domainName',
    sValidator('param', type({ domainName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/senders/domains/:domainName/authenticate',
    sValidator('param', type({ domainName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/senders/ips', (c) => { throw new Error('Not implemented') })
  .put(
    '/senders/:senderId',
    sValidator(
      'param',
      type({
        senderId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'json',
      type({
        'email?': type('string.email').describe('From Email to update the sender'),
        'ips?': type(
          type({
            domain: type('string').describe('Domain of the IP'),
            ip: type('string').describe('Dedicated IP available in your account'),
            'weight?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
              .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100'))
              .describe(
                "Weight to apply to the IP. Sum of all IP weights must be\n100. Should be passed for either ALL or NONE of the IPs.\nIf it's not passed, the sending will be equally balanced\non all IPs.",
              ),
          }),
        )
          .array()
          .describe(
            '**Only in case of dedicated IP**. IPs to associate to the\nsender. If passed, will replace all the existing IPs. Not required for standard accounts.',
          ),
        'name?': type('string').describe('From Name to update the sender'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/senders/:senderId',
    sValidator(
      'param',
      type({
        senderId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/senders/:senderId/ips',
    sValidator(
      'param',
      type({
        senderId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/senders/:senderId/validate',
    sValidator(
      'param',
      type({
        senderId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'json',
      type({
        otp: type('number.integer >= 100000 & number.integer <= 999999').describe(
          '6 digit OTP received on email',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
