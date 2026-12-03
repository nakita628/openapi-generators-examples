import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const postVCustomPricesRulesHandler = defineHandler({
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: v.object({
    email: v.pipe(v.optional(v.any(), ''), v.description("User's email")),
    orderType: v.pipe(v.optional(v.string(), ''), v.description('Order type')),
    pricetable: v.pipe(
      v.optional(v.string(), ''),
      v.description('Name of the Price Table associated with the scenario'),
    ),
    state: v.pipe(v.optional(v.string(), ''), v.description('Delivery location')),
  }),
  response: v.object({
    email: v.pipe(v.optional(v.any(), ''), v.description("User's email")),
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Price association ID')),
    orderType: v.pipe(v.optional(v.string(), ''), v.description('Order type')),
    pricetable: v.pipe(
      v.optional(v.string(), ''),
      v.description('Name of the Price Table associated with the scenario'),
    ),
    state: v.pipe(v.optional(v.string(), ''), v.description('Delivery location')),
  }),
})

export const getVCustomPricesRulesPriceAssociationIdHandler = defineHandler({
  param: v.object({
    priceAssociationId: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: v.object({
    email: v.pipe(v.optional(v.any(), ''), v.description("User's email")),
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Price association ID')),
    orderType: v.pipe(v.optional(v.string(), ''), v.description('Order type')),
    pricetable: v.pipe(
      v.optional(v.string(), ''),
      v.description('Name of the Price Table associated with the scenario'),
    ),
    state: v.pipe(v.optional(v.string(), ''), v.description('Delivery location')),
  }),
})

export const putVCustomPricesRulesPriceAssociationIdHandler = defineHandler({
  param: v.object({
    priceAssociationId: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: v.object({
    orderType: v.pipe(v.optional(v.string(), 'orderType'), v.description('Order type')),
    pricetable: v.pipe(
      v.optional(v.string(), 'pricetable1'),
      v.description('Name of the Price Table associated with the scenario'),
    ),
    state: v.pipe(v.optional(v.string(), 'RR'), v.description('Delivery location')),
  }),
  response: v.object({
    email: v.pipe(v.optional(v.any(), ''), v.description("User's email")),
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Price association ID')),
    orderType: v.pipe(v.optional(v.string(), ''), v.description('Order type')),
    pricetable: v.pipe(
      v.optional(v.string(), ''),
      v.description('Name of the Price Table associated with the scenario'),
    ),
    state: v.pipe(v.optional(v.string(), ''), v.description('Delivery location')),
  }),
})

export const deleteVCustomPricesRulesPriceAssociationIdHandler = defineHandler({
  param: v.object({
    priceAssociationId: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: v.optional(
    v.string(),
    'Rule deleted with success: custom_prices-5dc4f3d6-dda6-11ea-835b-12d97a7637bf',
  ),
})

export const getVCustomPricesSessionSchemaHandler = defineHandler({
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: v.optional(
    v.object({
      fields: v.pipe(
        v.optional(
          v.array(
            v.optional(
              v.object({
                name: v.pipe(v.optional(v.string(), 'orderType'), v.description('Criteria name')),
                type: v.pipe(v.optional(v.string(), 'string'), v.description('Criteria type')),
              }),
              { name: 'orderType', type: 'string' },
            ),
          ),
          [
            { name: 'orderType', type: 'string' },
            { name: 'state', type: 'string' },
          ],
        ),
        v.description('Order Configuration criteria'),
      ),
      useEmail: v.pipe(
        v.optional(v.boolean(), true),
        v.description("If the custom price should use the user's e-mail to validate it"),
      ),
    }),
    {
      fields: [
        { name: 'orderType', type: 'string' },
        { name: 'state', type: 'string' },
      ],
      useEmail: true,
    },
  ),
})

export const postVCustomPricesSessionSchemaHandler = defineHandler({
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: v.optional(
    v.object({
      fields: v.pipe(
        v.optional(
          v.array(
            v.optional(
              v.object({
                name: v.pipe(v.optional(v.string(), 'orderType'), v.description('Criteria name')),
                type: v.pipe(v.optional(v.string(), 'string'), v.description('Criteria type')),
              }),
              { name: 'orderType', type: 'string' },
            ),
          ),
          [
            { name: 'orderType', type: 'string' },
            { name: 'state', type: 'string' },
          ],
        ),
        v.description('Order Configuration criteria'),
      ),
      useEmail: v.pipe(
        v.optional(v.boolean(), true),
        v.description("If the custom price should use the user's e-mail to validate it"),
      ),
    }),
    {
      fields: [
        { name: 'orderType', type: 'string' },
        { name: 'state', type: 'string' },
      ],
      useEmail: true,
    },
  ),
  response: v.optional(
    v.object({
      fields: v.pipe(
        v.optional(
          v.array(
            v.optional(
              v.object({
                name: v.pipe(v.optional(v.string(), 'orderType'), v.description('Criteria name')),
                type: v.pipe(v.optional(v.string(), 'string'), v.description('Criteria type')),
              }),
              { name: 'orderType', type: 'string' },
            ),
          ),
          [
            { name: 'orderType', type: 'string' },
            { name: 'state', type: 'string' },
          ],
        ),
        v.description('Order Configuration criteria'),
      ),
      useEmail: v.pipe(
        v.optional(v.boolean(), true),
        v.description("If the custom price should use the user's e-mail to validate it"),
      ),
    }),
    {
      fields: [
        { name: 'orderType', type: 'string' },
        { name: 'state', type: 'string' },
      ],
      useEmail: true,
    },
  ),
})

export const postSessionsIndexHandler = defineHandler({
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: v.pipe(
    v.object({
      public: v.pipe(
        v.object({
          customSessionKeys: v.pipe(
            v.optional(
              v.object({
                value: v.pipe(
                  v.optional(v.string(), ''),
                  v.description('Order Configuration criteria'),
                ),
              }),
              { value: '{"state":"ES","orderType":"res"}' },
            ),
            v.description('Contains every schema criteria. This is a serialized JSON object'),
          ),
        }),
        v.description('Object to register session criteria'),
      ),
    }),
    v.description(''),
  ),
  response: v.any(),
})
