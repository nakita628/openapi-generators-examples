import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { CustomFieldSchema, ResourceIdSchema } from '../components'

export const customFieldsHandler = new Hono()
  .get(
    '/custom-fields/:resource',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resource: Schema.Literals([
            'customers',
            'payment-instruments',
            'subscriptions',
            'transactions',
            'websites',
            'products',
            'plans',
            'bump-offers',
          ]),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(1000),
              ),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/custom-fields/:resource/:name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resource: Schema.Literals([
            'customers',
            'payment-instruments',
            'subscriptions',
            'transactions',
            'websites',
            'products',
            'plans',
            'bump-offers',
          ]),
          name: Schema.String.check(
            Schema.isPattern(/^[\w-]+$/),
            Schema.makeFilter((input) => [...input].length <= 60, {
              expected: 'a string of at most 60 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/custom-fields/:resource/:name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resource: Schema.Literals([
            'customers',
            'payment-instruments',
            'subscriptions',
            'transactions',
            'websites',
            'products',
            'plans',
            'bump-offers',
          ]),
          name: Schema.String.check(
            Schema.isPattern(/^[\w-]+$/),
            Schema.makeFilter((input) => [...input].length <= 60, {
              expected: 'a string of at most 60 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CustomFieldSchema)),
    (c) => { throw new Error('Not implemented') },
  )
