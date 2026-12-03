import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const vHandler = new Hono()
  .post(
    '/_v/custom-prices/rules',
    describeRoute({
      description: 'Creates a new price association for a shopping scenario',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  email: z.any().default('').meta({ description: "User's email" }).exactOptional(),
                  id: z.int().meta({ description: 'Price association ID' }),
                  orderType: z
                    .string()
                    .default('')
                    .meta({ description: 'Order type' })
                    .exactOptional(),
                  pricetable: z
                    .string()
                    .default('')
                    .meta({ description: 'Name of the Price Table associated with the scenario' }),
                  state: z
                    .string()
                    .default('')
                    .meta({ description: 'Delivery location' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create price association',
      tags: ['Price Association'],
    }),
    validator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    validator(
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
    describeRoute({
      description: 'Retrieves price association for a shopping scenario by its ID',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  email: z.any().default('').meta({ description: "User's email" }).exactOptional(),
                  id: z.int().meta({ description: 'Price association ID' }),
                  orderType: z
                    .string()
                    .default('')
                    .meta({ description: 'Order type' })
                    .exactOptional(),
                  pricetable: z
                    .string()
                    .default('')
                    .meta({ description: 'Name of the Price Table associated with the scenario' }),
                  state: z
                    .string()
                    .default('')
                    .meta({ description: 'Delivery location' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get price association by ID',
      tags: ['Price Association'],
    }),
    validator(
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
    validator(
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
    describeRoute({
      description: 'Updates a price association for a shopping scenario by its ID',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  email: z.any().default('').meta({ description: "User's email" }).exactOptional(),
                  id: z.int().meta({ description: 'Price association ID' }),
                  orderType: z
                    .string()
                    .default('')
                    .meta({ description: 'Order type' })
                    .exactOptional(),
                  pricetable: z
                    .string()
                    .default('')
                    .meta({ description: 'Name of the Price Table associated with the scenario' }),
                  state: z
                    .string()
                    .default('')
                    .meta({ description: 'Delivery location' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Update price association by ID',
      tags: ['Price Association'],
    }),
    validator(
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
    validator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    validator(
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
    describeRoute({
      description: 'Disassociates a price association from a shopping scenario by its ID',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z
                  .string()
                  .default(
                    'Rule deleted with success: custom_prices-5dc4f3d6-dda6-11ea-835b-12d97a7637bf',
                  ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Disassociate price association by ID',
      tags: ['Price Association'],
    }),
    validator(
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
    validator(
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
    describeRoute({
      description: 'Retrieves all custom price for all shopping scenarios',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({
                    fields: z
                      .array(
                        z
                          .object({
                            name: z
                              .string()
                              .default('orderType')
                              .meta({ description: 'Criteria name' }),
                            type: z
                              .string()
                              .default('string')
                              .meta({ description: 'Criteria type' }),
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
                        description:
                          "If the custom price should use the user's e-mail to validate it",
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
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get custom prices schema',
      tags: ['Custom Prices'],
    }),
    validator(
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
    describeRoute({
      description: 'Creates a new custom price for a shopping scenario or updates an existing one',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({
                    fields: z
                      .array(
                        z
                          .object({
                            name: z
                              .string()
                              .default('orderType')
                              .meta({ description: 'Criteria name' }),
                            type: z
                              .string()
                              .default('string')
                              .meta({ description: 'Criteria type' }),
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
                        description:
                          "If the custom price should use the user's e-mail to validate it",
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
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create or Update custom prices schema',
      tags: ['Custom Prices'],
    }),
    validator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    validator(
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
