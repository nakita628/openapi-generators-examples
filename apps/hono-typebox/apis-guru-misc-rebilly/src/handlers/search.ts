import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { ResourceIdSchema } from '../components'

export const searchHandler = new Hono().get(
  '/search',
  tbValidator(
    'query',
    Type.Object({
      sort: Type.Optional(Type.Array(Type.String())),
      limit: Type.Optional(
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
            (value) => Number(value) <= 1000,
            () => 'must be <= 1000',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      offset: Type.Optional(
        Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 0,
            () => 'must be >= 0',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      q: Type.Optional(Type.String()),
    }),
  ),
  tbValidator('header', Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
  (c) => { throw new Error('Not implemented') },
)
