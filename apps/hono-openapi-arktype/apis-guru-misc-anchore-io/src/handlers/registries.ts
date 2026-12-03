import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ApiErrorResponseSchema,
  RegistryConfigurationListSchema,
  RegistryConfigurationRequestSchema,
} from '../components'

export const registriesHandler = new Hono()
  .get(
    '/registries',
    describeRoute({
      description: 'List all configured registries the system can/will watch',
      operationId: 'list_registries',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RegistryConfigurationListSchema) } },
          description: 'Registry listing',
        },
      },
      summary: 'List configured registries',
      tags: ['Registries'],
    }),
    validator('header', type({ 'x-anchore-account?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/registries',
    describeRoute({
      description: 'Adds a new registry to the system',
      operationId: 'create_registry',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RegistryConfigurationListSchema) } },
          description: 'Saved registry configuration',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Internal Error',
        },
      },
      summary: 'Add a new registry',
      tags: ['Registries'],
    }),
    validator(
      'query',
      type({
        'validate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('header', type({ 'x-anchore-account?': 'string' })),
    validator('json', RegistryConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registries/:registry',
    describeRoute({
      description: 'Get information on a specific registry',
      operationId: 'get_registry',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RegistryConfigurationListSchema) } },
          description: 'Registry configuration',
        },
      },
      summary: 'Get a specific registry configuration',
      tags: ['Registries'],
    }),
    validator('param', type({ registry: 'string' })),
    validator('header', type({ 'x-anchore-account?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/registries/:registry',
    describeRoute({
      description: 'Replaces an existing registry record with the given record',
      operationId: 'update_registry',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RegistryConfigurationListSchema) } },
          description: 'Updated registry configuration',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Internal Error',
        },
      },
      summary: 'Update/replace a registry configuration',
      tags: ['Registries'],
    }),
    validator('param', type({ registry: 'string' })),
    validator(
      'query',
      type({
        'validate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('header', type({ 'x-anchore-account?': 'string' })),
    validator('json', RegistryConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/registries/:registry',
    describeRoute({
      description:
        'Delete a registry configuration record from the system. Does not remove any images.',
      operationId: 'delete_registry',
      responses: {
        '200': { description: 'Delete success' },
        '500': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Internal Error',
        },
      },
      summary: 'Delete a registry configuration',
      tags: ['Registries'],
    }),
    validator('param', type({ registry: 'string' })),
    validator('header', type({ 'x-anchore-account?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
