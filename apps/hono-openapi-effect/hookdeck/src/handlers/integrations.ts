import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IntegrationPaginatedResultSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIErrorResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIErrorResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          label: Schema.optionalKey(
            Schema.String.annotate({ description: 'The integration label' }),
          ),
          provider: Schema.optionalKey(IntegrationProviderSchema),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(IntegrationSchema)) },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIErrorResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIErrorResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            label: Schema.optionalKey(
              Schema.String.annotate({ description: 'Label of the integration' }),
            ),
            configs: Schema.optionalKey(
              Schema.Union([
                HMACIntegrationConfigsSchema,
                APIKeyIntegrationConfigsSchema,
                HandledAPIKeyIntegrationConfigsSchema,
                HandledHMACConfigsSchema,
                BasicAuthIntegrationConfigsSchema,
                ShopifyIntegrationConfigsSchema,
                VercelLogDrainsIntegrationConfigsSchema,
                Schema.StructWithRest(Schema.Struct({}), [
                  Schema.Record(Schema.String, Schema.Unknown),
                ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
              ]).annotate({
                description:
                  'Decrypted Key/Value object of the associated configuration for that provider',
              }),
            ),
            provider: Schema.optionalKey(IntegrationProviderSchema),
            features: Schema.optionalKey(
              Schema.Array(IntegrationFeatureSchema).annotate({
                description: 'List of features to enable (see features list above)',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['label', 'configs', 'provider', 'features'].includes(key),
            ),
          ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(IntegrationSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIErrorResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'Integration ID' }) }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(IntegrationSchema)) },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIErrorResponseSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIErrorResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIErrorResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'Integration ID' }) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            label: Schema.optionalKey(
              Schema.String.annotate({ description: 'Label of the integration' }),
            ),
            configs: Schema.optionalKey(
              Schema.Union([
                HMACIntegrationConfigsSchema,
                APIKeyIntegrationConfigsSchema,
                HandledAPIKeyIntegrationConfigsSchema,
                HandledHMACConfigsSchema,
                BasicAuthIntegrationConfigsSchema,
                ShopifyIntegrationConfigsSchema,
                VercelLogDrainsIntegrationConfigsSchema,
                Schema.StructWithRest(Schema.Struct({}), [
                  Schema.Record(Schema.String, Schema.Unknown),
                ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
              ]).annotate({
                description:
                  'Decrypted Key/Value object of the associated configuration for that provider',
              }),
            ),
            provider: Schema.optionalKey(IntegrationProviderSchema),
            features: Schema.optionalKey(
              Schema.Array(IntegrationFeatureSchema).annotate({
                description: 'List of features to enable (see features list above)',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['label', 'configs', 'provider', 'features'].includes(key),
            ),
          ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeletedIntegrationSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIErrorResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'Integration ID' }) }),
      ),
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
              schema: resolver(Schema.toStandardSchemaV1(AttachedIntegrationToSourceSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIErrorResponseSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIErrorResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'Integration ID' }),
          source_id: Schema.String.annotate({ description: 'Source ID' }),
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
              schema: resolver(Schema.toStandardSchemaV1(DetachedIntegrationFromSourceSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIErrorResponseSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIErrorResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'Integration ID' }),
          source_id: Schema.String.annotate({ description: 'Source ID' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
