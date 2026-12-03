import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { ScopeTypeSchema } from '../components'

export const replaceAllObjectsWithTransformationHandler = new Hono().get(
  '/replaceAllObjectsWithTransformation',
  tbValidator(
    'query',
    Type.Object({
      indexName: Type.String(),
      objects: Type.Array(Type.Object({})),
      batchSize: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      scopes: Type.Optional(Type.Array(ScopeTypeSchema)),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
