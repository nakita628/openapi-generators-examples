import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  IntegrationProviderSchema,
  IntegrationFeatureSchema,
  HMACIntegrationConfigsSchema,
  APIKeyIntegrationConfigsSchema,
  HandledAPIKeyIntegrationConfigsSchema,
  HandledHMACConfigsSchema,
  BasicAuthIntegrationConfigsSchema,
  ShopifyIntegrationConfigsSchema,
  VercelLogDrainsIntegrationConfigsSchema,
} from '../components'

export const integrationsHandler = new Hono()
  .get(
    '/integrations',
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'Integration ID' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/integrations/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'Integration ID' }) }),
      ),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'Integration ID' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/integrations/:id/attach/:source_id',
    sValidator(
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
    sValidator(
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
