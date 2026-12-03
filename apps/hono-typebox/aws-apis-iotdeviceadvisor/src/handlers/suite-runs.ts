import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const suiteRunsHandler = new Hono().get(
  '/suiteRuns',
  tbValidator(
    'query',
    Type.Object({
      suiteDefinitionId: Type.Optional(Type.String({ minLength: 12, maxLength: 36 })),
      suiteDefinitionVersion: Type.Optional(Type.String({ minLength: 2, maxLength: 255 })),
      maxResults: Type.Optional(
        Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
            (value) => Number(value) <= 50,
            () => 'must be <= 50',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      nextToken: Type.Optional(Type.String({ maxLength: 2000 })),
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
