import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        archived: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({ examples: [null] }),
        ),
        associations: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '10',
          ),
          v.metadata({ examples: [null], default: 10 }),
        ),
        properties: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        propertiesWithHistory: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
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
      v.object({
        archived: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({ examples: [null] }),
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
    sValidator(
      'param',
      v.object({
        feedbackSubmissionId: v.pipe(
          v.pipe(v.string(), v.regex(/.+/)),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        archived: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({ examples: [null] }),
        ),
        associations: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        idProperty: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        properties: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        propertiesWithHistory: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/objects/2026-09/feedback_submissions/:feedbackSubmissionId',
    sValidator(
      'param',
      v.object({
        feedbackSubmissionId: v.pipe(
          v.pipe(v.string(), v.regex(/.+/)),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/objects/2026-09/feedback_submissions/:feedbackSubmissionId',
    sValidator(
      'param',
      v.object({
        feedbackSubmissionId: v.pipe(
          v.pipe(v.string(), v.regex(/.+/)),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(v.object({ idProperty: v.pipe(v.string(), v.metadata({ examples: [null] })) })),
    ),
    sValidator('json', SimplePublicObjectInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/objects/2026-09/feedback_submissions/:feedbackSubmissionId/associations/:toObjectType',
    sValidator(
      'param',
      v.object({
        feedbackSubmissionId: v.pipe(
          v.pipe(v.string(), v.regex(/.+/)),
          v.metadata({ examples: [null] }),
        ),
        toObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    sValidator(
      'query',
      v.object({
        after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '500',
          ),
          v.metadata({ examples: [null], default: 500 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/objects/2026-09/:fromObjectType/:fromObjectId/associations/default/:toObjectType/:toObjectId',
    sValidator(
      'param',
      v.object({
        fromObjectId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        fromObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        toObjectId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        toObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/objects/2026-09/:objectType/:objectId/associations/:toObjectType/:toObjectId',
    sValidator(
      'param',
      v.object({
        objectId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        toObjectId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        toObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    sValidator('json', v.pipe(v.array(AssociationSpecSchema), v.metadata({ examples: [null] }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/objects/2026-09/:objectType/:objectId/associations/:toObjectType/:toObjectId',
    sValidator(
      'param',
      v.object({
        objectId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        toObjectId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        toObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
