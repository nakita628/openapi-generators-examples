import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const providersHandler = new Hono()
  .get(
    '/providers',
    tbValidator(
      'query',
      Type.Object({
        capability: Type.Optional(Type.String()),
        dataset$filter: Type.Optional(Type.String()),
        fullAccountNumberFields: Type.Optional(Type.String()),
        institutionId: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        name: Type.Optional(Type.String()),
        priority: Type.Optional(Type.String()),
        providerId: Type.Optional(Type.String()),
        skip: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        top: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/count',
    tbValidator(
      'query',
      Type.Object({
        capability: Type.Optional(Type.String()),
        dataset$filter: Type.Optional(Type.String()),
        fullAccountNumberFields: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        priority: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/:providerId',
    tbValidator(
      'param',
      Type.Object({
        providerId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
