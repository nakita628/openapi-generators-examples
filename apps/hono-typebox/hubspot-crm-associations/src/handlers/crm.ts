import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'param',
      Type.Object({
        fromObjectType: Type.String({ examples: [null] }),
        toObjectType: Type.String({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/associations/2026-09/definitions/configurations/:fromObjectType/:toObjectType/batch/create',
    tbValidator(
      'param',
      Type.Object({
        fromObjectType: Type.String({ examples: [null] }),
        toObjectType: Type.String({ examples: [null] }),
      }),
    ),
    tbValidator('json', BatchInputPublicAssociationDefinitionConfigurationCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/associations/2026-09/definitions/configurations/:fromObjectType/:toObjectType/batch/purge',
    tbValidator(
      'param',
      Type.Object({
        fromObjectType: Type.String({ examples: [null] }),
        toObjectType: Type.String({ examples: [null] }),
      }),
    ),
    tbValidator('json', BatchInputPublicAssociationSpecSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/associations/2026-09/definitions/configurations/:fromObjectType/:toObjectType/batch/update',
    tbValidator(
      'param',
      Type.Object({
        fromObjectType: Type.String({ examples: [null] }),
        toObjectType: Type.String({ examples: [null] }),
      }),
    ),
    tbValidator('json', BatchInputPublicAssociationDefinitionConfigurationUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/associations/2026-09/usage/high-usage-report/:userId',
    tbValidator(
      'param',
      Type.Object({
        userId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/associations/2026-09/:fromObjectType/:toObjectType/batch/archive',
    tbValidator(
      'param',
      Type.Object({
        fromObjectType: Type.String({ examples: [null] }),
        toObjectType: Type.String({ examples: [null] }),
      }),
    ),
    tbValidator('json', BatchInputPublicAssociationMultiArchiveSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/associations/2026-09/:fromObjectType/:toObjectType/batch/associate/default',
    tbValidator(
      'param',
      Type.Object({
        fromObjectType: Type.String({ examples: [null] }),
        toObjectType: Type.String({ examples: [null] }),
      }),
    ),
    tbValidator('json', BatchInputPublicDefaultAssociationMultiPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/associations/2026-09/:fromObjectType/:toObjectType/batch/create',
    tbValidator(
      'param',
      Type.Object({
        fromObjectType: Type.String({ examples: [null] }),
        toObjectType: Type.String({ examples: [null] }),
      }),
    ),
    tbValidator('json', BatchInputPublicAssociationMultiPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/associations/2026-09/:fromObjectType/:toObjectType/batch/labels/archive',
    tbValidator(
      'param',
      Type.Object({
        fromObjectType: Type.String({ examples: [null] }),
        toObjectType: Type.String({ examples: [null] }),
      }),
    ),
    tbValidator('json', BatchInputPublicAssociationMultiPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/associations/2026-09/:fromObjectType/:toObjectType/batch/read',
    tbValidator(
      'param',
      Type.Object({
        fromObjectType: Type.String({ examples: [null] }),
        toObjectType: Type.String({ examples: [null] }),
      }),
    ),
    tbValidator('json', BatchInputPublicFetchAssociationsBatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/associations/2026-09/:fromObjectType/:toObjectType/labels',
    tbValidator(
      'param',
      Type.Object({
        fromObjectType: Type.String({ examples: [null] }),
        toObjectType: Type.String({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/associations/2026-09/:fromObjectType/:toObjectType/labels',
    tbValidator(
      'param',
      Type.Object({
        fromObjectType: Type.String({ examples: [null] }),
        toObjectType: Type.String({ examples: [null] }),
      }),
    ),
    tbValidator('json', PublicAssociationDefinitionUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/associations/2026-09/:fromObjectType/:toObjectType/labels',
    tbValidator(
      'param',
      Type.Object({
        fromObjectType: Type.String({ examples: [null] }),
        toObjectType: Type.String({ examples: [null] }),
      }),
    ),
    tbValidator('json', PublicAssociationDefinitionCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/associations/2026-09/:fromObjectType/:toObjectType/labels/:associationTypeId',
    tbValidator(
      'param',
      Type.Object({
        associationTypeId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        fromObjectType: Type.String({ examples: [null] }),
        toObjectType: Type.String({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/objects/2026-09/:fromObjectType/:fromObjectId/associations/default/:toObjectType/:toObjectId',
    tbValidator(
      'param',
      Type.Object({
        fromObjectId: Type.String({ examples: [null] }),
        fromObjectType: Type.String({ examples: [null] }),
        toObjectId: Type.String({ examples: [null] }),
        toObjectType: Type.String({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/objects/2026-09/:objectType',
    tbValidator('param', Type.Object({ objectType: Type.String({ examples: [null] }) })),
    tbValidator(
      'query',
      Type.Object({
        after: Type.Optional(Type.String({ examples: [null] })),
        archived: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        associations: Type.Optional(
          Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        properties: Type.Optional(
          Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        ),
        propertiesWithHistory: Type.Optional(
          Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/objects/2026-09/:objectType',
    tbValidator('param', Type.Object({ objectType: Type.String({ examples: [null] }) })),
    tbValidator('json', SimplePublicObjectInputForCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/objects/2026-09/:objectType/batch/archive',
    tbValidator('param', Type.Object({ objectType: Type.String({ examples: [null] }) })),
    tbValidator('json', BatchInputSimplePublicObjectIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/objects/2026-09/:objectType/batch/create',
    tbValidator('param', Type.Object({ objectType: Type.String({ examples: [null] }) })),
    tbValidator('json', BatchInputSimplePublicObjectBatchInputForCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/objects/2026-09/:objectType/batch/read',
    tbValidator('param', Type.Object({ objectType: Type.String({ examples: [null] }) })),
    tbValidator(
      'query',
      Type.Object({
        archived: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', BatchReadInputSimplePublicObjectIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/objects/2026-09/:objectType/batch/update',
    tbValidator('param', Type.Object({ objectType: Type.String({ examples: [null] }) })),
    tbValidator('json', BatchInputSimplePublicObjectBatchInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/objects/2026-09/:objectType/batch/upsert',
    tbValidator('param', Type.Object({ objectType: Type.String({ examples: [null] }) })),
    tbValidator('json', BatchInputSimplePublicObjectBatchInputUpsertSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/objects/2026-09/:objectType/gdpr-delete',
    tbValidator('param', Type.Object({ objectType: Type.String({ examples: [null] }) })),
    tbValidator('json', PublicGdprDeleteInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/objects/2026-09/:objectType/merge',
    tbValidator('param', Type.Object({ objectType: Type.String({ examples: [null] }) })),
    tbValidator('json', PublicMergeInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/objects/2026-09/:objectType/search',
    tbValidator('param', Type.Object({ objectType: Type.String({ examples: [null] }) })),
    tbValidator('json', PublicObjectSearchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/objects/2026-09/:objectType/:objectId',
    tbValidator(
      'param',
      Type.Object({
        objectId: Type.String({ examples: [null] }),
        objectType: Type.String({ examples: [null] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        archived: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        associations: Type.Optional(
          Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        ),
        idProperty: Type.Optional(Type.String({ examples: [null] })),
        properties: Type.Optional(
          Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        ),
        propertiesWithHistory: Type.Optional(
          Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/objects/2026-09/:objectType/:objectId',
    tbValidator(
      'param',
      Type.Object({
        objectId: Type.String({ examples: [null] }),
        objectType: Type.String({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/objects/2026-09/:objectType/:objectId',
    tbValidator(
      'param',
      Type.Object({
        objectId: Type.String({ examples: [null] }),
        objectType: Type.String({ examples: [null] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ idProperty: Type.Optional(Type.String({ examples: [null] })) }),
    ),
    tbValidator('json', SimplePublicObjectInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/objects/2026-09/:objectType/:objectId/associations/:toObjectType',
    tbValidator(
      'param',
      Type.Object({
        objectId: Type.String({ examples: [null] }),
        objectType: Type.String({ examples: [null] }),
        toObjectType: Type.String({ examples: [null] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        after: Type.Optional(Type.String({ examples: [null] })),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '500' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/objects/2026-09/:objectType/:objectId/associations/:toObjectType/:toObjectId',
    tbValidator(
      'param',
      Type.Object({
        objectId: Type.String({ examples: [null] }),
        objectType: Type.String({ examples: [null] }),
        toObjectId: Type.String({ examples: [null] }),
        toObjectType: Type.String({ examples: [null] }),
      }),
    ),
    tbValidator('json', Type.Array(AssociationSpecSchema, { examples: [null] })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/objects/2026-09/:objectType/:objectId/associations/:toObjectType/:toObjectId',
    tbValidator(
      'param',
      Type.Object({
        objectId: Type.String({ examples: [null] }),
        objectType: Type.String({ examples: [null] }),
        toObjectId: Type.String({ examples: [null] }),
        toObjectType: Type.String({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
