import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  AssociationSpecSchema,
  BatchInputSimplePublicObjectBatchInputSchema,
  BatchInputSimplePublicObjectBatchInputForCreateSchema,
  BatchInputSimplePublicObjectBatchInputUpsertSchema,
  BatchInputSimplePublicObjectIdSchema,
  BatchReadInputSimplePublicObjectIdSchema,
  PublicGdprDeleteInputSchema,
  PublicMergeInputSchema,
  PublicObjectSearchRequestSchema,
  SimplePublicObjectInputSchema,
  SimplePublicObjectInputForCreateSchema,
} from '../components'

export const crmHandler = new Hono()
  .get(
    '/crm/objects/2026-09/feedback_submissions',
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
    '/crm/objects/2026-09/feedback_submissions',
    sValidator('json', SimplePublicObjectInputForCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/objects/2026-09/feedback_submissions/batch/archive',
    sValidator('json', BatchInputSimplePublicObjectIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/objects/2026-09/feedback_submissions/batch/create',
    sValidator('json', BatchInputSimplePublicObjectBatchInputForCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/objects/2026-09/feedback_submissions/batch/read',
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
    '/crm/objects/2026-09/feedback_submissions/batch/update',
    sValidator('json', BatchInputSimplePublicObjectBatchInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/objects/2026-09/feedback_submissions/batch/upsert',
    sValidator('json', BatchInputSimplePublicObjectBatchInputUpsertSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/objects/2026-09/feedback_submissions/gdpr-delete',
    sValidator('json', PublicGdprDeleteInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/objects/2026-09/feedback_submissions/merge',
    sValidator('json', PublicMergeInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/objects/2026-09/feedback_submissions/search',
    sValidator('json', PublicObjectSearchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/objects/2026-09/feedback_submissions/:feedbackSubmissionId',
    sValidator('param', type({ feedbackSubmissionId: type('string').and(/.+/) })),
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
    '/crm/objects/2026-09/feedback_submissions/:feedbackSubmissionId',
    sValidator('param', type({ feedbackSubmissionId: type('string').and(/.+/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/objects/2026-09/feedback_submissions/:feedbackSubmissionId',
    sValidator('param', type({ feedbackSubmissionId: type('string').and(/.+/) })),
    sValidator('query', type({ 'idProperty?': 'string' })),
    sValidator('json', SimplePublicObjectInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/objects/2026-09/feedback_submissions/:feedbackSubmissionId/associations/:toObjectType',
    sValidator(
      'param',
      type({ feedbackSubmissionId: type('string').and(/.+/), toObjectType: 'string' }),
    ),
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
