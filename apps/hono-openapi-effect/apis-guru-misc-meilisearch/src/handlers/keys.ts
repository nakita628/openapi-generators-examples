import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const keysHandler = new Hono()
  .get(
    '/keys',
    describeRoute({
      description: 'Get keys',
      operationId: 'getKeys',
      responses: { '200': { description: '' } },
      summary: 'Get keys',
      tags: ['Key Management'],
    }),
    validator(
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
    describeRoute({
      description: 'Create a key',
      operationId: 'createAKey',
      responses: { '200': { description: '' } },
      summary: 'Create a key',
      tags: ['Key Management'],
    }),
    validator(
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
  .get(
    '/keys/L8l05tFb188aab693735bbaf1f898b9902fb39f865160d39dddba2b47b940115a0430705',
    describeRoute({
      description: 'Get one key',
      operationId: 'getOneKey',
      responses: { '200': { description: '' } },
      summary: 'Get one key',
      tags: ['Key Management'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/keys/kN2aK9EO8a7b627e425717d9196c8081552ca004e513545ed178f8a56981dbd3080d4a5b',
    describeRoute({
      description: 'Delete a key',
      operationId: 'deleteAKey',
      responses: { '200': { description: '' } },
      summary: 'Delete a key',
      tags: ['Key Management'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/keys/wYZjGJyBcdb0621b97999c233246a8ec0a35d0fcd9a6417ef8ccee0c8978b64b123af2dd',
    describeRoute({
      description: 'Update a key',
      operationId: 'updateAKey',
      responses: { '200': { description: '' } },
      summary: 'Update a key',
      tags: ['Key Management'],
    }),
    validator(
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
