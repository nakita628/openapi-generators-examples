import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  NetworkFeatureConfigRequestSchema,
  NetworkFeatureConfigUpdateSchema,
  NetworkFeatureConfigUpdatePartialSchema,
} from '../components'

export const networkFeatureConfigsHandler = new Hono()
  .get(
    '/network-feature-configs',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ jsonSchemaExamples: ['id1,id2,id3'] }),
          ),
          state: Schema.optionalKey(Schema.String),
          state__is_not: Schema.optionalKey(Schema.String),
          managing_account: Schema.optionalKey(Schema.String),
          consuming_account: Schema.optionalKey(Schema.String),
          external_ref: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.Literal('route_server')),
          service_config: Schema.optionalKey(Schema.String),
          network_feature: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/network-feature-configs',
    sValidator('json', Schema.toStandardSchemaV1(NetworkFeatureConfigRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/network-feature-configs/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.annotate({ description: '' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/network-feature-configs/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.annotate({ description: '' }) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NetworkFeatureConfigUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/network-feature-configs/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.annotate({ description: '' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/network-feature-configs/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.annotate({ description: '' }) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NetworkFeatureConfigUpdatePartialSchema)),
    (c) => { throw new Error('Not implemented') },
  )
