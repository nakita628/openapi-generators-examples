import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const dataSourceKeywordsSourceHandler = new Hono().get(
  '/dataSourceKeywords#source',
  tbValidator(
    'query',
    Type.Object({
      source: Type.Union([
        Type.Literal('AWS_Cloudtrail'),
        Type.Literal('AWS_Config'),
        Type.Literal('AWS_Security_Hub'),
        Type.Literal('AWS_API_Call'),
        Type.Literal('MANUAL'),
      ]),
      nextToken: Type.Optional(
        Type.String({ pattern: '^[A-Za-z0-9+\\/=]*$', minLength: 1, maxLength: 1000 }),
      ),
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
            (value) => Number(value) <= 1000,
            () => 'must be <= 1000',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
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
