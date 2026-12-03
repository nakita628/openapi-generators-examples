import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ErrorModelSchema, LinkCollectionSchema, PermissionSchema, TagSchema } from '../components'

export const permissionHandler = new Hono()
  .get(
    '/Permission/:PermissionId',
    describeRoute({
      description: 'Gets the permission object for application',
      operationId: 'GetPermission',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PermissionSchema) } },
          description: 'The permission object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Gets the permission object',
      tags: ['Permission'],
    }),
    validator('param', v.object({ PermissionId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Permission/:PermissionId',
    describeRoute({
      description: 'Puts the permission object into the specified resource location',
      operationId: 'PutPermission',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PermissionSchema) } },
          description: 'The permission object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Puts permisson object',
      tags: ['Permission'],
    }),
    validator('param', v.object({ PermissionId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Permission/:PermissionId',
    describeRoute({
      description: 'Deletes the permission object from the application',
      operationId: 'DeletePermission',
      responses: {
        '200': { description: 'No Content' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Deletes the permission object',
      tags: ['Permission'],
    }),
    validator('param', v.object({ PermissionId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/Permission/:PermissionId',
    describeRoute({
      description: 'Patch the permission object at the specified resource location',
      operationId: 'PatchPermission',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PermissionSchema) } },
          description: 'The permission object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Patch permission object',
      tags: ['Permission'],
    }),
    validator('param', v.object({ PermissionId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Permission/:PermissionId/Tag/:TagId',
    describeRoute({
      description: 'Gets a tag from the Permission',
      operationId: 'GetTagFromPermission',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TagSchema) } },
          description: 'The tag object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get Permission tag',
      tags: ['Tagging', 'Permission'],
    }),
    validator('param', v.object({ PermissionId: v.string(), TagId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Permission/:PermissionId/Tag/:TagId',
    describeRoute({
      description: 'Inserts a tag on the Permission',
      operationId: 'PutPermissionTag',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TagSchema) } },
          description: 'The tag object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Insert Permission tag',
      tags: ['Tagging', 'Permission'],
    }),
    validator('param', v.object({ PermissionId: v.string(), TagId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Permission/:PermissionId/Tag/:TagId',
    describeRoute({
      description: 'Deletes a tag from the Permission',
      operationId: 'DeletePermissionTag',
      responses: {
        '200': { description: 'No Content' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Delete Permission tag',
      tags: ['Tagging', 'Permission'],
    }),
    validator('param', v.object({ PermissionId: v.string(), TagId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Permission/:PermissionId/Tags',
    describeRoute({
      description: 'Gets all tags from the Permission',
      operationId: 'GetTagsFromPermission',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get tags from Permission',
      tags: ['Tagging', 'Permission'],
    }),
    validator('param', v.object({ PermissionId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
