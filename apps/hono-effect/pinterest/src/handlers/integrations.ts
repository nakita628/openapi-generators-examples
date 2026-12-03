import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  IntegrationLogsRequestCreateSchema,
  IntegrationMetadataCreateSchema,
  IntegrationMetadataUpdateSchema,
  PinterestLibIntegerFormatTypeSchema,
} from '../components'

export const integrationsHandler = new Hono()
  .get(
    '/integrations',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/integrations/commerce',
    sValidator('json', Schema.toStandardSchemaV1(IntegrationMetadataCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/commerce/:external_business_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ external_business_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/integrations/commerce/:external_business_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ external_business_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/integrations/commerce/:external_business_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ external_business_id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(IntegrationMetadataUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/integrations/logs',
    sValidator('json', Schema.toStandardSchemaV1(IntegrationLogsRequestCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: PinterestLibIntegerFormatTypeSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
