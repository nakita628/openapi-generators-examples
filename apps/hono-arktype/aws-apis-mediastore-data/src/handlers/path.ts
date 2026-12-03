import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const pathHandler = new Hono()
  .get(
    '/:Path',
    sValidator(
      'param',
      type({
        Path: type('string')
          .and(/(?:[A-Za-z0-9_\.\-\~]+\/){0,10}[A-Za-z0-9_\.\-\~]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 900 || ctx.mustBe('at most 900 characters')),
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
        'range?': type('string').and(/^bytes=(?:\d+\-\d*|\d*\-\d+)$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:Path',
    sValidator(
      'param',
      type({
        Path: type('string')
          .and(/(?:[A-Za-z0-9_\.\-\~]+\/){0,10}[A-Za-z0-9_\.\-\~]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 900 || ctx.mustBe('at most 900 characters')),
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
        'content-type?': type('string').and(/^[\w\-\/\.\+]{1,255}$/),
        'cache-control?': 'string',
        'x-amz-storage-class?': "'TEMPORAL'",
        'x-amz-upload-availability?': "'STANDARD' | 'STREAMING'",
      }),
    ),
    sValidator('json', type({ Body: type('string').describe('The bytes to be stored. ') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Path',
    sValidator(
      'param',
      type({
        Path: type('string')
          .and(/(?:[A-Za-z0-9_\.\-\~]+\/){0,10}[A-Za-z0-9_\.\-\~]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 900 || ctx.mustBe('at most 900 characters')),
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
  .on(
    'HEAD',
    '/:Path',
    sValidator(
      'param',
      type({
        Path: type('string')
          .and(/(?:[A-Za-z0-9_\.\-\~]+\/){0,10}[A-Za-z0-9_\.\-\~]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 900 || ctx.mustBe('at most 900 characters')),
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
