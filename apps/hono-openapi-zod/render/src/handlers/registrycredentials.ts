import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  RegistryCredentialRegistrySchema,
  RegistryCredentialSchema,
  _400BadRequestResponse,
  _401UnauthorizedResponse,
  _402PaymentRequiredResponse,
  _403ForbiddenResponse,
  _404NotFoundResponse,
  _406NotAcceptableResponse,
  _409ConflictResponse,
  _410GoneResponse,
  _429RateLimitResponse,
  _500InternalServerErrorResponse,
  _503ServiceUnavailableResponse,
} from '../components'

export const registrycredentialsHandler = new Hono()
  .get(
    '/registrycredentials',
    describeRoute({
      summary: 'List registry credentials',
      description:
        'List registry credentials matching the provided filters. If no filters are provided, returns all registry credentials you have permissions to view.\n',
      operationId: 'list-registry-credentials',
      tags: ['Registry Credentials'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(z.array(RegistryCredentialSchema)) } },
        },
        '401': _401UnauthorizedResponse,
        '406': _406NotAcceptableResponse,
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
        username: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(RegistryCredentialRegistrySchema),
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
    '/registrycredentials',
    describeRoute({
      summary: 'Create registry credential',
      description: 'Create a new registry credential.',
      operationId: 'create-registry-credential',
      tags: ['Registry Credentials'],
      responses: {
        '200': {
          description: 'Created',
          content: { 'application/json': { schema: resolver(RegistryCredentialSchema) } },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '402': _402PaymentRequiredResponse,
        '406': _406NotAcceptableResponse,
        '409': _409ConflictResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'json',
      z.object({
        registry: RegistryCredentialRegistrySchema,
        name: z.string(),
        username: z.string(),
        authToken: z.string(),
        ownerId: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrycredentials/:registryCredentialId',
    describeRoute({
      summary: 'Retrieve registry credential',
      description: 'Retrieve the registry credential with the provided ID.',
      operationId: 'retrieve-registry-credential',
      tags: ['Registry Credentials'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(RegistryCredentialSchema) } },
        },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', z.object({ registryCredentialId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/registrycredentials/:registryCredentialId',
    describeRoute({
      summary: 'Delete registry credential',
      description: 'Delete the registry credential with the provided ID.',
      operationId: 'delete-registry-credential',
      tags: ['Registry Credentials'],
      responses: {
        '204': { description: 'Registry credential deleted' },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', z.object({ registryCredentialId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/registrycredentials/:registryCredentialId',
    describeRoute({
      summary: 'Update registry credential',
      description:
        'Update the registry credential with the provided ID. Services that use this credential must be redeployed to use updated values.',
      operationId: 'update-registry-credential',
      tags: ['Registry Credentials'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(RegistryCredentialSchema) } },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '402': _402PaymentRequiredResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '409': _409ConflictResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', z.object({ registryCredentialId: z.string() })),
    validator(
      'json',
      z.object({
        registry: RegistryCredentialRegistrySchema,
        name: z.string(),
        username: z.string(),
        authToken: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
