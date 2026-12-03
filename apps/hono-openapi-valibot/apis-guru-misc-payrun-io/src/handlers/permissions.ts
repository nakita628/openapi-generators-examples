import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ErrorModelSchema, LinkSchema, LinkCollectionSchema } from '../components'

export const permissionsHandler = new Hono()
  .get(
    '/Permissions',
    describeRoute({
      description: 'Gets all permission objects for application',
      operationId: 'GetPermissions',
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
      summary: 'Gets all permission objects',
      tags: ['Permission'],
    }),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Permissions',
    describeRoute({
      description: 'Post the new permission object into the application',
      operationId: 'PostPermission',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkSchema) } },
          description: 'The link object.',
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
      summary: 'Post permisson object',
      tags: ['Permission'],
    }),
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
    '/Permissions/Tag/:TagId',
    describeRoute({
      description: 'Gets the Permissions with the specified tag',
      operationId: 'GetAllPermissionsWithTag',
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
      summary: 'Get links to tagged Permissions',
      tags: ['Tagging', 'Permission'],
    }),
    validator('param', v.object({ TagId: v.string() })),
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
    '/Permissions/Tags',
    describeRoute({
      description: 'Get all tags from all Permissions',
      operationId: 'GetAllPermissionTags',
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
      summary: 'Get all Permission tags',
      tags: ['Tagging', 'Permission'],
    }),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
