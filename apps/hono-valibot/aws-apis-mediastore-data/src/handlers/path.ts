import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const pathHandler = new Hono()
  .get(
    '/:Path',
    sValidator(
      'param',
      v.object({
        Path: v.pipe(
          v.string(),
          v.regex(/(?:[A-Za-z0-9_\.\-\~]+\/){0,10}[A-Za-z0-9_\.\-\~]+/),
          v.minCodePoints(1),
          v.maxCodePoints(900),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
          range: v.pipe(v.string(), v.regex(/^bytes=(?:\d+\-\d*|\d*\-\d+)$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:Path',
    sValidator(
      'param',
      v.object({
        Path: v.pipe(
          v.string(),
          v.regex(/(?:[A-Za-z0-9_\.\-\~]+\/){0,10}[A-Za-z0-9_\.\-\~]+/),
          v.minCodePoints(1),
          v.maxCodePoints(900),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
          'content-type': v.pipe(v.string(), v.regex(/^[\w\-\/\.\+]{1,255}$/)),
          'cache-control': v.string(),
          'x-amz-storage-class': v.literal('TEMPORAL'),
          'x-amz-upload-availability': v.picklist(['STANDARD', 'STREAMING']),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({ Body: v.pipe(v.string(), v.description('The bytes to be stored. ')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Path',
    sValidator(
      'param',
      v.object({
        Path: v.pipe(
          v.string(),
          v.regex(/(?:[A-Za-z0-9_\.\-\~]+\/){0,10}[A-Za-z0-9_\.\-\~]+/),
          v.minCodePoints(1),
          v.maxCodePoints(900),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/:Path',
    sValidator(
      'param',
      v.object({
        Path: v.pipe(
          v.string(),
          v.regex(/(?:[A-Za-z0-9_\.\-\~]+\/){0,10}[A-Za-z0-9_\.\-\~]+/),
          v.minCodePoints(1),
          v.maxCodePoints(900),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
