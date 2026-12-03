import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const keysHandler = new Hono()
  .get(
    '/keys',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['0'] })),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/keys',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          actions: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({ jsonSchemaExamples: ['documents.add'] }),
            ).annotate({ jsonSchemaExamples: [['documents.add', 'documents.delete']] }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['Key to add and delete documents, in `books` index.'],
            }),
          ),
          expiresAt: Schema.optionalKey(
            Schema.NullOr(Schema.Unknown).annotate({ jsonSchemaExamples: [null] }),
          ),
          indexes: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['books'] })).annotate({
              jsonSchemaExamples: [['books']],
            }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['docs-key'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/keys/L8l05tFb188aab693735bbaf1f898b9902fb39f865160d39dddba2b47b940115a0430705', (c) => { throw new Error('Not implemented') })
  .delete(
    '/keys/kN2aK9EO8a7b627e425717d9196c8081552ca004e513545ed178f8a56981dbd3080d4a5b',
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/keys/wYZjGJyBcdb0621b97999c233246a8ec0a35d0fcd9a6417ef8ccee0c8978b64b123af2dd',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'Key to add and delete documents, but also to create indexes, in `book` index.',
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
