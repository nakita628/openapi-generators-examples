import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const vHandler = new Hono()
  .post(
    '/_v/custom-prices/rules',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
        'email?': type('unknown').describe("User's email"),
        'orderType?': type('string').describe('Order type'),
        pricetable: type('string').describe('Name of the Price Table associated with the scenario'),
        'state?': type('string').describe('Delivery location'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_v/custom-prices/rules/:priceAssociationId',
    sValidator(
      'param',
      type({
        priceAssociationId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_v/custom-prices/rules/:priceAssociationId',
    sValidator(
      'param',
      type({
        priceAssociationId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
        orderType: type('string').describe('Order type'),
        pricetable: type('string').describe('Name of the Price Table associated with the scenario'),
        state: type('string').describe('Delivery location'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_v/custom-prices/rules/:priceAssociationId',
    sValidator(
      'param',
      type({
        priceAssociationId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_v/custom-prices/session/schema',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_v/custom-prices/session/schema',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
