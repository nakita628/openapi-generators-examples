import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  BatchInputPropertyCreateSchema,
  BatchInputPropertyNameSchema,
  BatchReadInputPropertyNameSchema,
  PropertyCreateSchema,
  PropertyGroupCreateSchema,
  PropertyGroupUpdateSchema,
  PropertyUpdateSchema,
} from '../components'

export const crmHandler = new Hono()
  .get(
    '/crm/properties/2026-09/:objectType',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          archived: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({ jsonSchemaExamples: [null] }),
          dataSensitivity: Schema.Literals(['highly_sensitive', 'non_sensitive', 'sensitive'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('non_sensitive')))
            .annotate({ jsonSchemaExamples: [null] }),
          locale: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          properties: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/properties/2026-09/:objectType',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PropertyCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/properties/2026-09/:objectType/batch/archive',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BatchInputPropertyNameSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/properties/2026-09/:objectType/batch/create',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BatchInputPropertyCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/properties/2026-09/:objectType/batch/read',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BatchReadInputPropertyNameSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/properties/2026-09/:objectType/groups',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/properties/2026-09/:objectType/groups',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PropertyGroupCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/properties/2026-09/:objectType/groups/:groupName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/properties/2026-09/:objectType/groups/:groupName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/properties/2026-09/:objectType/groups/:groupName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PropertyGroupUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/properties/2026-09/:objectType/:propertyName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          propertyName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          archived: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({ jsonSchemaExamples: [null] }),
          dataSensitivity: Schema.Literals(['highly_sensitive', 'non_sensitive', 'sensitive'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('non_sensitive')))
            .annotate({ jsonSchemaExamples: [null] }),
          locale: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          properties: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/properties/2026-09/:objectType/:propertyName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          propertyName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/properties/2026-09/:objectType/:propertyName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          propertyName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PropertyUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
