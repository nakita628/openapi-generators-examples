import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('query', v.partial(v.object({ tos_type: v.picklist(['external', 'managed']) }))),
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
      v.object({
        status: v.pipe(
          v.picklist(['enabled', 'disabled']),
          v.description('Whether this terms of service is active.'),
          v.metadata({ examples: ['enabled'] }),
        ),
        text: v.pipe(
          v.string(),
          v.description(
            'The terms of service text to display to users.\n\nThe text can be set to empty if the `status` is set to `disabled`.',
          ),
          v.metadata({ examples: ['By collaborating on this file you are accepting...'] }),
        ),
        tos_type: v.optional(
          v.pipe(
            v.picklist(['external', 'managed']),
            v.description('The type of user to set the terms of\nservice for.'),
            v.metadata({ examples: ['managed'] }),
          ),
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
    validator('param', v.object({ terms_of_service_id: v.string() })),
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
    validator('param', v.object({ terms_of_service_id: v.string() })),
    validator(
      'json',
      v.object({
        status: v.pipe(
          v.picklist(['enabled', 'disabled']),
          v.description('Whether this terms of service is active.'),
          v.metadata({ examples: ['enabled'] }),
        ),
        text: v.pipe(
          v.string(),
          v.description(
            'The terms of service text to display to users.\n\nThe text can be set to empty if the `status` is set to `disabled`.',
          ),
          v.metadata({ examples: ['By collaborating on this file you are accepting...'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
