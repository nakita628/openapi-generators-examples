import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  CreateASupplementalDocumentForAnEntityParametersSchema,
  CreateAnEntityParametersSchema,
} from '../components'

export const entitiesHandler = new Hono()
  .get(
    '/entities',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'Return the page of entries after this one.' }),
          ),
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
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
              .annotate({
                description:
                  'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
              }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/entities',
    sValidator('json', Schema.toStandardSchemaV1(CreateAnEntityParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entities/:entity_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entity_id: Schema.String.annotate({
            description: 'The identifier of the Entity to retrieve.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/entities/:entity_id/supplemental_documents',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entity_id: Schema.String.annotate({
            description: 'The identifier of the Entity to retrieve.',
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(CreateASupplementalDocumentForAnEntityParametersSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
