import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ClientErrorSchema,
  TaskSchema,
  TermsOfServiceSchema,
  TermsOfServicesSchema,
} from '../components'

export const termsOfServicesHandler = new Hono()
  .get(
    '/terms_of_services',
    describeRoute({
      description: 'Returns the current terms of service text and settings\nfor the enterprise.',
      operationId: 'get_terms_of_services',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TermsOfServicesSchema) } },
          description:
            'Returns a collection of terms of service text and settings for the\nenterprise.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'List terms of services',
      tags: ['Terms of service'],
    }),
    validator('query', type({ 'tos_type?': "'external' | 'managed'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/terms_of_services',
    describeRoute({
      description: 'Creates a terms of service for a given enterprise\nand type of user.',
      operationId: 'post_terms_of_services',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TaskSchema) } },
          description: 'Returns a new task object',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Create terms of service',
      tags: ['Terms of service'],
    }),
    validator(
      'json',
      type({
        status: type("'enabled' | 'disabled'").describe('Whether this terms of service is active.'),
        text: type('string').describe(
          'The terms of service text to display to users.\n\nThe text can be set to empty if the `status` is set to `disabled`.',
        ),
        'tos_type?': type("'external' | 'managed'").describe(
          'The type of user to set the terms of\nservice for.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/terms_of_services/:terms_of_service_id',
    describeRoute({
      description: 'Fetches a specific terms of service.',
      operationId: 'get_terms_of_services_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TermsOfServiceSchema) } },
          description: 'Returns a terms of service object.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Get terms of service',
      tags: ['Terms of service'],
    }),
    validator('param', type({ terms_of_service_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/terms_of_services/:terms_of_service_id',
    describeRoute({
      description: 'Updates a specific terms of service.',
      operationId: 'put_terms_of_services_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TermsOfServiceSchema) } },
          description: 'Returns an updated terms of service object.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Update terms of service',
      tags: ['Terms of service'],
    }),
    validator('param', type({ terms_of_service_id: 'string' })),
    validator(
      'json',
      type({
        status: type("'enabled' | 'disabled'").describe('Whether this terms of service is active.'),
        text: type('string').describe(
          'The terms of service text to display to users.\n\nThe text can be set to empty if the `status` is set to `disabled`.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
