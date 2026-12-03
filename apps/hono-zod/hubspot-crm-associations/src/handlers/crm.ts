import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        fromObjectType: z.string().meta({ examples: [null] }),
        toObjectType: z.string().meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/associations/2026-09/definitions/configurations/:fromObjectType/:toObjectType/batch/create',
    sValidator(
      'param',
      z.object({
        fromObjectType: z.string().meta({ examples: [null] }),
        toObjectType: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator('json', BatchInputPublicAssociationDefinitionConfigurationCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/associations/2026-09/definitions/configurations/:fromObjectType/:toObjectType/batch/purge',
    sValidator(
      'param',
      z.object({
        fromObjectType: z.string().meta({ examples: [null] }),
        toObjectType: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator('json', BatchInputPublicAssociationSpecSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/associations/2026-09/definitions/configurations/:fromObjectType/:toObjectType/batch/update',
    sValidator(
      'param',
      z.object({
        fromObjectType: z.string().meta({ examples: [null] }),
        toObjectType: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator('json', BatchInputPublicAssociationDefinitionConfigurationUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/associations/2026-09/usage/high-usage-report/:userId',
    sValidator(
      'param',
      z.object({
        userId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/associations/2026-09/:fromObjectType/:toObjectType/batch/archive',
    sValidator(
      'param',
      z.object({
        fromObjectType: z.string().meta({ examples: [null] }),
        toObjectType: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator('json', BatchInputPublicAssociationMultiArchiveSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/associations/2026-09/:fromObjectType/:toObjectType/batch/associate/default',
    sValidator(
      'param',
      z.object({
        fromObjectType: z.string().meta({ examples: [null] }),
        toObjectType: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator('json', BatchInputPublicDefaultAssociationMultiPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/associations/2026-09/:fromObjectType/:toObjectType/batch/create',
    sValidator(
      'param',
      z.object({
        fromObjectType: z.string().meta({ examples: [null] }),
        toObjectType: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator('json', BatchInputPublicAssociationMultiPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/associations/2026-09/:fromObjectType/:toObjectType/batch/labels/archive',
    sValidator(
      'param',
      z.object({
        fromObjectType: z.string().meta({ examples: [null] }),
        toObjectType: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator('json', BatchInputPublicAssociationMultiPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/associations/2026-09/:fromObjectType/:toObjectType/batch/read',
    sValidator(
      'param',
      z.object({
        fromObjectType: z.string().meta({ examples: [null] }),
        toObjectType: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator('json', BatchInputPublicFetchAssociationsBatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/associations/2026-09/:fromObjectType/:toObjectType/labels',
    sValidator(
      'param',
      z.object({
        fromObjectType: z.string().meta({ examples: [null] }),
        toObjectType: z.string().meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/associations/2026-09/:fromObjectType/:toObjectType/labels',
    sValidator(
      'param',
      z.object({
        fromObjectType: z.string().meta({ examples: [null] }),
        toObjectType: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator('json', PublicAssociationDefinitionUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/associations/2026-09/:fromObjectType/:toObjectType/labels',
    sValidator(
      'param',
      z.object({
        fromObjectType: z.string().meta({ examples: [null] }),
        toObjectType: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator('json', PublicAssociationDefinitionCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/associations/2026-09/:fromObjectType/:toObjectType/labels/:associationTypeId',
    sValidator(
      'param',
      z.object({
        associationTypeId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        fromObjectType: z.string().meta({ examples: [null] }),
        toObjectType: z.string().meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/objects/2026-09/:fromObjectType/:fromObjectId/associations/default/:toObjectType/:toObjectId',
    sValidator(
      'param',
      z.object({
        fromObjectId: z.string().meta({ examples: [null] }),
        fromObjectType: z.string().meta({ examples: [null] }),
        toObjectId: z.string().meta({ examples: [null] }),
        toObjectType: z.string().meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/objects/2026-09/:objectType',
    sValidator('param', z.object({ objectType: z.string().meta({ examples: [null] }) })),
    sValidator(
      'query',
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        archived: z
          .stringbool()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
        associations: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .meta({ examples: [null] })
          .exactOptional(),
        properties: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        propertiesWithHistory: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/objects/2026-09/:objectType',
    sValidator('param', z.object({ objectType: z.string().meta({ examples: [null] }) })),
    sValidator('json', SimplePublicObjectInputForCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/objects/2026-09/:objectType/batch/archive',
    sValidator('param', z.object({ objectType: z.string().meta({ examples: [null] }) })),
    sValidator('json', BatchInputSimplePublicObjectIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/objects/2026-09/:objectType/batch/create',
    sValidator('param', z.object({ objectType: z.string().meta({ examples: [null] }) })),
    sValidator('json', BatchInputSimplePublicObjectBatchInputForCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/objects/2026-09/:objectType/batch/read',
    sValidator('param', z.object({ objectType: z.string().meta({ examples: [null] }) })),
    sValidator(
      'query',
      z.object({
        archived: z
          .stringbool()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    sValidator('json', BatchReadInputSimplePublicObjectIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/objects/2026-09/:objectType/batch/update',
    sValidator('param', z.object({ objectType: z.string().meta({ examples: [null] }) })),
    sValidator('json', BatchInputSimplePublicObjectBatchInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/objects/2026-09/:objectType/batch/upsert',
    sValidator('param', z.object({ objectType: z.string().meta({ examples: [null] }) })),
    sValidator('json', BatchInputSimplePublicObjectBatchInputUpsertSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/objects/2026-09/:objectType/gdpr-delete',
    sValidator('param', z.object({ objectType: z.string().meta({ examples: [null] }) })),
    sValidator('json', PublicGdprDeleteInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/objects/2026-09/:objectType/merge',
    sValidator('param', z.object({ objectType: z.string().meta({ examples: [null] }) })),
    sValidator('json', PublicMergeInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/objects/2026-09/:objectType/search',
    sValidator('param', z.object({ objectType: z.string().meta({ examples: [null] }) })),
    sValidator('json', PublicObjectSearchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/objects/2026-09/:objectType/:objectId',
    sValidator(
      'param',
      z.object({
        objectId: z.string().meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        archived: z
          .stringbool()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
        associations: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        idProperty: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        properties: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        propertiesWithHistory: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/objects/2026-09/:objectType/:objectId',
    sValidator(
      'param',
      z.object({
        objectId: z.string().meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/objects/2026-09/:objectType/:objectId',
    sValidator(
      'param',
      z.object({
        objectId: z.string().meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        idProperty: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    sValidator('json', SimplePublicObjectInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/objects/2026-09/:objectType/:objectId/associations/:toObjectType',
    sValidator(
      'param',
      z.object({
        objectId: z.string().meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
        toObjectType: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(500)
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/objects/2026-09/:objectType/:objectId/associations/:toObjectType/:toObjectId',
    sValidator(
      'param',
      z.object({
        objectId: z.string().meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
        toObjectId: z.string().meta({ examples: [null] }),
        toObjectType: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator('json', z.array(AssociationSpecSchema).meta({ examples: [null] })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/objects/2026-09/:objectType/:objectId/associations/:toObjectType/:toObjectId',
    sValidator(
      'param',
      z.object({
        objectId: z.string().meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
        toObjectId: z.string().meta({ examples: [null] }),
        toObjectType: z.string().meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
