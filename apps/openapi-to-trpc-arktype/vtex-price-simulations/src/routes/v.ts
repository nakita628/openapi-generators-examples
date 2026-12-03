import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const vRouter = t.router({
  postVCustomPricesRules: t.procedure
    .input(
      type({
        'email?': type('unknown').describe("User's email"),
        'orderType?': type('string').describe('Order type'),
        pricetable: type('string').describe('Name of the Price Table associated with the scenario'),
        'state?': type('string').describe('Delivery location'),
      }),
    )
    .output(
      type({
        'email?': type('unknown').describe("User's email"),
        id: type('number.integer').describe('Price association ID'),
        'orderType?': type('string').describe('Order type'),
        pricetable: type('string').describe('Name of the Price Table associated with the scenario'),
        'state?': type('string').describe('Delivery location'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVCustomPricesRulesPriceAssociationId: t.procedure
    .input(type({ priceAssociationId: 'number.integer' }))
    .output(
      type({
        'email?': type('unknown').describe("User's email"),
        id: type('number.integer').describe('Price association ID'),
        'orderType?': type('string').describe('Order type'),
        pricetable: type('string').describe('Name of the Price Table associated with the scenario'),
        'state?': type('string').describe('Delivery location'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVCustomPricesRulesPriceAssociationId: t.procedure
    .input(
      type({
        priceAssociationId: 'number.integer',
        orderType: type('string').describe('Order type'),
        pricetable: type('string').describe('Name of the Price Table associated with the scenario'),
        state: type('string').describe('Delivery location'),
      }),
    )
    .output(
      type({
        'email?': type('unknown').describe("User's email"),
        id: type('number.integer').describe('Price association ID'),
        'orderType?': type('string').describe('Order type'),
        pricetable: type('string').describe('Name of the Price Table associated with the scenario'),
        'state?': type('string').describe('Delivery location'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVCustomPricesRulesPriceAssociationId: t.procedure
    .input(type({ priceAssociationId: 'number.integer' }))
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVCustomPricesSessionSchema: t.procedure
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVCustomPricesSessionSchema: t.procedure
    .input(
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
    )
    .output(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
