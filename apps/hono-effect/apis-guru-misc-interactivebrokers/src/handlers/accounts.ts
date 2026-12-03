import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { OrderTypeSchema, TimeInForceSchema } from '../components'

export const accountsHandler = new Hono()
  .get(
    '/accounts',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:account/order_impact',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'Aux Price': Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Required price to support Stop and Stop Limit orders',
            }),
          ),
          ContractId: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'The internal IB identifier for the trading product specified as an integer (can be obtained in response to /secdef request)',
            }),
          ),
          Currency: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The currency in which the FX pair trades (only for InstrumentType=CASH)',
            }),
          ),
          CustomerOrderId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The order ID assigned by the customer.' }),
          ),
          InstrumentType: Schema.optionalKey(
            Schema.String.annotate({ description: 'The instrument type of the contract' }),
          ),
          ListingExchange: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The exchange on which the trading product is listed (only for InstrumentType=STK)',
            }),
          ),
          'Order Type': Schema.optionalKey(OrderTypeSchema),
          Price: Schema.optionalKey(Schema.Number.annotate({ description: 'The order price' })),
          Quantity: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The number of units in the order; contracts or shares',
            }),
          ),
          Side: Schema.optionalKey(
            Schema.Literals([1, 2]).annotate({ description: "Buy = '1', Sell = '2'" }),
          ),
          Ticker: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The symbol that identifies the trading product',
            }),
          ),
          'Time in Force': Schema.optionalKey(TimeInForceSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:account/orders',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:account/orders',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'Aux Price': Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Required Price to support Stop and Stop Limit orders',
            }),
          ),
          ContractId: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'The internal IB identifier for the trading product specified as an integer (can be obtained in response to /secdef request)',
            }),
          ),
          Currency: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The currency in which the FX pair trades (only for InstrumentType=CASH)',
            }),
          ),
          CustomerOrderId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The order ID assigned by the customer.' }),
          ),
          GermanHftAlgo: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'By setting this bool to false the customer attests that the order is not subject to German HFT Act, was not generated using any automated algorithm, and no algorithm determined or changed financial instrument, side, quantity, order type, limit or other price, trading venue or timing of this order. Currently we cannot accept orders where this flag is set to true. Such orders will be rejected.',
            }),
          ),
          InstrumentType: Schema.optionalKey(
            Schema.String.annotate({ description: 'The instrument type of the contract' }),
          ),
          ListingExchange: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The exchange on which the trading product is listed (only for InstrumentType=STK)',
            }),
          ),
          Mifid2Algo: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "This field permits specification of the user's preregistered (via account management) MiFID II short code for algos that are responsible for investment decisions",
            }),
          ),
          Mifid2DecisionMaker: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "This field permits specification of the user's preregistered (via account management) MiFID II short code for decision makers.",
            }),
          ),
          Mifid2ExecutionAlgo: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "This field permits specification of the user's preregistered (via account management) MiFID II short code for algos that are responsible for handling/routing of the order.",
            }),
          ),
          Mifid2ExecutionTrader: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "This field permits specification of the user's preregistered (via account management) MiFID II person responsible for handling/routing of the order",
            }),
          ),
          'Order Type': Schema.optionalKey(OrderTypeSchema),
          OrderRestrictions: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                "MultiValueString representing the restrictions associated with\nan order. If more than one restriction is applicable to an\norder, this field can contain multiple instructions separated\nby space. \n'1' Program Trade\n'2' Index Arbitrage \n'3' Non-Index Arbitrage\n",
            }),
          ),
          'Outside RTH': Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Indicates if order is active outside regular trading hours, where defined. 0 = no (default), 1 = yes',
            }),
          ),
          Price: Schema.optionalKey(Schema.Number.annotate({ description: 'The order price' })),
          Quantity: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The number of units in the order; contracts or shares',
            }),
          ),
          Side: Schema.optionalKey(
            Schema.Literals([1, 2]).annotate({ description: "Buy = '1', Sell = '2'" }),
          ),
          Ticker: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The symbol that identifies the trading product',
            }),
          ),
          'Time in Force': Schema.optionalKey(TimeInForceSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:account/orders/:CustomerOrderId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account: Schema.String, CustomerOrderId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:account/orders/:CustomerOrderId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account: Schema.String, CustomerOrderId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'Aux Price': Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Required Price to support Stop and Stop Limit orders',
            }),
          ),
          CustomerOrderId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The new order ID assigned by the customer for the modification.',
            }),
          ),
          GermanHftAlgo: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'By setting this bool to false the customer attests that the order is not subject to German HFT Act, was not generated using any automated algorithm, and no algorithm determined or changed financial instrument, side, quantity, order type, limit or other price, trading venue or timing of this order. Currently we cannot accept orders where this flag is set to true. Such orders will be rejected.',
            }),
          ),
          Mifid2Algo: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "This field permits specification of the user's preregistered (via account management) MiFID II short code for algos that are responsible for investment decisions",
            }),
          ),
          Mifid2DecisionMaker: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "This field permits specification of the user's preregistered (via account management) MiFID II short code for decision makers.",
            }),
          ),
          Mifid2ExecutionAlgo: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "This field permits specification of the user's preregistered (via account management) MiFID II short code for algos that are responsible for handling/routing of the order.",
            }),
          ),
          Mifid2ExecutionTrader: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "This field permits specification of the user's preregistered (via account management) MiFID II person responsible for handling/routing of the order",
            }),
          ),
          'Order Type': Schema.optionalKey(OrderTypeSchema),
          OrigCustomerOrderId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The order ID assigned by the customer' }),
          ),
          'Outside RTH': Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Indicates if order is active outside regular trading hours, where defined. 0 = no (default), 1 = yes',
            }),
          ),
          Price: Schema.optionalKey(Schema.Number.annotate({ description: 'The order price' })),
          Quantity: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The number of units in the order; contracts or shares',
            }),
          ),
          Side: Schema.optionalKey(
            Schema.Literals([1, 2]).annotate({ description: "Buy = '1', Sell = '2'" }),
          ),
          'Time in Force': Schema.optionalKey(TimeInForceSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:account/orders/:CustomerOrderId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account: Schema.String, CustomerOrderId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:account/positions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:account/summary',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:account/trades',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(Schema.String)),
    (c) => { throw new Error('Not implemented') },
  )
