import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(IntegrationPaginatedResultSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          label: Type.Optional(Type.String({ description: 'The integration label' })),
          provider: Type.Optional(IntegrationProviderSchema),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IntegrationSchema)) },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            label: Type.Optional(Type.String({ description: 'Label of the integration' })),
            configs: Type.Optional(
              Type.Union(
                [
                  HMACIntegrationConfigsSchema,
                  APIKeyIntegrationConfigsSchema,
                  HandledAPIKeyIntegrationConfigsSchema,
                  HandledHMACConfigsSchema,
                  BasicAuthIntegrationConfigsSchema,
                  ShopifyIntegrationConfigsSchema,
                  VercelLogDrainsIntegrationConfigsSchema,
                  Type.Object({}, { additionalProperties: false }),
                ],
                {
                  description:
                    'Decrypted Key/Value object of the associated configuration for that provider',
                },
              ),
            ),
            provider: Type.Optional(IntegrationProviderSchema),
            features: Type.Optional(
              Type.Array(IntegrationFeatureSchema, {
                description: 'List of features to enable (see features list above)',
              }),
            ),
          },
          { additionalProperties: false },
        ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IntegrationSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ description: 'Integration ID' }) })),
    ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IntegrationSchema)) },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ description: 'Integration ID' }) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            label: Type.Optional(Type.String({ description: 'Label of the integration' })),
            configs: Type.Optional(
              Type.Union(
                [
                  HMACIntegrationConfigsSchema,
                  APIKeyIntegrationConfigsSchema,
                  HandledAPIKeyIntegrationConfigsSchema,
                  HandledHMACConfigsSchema,
                  BasicAuthIntegrationConfigsSchema,
                  ShopifyIntegrationConfigsSchema,
                  VercelLogDrainsIntegrationConfigsSchema,
                  Type.Object({}, { additionalProperties: false }),
                ],
                {
                  description:
                    'Decrypted Key/Value object of the associated configuration for that provider',
                },
              ),
            ),
            provider: Type.Optional(IntegrationProviderSchema),
            features: Type.Optional(
              Type.Array(IntegrationFeatureSchema, {
                description: 'List of features to enable (see features list above)',
              }),
            ),
          },
          { additionalProperties: false },
        ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeletedIntegrationSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ description: 'Integration ID' }) })),
    ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AttachedIntegrationToSourceSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ description: 'Integration ID' }),
          source_id: Type.String({ description: 'Source ID' }),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(DetachedIntegrationFromSourceSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ description: 'Integration ID' }),
          source_id: Type.String({ description: 'Source ID' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
