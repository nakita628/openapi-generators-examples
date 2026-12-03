import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { OrderTypeSchema, TimeInForceSchema } from '../components'

export const accountsHandler = new Hono()
  .get('/accounts', sValidator('query', v.object({ account: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/accounts/:account/order_impact',
    sValidator('param', v.object({ account: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          'Aux Price': v.pipe(
            v.number(),
            v.description('Required price to support Stop and Stop Limit orders'),
          ),
          ContractId: v.pipe(
            v.number(),
            v.description(
              'The internal IB identifier for the trading product specified as an integer (can be obtained in response to /secdef request)',
            ),
          ),
          Currency: v.pipe(
            v.string(),
            v.description(
              'The currency in which the FX pair trades (only for InstrumentType=CASH)',
            ),
          ),
          CustomerOrderId: v.pipe(
            v.string(),
            v.description('The order ID assigned by the customer.'),
          ),
          InstrumentType: v.pipe(v.string(), v.description('The instrument type of the contract')),
          ListingExchange: v.pipe(
            v.string(),
            v.description(
              'The exchange on which the trading product is listed (only for InstrumentType=STK)',
            ),
          ),
          'Order Type': OrderTypeSchema,
          Price: v.pipe(v.number(), v.description('The order price')),
          Quantity: v.pipe(
            v.number(),
            v.description('The number of units in the order; contracts or shares'),
          ),
          Side: v.pipe(
            v.union([v.literal(1), v.literal(2)]),
            v.description("Buy = '1', Sell = '2'"),
          ),
          Ticker: v.pipe(
            v.string(),
            v.description('The symbol that identifies the trading product'),
          ),
          'Time in Force': TimeInForceSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:account/orders',
    sValidator('param', v.object({ account: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:account/orders',
    sValidator('param', v.object({ account: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          'Aux Price': v.pipe(
            v.number(),
            v.description('Required Price to support Stop and Stop Limit orders'),
          ),
          ContractId: v.pipe(
            v.number(),
            v.description(
              'The internal IB identifier for the trading product specified as an integer (can be obtained in response to /secdef request)',
            ),
          ),
          Currency: v.pipe(
            v.string(),
            v.description(
              'The currency in which the FX pair trades (only for InstrumentType=CASH)',
            ),
          ),
          CustomerOrderId: v.pipe(
            v.string(),
            v.description('The order ID assigned by the customer.'),
          ),
          GermanHftAlgo: v.pipe(
            v.boolean(),
            v.description(
              'By setting this bool to false the customer attests that the order is not subject to German HFT Act, was not generated using any automated algorithm, and no algorithm determined or changed financial instrument, side, quantity, order type, limit or other price, trading venue or timing of this order. Currently we cannot accept orders where this flag is set to true. Such orders will be rejected.',
            ),
          ),
          InstrumentType: v.pipe(v.string(), v.description('The instrument type of the contract')),
          ListingExchange: v.pipe(
            v.string(),
            v.description(
              'The exchange on which the trading product is listed (only for InstrumentType=STK)',
            ),
          ),
          Mifid2Algo: v.pipe(
            v.string(),
            v.description(
              "This field permits specification of the user's preregistered (via account management) MiFID II short code for algos that are responsible for investment decisions",
            ),
          ),
          Mifid2DecisionMaker: v.pipe(
            v.string(),
            v.description(
              "This field permits specification of the user's preregistered (via account management) MiFID II short code for decision makers.",
            ),
          ),
          Mifid2ExecutionAlgo: v.pipe(
            v.string(),
            v.description(
              "This field permits specification of the user's preregistered (via account management) MiFID II short code for algos that are responsible for handling/routing of the order.",
            ),
          ),
          Mifid2ExecutionTrader: v.pipe(
            v.string(),
            v.description(
              "This field permits specification of the user's preregistered (via account management) MiFID II person responsible for handling/routing of the order",
            ),
          ),
          'Order Type': OrderTypeSchema,
          OrderRestrictions: v.pipe(
            v.number(),
            v.description(
              "MultiValueString representing the restrictions associated with\nan order. If more than one restriction is applicable to an\norder, this field can contain multiple instructions separated\nby space. \n'1' Program Trade\n'2' Index Arbitrage \n'3' Non-Index Arbitrage\n",
            ),
          ),
          'Outside RTH': v.pipe(
            v.number(),
            v.description(
              'Indicates if order is active outside regular trading hours, where defined. 0 = no (default), 1 = yes',
            ),
          ),
          Price: v.pipe(v.number(), v.description('The order price')),
          Quantity: v.pipe(
            v.number(),
            v.description('The number of units in the order; contracts or shares'),
          ),
          Side: v.pipe(
            v.union([v.literal(1), v.literal(2)]),
            v.description("Buy = '1', Sell = '2'"),
          ),
          Ticker: v.pipe(
            v.string(),
            v.description('The symbol that identifies the trading product'),
          ),
          'Time in Force': TimeInForceSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:account/orders/:CustomerOrderId',
    sValidator('param', v.object({ account: v.string(), CustomerOrderId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:account/orders/:CustomerOrderId',
    sValidator('param', v.object({ account: v.string(), CustomerOrderId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          'Aux Price': v.pipe(
            v.number(),
            v.description('Required Price to support Stop and Stop Limit orders'),
          ),
          CustomerOrderId: v.pipe(
            v.string(),
            v.description('The new order ID assigned by the customer for the modification.'),
          ),
          GermanHftAlgo: v.pipe(
            v.boolean(),
            v.description(
              'By setting this bool to false the customer attests that the order is not subject to German HFT Act, was not generated using any automated algorithm, and no algorithm determined or changed financial instrument, side, quantity, order type, limit or other price, trading venue or timing of this order. Currently we cannot accept orders where this flag is set to true. Such orders will be rejected.',
            ),
          ),
          Mifid2Algo: v.pipe(
            v.string(),
            v.description(
              "This field permits specification of the user's preregistered (via account management) MiFID II short code for algos that are responsible for investment decisions",
            ),
          ),
          Mifid2DecisionMaker: v.pipe(
            v.string(),
            v.description(
              "This field permits specification of the user's preregistered (via account management) MiFID II short code for decision makers.",
            ),
          ),
          Mifid2ExecutionAlgo: v.pipe(
            v.string(),
            v.description(
              "This field permits specification of the user's preregistered (via account management) MiFID II short code for algos that are responsible for handling/routing of the order.",
            ),
          ),
          Mifid2ExecutionTrader: v.pipe(
            v.string(),
            v.description(
              "This field permits specification of the user's preregistered (via account management) MiFID II person responsible for handling/routing of the order",
            ),
          ),
          'Order Type': OrderTypeSchema,
          OrigCustomerOrderId: v.pipe(
            v.string(),
            v.description('The order ID assigned by the customer'),
          ),
          'Outside RTH': v.pipe(
            v.number(),
            v.description(
              'Indicates if order is active outside regular trading hours, where defined. 0 = no (default), 1 = yes',
            ),
          ),
          Price: v.pipe(v.number(), v.description('The order price')),
          Quantity: v.pipe(
            v.number(),
            v.description('The number of units in the order; contracts or shares'),
          ),
          Side: v.pipe(
            v.union([v.literal(1), v.literal(2)]),
            v.description("Buy = '1', Sell = '2'"),
          ),
          'Time in Force': TimeInForceSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:account/orders/:CustomerOrderId',
    sValidator('param', v.object({ account: v.string(), CustomerOrderId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:account/positions',
    sValidator('param', v.object({ account: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:account/summary',
    sValidator('param', v.object({ account: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:account/trades',
    sValidator('param', v.object({ account: v.string() })),
    sValidator('json', v.string()),
    (c) => { throw new Error('Not implemented') },
  )
