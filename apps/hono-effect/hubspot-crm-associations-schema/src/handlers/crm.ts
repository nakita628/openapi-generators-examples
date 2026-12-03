import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  BatchInputPublicAssociationDefinitionConfigurationCreateRequestSchema,
  BatchInputPublicAssociationDefinitionConfigurationUpdateRequestSchema,
  BatchInputPublicAssociationSpecSchema,
  PublicAssociationDefinitionCreateRequestSchema,
  PublicAssociationDefinitionUpdateRequestSchema,
} from '../components'

export const crmHandler = new Hono()
  .get('/crm/associations/2026-09/definitions/configurations/all', (c) => { throw new Error('Not implemented') })
  .get(
    '/crm/associations/2026-09/definitions/configurations/:fromObjectType/:toObjectType',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fromObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/associations/2026-09/definitions/configurations/:fromObjectType/:toObjectType/batch/create',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fromObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        BatchInputPublicAssociationDefinitionConfigurationCreateRequestSchema,
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/associations/2026-09/definitions/configurations/:fromObjectType/:toObjectType/batch/purge',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fromObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BatchInputPublicAssociationSpecSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/associations/2026-09/definitions/configurations/:fromObjectType/:toObjectType/batch/update',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fromObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        BatchInputPublicAssociationDefinitionConfigurationUpdateRequestSchema,
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/associations/2026-09/:fromObjectType/:toObjectType/labels',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fromObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/associations/2026-09/:fromObjectType/:toObjectType/labels',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fromObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PublicAssociationDefinitionUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/associations/2026-09/:fromObjectType/:toObjectType/labels',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fromObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PublicAssociationDefinitionCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/associations/2026-09/:fromObjectType/:toObjectType/labels/:associationTypeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          associationTypeId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [null] }),
          fromObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
