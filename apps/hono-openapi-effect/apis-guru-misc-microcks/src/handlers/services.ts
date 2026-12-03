import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  CounterSchema,
  LabelsMapSchema,
  MetadataSchema,
  OperationOverrideDTOSchema,
  ServiceSchema,
  ServiceResponseResponse,
} from '../components'

export const servicesHandler = new Hono()
  .get(
    '/services',
    describeRoute({
      operationId: 'GetServices',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceSchema)) },
          },
          description: 'List of found Services',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      summary: 'Get Services and APIs',
      tags: ['mock'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/count',
    describeRoute({
      operationId: 'GetServicesCounter',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CounterSchema)) },
          },
          description: 'Number of Services in datastore',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      summary: 'Get the Services counter',
      tags: ['mock'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/labels',
    describeRoute({
      operationId: 'GetServicesLabels',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LabelsMapSchema)) },
          },
          description: 'Already used labels: keys are label Keys, values are array of label Values',
        },
      },
      security: [{ 'jwt-bearer': ['admin'] }],
      summary: 'Get the already used labels for Services',
      tags: ['mock'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/search',
    describeRoute({
      operationId: 'SearchServices',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ServiceSchema))),
            },
          },
          description: 'List of found Services (filtered according search criteria)',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      summary: 'Search for Services and APIs',
      tags: ['mock'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ queryMap: Schema.Record(Schema.String, Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:id',
    describeRoute({
      operationId: 'GetService',
      responses: { '200': ServiceResponseResponse },
      security: [{ 'jwt-bearer': ['user'] }],
      summary: 'Get Service',
      tags: ['mock'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messages: Schema.optionalKey(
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/:id',
    describeRoute({
      description: 'Delete a Service',
      operationId: 'DeleteService',
      responses: { '200': { description: 'Service has been deleted' } },
      security: [{ 'jwt-bearer': ['admin', 'manager'] }],
      summary: 'Delete Service',
      tags: ['mock'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/:id/metadata',
    describeRoute({
      operationId: 'UpdateServiceMetadata',
      responses: {
        '200': { description: 'Service metadata has been updated' },
        '500': { description: 'Update of metadata failed' },
      },
      security: [{ 'jwt-bearer': ['admin', 'manager'] }],
      summary: 'Update Service Metadata',
      tags: ['mock'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(MetadataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/:id/operation',
    describeRoute({
      operationId: 'OverrideServiceOperation',
      responses: {
        '200': { description: 'Operation has been updated' },
        '500': { description: 'Operation cannot be updated' },
      },
      security: [{ 'jwt-bearer': ['admin', 'manager'] }],
      summary: 'Override Service Operation',
      tags: ['mock'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ operationName: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(OperationOverrideDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
