import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
import {
  HubCopyRequestSchema,
  HubCreateRequestSchema,
  HubItemsManageRequestSchema,
  HubUpdateRequestSchema,
} from '../components'

export const hubsHandler = new Hono()
  .get(
    '/hubs',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          scope: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          sort: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('relevance'))),
          direction: Schema.optionalKey(Schema.Literals(['ASC', 'DESC'])),
          marker: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isLessThanOrEqualToBigInt(1000n),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hubs',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(HubCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hubs/:hub_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ hub_id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/hubs/:hub_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ hub_id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(HubUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/hubs/:hub_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ hub_id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hubs/:hub_id/copy',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ hub_id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(HubCopyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hubs/:hub_id/manage_items',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ hub_id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(HubItemsManageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
