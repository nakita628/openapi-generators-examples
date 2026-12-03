import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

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
      z.object({
        offset: z
          .string()
          .meta({ examples: ['0'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['10'] })
          .exactOptional(),
      }),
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
      z.object({
        actions: z
          .array(z.string().meta({ examples: ['documents.add'] }))
          .meta({ examples: [['documents.add', 'documents.delete']] })
          .exactOptional(),
        description: z
          .string()
          .meta({ examples: ['Key to add and delete documents, in `books` index.'] })
          .exactOptional(),
        expiresAt: z
          .any()
          .nullable()
          .meta({ examples: [null] })
          .exactOptional(),
        indexes: z
          .array(z.string().meta({ examples: ['books'] }))
          .meta({ examples: [['books']] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['docs-key'] })
          .exactOptional(),
      }),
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
      z.object({
        description: z
          .string()
          .meta({
            examples: [
              'Key to add and delete documents, but also to create indexes, in `book` index.',
            ],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
