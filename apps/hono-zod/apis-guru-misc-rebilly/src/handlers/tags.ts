import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ResourceIdSchema, TagSchema } from '../components'

export const tagsHandler = new Hono()
  .get(
    '/tags',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        filter: z.string().exactOptional(),
        q: z.string().exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tags',
    sValidator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    sValidator('json', TagSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tags/:tag',
    sValidator('param', z.object({ tag: z.string().regex(/^[@~\-\.\w\s]+$/) })),
    sValidator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tags/:tag',
    sValidator('param', z.object({ tag: z.string().regex(/^[@~\-\.\w\s]+$/) })),
    sValidator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tags/:tag',
    sValidator('param', z.object({ tag: z.string().regex(/^[@~\-\.\w\s]+$/) })),
    sValidator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    sValidator('json', TagSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tags/:tag/customers',
    sValidator('param', z.object({ tag: z.string().regex(/^[@~\-\.\w\s]+$/) })),
    sValidator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    sValidator(
      'json',
      z.object({
        customerIds: z
          .array(z.string())
          .min(1)
          .max(1000)
          .meta({ description: 'The list of customer IDs.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tags/:tag/customers',
    sValidator('param', z.object({ tag: z.string().regex(/^[@~\-\.\w\s]+$/) })),
    sValidator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    sValidator(
      'json',
      z.object({
        customerIds: z
          .array(z.string())
          .min(1)
          .max(1000)
          .meta({ description: 'The list of customer IDs.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tags/:tag/customers/:customerId',
    sValidator(
      'param',
      z.object({
        tag: z.string().regex(/^[@~\-\.\w\s]+$/),
        customerId: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
      }),
    ),
    sValidator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tags/:tag/customers/:customerId',
    sValidator(
      'param',
      z.object({
        tag: z.string().regex(/^[@~\-\.\w\s]+$/),
        customerId: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
      }),
    ),
    sValidator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
