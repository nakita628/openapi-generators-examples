import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AssociationSpecSchema,
  BatchInputPublicAssociationDefinitionConfigurationCreateRequestSchema,
  BatchInputPublicAssociationDefinitionConfigurationUpdateRequestSchema,
  BatchInputPublicAssociationMultiArchiveSchema,
  BatchInputPublicAssociationMultiPostSchema,
  BatchInputPublicAssociationSpecSchema,
  BatchInputPublicDefaultAssociationMultiPostSchema,
  BatchInputPublicFetchAssociationsBatchRequestSchema,
  BatchInputSimplePublicObjectBatchInputSchema,
  BatchInputSimplePublicObjectBatchInputForCreateSchema,
  BatchInputSimplePublicObjectBatchInputUpsertSchema,
  BatchInputSimplePublicObjectIdSchema,
  BatchReadInputSimplePublicObjectIdSchema,
  PublicAssociationDefinitionCreateRequestSchema,
  PublicAssociationDefinitionUpdateRequestSchema,
  PublicGdprDeleteInputSchema,
  PublicMergeInputSchema,
  PublicObjectSearchRequestSchema,
  SimplePublicObjectInputSchema,
  SimplePublicObjectInputForCreateSchema,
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
  .post(
    '/crm/associations/2026-09/usage/high-usage-report/:userId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/associations/2026-09/:fromObjectType/:toObjectType/batch/archive',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fromObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BatchInputPublicAssociationMultiArchiveSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/associations/2026-09/:fromObjectType/:toObjectType/batch/associate/default',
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
      Schema.toStandardSchemaV1(BatchInputPublicDefaultAssociationMultiPostSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/associations/2026-09/:fromObjectType/:toObjectType/batch/create',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fromObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BatchInputPublicAssociationMultiPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/associations/2026-09/:fromObjectType/:toObjectType/batch/labels/archive',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fromObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BatchInputPublicAssociationMultiPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/associations/2026-09/:fromObjectType/:toObjectType/batch/read',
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
      Schema.toStandardSchemaV1(BatchInputPublicFetchAssociationsBatchRequestSchema),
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
  .put(
    '/crm/objects/2026-09/:fromObjectType/:fromObjectId/associations/default/:toObjectType/:toObjectId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fromObjectId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          fromObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          toObjectId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/objects/2026-09/:objectType',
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
          after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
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
          associations: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] }))),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [null] }),
          properties: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] }))),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
          propertiesWithHistory: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] }))),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/objects/2026-09/:objectType',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SimplePublicObjectInputForCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/objects/2026-09/:objectType/batch/archive',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BatchInputSimplePublicObjectIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/objects/2026-09/:objectType/batch/create',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(BatchInputSimplePublicObjectBatchInputForCreateSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/objects/2026-09/:objectType/batch/read',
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BatchReadInputSimplePublicObjectIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/objects/2026-09/:objectType/batch/update',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BatchInputSimplePublicObjectBatchInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/objects/2026-09/:objectType/batch/upsert',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(BatchInputSimplePublicObjectBatchInputUpsertSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/objects/2026-09/:objectType/gdpr-delete',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PublicGdprDeleteInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/objects/2026-09/:objectType/merge',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PublicMergeInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/objects/2026-09/:objectType/search',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PublicObjectSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/objects/2026-09/:objectType/:objectId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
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
          associations: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] }))),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
          idProperty: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          properties: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] }))),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
          propertiesWithHistory: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] }))),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/objects/2026-09/:objectType/:objectId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/objects/2026-09/:objectType/:objectId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idProperty: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SimplePublicObjectInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/objects/2026-09/:objectType/:objectId/associations/:toObjectType',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(500)))
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/objects/2026-09/:objectType/:objectId/associations/:toObjectType/:toObjectId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          toObjectId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(AssociationSpecSchema).annotate({ jsonSchemaExamples: [null] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/objects/2026-09/:objectType/:objectId/associations/:toObjectType/:toObjectId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          toObjectId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
