import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { UserItemDataDtoSchema } from '../components'

export const userFavoriteItemsHandler = new Hono()
  .post(
    '/UserFavoriteItems/:itemId',
    describeRoute({
      tags: ['UserData'],
      summary: 'Marks an item as a favorite.',
      operationId: 'MarkFavoriteItem',
      responses: {
        '200': {
          description: 'Item marked as favorite.',
          content: {
            'application/json': { schema: resolver(UserItemDataDtoSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(UserItemDataDtoSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(UserItemDataDtoSchema) },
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
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator('param', z.object({ itemId: z.uuid() })),
    validator('query', z.object({ userId: z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/UserFavoriteItems/:itemId',
    describeRoute({
      tags: ['UserData'],
      summary: 'Unmarks item as a favorite.',
      operationId: 'UnmarkFavoriteItem',
      responses: {
        '200': {
          description: 'Item unmarked as favorite.',
          content: {
            'application/json': { schema: resolver(UserItemDataDtoSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(UserItemDataDtoSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(UserItemDataDtoSchema) },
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
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator('param', z.object({ itemId: z.uuid() })),
    validator('query', z.object({ userId: z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
