import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const vHandler = new Hono()
  .post(
    '/_v/custom-prices/rules',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        email: z.any().default('').meta({ description: "User's email" }).exactOptional(),
        orderType: z.string().default('').meta({ description: 'Order type' }).exactOptional(),
        pricetable: z
          .string()
          .default('')
          .meta({ description: 'Name of the Price Table associated with the scenario' }),
        state: z.string().default('').meta({ description: 'Delivery location' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_v/custom-prices/rules/:priceAssociationId',
    sValidator(
      'param',
      z.object({
        priceAssociationId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_v/custom-prices/rules/:priceAssociationId',
    sValidator(
      'param',
      z.object({
        priceAssociationId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        orderType: z.string().default('orderType').meta({ description: 'Order type' }),
        pricetable: z
          .string()
          .default('pricetable1')
          .meta({ description: 'Name of the Price Table associated with the scenario' }),
        state: z.string().default('RR').meta({ description: 'Delivery location' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_v/custom-prices/rules/:priceAssociationId',
    sValidator(
      'param',
      z.object({
        priceAssociationId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_v/custom-prices/session/schema',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_v/custom-prices/session/schema',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          fields: z
            .array(
              z
                .object({
                  name: z.string().default('orderType').meta({ description: 'Criteria name' }),
                  type: z.string().default('string').meta({ description: 'Criteria type' }),
                })
                .default({ name: 'orderType', type: 'string' }),
            )
            .default([
              { name: 'orderType', type: 'string' },
              { name: 'state', type: 'string' },
            ])
            .meta({ description: 'Order Configuration criteria' }),
          useEmail: z
            .boolean()
            .default(true)
            .meta({
              description: "If the custom price should use the user's e-mail to validate it",
            })
            .exactOptional(),
        })
        .default({
          fields: [
            { name: 'orderType', type: 'string' },
            { name: 'state', type: 'string' },
          ],
          useEmail: true,
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
