import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'name?': type('string | null').describe('The name of the collection.'),
        'ids?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe('Item Ids to add to the collection.'),
        ),
        'parentId?': type('string.uuid | null').describe(
          'Optional. Create the collection within a specific folder.',
        ),
        'isLocked?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether or not to lock the new collection.'),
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
    validator('param', type({ collectionId: type('string.uuid').describe('The collection id.') })),
    validator(
      'query',
      type({
        ids: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]')
          .describe('Item ids, comma delimited.'),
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
    validator('param', type({ collectionId: type('string.uuid').describe('The collection id.') })),
    validator(
      'query',
      type({
        ids: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]')
          .describe('Item ids, comma delimited.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
