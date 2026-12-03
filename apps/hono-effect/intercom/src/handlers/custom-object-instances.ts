import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  CreateOrUpdateCustomObjectInstanceRequestSchema,
  IntercomVersionSchema,
} from '../components'

export const customObjectInstancesHandler = new Hono()
  .get(
    '/custom_object_instances/:custom_object_type_identifier',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ custom_object_type_identifier: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          references_contact_id: Schema.optionalKey(Schema.String),
          references_conversation_id: Schema.optionalKey(Schema.String),
          external_id: Schema.optionalKey(Schema.String),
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
          per_page: Schema.optionalKey(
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
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(150)),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/custom_object_instances/:custom_object_type_identifier',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ custom_object_type_identifier: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateOrUpdateCustomObjectInstanceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/custom_object_instances/:custom_object_type_identifier',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ custom_object_type_identifier: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.Struct({ external_id: Schema.String }).annotate({
            description:
              'The unique identifier for the instance in the external system it originated from.',
          }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/custom_object_instances/:custom_object_type_identifier/:custom_object_instance_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_object_type_identifier: Schema.String,
          custom_object_instance_id: Schema.String,
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/custom_object_instances/:custom_object_type_identifier/:custom_object_instance_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_object_type_identifier: Schema.String,
          custom_object_instance_id: Schema.String,
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
