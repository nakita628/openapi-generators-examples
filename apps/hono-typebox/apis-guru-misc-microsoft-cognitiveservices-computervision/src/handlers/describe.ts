import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { ImageUrlSchema } from '../components'

export const describeHandler = new Hono().post(
  '/describe',
  tbValidator(
    'query',
    Type.Object({
      maxCandidates: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      language: Type.Optional(
        Type.Union(
          [
            Type.Literal('en'),
            Type.Literal('es'),
            Type.Literal('ja'),
            Type.Literal('pt'),
            Type.Literal('zh'),
          ],
          { default: 'en' },
        ),
      ),
      descriptionExclude: Type.Optional(
        Type.Array(Type.Union([Type.Literal('Celebrities'), Type.Literal('Landmarks')])),
      ),
    }),
  ),
  tbValidator('json', ImageUrlSchema),
  (c) => { throw new Error('Not implemented') },
)
