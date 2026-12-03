import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { OrderTypeSchema, TimeInForceSchema } from '../components'

export const accountsHandler = new Hono()
  .get('/accounts', tbValidator('query', Type.Object({ account: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/accounts/:account/order_impact',
    tbValidator('param', Type.Object({ account: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        'Aux Price': Type.Optional(
          Type.Number({ description: 'Required price to support Stop and Stop Limit orders' }),
        ),
        ContractId: Type.Optional(
          Type.Number({
            description:
              'The internal IB identifier for the trading product specified as an integer (can be obtained in response to /secdef request)',
          }),
        ),
        Currency: Type.Optional(
          Type.String({
            description: 'The currency in which the FX pair trades (only for InstrumentType=CASH)',
          }),
        ),
        CustomerOrderId: Type.Optional(
          Type.String({ description: 'The order ID assigned by the customer.' }),
        ),
        InstrumentType: Type.Optional(
          Type.String({ description: 'The instrument type of the contract' }),
        ),
        ListingExchange: Type.Optional(
          Type.String({
            description:
              'The exchange on which the trading product is listed (only for InstrumentType=STK)',
          }),
        ),
        'Order Type': Type.Optional(OrderTypeSchema),
        Price: Type.Optional(Type.Number({ description: 'The order price' })),
        Quantity: Type.Optional(
          Type.Number({ description: 'The number of units in the order; contracts or shares' }),
        ),
        Side: Type.Optional(
          Type.Union([Type.Literal(1), Type.Literal(2)], { description: "Buy = '1', Sell = '2'" }),
        ),
        Ticker: Type.Optional(
          Type.String({ description: 'The symbol that identifies the trading product' }),
        ),
        'Time in Force': Type.Optional(TimeInForceSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:account/orders',
    tbValidator('param', Type.Object({ account: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:account/orders',
    tbValidator('param', Type.Object({ account: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        'Aux Price': Type.Optional(
          Type.Number({ description: 'Required Price to support Stop and Stop Limit orders' }),
        ),
        ContractId: Type.Optional(
          Type.Number({
            description:
              'The internal IB identifier for the trading product specified as an integer (can be obtained in response to /secdef request)',
          }),
        ),
        Currency: Type.Optional(
          Type.String({
            description: 'The currency in which the FX pair trades (only for InstrumentType=CASH)',
          }),
        ),
        CustomerOrderId: Type.Optional(
          Type.String({ description: 'The order ID assigned by the customer.' }),
        ),
        GermanHftAlgo: Type.Optional(
          Type.Boolean({
            description:
              'By setting this bool to false the customer attests that the order is not subject to German HFT Act, was not generated using any automated algorithm, and no algorithm determined or changed financial instrument, side, quantity, order type, limit or other price, trading venue or timing of this order. Currently we cannot accept orders where this flag is set to true. Such orders will be rejected.',
          }),
        ),
        InstrumentType: Type.Optional(
          Type.String({ description: 'The instrument type of the contract' }),
        ),
        ListingExchange: Type.Optional(
          Type.String({
            description:
              'The exchange on which the trading product is listed (only for InstrumentType=STK)',
          }),
        ),
        Mifid2Algo: Type.Optional(
          Type.String({
            description:
              "This field permits specification of the user's preregistered (via account management) MiFID II short code for algos that are responsible for investment decisions",
          }),
        ),
        Mifid2DecisionMaker: Type.Optional(
          Type.String({
            description:
              "This field permits specification of the user's preregistered (via account management) MiFID II short code for decision makers.",
          }),
        ),
        Mifid2ExecutionAlgo: Type.Optional(
          Type.String({
            description:
              "This field permits specification of the user's preregistered (via account management) MiFID II short code for algos that are responsible for handling/routing of the order.",
          }),
        ),
        Mifid2ExecutionTrader: Type.Optional(
          Type.String({
            description:
              "This field permits specification of the user's preregistered (via account management) MiFID II person responsible for handling/routing of the order",
          }),
        ),
        'Order Type': Type.Optional(OrderTypeSchema),
        OrderRestrictions: Type.Optional(
          Type.Number({
            description:
              "MultiValueString representing the restrictions associated with\nan order. If more than one restriction is applicable to an\norder, this field can contain multiple instructions separated\nby space. \n'1' Program Trade\n'2' Index Arbitrage \n'3' Non-Index Arbitrage\n",
          }),
        ),
        'Outside RTH': Type.Optional(
          Type.Number({
            description:
              'Indicates if order is active outside regular trading hours, where defined. 0 = no (default), 1 = yes',
          }),
        ),
        Price: Type.Optional(Type.Number({ description: 'The order price' })),
        Quantity: Type.Optional(
          Type.Number({ description: 'The number of units in the order; contracts or shares' }),
        ),
        Side: Type.Optional(
          Type.Union([Type.Literal(1), Type.Literal(2)], { description: "Buy = '1', Sell = '2'" }),
        ),
        Ticker: Type.Optional(
          Type.String({ description: 'The symbol that identifies the trading product' }),
        ),
        'Time in Force': Type.Optional(TimeInForceSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:account/orders/:CustomerOrderId',
    tbValidator('param', Type.Object({ account: Type.String(), CustomerOrderId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:account/orders/:CustomerOrderId',
    tbValidator('param', Type.Object({ account: Type.String(), CustomerOrderId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        'Aux Price': Type.Optional(
          Type.Number({ description: 'Required Price to support Stop and Stop Limit orders' }),
        ),
        CustomerOrderId: Type.Optional(
          Type.String({
            description: 'The new order ID assigned by the customer for the modification.',
          }),
        ),
        GermanHftAlgo: Type.Optional(
          Type.Boolean({
            description:
              'By setting this bool to false the customer attests that the order is not subject to German HFT Act, was not generated using any automated algorithm, and no algorithm determined or changed financial instrument, side, quantity, order type, limit or other price, trading venue or timing of this order. Currently we cannot accept orders where this flag is set to true. Such orders will be rejected.',
          }),
        ),
        Mifid2Algo: Type.Optional(
          Type.String({
            description:
              "This field permits specification of the user's preregistered (via account management) MiFID II short code for algos that are responsible for investment decisions",
          }),
        ),
        Mifid2DecisionMaker: Type.Optional(
          Type.String({
            description:
              "This field permits specification of the user's preregistered (via account management) MiFID II short code for decision makers.",
          }),
        ),
        Mifid2ExecutionAlgo: Type.Optional(
          Type.String({
            description:
              "This field permits specification of the user's preregistered (via account management) MiFID II short code for algos that are responsible for handling/routing of the order.",
          }),
        ),
        Mifid2ExecutionTrader: Type.Optional(
          Type.String({
            description:
              "This field permits specification of the user's preregistered (via account management) MiFID II person responsible for handling/routing of the order",
          }),
        ),
        'Order Type': Type.Optional(OrderTypeSchema),
        OrigCustomerOrderId: Type.Optional(
          Type.String({ description: 'The order ID assigned by the customer' }),
        ),
        'Outside RTH': Type.Optional(
          Type.Number({
            description:
              'Indicates if order is active outside regular trading hours, where defined. 0 = no (default), 1 = yes',
          }),
        ),
        Price: Type.Optional(Type.Number({ description: 'The order price' })),
        Quantity: Type.Optional(
          Type.Number({ description: 'The number of units in the order; contracts or shares' }),
        ),
        Side: Type.Optional(
          Type.Union([Type.Literal(1), Type.Literal(2)], { description: "Buy = '1', Sell = '2'" }),
        ),
        'Time in Force': Type.Optional(TimeInForceSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:account/orders/:CustomerOrderId',
    tbValidator('param', Type.Object({ account: Type.String(), CustomerOrderId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:account/positions',
    tbValidator('param', Type.Object({ account: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:account/summary',
    tbValidator('param', Type.Object({ account: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:account/trades',
    tbValidator('param', Type.Object({ account: Type.String() })),
    tbValidator('json', Type.String()),
    (c) => { throw new Error('Not implemented') },
  )
