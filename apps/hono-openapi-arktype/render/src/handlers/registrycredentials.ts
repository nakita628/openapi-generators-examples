import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          content: {
            'application/json': { schema: resolver(type(RegistryCredentialSchema).array()) },
          },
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
      type({
        'name?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'username?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'type?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(RegistryCredentialRegistrySchema).array(),
        ),
        'createdBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'ownerId?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'cursor?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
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
      type({
        registry: RegistryCredentialRegistrySchema,
        name: 'string',
        username: 'string',
        authToken: 'string',
        ownerId: 'string',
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
    validator('param', type({ registryCredentialId: 'string' })),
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
    validator('param', type({ registryCredentialId: 'string' })),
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
    validator('param', type({ registryCredentialId: 'string' })),
    validator(
      'json',
      type({
        registry: RegistryCredentialRegistrySchema,
        name: 'string',
        username: 'string',
        authToken: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
