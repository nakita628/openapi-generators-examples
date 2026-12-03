import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const classificationInclusionsHandler = new Hono()
  .get(
    '/classification_inclusions',
    tbValidator(
      'query',
      Type.Object({
        'ids[]': Type.Optional(Type.Array(Type.String({ format: 'uuid' }), { uniqueItems: true })),
        'page[number]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'page[size]': Type.Optional(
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
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        classification_id: Type.Optional(Type.String({ format: 'uuid' })),
        classification_type: Type.Optional(
          Type.Union([
            Type.Literal('AlternateFeedType'),
            Type.Literal('Genre'),
            Type.Literal('Industry'),
            Type.Literal('Language'),
            Type.Literal('MediaRating'),
          ]),
        ),
        classified_id: Type.Optional(Type.String({ format: 'uuid' })),
        classified_type: Type.Optional(
          Type.Union([Type.Literal('Series'), Type.Literal('Season'), Type.Literal('Episode')]),
        ),
        q: Type.Optional(Type.String()),
        sort: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('classification_value'),
              Type.Literal('created_at'),
              Type.Literal('position'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classification_inclusions/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
