import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          label: v.pipe(v.string(), v.description('The integration label')),
          provider: IntegrationProviderSchema,
        }),
      ),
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
      v.partial(
        v.strictObject({
          label: v.pipe(v.string(), v.description('Label of the integration')),
          configs: v.pipe(
            v.union([
              HMACIntegrationConfigsSchema,
              APIKeyIntegrationConfigsSchema,
              HandledAPIKeyIntegrationConfigsSchema,
              HandledHMACConfigsSchema,
              BasicAuthIntegrationConfigsSchema,
              ShopifyIntegrationConfigsSchema,
              VercelLogDrainsIntegrationConfigsSchema,
              v.partial(v.strictObject({})),
            ]),
            v.description(
              'Decrypted Key/Value object of the associated configuration for that provider',
            ),
          ),
          provider: IntegrationProviderSchema,
          features: v.pipe(
            v.array(IntegrationFeatureSchema),
            v.description('List of features to enable (see features list above)'),
          ),
        }),
      ),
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
    validator('param', v.object({ id: v.pipe(v.string(), v.description('Integration ID')) })),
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
    validator('param', v.object({ id: v.pipe(v.string(), v.description('Integration ID')) })),
    validator(
      'json',
      v.partial(
        v.strictObject({
          label: v.pipe(v.string(), v.description('Label of the integration')),
          configs: v.pipe(
            v.union([
              HMACIntegrationConfigsSchema,
              APIKeyIntegrationConfigsSchema,
              HandledAPIKeyIntegrationConfigsSchema,
              HandledHMACConfigsSchema,
              BasicAuthIntegrationConfigsSchema,
              ShopifyIntegrationConfigsSchema,
              VercelLogDrainsIntegrationConfigsSchema,
              v.partial(v.strictObject({})),
            ]),
            v.description(
              'Decrypted Key/Value object of the associated configuration for that provider',
            ),
          ),
          provider: IntegrationProviderSchema,
          features: v.pipe(
            v.array(IntegrationFeatureSchema),
            v.description('List of features to enable (see features list above)'),
          ),
        }),
      ),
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
    validator('param', v.object({ id: v.pipe(v.string(), v.description('Integration ID')) })),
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
      v.object({
        id: v.pipe(v.string(), v.description('Integration ID')),
        source_id: v.pipe(v.string(), v.description('Source ID')),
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
      v.object({
        id: v.pipe(v.string(), v.description('Integration ID')),
        source_id: v.pipe(v.string(), v.description('Source ID')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
