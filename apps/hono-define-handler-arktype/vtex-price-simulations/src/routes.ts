import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const postVCustomPricesRulesHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'email?': type('unknown').describe("User's email"),
      'orderType?': type('string').describe('Order type'),
      pricetable: type('string').describe('Name of the Price Table associated with the scenario'),
      'state?': type('string').describe('Delivery location'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'email?': type('unknown').describe("User's email"),
      id: type('number.integer').describe('Price association ID'),
      'orderType?': type('string').describe('Order type'),
      pricetable: type('string').describe('Name of the Price Table associated with the scenario'),
      'state?': type('string').describe('Delivery location'),
    })['~standard'],
  },
})

export const getVCustomPricesRulesPriceAssociationIdHandler = defineHandler({
  param: {
    '~standard': type({
      priceAssociationId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'email?': type('unknown').describe("User's email"),
      id: type('number.integer').describe('Price association ID'),
      'orderType?': type('string').describe('Order type'),
      pricetable: type('string').describe('Name of the Price Table associated with the scenario'),
      'state?': type('string').describe('Delivery location'),
    })['~standard'],
  },
})

export const putVCustomPricesRulesPriceAssociationIdHandler = defineHandler({
  param: {
    '~standard': type({
      priceAssociationId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
      orderType: type('string').describe('Order type'),
      pricetable: type('string').describe('Name of the Price Table associated with the scenario'),
      state: type('string').describe('Delivery location'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'email?': type('unknown').describe("User's email"),
      id: type('number.integer').describe('Price association ID'),
      'orderType?': type('string').describe('Order type'),
      pricetable: type('string').describe('Name of the Price Table associated with the scenario'),
      'state?': type('string').describe('Delivery location'),
    })['~standard'],
  },
})

export const deleteVCustomPricesRulesPriceAssociationIdHandler = defineHandler({
  param: {
    '~standard': type({
      priceAssociationId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const getVCustomPricesSessionSchemaHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type({
      fields: type(
        type({
          name: type('string').describe('Criteria name'),
          type: type('string').describe('Criteria type'),
        }),
      )
        .array()
        .describe('Order Configuration criteria'),
      'useEmail?': type('boolean').describe(
        "If the custom price should use the user's e-mail to validate it",
      ),
    })['~standard'],
  },
})

export const postVCustomPricesSessionSchemaHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
      fields: type(
        type({
          name: type('string').describe('Criteria name'),
          type: type('string').describe('Criteria type'),
        }),
      )
        .array()
        .describe('Order Configuration criteria'),
      'useEmail?': type('boolean').describe(
        "If the custom price should use the user's e-mail to validate it",
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      fields: type(
        type({
          name: type('string').describe('Criteria name'),
          type: type('string').describe('Criteria type'),
        }),
      )
        .array()
        .describe('Order Configuration criteria'),
      'useEmail?': type('boolean').describe(
        "If the custom price should use the user's e-mail to validate it",
      ),
    })['~standard'],
  },
})

export const postSessionsIndexHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
      public: type({
        customSessionKeys: type({
          value: type('string').describe('Order Configuration criteria'),
        }).describe('Contains every schema criteria. This is a serialized JSON object'),
      }).describe('Object to register session criteria'),
    }).describe('')['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})
