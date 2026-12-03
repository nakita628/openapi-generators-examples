import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AttributeIdSchema,
  AttributeNoIdSchema,
  AttributeSchema,
  AttributeRestSearchFilterSchema,
  EventIdSchema,
  TagIdSchema,
  EnrichModulesListSchema,
  UUIDSchema,
} from '../components'

export const attributesHandler = new Hono()
  .post(
    '/attributes/restSearch',
    sValidator('json', Schema.toStandardSchemaV1(AttributeRestSearchFilterSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/attributes/add/:eventId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ eventId: Schema.Union([EventIdSchema, UUIDSchema]) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AttributeNoIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/attributes/edit/:attributeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ attributeId: Schema.Union([AttributeIdSchema, UUIDSchema]) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AttributeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/attributes/delete/:attributeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ attributeId: Schema.Union([AttributeIdSchema, UUIDSchema]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/attributes/restore/:attributeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ attributeId: Schema.Union([AttributeIdSchema, UUIDSchema]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/attributes/addTag/:attributeId/:tagId/local::local',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attributeId: Schema.String,
          tagId: Schema.String,
          local: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0, 1])))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attribute: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Attribute ID when path param id is not set',
              jsonSchemaExamples: ['12'],
            }),
          ),
          attribute_ids: Schema.optionalKey(
            Schema.String.annotate({
              description: "JSON encoded array of attribute IDs when id is 'selected'",
              jsonSchemaExamples: ['["1","2"]'],
            }),
          ),
          tag: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Tag ID/name or tag collection ID (format collection_N) when path param 'tagId' is not specified. This can also be a JSON encoded array of IDs/names and tag collection IDs to add multiple tags at once. Required if path param 'tagId' is not set",
              jsonSchemaExamples: ['["tag","1","collection_1"]'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/attributes/removeTag/:attributeId/:tagId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attributeId: Schema.Union([AttributeIdSchema, UUIDSchema]),
          tagId: TagIdSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/attributes', (c) => { throw new Error('Not implemented') })
  .get(
    '/attributes/view/:attributeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ attributeId: Schema.Union([AttributeIdSchema, UUIDSchema]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/attributes/getAttributeByB64Value/:base64Value',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          base64Value: Schema.String.annotate({ jsonSchemaExamples: ['MTkyLjE2OC4xLjE='] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/attributes/attributeStatistics/:context/:percentage',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          context: Schema.Literals(['type', 'category']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('type')),
          ),
          percentage: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/attributes/describeTypes', (c) => { throw new Error('Not implemented') })
  .post(
    '/attributes/enrich/:attributeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ attributeId: Schema.Union([AttributeIdSchema, UUIDSchema]) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EnrichModulesListSchema)),
    (c) => { throw new Error('Not implemented') },
  )
