import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  CancellationRequestSchema,
  NetworkServiceChangeRequestSchema,
  NetworkServiceRequestSchema,
  NetworkServiceRequestPartialSchema,
} from '../components'

export const networkServicesHandler = new Hono()
  .get(
    '/network-services',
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
          type: Schema.optionalKey(
            Schema.Literals(['exchange_lan', 'p2p_vc', 'p2mp_vc', 'mp2mp_vc', 'cloud_vc']),
          ),
          pop: Schema.optionalKey(Schema.String),
          product_offering: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/network-services',
    sValidator('json', Schema.toStandardSchemaV1(NetworkServiceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/network-services/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.annotate({ description: '' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/network-services/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.annotate({ description: '' }) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NetworkServiceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/network-services/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.annotate({ description: '' }) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CancellationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/network-services/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.annotate({ description: '' }) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NetworkServiceRequestPartialSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/network-services/:id/cancellation-policy',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.annotate({ description: '' }) })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ decommission_at: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/network-services/:id/change-request',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.annotate({ description: '' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/network-services/:id/change-request',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.annotate({ description: '' }) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NetworkServiceChangeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/network-services/:id/change-request',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.annotate({ description: '' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
