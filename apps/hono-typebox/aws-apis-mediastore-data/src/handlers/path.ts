import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const pathHandler = new Hono()
  .get(
    '/:Path',
    tbValidator(
      'param',
      Type.Object({
        Path: Type.String({
          pattern: '(?:[A-Za-z0-9_\\.\\-\\~]+/){0,10}[A-Za-z0-9_\\.\\-\\~]+',
          minLength: 1,
          maxLength: 900,
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        range: Type.Optional(Type.String({ pattern: '^bytes=(?:\\d+\\-\\d*|\\d*\\-\\d+)$' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:Path',
    tbValidator(
      'param',
      Type.Object({
        Path: Type.String({
          pattern: '(?:[A-Za-z0-9_\\.\\-\\~]+/){0,10}[A-Za-z0-9_\\.\\-\\~]+',
          minLength: 1,
          maxLength: 900,
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'content-type': Type.Optional(Type.String({ pattern: '^[\\w\\-\\/\\.\\+]{1,255}$' })),
        'cache-control': Type.Optional(Type.String()),
        'x-amz-storage-class': Type.Optional(Type.Literal('TEMPORAL')),
        'x-amz-upload-availability': Type.Optional(
          Type.Union([Type.Literal('STANDARD'), Type.Literal('STREAMING')]),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({ Body: Type.String({ description: 'The bytes to be stored. ' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Path',
    tbValidator(
      'param',
      Type.Object({
        Path: Type.String({
          pattern: '(?:[A-Za-z0-9_\\.\\-\\~]+/){0,10}[A-Za-z0-9_\\.\\-\\~]+',
          minLength: 1,
          maxLength: 900,
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/:Path',
    tbValidator(
      'param',
      Type.Object({
        Path: Type.String({
          pattern: '(?:[A-Za-z0-9_\\.\\-\\~]+/){0,10}[A-Za-z0-9_\\.\\-\\~]+',
          minLength: 1,
          maxLength: 900,
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
