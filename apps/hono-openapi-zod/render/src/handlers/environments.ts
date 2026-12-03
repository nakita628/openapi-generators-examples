import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  EnvironmentPOSTInputSchema,
  EnvironmentResourcesPOSTInputSchema,
  EnvironmentPATCHInputSchema,
  EnvironmentSchema,
  EnvironmentWithCursorSchema,
  _400BadRequestResponse,
  _401UnauthorizedResponse,
  _404NotFoundResponse,
  _429RateLimitResponse,
  _500InternalServerErrorResponse,
  _503ServiceUnavailableResponse,
} from '../components'

export const environmentsHandler = new Hono()
  .get(
    '/environments',
    describeRoute({
      tags: ['Projects & Environments'],
      summary: 'List environments',
      description:
        "List a particular project's environments matching the provided filters. If no filters are provided, all environments are returned.\n",
      operationId: 'list-environments',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': { schema: resolver(z.array(EnvironmentWithCursorSchema)) },
          },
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
        projectId: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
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
    '/environments',
    describeRoute({
      tags: ['Projects & Environments'],
      summary: 'Create environment',
      description: 'Create a new environment belonging to the project with the provided ID.\n',
      operationId: 'create-environment',
      responses: {
        '201': {
          description: 'Created',
          content: { 'application/json': { schema: resolver(EnvironmentSchema) } },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('json', EnvironmentPOSTInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/environments/:environmentId',
    describeRoute({
      tags: ['Projects & Environments'],
      summary: 'Retrieve environment',
      description: 'Retrieve the environment with the provided ID.',
      operationId: 'retrieve-environment',
      responses: {
        '200': {
          description: 'Successful response',
          content: { 'application/json': { schema: resolver(EnvironmentSchema) } },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', z.object({ environmentId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/environments/:environmentId',
    describeRoute({
      tags: ['Projects & Environments'],
      summary: 'Delete environment',
      description:
        'Delete the environment with the provided ID.\n\nRequires the environment to be empty (i.e., it must contain no services or other resources). Otherwise, deletion fails with a `409` response.\n\nTo delete a non-empty environment, do one of the following:\n- First move or delete all contained services and other resources.\n- Delete the environment in the [Render Dashboard](https://dashboard.render.com).\n',
      operationId: 'delete-environment',
      responses: {
        '204': { description: 'Environment deleted' },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', z.object({ environmentId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/environments/:environmentId',
    describeRoute({
      tags: ['Projects & Environments'],
      summary: 'Update environment',
      description: 'Update the details of the environment with the provided ID.',
      operationId: 'update-environment',
      responses: {
        '200': {
          description: 'Updated',
          content: { 'application/json': { schema: resolver(EnvironmentSchema) } },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', z.object({ environmentId: z.string() })),
    validator('json', EnvironmentPATCHInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/environments/:environmentId/resources',
    describeRoute({
      description: 'Add resources to the environment with the provided ID.\n',
      tags: ['Projects & Environments'],
      summary: 'Add resources to environment',
      operationId: 'add-resources-to-environment',
      responses: {
        '201': {
          description: 'Created',
          content: { 'application/json': { schema: resolver(EnvironmentSchema) } },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', z.object({ environmentId: z.string() })),
    validator('json', EnvironmentResourcesPOSTInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/environments/:environmentId/resources',
    describeRoute({
      description: 'Remove resources from the environment with the provided ID.\n',
      tags: ['Projects & Environments'],
      operationId: 'remove-resources-from-environment',
      summary: 'Remove resources from environment',
      responses: {
        '204': { description: 'Resources removed from environment' },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', z.object({ environmentId: z.string() })),
    validator(
      'query',
      z.object({
        resourceIds: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .string()
              .meta({
                description:
                  'The ID of an env group, a service, a Postgres database, or a Redis instance',
              }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
