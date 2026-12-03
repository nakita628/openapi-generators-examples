import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { CollectionCreationResultSchema } from '../components'

export const collectionsHandler = new Hono()
  .post(
    '/Collections',
    describeRoute({
      tags: ['Collection'],
      summary: 'Creates a new collection.',
      operationId: 'CreateCollection',
      responses: {
        '200': {
          description: 'Collection created.',
          content: {
            'application/json': { schema: resolver(CollectionCreationResultSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(CollectionCreationResultSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(CollectionCreationResultSchema),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['CollectionManagement', 'DefaultAuthorization'] }],
    }),
    validator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        parentId: z.uuid().exactOptional(),
        isLocked: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Collections/:collectionId/Items',
    describeRoute({
      tags: ['Collection'],
      summary: 'Adds items to a collection.',
      operationId: 'AddToCollection',
      responses: {
        '204': { description: 'Items added to collection.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['CollectionManagement', 'DefaultAuthorization'] }],
    }),
    validator('param', z.object({ collectionId: z.uuid() })),
    validator(
      'query',
      z.object({
        ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Collections/:collectionId/Items',
    describeRoute({
      tags: ['Collection'],
      summary: 'Removes items from a collection.',
      operationId: 'RemoveFromCollection',
      responses: {
        '204': { description: 'Items removed from collection.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['CollectionManagement', 'DefaultAuthorization'] }],
    }),
    validator('param', z.object({ collectionId: z.uuid() })),
    validator(
      'query',
      z.object({
        ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
