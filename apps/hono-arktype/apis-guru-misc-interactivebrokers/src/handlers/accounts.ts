import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { OrderTypeSchema, TimeInForceSchema } from '../components'

export const accountsHandler = new Hono()
  .get('/accounts', sValidator('query', type({ account: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/accounts/:account/order_impact',
    sValidator('param', type({ account: 'string' })),
    sValidator(
      'json',
      type({
        'Aux Price?': type('number').describe(
          'Required price to support Stop and Stop Limit orders',
        ),
        'ContractId?': type('number').describe(
          'The internal IB identifier for the trading product specified as an integer (can be obtained in response to /secdef request)',
        ),
        'Currency?': type('string').describe(
          'The currency in which the FX pair trades (only for InstrumentType=CASH)',
        ),
        'CustomerOrderId?': type('string').describe('The order ID assigned by the customer.'),
        'InstrumentType?': type('string').describe('The instrument type of the contract'),
        'ListingExchange?': type('string').describe(
          'The exchange on which the trading product is listed (only for InstrumentType=STK)',
        ),
        'Order Type?': OrderTypeSchema,
        'Price?': type('number').describe('The order price'),
        'Quantity?': type('number').describe(
          'The number of units in the order; contracts or shares',
        ),
        'Side?': type('1 | 2').describe("Buy = '1', Sell = '2'"),
        'Ticker?': type('string').describe('The symbol that identifies the trading product'),
        'Time in Force?': TimeInForceSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/accounts/:account/orders', sValidator('param', type({ account: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/accounts/:account/orders',
    sValidator('param', type({ account: 'string' })),
    sValidator(
      'json',
      type({
        'Aux Price?': type('number').describe(
          'Required Price to support Stop and Stop Limit orders',
        ),
        'ContractId?': type('number').describe(
          'The internal IB identifier for the trading product specified as an integer (can be obtained in response to /secdef request)',
        ),
        'Currency?': type('string').describe(
          'The currency in which the FX pair trades (only for InstrumentType=CASH)',
        ),
        'CustomerOrderId?': type('string').describe('The order ID assigned by the customer.'),
        'GermanHftAlgo?': type('boolean').describe(
          'By setting this bool to false the customer attests that the order is not subject to German HFT Act, was not generated using any automated algorithm, and no algorithm determined or changed financial instrument, side, quantity, order type, limit or other price, trading venue or timing of this order. Currently we cannot accept orders where this flag is set to true. Such orders will be rejected.',
        ),
        'InstrumentType?': type('string').describe('The instrument type of the contract'),
        'ListingExchange?': type('string').describe(
          'The exchange on which the trading product is listed (only for InstrumentType=STK)',
        ),
        'Mifid2Algo?': type('string').describe(
          "This field permits specification of the user's preregistered (via account management) MiFID II short code for algos that are responsible for investment decisions",
        ),
        'Mifid2DecisionMaker?': type('string').describe(
          "This field permits specification of the user's preregistered (via account management) MiFID II short code for decision makers.",
        ),
        'Mifid2ExecutionAlgo?': type('string').describe(
          "This field permits specification of the user's preregistered (via account management) MiFID II short code for algos that are responsible for handling/routing of the order.",
        ),
        'Mifid2ExecutionTrader?': type('string').describe(
          "This field permits specification of the user's preregistered (via account management) MiFID II person responsible for handling/routing of the order",
        ),
        'Order Type?': OrderTypeSchema,
        'OrderRestrictions?': type('number').describe(
          "MultiValueString representing the restrictions associated with\nan order. If more than one restriction is applicable to an\norder, this field can contain multiple instructions separated\nby space. \n'1' Program Trade\n'2' Index Arbitrage \n'3' Non-Index Arbitrage\n",
        ),
        'Outside RTH?': type('number').describe(
          'Indicates if order is active outside regular trading hours, where defined. 0 = no (default), 1 = yes',
        ),
        'Price?': type('number').describe('The order price'),
        'Quantity?': type('number').describe(
          'The number of units in the order; contracts or shares',
        ),
        'Side?': type('1 | 2').describe("Buy = '1', Sell = '2'"),
        'Ticker?': type('string').describe('The symbol that identifies the trading product'),
        'Time in Force?': TimeInForceSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:account/orders/:CustomerOrderId',
    sValidator('param', type({ account: 'string', CustomerOrderId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:account/orders/:CustomerOrderId',
    sValidator('param', type({ account: 'string', CustomerOrderId: 'string' })),
    sValidator(
      'json',
      type({
        'Aux Price?': type('number').describe(
          'Required Price to support Stop and Stop Limit orders',
        ),
        'CustomerOrderId?': type('string').describe(
          'The new order ID assigned by the customer for the modification.',
        ),
        'GermanHftAlgo?': type('boolean').describe(
          'By setting this bool to false the customer attests that the order is not subject to German HFT Act, was not generated using any automated algorithm, and no algorithm determined or changed financial instrument, side, quantity, order type, limit or other price, trading venue or timing of this order. Currently we cannot accept orders where this flag is set to true. Such orders will be rejected.',
        ),
        'Mifid2Algo?': type('string').describe(
          "This field permits specification of the user's preregistered (via account management) MiFID II short code for algos that are responsible for investment decisions",
        ),
        'Mifid2DecisionMaker?': type('string').describe(
          "This field permits specification of the user's preregistered (via account management) MiFID II short code for decision makers.",
        ),
        'Mifid2ExecutionAlgo?': type('string').describe(
          "This field permits specification of the user's preregistered (via account management) MiFID II short code for algos that are responsible for handling/routing of the order.",
        ),
        'Mifid2ExecutionTrader?': type('string').describe(
          "This field permits specification of the user's preregistered (via account management) MiFID II person responsible for handling/routing of the order",
        ),
        'Order Type?': OrderTypeSchema,
        'OrigCustomerOrderId?': type('string').describe('The order ID assigned by the customer'),
        'Outside RTH?': type('number').describe(
          'Indicates if order is active outside regular trading hours, where defined. 0 = no (default), 1 = yes',
        ),
        'Price?': type('number').describe('The order price'),
        'Quantity?': type('number').describe(
          'The number of units in the order; contracts or shares',
        ),
        'Side?': type('1 | 2').describe("Buy = '1', Sell = '2'"),
        'Time in Force?': TimeInForceSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:account/orders/:CustomerOrderId',
    sValidator('param', type({ account: 'string', CustomerOrderId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/accounts/:account/positions', sValidator('param', type({ account: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/accounts/:account/summary', sValidator('param', type({ account: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/accounts/:account/trades',
    sValidator('param', type({ account: 'string' })),
    sValidator('json', type('string')),
    (c) => { throw new Error('Not implemented') },
  )
