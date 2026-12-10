import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  OperationOverrideDTOSchema,
  MetadataSchema,
  LabelsMapSchema,
  CounterSchema,
  ServiceSchema,
  ServiceResponseResponse,
} from '../components'

export const servicesHandler = new Hono()
  .get(
    '/services',
    describeRoute({
      tags: ['mock'],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceSchema)) },
          },
          description: 'List of found Services',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      operationId: 'GetServices',
      summary: 'Get Services and APIs',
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
      tags: ['mock'],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CounterSchema)) },
          },
          description: 'Number of Services in datastore',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      operationId: 'GetServicesCounter',
      summary: 'Get the Services counter',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:id',
    describeRoute({
      tags: ['mock'],
      responses: { '200': ServiceResponseResponse },
      security: [{ 'jwt-bearer': ['user'] }],
      operationId: 'GetService',
      summary: 'Get Service',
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
      tags: ['mock'],
      responses: { '200': { description: 'Service has been deleted' } },
      security: [{ 'jwt-bearer': ['admin', 'manager'] }],
      operationId: 'DeleteService',
      summary: 'Delete Service',
      description: 'Delete a Service',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/:id/operation',
    describeRoute({
      tags: ['mock'],
      responses: {
        '200': { description: 'Operation has been updated' },
        '500': { description: 'Operation cannot be updated' },
      },
      security: [{ 'jwt-bearer': ['admin', 'manager'] }],
      operationId: 'OverrideServiceOperation',
      summary: 'Override Service Operation',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ operationName: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(OperationOverrideDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/:id/metadata',
    describeRoute({
      tags: ['mock'],
      responses: {
        '200': { description: 'Service metadata has been updated' },
        '500': { description: 'Update of metadata failed' },
      },
      security: [{ 'jwt-bearer': ['admin', 'manager'] }],
      operationId: 'UpdateServiceMetadata',
      summary: 'Update Service Metadata',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(MetadataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/labels',
    describeRoute({
      tags: ['mock'],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LabelsMapSchema)) },
          },
          description: 'Already used labels: keys are label Keys, values are array of label Values',
        },
      },
      security: [{ 'jwt-bearer': ['admin'] }],
      operationId: 'GetServicesLabels',
      summary: 'Get the already used labels for Services',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/search',
    describeRoute({
      tags: ['mock'],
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
      operationId: 'SearchServices',
      summary: 'Search for Services and APIs',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ queryMap: Schema.Record(Schema.String, Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
