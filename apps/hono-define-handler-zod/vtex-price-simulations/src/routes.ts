import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const postVCustomPricesRulesHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: z.object({
    email: z.any().default('').meta({ description: "User's email" }).exactOptional(),
    orderType: z.string().default('').meta({ description: 'Order type' }).exactOptional(),
    pricetable: z
      .string()
      .default('')
      .meta({ description: 'Name of the Price Table associated with the scenario' }),
    state: z.string().default('').meta({ description: 'Delivery location' }).exactOptional(),
  }),
  response: z.object({
    email: z.any().default('').meta({ description: "User's email" }).exactOptional(),
    id: z.int().meta({ description: 'Price association ID' }),
    orderType: z.string().default('').meta({ description: 'Order type' }).exactOptional(),
    pricetable: z
      .string()
      .default('')
      .meta({ description: 'Name of the Price Table associated with the scenario' }),
    state: z.string().default('').meta({ description: 'Delivery location' }).exactOptional(),
  }),
})

export const getVCustomPricesRulesPriceAssociationIdHandler = defineHandler({
  param: z.object({
    priceAssociationId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z.object({
    email: z.any().default('').meta({ description: "User's email" }).exactOptional(),
    id: z.int().meta({ description: 'Price association ID' }),
    orderType: z.string().default('').meta({ description: 'Order type' }).exactOptional(),
    pricetable: z
      .string()
      .default('')
      .meta({ description: 'Name of the Price Table associated with the scenario' }),
    state: z.string().default('').meta({ description: 'Delivery location' }).exactOptional(),
  }),
})

export const putVCustomPricesRulesPriceAssociationIdHandler = defineHandler({
  param: z.object({
    priceAssociationId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: z.object({
    orderType: z.string().default('orderType').meta({ description: 'Order type' }),
    pricetable: z
      .string()
      .default('pricetable1')
      .meta({ description: 'Name of the Price Table associated with the scenario' }),
    state: z.string().default('RR').meta({ description: 'Delivery location' }),
  }),
  response: z.object({
    email: z.any().default('').meta({ description: "User's email" }).exactOptional(),
    id: z.int().meta({ description: 'Price association ID' }),
    orderType: z.string().default('').meta({ description: 'Order type' }).exactOptional(),
    pricetable: z
      .string()
      .default('')
      .meta({ description: 'Name of the Price Table associated with the scenario' }),
    state: z.string().default('').meta({ description: 'Delivery location' }).exactOptional(),
  }),
})

export const deleteVCustomPricesRulesPriceAssociationIdHandler = defineHandler({
  param: z.object({
    priceAssociationId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z
    .string()
    .default('Rule deleted with success: custom_prices-5dc4f3d6-dda6-11ea-835b-12d97a7637bf'),
})

export const getVCustomPricesSessionSchemaHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z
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
        .meta({ description: "If the custom price should use the user's e-mail to validate it" })
        .exactOptional(),
    })
    .default({
      fields: [
        { name: 'orderType', type: 'string' },
        { name: 'state', type: 'string' },
      ],
      useEmail: true,
    }),
})

export const postVCustomPricesSessionSchemaHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: z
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
        .meta({ description: "If the custom price should use the user's e-mail to validate it" })
        .exactOptional(),
    })
    .default({
      fields: [
        { name: 'orderType', type: 'string' },
        { name: 'state', type: 'string' },
      ],
      useEmail: true,
    }),
  response: z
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
        .meta({ description: "If the custom price should use the user's e-mail to validate it" })
        .exactOptional(),
    })
    .default({
      fields: [
        { name: 'orderType', type: 'string' },
        { name: 'state', type: 'string' },
      ],
      useEmail: true,
    }),
})

export const postSessionsIndexHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: z
    .object({
      public: z
        .object({
          customSessionKeys: z
            .object({
              value: z.string().default('').meta({ description: 'Order Configuration criteria' }),
            })
            .default({ value: '{"state":"ES","orderType":"res"}' })
            .meta({
              description: 'Contains every schema criteria. This is a serialized JSON object',
            }),
        })
        .meta({ description: 'Object to register session criteria' }),
    })
    .meta({ description: '' }),
  response: z.any(),
})
