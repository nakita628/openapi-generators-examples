import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { OrderTypeSchema, TimeInForceSchema } from '../components'

export const accountsHandler = new Hono()
  .get('/accounts', sValidator('query', z.object({ account: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/accounts/:account/order_impact',
    sValidator('param', z.object({ account: z.string() })),
    sValidator(
      'json',
      z.object({
        'Aux Price': z
          .number()
          .meta({ description: 'Required price to support Stop and Stop Limit orders' })
          .exactOptional(),
        ContractId: z
          .number()
          .meta({
            description:
              'The internal IB identifier for the trading product specified as an integer (can be obtained in response to /secdef request)',
          })
          .exactOptional(),
        Currency: z
          .string()
          .meta({
            description: 'The currency in which the FX pair trades (only for InstrumentType=CASH)',
          })
          .exactOptional(),
        CustomerOrderId: z
          .string()
          .meta({ description: 'The order ID assigned by the customer.' })
          .exactOptional(),
        InstrumentType: z
          .string()
          .meta({ description: 'The instrument type of the contract' })
          .exactOptional(),
        ListingExchange: z
          .string()
          .meta({
            description:
              'The exchange on which the trading product is listed (only for InstrumentType=STK)',
          })
          .exactOptional(),
        'Order Type': OrderTypeSchema.exactOptional(),
        Price: z.number().meta({ description: 'The order price' }).exactOptional(),
        Quantity: z
          .number()
          .meta({ description: 'The number of units in the order; contracts or shares' })
          .exactOptional(),
        Side: z
          .union([z.literal(1), z.literal(2)])
          .meta({ description: "Buy = '1', Sell = '2'" })
          .exactOptional(),
        Ticker: z
          .string()
          .meta({ description: 'The symbol that identifies the trading product' })
          .exactOptional(),
        'Time in Force': TimeInForceSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:account/orders',
    sValidator('param', z.object({ account: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:account/orders',
    sValidator('param', z.object({ account: z.string() })),
    sValidator(
      'json',
      z.object({
        'Aux Price': z
          .number()
          .meta({ description: 'Required Price to support Stop and Stop Limit orders' })
          .exactOptional(),
        ContractId: z
          .number()
          .meta({
            description:
              'The internal IB identifier for the trading product specified as an integer (can be obtained in response to /secdef request)',
          })
          .exactOptional(),
        Currency: z
          .string()
          .meta({
            description: 'The currency in which the FX pair trades (only for InstrumentType=CASH)',
          })
          .exactOptional(),
        CustomerOrderId: z
          .string()
          .meta({ description: 'The order ID assigned by the customer.' })
          .exactOptional(),
        GermanHftAlgo: z
          .boolean()
          .meta({
            description:
              'By setting this bool to false the customer attests that the order is not subject to German HFT Act, was not generated using any automated algorithm, and no algorithm determined or changed financial instrument, side, quantity, order type, limit or other price, trading venue or timing of this order. Currently we cannot accept orders where this flag is set to true. Such orders will be rejected.',
          })
          .exactOptional(),
        InstrumentType: z
          .string()
          .meta({ description: 'The instrument type of the contract' })
          .exactOptional(),
        ListingExchange: z
          .string()
          .meta({
            description:
              'The exchange on which the trading product is listed (only for InstrumentType=STK)',
          })
          .exactOptional(),
        Mifid2Algo: z
          .string()
          .meta({
            description:
              "This field permits specification of the user's preregistered (via account management) MiFID II short code for algos that are responsible for investment decisions",
          })
          .exactOptional(),
        Mifid2DecisionMaker: z
          .string()
          .meta({
            description:
              "This field permits specification of the user's preregistered (via account management) MiFID II short code for decision makers.",
          })
          .exactOptional(),
        Mifid2ExecutionAlgo: z
          .string()
          .meta({
            description:
              "This field permits specification of the user's preregistered (via account management) MiFID II short code for algos that are responsible for handling/routing of the order.",
          })
          .exactOptional(),
        Mifid2ExecutionTrader: z
          .string()
          .meta({
            description:
              "This field permits specification of the user's preregistered (via account management) MiFID II person responsible for handling/routing of the order",
          })
          .exactOptional(),
        'Order Type': OrderTypeSchema.exactOptional(),
        OrderRestrictions: z
          .number()
          .meta({
            description:
              "MultiValueString representing the restrictions associated with\nan order. If more than one restriction is applicable to an\norder, this field can contain multiple instructions separated\nby space. \n'1' Program Trade\n'2' Index Arbitrage \n'3' Non-Index Arbitrage\n",
          })
          .exactOptional(),
        'Outside RTH': z
          .number()
          .meta({
            description:
              'Indicates if order is active outside regular trading hours, where defined. 0 = no (default), 1 = yes',
          })
          .exactOptional(),
        Price: z.number().meta({ description: 'The order price' }).exactOptional(),
        Quantity: z
          .number()
          .meta({ description: 'The number of units in the order; contracts or shares' })
          .exactOptional(),
        Side: z
          .union([z.literal(1), z.literal(2)])
          .meta({ description: "Buy = '1', Sell = '2'" })
          .exactOptional(),
        Ticker: z
          .string()
          .meta({ description: 'The symbol that identifies the trading product' })
          .exactOptional(),
        'Time in Force': TimeInForceSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:account/orders/:CustomerOrderId',
    sValidator('param', z.object({ account: z.string(), CustomerOrderId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:account/orders/:CustomerOrderId',
    sValidator('param', z.object({ account: z.string(), CustomerOrderId: z.string() })),
    sValidator(
      'json',
      z.object({
        'Aux Price': z
          .number()
          .meta({ description: 'Required Price to support Stop and Stop Limit orders' })
          .exactOptional(),
        CustomerOrderId: z
          .string()
          .meta({ description: 'The new order ID assigned by the customer for the modification.' })
          .exactOptional(),
        GermanHftAlgo: z
          .boolean()
          .meta({
            description:
              'By setting this bool to false the customer attests that the order is not subject to German HFT Act, was not generated using any automated algorithm, and no algorithm determined or changed financial instrument, side, quantity, order type, limit or other price, trading venue or timing of this order. Currently we cannot accept orders where this flag is set to true. Such orders will be rejected.',
          })
          .exactOptional(),
        Mifid2Algo: z
          .string()
          .meta({
            description:
              "This field permits specification of the user's preregistered (via account management) MiFID II short code for algos that are responsible for investment decisions",
          })
          .exactOptional(),
        Mifid2DecisionMaker: z
          .string()
          .meta({
            description:
              "This field permits specification of the user's preregistered (via account management) MiFID II short code for decision makers.",
          })
          .exactOptional(),
        Mifid2ExecutionAlgo: z
          .string()
          .meta({
            description:
              "This field permits specification of the user's preregistered (via account management) MiFID II short code for algos that are responsible for handling/routing of the order.",
          })
          .exactOptional(),
        Mifid2ExecutionTrader: z
          .string()
          .meta({
            description:
              "This field permits specification of the user's preregistered (via account management) MiFID II person responsible for handling/routing of the order",
          })
          .exactOptional(),
        'Order Type': OrderTypeSchema.exactOptional(),
        OrigCustomerOrderId: z
          .string()
          .meta({ description: 'The order ID assigned by the customer' })
          .exactOptional(),
        'Outside RTH': z
          .number()
          .meta({
            description:
              'Indicates if order is active outside regular trading hours, where defined. 0 = no (default), 1 = yes',
          })
          .exactOptional(),
        Price: z.number().meta({ description: 'The order price' }).exactOptional(),
        Quantity: z
          .number()
          .meta({ description: 'The number of units in the order; contracts or shares' })
          .exactOptional(),
        Side: z
          .union([z.literal(1), z.literal(2)])
          .meta({ description: "Buy = '1', Sell = '2'" })
          .exactOptional(),
        'Time in Force': TimeInForceSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:account/orders/:CustomerOrderId',
    sValidator('param', z.object({ account: z.string(), CustomerOrderId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:account/positions',
    sValidator('param', z.object({ account: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:account/summary',
    sValidator('param', z.object({ account: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:account/trades',
    sValidator('param', z.object({ account: z.string() })),
    sValidator('json', z.string()),
    (c) => { throw new Error('Not implemented') },
  )
