import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RegistryConfigurationListSchema)),
            },
          },
          description: 'Registry listing',
        },
      },
      summary: 'List configured registries',
      tags: ['Registries'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-anchore-account': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/registries',
    describeRoute({
      description: 'Adds a new registry to the system',
      operationId: 'create_registry',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RegistryConfigurationListSchema)),
            },
          },
          description: 'Saved registry configuration',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiErrorResponseSchema)),
            },
          },
          description: 'Internal Error',
        },
      },
      summary: 'Add a new registry',
      tags: ['Registries'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          validate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-anchore-account': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RegistryConfigurationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registries/:registry',
    describeRoute({
      description: 'Get information on a specific registry',
      operationId: 'get_registry',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RegistryConfigurationListSchema)),
            },
          },
          description: 'Registry configuration',
        },
      },
      summary: 'Get a specific registry configuration',
      tags: ['Registries'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ registry: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-anchore-account': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/registries/:registry',
    describeRoute({
      description: 'Replaces an existing registry record with the given record',
      operationId: 'update_registry',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RegistryConfigurationListSchema)),
            },
          },
          description: 'Updated registry configuration',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiErrorResponseSchema)),
            },
          },
          description: 'Internal Error',
        },
      },
      summary: 'Update/replace a registry configuration',
      tags: ['Registries'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ registry: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          validate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-anchore-account': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RegistryConfigurationRequestSchema)),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiErrorResponseSchema)),
            },
          },
          description: 'Internal Error',
        },
      },
      summary: 'Delete a registry configuration',
      tags: ['Registries'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ registry: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-anchore-account': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
