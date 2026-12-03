import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('param', type({ fromObjectType: 'string', toObjectType: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/associations/2026-09/definitions/configurations/:fromObjectType/:toObjectType/batch/create',
    sValidator('param', type({ fromObjectType: 'string', toObjectType: 'string' })),
    sValidator('json', BatchInputPublicAssociationDefinitionConfigurationCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/associations/2026-09/definitions/configurations/:fromObjectType/:toObjectType/batch/purge',
    sValidator('param', type({ fromObjectType: 'string', toObjectType: 'string' })),
    sValidator('json', BatchInputPublicAssociationSpecSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/associations/2026-09/definitions/configurations/:fromObjectType/:toObjectType/batch/update',
    sValidator('param', type({ fromObjectType: 'string', toObjectType: 'string' })),
    sValidator('json', BatchInputPublicAssociationDefinitionConfigurationUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/associations/2026-09/usage/high-usage-report/:userId',
    sValidator(
      'param',
      type({
        userId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/associations/2026-09/:fromObjectType/:toObjectType/batch/archive',
    sValidator('param', type({ fromObjectType: 'string', toObjectType: 'string' })),
    sValidator('json', BatchInputPublicAssociationMultiArchiveSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/associations/2026-09/:fromObjectType/:toObjectType/batch/associate/default',
    sValidator('param', type({ fromObjectType: 'string', toObjectType: 'string' })),
    sValidator('json', BatchInputPublicDefaultAssociationMultiPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/associations/2026-09/:fromObjectType/:toObjectType/batch/create',
    sValidator('param', type({ fromObjectType: 'string', toObjectType: 'string' })),
    sValidator('json', BatchInputPublicAssociationMultiPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/associations/2026-09/:fromObjectType/:toObjectType/batch/labels/archive',
    sValidator('param', type({ fromObjectType: 'string', toObjectType: 'string' })),
    sValidator('json', BatchInputPublicAssociationMultiPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/associations/2026-09/:fromObjectType/:toObjectType/batch/read',
    sValidator('param', type({ fromObjectType: 'string', toObjectType: 'string' })),
    sValidator('json', BatchInputPublicFetchAssociationsBatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/associations/2026-09/:fromObjectType/:toObjectType/labels',
    sValidator('param', type({ fromObjectType: 'string', toObjectType: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/associations/2026-09/:fromObjectType/:toObjectType/labels',
    sValidator('param', type({ fromObjectType: 'string', toObjectType: 'string' })),
    sValidator('json', PublicAssociationDefinitionUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/associations/2026-09/:fromObjectType/:toObjectType/labels',
    sValidator('param', type({ fromObjectType: 'string', toObjectType: 'string' })),
    sValidator('json', PublicAssociationDefinitionCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/associations/2026-09/:fromObjectType/:toObjectType/labels/:associationTypeId',
    sValidator(
      'param',
      type({
        associationTypeId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        fromObjectType: 'string',
        toObjectType: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/objects/2026-09/:fromObjectType/:fromObjectId/associations/default/:toObjectType/:toObjectId',
    sValidator(
      'param',
      type({
        fromObjectId: 'string',
        fromObjectType: 'string',
        toObjectId: 'string',
        toObjectType: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/objects/2026-09/:objectType',
    sValidator('param', type({ objectType: 'string' })),
    sValidator(
      'query',
      type({
        'after?': 'string',
        'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'associations?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'properties?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'propertiesWithHistory?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/objects/2026-09/:objectType',
    sValidator('param', type({ objectType: 'string' })),
    sValidator('json', SimplePublicObjectInputForCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/objects/2026-09/:objectType/batch/archive',
    sValidator('param', type({ objectType: 'string' })),
    sValidator('json', BatchInputSimplePublicObjectIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/objects/2026-09/:objectType/batch/create',
    sValidator('param', type({ objectType: 'string' })),
    sValidator('json', BatchInputSimplePublicObjectBatchInputForCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/objects/2026-09/:objectType/batch/read',
    sValidator('param', type({ objectType: 'string' })),
    sValidator(
      'query',
      type({
        'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', BatchReadInputSimplePublicObjectIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/objects/2026-09/:objectType/batch/update',
    sValidator('param', type({ objectType: 'string' })),
    sValidator('json', BatchInputSimplePublicObjectBatchInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/objects/2026-09/:objectType/batch/upsert',
    sValidator('param', type({ objectType: 'string' })),
    sValidator('json', BatchInputSimplePublicObjectBatchInputUpsertSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/objects/2026-09/:objectType/gdpr-delete',
    sValidator('param', type({ objectType: 'string' })),
    sValidator('json', PublicGdprDeleteInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/objects/2026-09/:objectType/merge',
    sValidator('param', type({ objectType: 'string' })),
    sValidator('json', PublicMergeInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/objects/2026-09/:objectType/search',
    sValidator('param', type({ objectType: 'string' })),
    sValidator('json', PublicObjectSearchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/objects/2026-09/:objectType/:objectId',
    sValidator('param', type({ objectId: 'string', objectType: 'string' })),
    sValidator(
      'query',
      type({
        'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'associations?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'idProperty?': 'string',
        'properties?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'propertiesWithHistory?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/objects/2026-09/:objectType/:objectId',
    sValidator('param', type({ objectId: 'string', objectType: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/objects/2026-09/:objectType/:objectId',
    sValidator('param', type({ objectId: 'string', objectType: 'string' })),
    sValidator('query', type({ 'idProperty?': 'string' })),
    sValidator('json', SimplePublicObjectInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/objects/2026-09/:objectType/:objectId/associations/:toObjectType',
    sValidator('param', type({ objectId: 'string', objectType: 'string', toObjectType: 'string' })),
    sValidator(
      'query',
      type({
        'after?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/objects/2026-09/:objectType/:objectId/associations/:toObjectType/:toObjectId',
    sValidator(
      'param',
      type({
        objectId: 'string',
        objectType: 'string',
        toObjectId: 'string',
        toObjectType: 'string',
      }),
    ),
    sValidator('json', type(AssociationSpecSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/objects/2026-09/:objectType/:objectId/associations/:toObjectType/:toObjectId',
    sValidator(
      'param',
      type({
        objectId: 'string',
        objectType: 'string',
        toObjectId: 'string',
        toObjectType: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
