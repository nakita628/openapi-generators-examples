import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const wirelessDeviceImportTaskIdHandler = new Hono().get(
  '/wireless_device_import_task#id',
  tbValidator(
    'query',
    Type.Object({
      id: Type.String({ maxLength: 256 }),
      maxResults: Type.Optional(
        Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
            (value) => Number(value) <= 250,
            () => 'must be <= 250',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      nextToken: Type.Optional(Type.String({ maxLength: 4096 })),
      status: Type.Optional(
        Type.Union([
          Type.Literal('INITIALIZED'),
          Type.Literal('PENDING'),
          Type.Literal('ONBOARDED'),
          Type.Literal('FAILED'),
        ]),
      ),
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
