import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  APIErrorResponseSchema,
  IntegrationProviderSchema,
  IntegrationFeatureSchema,
  HMACIntegrationConfigsSchema,
  APIKeyIntegrationConfigsSchema,
  HandledAPIKeyIntegrationConfigsSchema,
  HandledHMACConfigsSchema,
  BasicAuthIntegrationConfigsSchema,
  ShopifyIntegrationConfigsSchema,
  VercelLogDrainsIntegrationConfigsSchema,
  IntegrationSchema,
  IntegrationPaginatedResultSchema,
  AttachedIntegrationToSourceSchema,
  DetachedIntegrationFromSourceSchema,
  DeletedIntegrationSchema,
} from '../components'

export const integrationsHandler = new Hono()
  .get(
    '/integrations',
    describeRoute({
      operationId: 'getIntegrations',
      summary: 'Get integrations',
      description: '',
      tags: ['Integrations'],
      responses: {
        '200': {
          description: 'List of integrations',
          content: { 'application/json': { schema: resolver(IntegrationPaginatedResultSchema) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'label?': type('string').describe('The integration label'),
        'provider?': IntegrationProviderSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/integrations',
    describeRoute({
      operationId: 'createIntegration',
      summary: 'Create an integration',
      description: '',
      tags: ['Integrations'],
      responses: {
        '200': {
          description: 'A single integration',
          content: { 'application/json': { schema: resolver(IntegrationSchema) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator(
      'json',
      type({
        'label?': type('string').describe('Label of the integration'),
        'configs?': type(
          type(
            type(
              type(
                type(
                  type(type(HMACIntegrationConfigsSchema).or(APIKeyIntegrationConfigsSchema)).or(
                    HandledAPIKeyIntegrationConfigsSchema,
                  ),
                ).or(HandledHMACConfigsSchema),
              ).or(BasicAuthIntegrationConfigsSchema),
            ).or(ShopifyIntegrationConfigsSchema),
          ).or(VercelLogDrainsIntegrationConfigsSchema),
        )
          .or(type({ '+': 'reject' }))
          .describe('Decrypted Key/Value object of the associated configuration for that provider'),
        'provider?': IntegrationProviderSchema,
        'features?': type(IntegrationFeatureSchema)
          .array()
          .describe('List of features to enable (see features list above)'),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/:id',
    describeRoute({
      operationId: 'getIntegration',
      summary: 'Get an integration',
      description: '',
      tags: ['Integrations'],
      responses: {
        '200': {
          description: 'A single integration',
          content: { 'application/json': { schema: resolver(IntegrationSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator('param', type({ id: type('string').describe('Integration ID') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/integrations/:id',
    describeRoute({
      operationId: 'updateIntegration',
      summary: 'Update an integration',
      description: '',
      tags: ['Integrations'],
      responses: {
        '200': {
          description: 'A single integration',
          content: { 'application/json': { schema: resolver(IntegrationSchema) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator('param', type({ id: type('string').describe('Integration ID') })),
    validator(
      'json',
      type({
        'label?': type('string').describe('Label of the integration'),
        'configs?': type(
          type(
            type(
              type(
                type(
                  type(type(HMACIntegrationConfigsSchema).or(APIKeyIntegrationConfigsSchema)).or(
                    HandledAPIKeyIntegrationConfigsSchema,
                  ),
                ).or(HandledHMACConfigsSchema),
              ).or(BasicAuthIntegrationConfigsSchema),
            ).or(ShopifyIntegrationConfigsSchema),
          ).or(VercelLogDrainsIntegrationConfigsSchema),
        )
          .or(type({ '+': 'reject' }))
          .describe('Decrypted Key/Value object of the associated configuration for that provider'),
        'provider?': IntegrationProviderSchema,
        'features?': type(IntegrationFeatureSchema)
          .array()
          .describe('List of features to enable (see features list above)'),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/integrations/:id',
    describeRoute({
      operationId: 'deleteIntegration',
      summary: 'Delete an integration',
      description: '',
      tags: ['Integrations'],
      responses: {
        '200': {
          description: 'An object with deleted integration id',
          content: { 'application/json': { schema: resolver(DeletedIntegrationSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator('param', type({ id: type('string').describe('Integration ID') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/integrations/:id/attach/:source_id',
    describeRoute({
      operationId: 'attachIntegrationToSource',
      summary: 'Attach an integration to a source',
      description: '',
      tags: ['Integrations'],
      responses: {
        '200': {
          description: 'Attach operation success status',
          content: { 'application/json': { schema: resolver(AttachedIntegrationToSourceSchema) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').describe('Integration ID'),
        source_id: type('string').describe('Source ID'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/integrations/:id/detach/:source_id',
    describeRoute({
      operationId: 'detachIntegrationToSource',
      summary: 'Detach an integration from a source',
      description: '',
      tags: ['Integrations'],
      responses: {
        '200': {
          description: 'Detach operation success status',
          content: {
            'application/json': { schema: resolver(DetachedIntegrationFromSourceSchema) },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').describe('Integration ID'),
        source_id: type('string').describe('Source ID'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
