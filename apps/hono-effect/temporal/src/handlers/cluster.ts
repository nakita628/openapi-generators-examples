import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  CreateNexusEndpointRequestSchema,
  RegisterNamespaceRequestSchema,
  UpdateNamespaceRequestSchema,
  UpdateNexusEndpointRequestSchema,
} from '../components'

export const clusterHandler = new Hono()
  .get('/cluster', (c) => { throw new Error('Not implemented') })
  .get(
    '/cluster/namespaces',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          nextPageToken: Schema.optionalKey(Schema.String),
          'namespaceFilter.includeDeleted': Schema.optionalKey(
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
  .post(
    '/cluster/namespaces',
    sValidator('json', Schema.toStandardSchemaV1(RegisterNamespaceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cluster/namespaces/:namespace',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          weakConsistency: Schema.optionalKey(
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
  .get(
    '/cluster/namespaces/:namespace/search-attributes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cluster/namespaces/:namespace/update',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UpdateNamespaceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cluster/nexus/endpoints',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          nextPageToken: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cluster/nexus/endpoints',
    sValidator('json', Schema.toStandardSchemaV1(CreateNexusEndpointRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cluster/nexus/endpoints/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cluster/nexus/endpoints/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ version: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cluster/nexus/endpoints/:id/update',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UpdateNexusEndpointRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
