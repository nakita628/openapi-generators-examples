import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ClientErrorSchema, TermsOfServiceSchema, TermsOfServicesSchema } from '../components'

export const termsOfServicesHandler = new Hono()
  .get(
    '/terms_of_services',
    describeRoute({
      operationId: 'get_terms_of_services',
      summary: 'List terms of services',
      description: 'Returns the current terms of service text and settings\nfor the enterprise.',
      responses: {
        '200': {
          description:
            'Returns a collection of terms of service text and settings for the\nenterprise.',
          content: { 'application/json': { schema: resolver(TermsOfServicesSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Terms of service'],
    }),
    validator('query', z.object({ tos_type: z.enum(['external', 'managed']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/terms_of_services',
    describeRoute({
      operationId: 'post_terms_of_services',
      summary: 'Create terms of service',
      description: 'Creates a terms of service for a given enterprise\nand type of user.',
      responses: {
        '200': {
          description: 'Returns a new task object.',
          content: { 'application/json': { schema: resolver(TermsOfServiceSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Terms of service'],
    }),
    validator(
      'json',
      z.object({
        status: z
          .enum(['enabled', 'disabled'])
          .meta({ description: 'Whether this terms of service is active.', examples: ['enabled'] }),
        tos_type: z
          .enum(['external', 'managed'])
          .meta({
            description: 'The type of user to set the terms of\nservice for.',
            examples: ['managed'],
          })
          .exactOptional(),
        text: z
          .string()
          .meta({
            description:
              'The terms of service text to display to users.\n\nThe text can be set to empty if the `status` is set to `disabled`.',
            examples: ['By collaborating on this file you are accepting...'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/terms_of_services/:terms_of_service_id',
    describeRoute({
      operationId: 'get_terms_of_services_id',
      summary: 'Get terms of service',
      description: 'Fetches a specific terms of service.',
      responses: {
        '200': {
          description: 'Returns a terms of service object.',
          content: { 'application/json': { schema: resolver(TermsOfServiceSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Terms of service'],
    }),
    validator('param', z.object({ terms_of_service_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/terms_of_services/:terms_of_service_id',
    describeRoute({
      operationId: 'put_terms_of_services_id',
      summary: 'Update terms of service',
      description: 'Updates a specific terms of service.',
      responses: {
        '200': {
          description: 'Returns an updated terms of service object.',
          content: { 'application/json': { schema: resolver(TermsOfServiceSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Terms of service'],
    }),
    validator('param', z.object({ terms_of_service_id: z.string() })),
    validator(
      'json',
      z.object({
        status: z
          .enum(['enabled', 'disabled'])
          .meta({ description: 'Whether this terms of service is active.', examples: ['enabled'] }),
        text: z
          .string()
          .meta({
            description:
              'The terms of service text to display to users.\n\nThe text can be set to empty if the `status` is set to `disabled`.',
            examples: ['By collaborating on this file you are accepting...'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
