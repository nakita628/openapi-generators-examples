import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CustomFieldSchema, ResourceIdSchema } from '../components'

export const customFieldsHandler = new Hono()
  .get(
    '/custom-fields/:resource',
    sValidator(
      'param',
      z.object({
        resource: z.enum([
          'customers',
          'payment-instruments',
          'subscriptions',
          'transactions',
          'websites',
          'products',
          'plans',
          'bump-offers',
        ]),
      }),
    ),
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
      }),
    ),
    sValidator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/custom-fields/:resource/:name',
    sValidator(
      'param',
      z.object({
        resource: z.enum([
          'customers',
          'payment-instruments',
          'subscriptions',
          'transactions',
          'websites',
          'products',
          'plans',
          'bump-offers',
        ]),
        name: z
          .string()
          .regex(/^[\w-]+$/)
          .max(60),
      }),
    ),
    sValidator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/custom-fields/:resource/:name',
    sValidator(
      'param',
      z.object({
        resource: z.enum([
          'customers',
          'payment-instruments',
          'subscriptions',
          'transactions',
          'websites',
          'products',
          'plans',
          'bump-offers',
        ]),
        name: z
          .string()
          .regex(/^[\w-]+$/)
          .max(60),
      }),
    ),
    sValidator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    sValidator('json', CustomFieldSchema),
    (c) => { throw new Error('Not implemented') },
  )
