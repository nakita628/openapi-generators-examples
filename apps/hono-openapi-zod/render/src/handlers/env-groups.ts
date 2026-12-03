import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AddUpdateEnvVarInputSchema,
  EnvVarSchema,
  EnvGroupPOSTInputSchema,
  EnvGroupPATCHInputSchema,
  EnvGroupSchema,
  EnvGroupMetaSchema,
  SecretFileSchema,
  _400BadRequestResponse,
  _401UnauthorizedResponse,
  _404NotFoundResponse,
  _429RateLimitResponse,
  _500InternalServerErrorResponse,
  _503ServiceUnavailableResponse,
} from '../components'

export const envGroupsHandler = new Hono()
  .get(
    '/env-groups',
    describeRoute({
      operationId: 'list-env-groups',
      tags: ['Environment Groups'],
      summary: 'List environment groups',
      description:
        'List environment groups matching the provided filters. If no filters are provided, all environment groups are returned.\n',
      responses: {
        '200': {
          description: 'Successful response',
          content: { 'application/json': { schema: resolver(z.array(EnvGroupMetaSchema)) } },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'query',
      z.object({
        name: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
        createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
        updatedBefore: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
        ownerId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        environmentId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/env-groups',
    describeRoute({
      operationId: 'create-env-group',
      tags: ['Environment Groups'],
      summary: 'Create environment group',
      description: 'Create a new environment group.\n',
      responses: {
        '201': {
          description: 'Created',
          content: { 'application/json': { schema: resolver(EnvGroupSchema) } },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('json', EnvGroupPOSTInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/env-groups/:envGroupId',
    describeRoute({
      operationId: 'retrieve-env-group',
      tags: ['Environment Groups'],
      summary: 'Retrieve environment group',
      description: 'Retrieve an environment group by ID.\n',
      responses: {
        '200': {
          description: 'Successful response',
          content: { 'application/json': { schema: resolver(EnvGroupSchema) } },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', z.object({ envGroupId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/env-groups/:envGroupId',
    describeRoute({
      operationId: 'delete-env-group',
      tags: ['Environment Groups'],
      summary: 'Delete environment group',
      description:
        'Delete the environment group with the provided ID, including all environment variables and secret files it contains.',
      responses: {
        '204': { description: 'environment group deleted' },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', z.object({ envGroupId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/env-groups/:envGroupId',
    describeRoute({
      operationId: 'update-env-group',
      tags: ['Environment Groups'],
      summary: 'Update environment group',
      description: 'Update the attributes of an environment group.',
      responses: {
        '200': {
          description: 'Updated',
          content: { 'application/json': { schema: resolver(EnvGroupSchema) } },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', z.object({ envGroupId: z.string() })),
    validator('json', EnvGroupPATCHInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/env-groups/:envGroupId/services/:serviceId',
    describeRoute({
      operationId: 'link-service-to-env-group',
      tags: ['Environment Groups'],
      summary: 'Link service',
      description:
        'Link a particular service to a particular environment group.\n\nThe linked service will have access to the environment variables and secret files in the group.\n',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(EnvGroupSchema) } },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', z.object({ envGroupId: z.string(), serviceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/env-groups/:envGroupId/services/:serviceId',
    describeRoute({
      operationId: 'unlink-service-from-env-group',
      tags: ['Environment Groups'],
      summary: 'Unlink service',
      description:
        'Unlink a particular service from a particular environment group.\n\nThe service will lose access to the environment variables and secret files in the group.\n',
      responses: {
        '204': { description: 'service unlinked from environment group' },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', z.object({ envGroupId: z.string(), serviceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/env-groups/:envGroupId/env-vars/:envVarKey',
    describeRoute({
      operationId: 'retrieve-env-group-env-var',
      tags: ['Environment Groups'],
      summary: 'Retrieve environment variable',
      description:
        'Retrieve a particular environment variable in a particular environment group.\n',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(EnvVarSchema) } },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', z.object({ envGroupId: z.string(), envVarKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/env-groups/:envGroupId/env-vars/:envVarKey',
    describeRoute({
      operationId: 'update-env-group-env-var',
      tags: ['Environment Groups'],
      summary: 'Add or update environment variable',
      description:
        'Add or update a particular environment variable in a particular environment group.\n',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(EnvGroupSchema) } },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', z.object({ envGroupId: z.string(), envVarKey: z.string() })),
    validator('json', AddUpdateEnvVarInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/env-groups/:envGroupId/env-vars/:envVarKey',
    describeRoute({
      operationId: 'delete-env-group-env-var',
      tags: ['Environment Groups'],
      summary: 'Remove environment variable',
      description:
        'Remove a particular environment variable from a particular environment group.\n',
      responses: {
        '204': { description: 'environment variable removed from environment group' },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', z.object({ envGroupId: z.string(), envVarKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/env-groups/:envGroupId/secret-files/:envVarKey',
    describeRoute({
      operationId: 'retrieve-env-group-secret-file',
      tags: ['Environment Groups'],
      summary: 'Retrieve secret file',
      description: 'Retrieve a particular secret file in a particular environment group.\n',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(SecretFileSchema) } },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', z.object({ envGroupId: z.string(), envVarKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/env-groups/:envGroupId/secret-files/:envVarKey',
    describeRoute({
      operationId: 'update-env-group-secret-file',
      tags: ['Environment Groups'],
      summary: 'Add or update secret file',
      description: 'Add or update a particular secret file in an particular environment group.\n',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(EnvGroupSchema) } },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', z.object({ envGroupId: z.string(), envVarKey: z.string() })),
    validator('json', z.object({ content: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/env-groups/:envGroupId/secret-files/:envVarKey',
    describeRoute({
      operationId: 'delete-env-group-secret-file',
      tags: ['Environment Groups'],
      summary: 'Remove secret file',
      description: 'Remove a particular secret file from a particular environment group.\n',
      responses: {
        '204': { description: 'secret file removed from environment group' },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', z.object({ envGroupId: z.string(), envVarKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
