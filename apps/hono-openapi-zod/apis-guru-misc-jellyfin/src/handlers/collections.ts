import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { CollectionCreationResultSchema } from '../components'

export const collectionsHandler = new Hono()
  .post(
    '/Collections',
    describeRoute({
      operationId: 'CreateCollection',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CollectionCreationResultSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(CollectionCreationResultSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(CollectionCreationResultSchema),
            },
          },
          description: 'Collection created.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Creates a new collection.',
      tags: ['Collection'],
    }),
    validator(
      'query',
      z.object({
        name: z
          .string()
          .nullable()
          .meta({ description: 'The name of the collection.' })
          .exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({ description: 'Item Ids to add to the collection.' }),
          )
          .exactOptional(),
        parentId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Create the collection within a specific folder.' })
          .exactOptional(),
        isLocked: z
          .stringbool()
          .default(false)
          .meta({ description: 'Whether or not to lock the new collection.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Collections/:collectionId/Items',
    describeRoute({
      operationId: 'AddToCollection',
      responses: {
        '204': { description: 'Items added to collection.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Adds items to a collection.',
      tags: ['Collection'],
    }),
    validator(
      'param',
      z.object({ collectionId: z.uuid().meta({ description: 'The collection id.' }) }),
    ),
    validator(
      'query',
      z.object({
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .meta({ description: 'Item ids, comma delimited.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Collections/:collectionId/Items',
    describeRoute({
      operationId: 'RemoveFromCollection',
      responses: {
        '204': { description: 'Items removed from collection.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Removes items from a collection.',
      tags: ['Collection'],
    }),
    validator(
      'param',
      z.object({ collectionId: z.uuid().meta({ description: 'The collection id.' }) }),
    ),
    validator(
      'query',
      z.object({
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .meta({ description: 'Item ids, comma delimited.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
