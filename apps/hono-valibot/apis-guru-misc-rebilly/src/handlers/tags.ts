import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ResourceIdSchema, TagSchema } from '../components'

export const tagsHandler = new Hono()
  .get(
    '/tags',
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
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tags',
    sValidator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    sValidator('json', TagSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tags/:tag',
    sValidator('param', v.object({ tag: v.pipe(v.string(), v.regex(/^[@~\-\.\w\s]+$/)) })),
    sValidator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tags/:tag',
    sValidator('param', v.object({ tag: v.pipe(v.string(), v.regex(/^[@~\-\.\w\s]+$/)) })),
    sValidator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tags/:tag',
    sValidator('param', v.object({ tag: v.pipe(v.string(), v.regex(/^[@~\-\.\w\s]+$/)) })),
    sValidator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    sValidator('json', TagSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tags/:tag/customers',
    sValidator('param', v.object({ tag: v.pipe(v.string(), v.regex(/^[@~\-\.\w\s]+$/)) })),
    sValidator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    sValidator(
      'json',
      v.object({
        customerIds: v.pipe(
          v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(1000)),
          v.description('The list of customer IDs.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tags/:tag/customers',
    sValidator('param', v.object({ tag: v.pipe(v.string(), v.regex(/^[@~\-\.\w\s]+$/)) })),
    sValidator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    sValidator(
      'json',
      v.object({
        customerIds: v.pipe(
          v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(1000)),
          v.description('The list of customer IDs.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tags/:tag/customers/:customerId',
    sValidator(
      'param',
      v.object({
        tag: v.pipe(v.string(), v.regex(/^[@~\-\.\w\s]+$/)),
        customerId: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tags/:tag/customers/:customerId',
    sValidator(
      'param',
      v.object({
        tag: v.pipe(v.string(), v.regex(/^[@~\-\.\w\s]+$/)),
        customerId: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
