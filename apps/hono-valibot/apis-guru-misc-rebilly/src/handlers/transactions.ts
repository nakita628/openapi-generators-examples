import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  ResourceCustomFieldsSchema,
  ResourceIdSchema,
  TransactionRefundSchema,
  TransactionRequestSchema,
  TransactionTimelineSchema,
  TransactionUpdateSchema,
} from '../components'

export const transactionsHandler = new Hono()
  .get(
    '/transactions',
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1000),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          filter: v.string(),
          q: v.string(),
          sort: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          expand: v.string(),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transactions',
    sValidator('query', v.partial(v.object({ expand: v.string() }))),
    sValidator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    sValidator('json', TransactionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transactions/:id',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
    ),
    sValidator('query', v.partial(v.object({ expand: v.string() }))),
    sValidator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/transactions/:id',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
    ),
    sValidator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    sValidator('json', v.partial(v.object({ customFields: ResourceCustomFieldsSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transactions/:id/query',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
    ),
    sValidator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transactions/:id/refund',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
    ),
    sValidator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    sValidator('json', TransactionRefundSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transactions/:id/timeline',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1000),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          filter: v.string(),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transactions/:id/timeline',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
    ),
    sValidator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    sValidator('json', TransactionTimelineSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transactions/:id/timeline/:messageId',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        messageId: v.string(),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/transactions/:id/timeline/:messageId',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        messageId: v.string(),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transactions/:id/update',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
    ),
    sValidator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    sValidator('json', TransactionUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
