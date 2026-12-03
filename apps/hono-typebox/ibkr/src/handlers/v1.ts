import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  AlertActivationRequestSchema,
  AlertCreationRequestSchema,
  AllocationMethodSchema,
  BrokerageSessionInitRequestSchema,
  FyiEnableDeviceOptionSchema,
  IserverScannerRunRequestSchema,
  MdFieldsSchema,
  ModelPresetsResponseSchema,
  OrdersSubmissionRequestSchema,
  PresetsSchema,
  SingleOrderSubmissionRequestSchema,
  TypecodesSchema,
  UtcDateTimeSchema,
} from '../components'

export const v1Handler = new Hono()
  .post(
    '/v1/api/fa/fa-preset/get',
    tbValidator(
      'json',
      Type.Object({
        reqID: Type.Integer({
          description: 'Request identifier to uniquely track a request.',
          examples: [540608],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/api/fa/fa-preset/save', tbValidator('json', ModelPresetsResponseSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/api/fa/is-full-master',
    tbValidator(
      'json',
      Type.Object({
        reqID: Type.Integer({
          description: 'Request identifier to uniquely track a request.',
          examples: [398899],
        }),
        subscriptionKey: Type.Optional(
          Type.String({
            description: 'Subscription key. Send an empty string on the initial request.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/accounts-details',
    tbValidator(
      'json',
      Type.Object({
        calcPnls: Type.Optional(
          Type.Boolean({ description: 'Determine if Profit and Loss values' }),
        ),
        model: Type.Optional(
          Type.String({ description: 'Request model to pull account details from.' }),
        ),
        reqID: Type.Optional(
          Type.Integer({
            description: 'Request identifier to uniquely track a request.',
            examples: [540608],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/cash-analyzer',
    tbValidator(
      'json',
      Type.Object({
        reqID: Type.Integer({
          description: 'Request identifier to uniquely track a request.',
          examples: [398899],
        }),
        subscriptionKey: Type.Optional(
          Type.String({
            description: 'Subscription key. Send an empty string on the initial request.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/invest-divest',
    tbValidator(
      'json',
      Type.Object({
        reqID: Type.Optional(
          Type.Integer({ description: 'Request identifier to uniquely track a request.' }),
        ),
        model: Type.Optional(
          Type.String({ description: 'Define the model to invest accounts into.' }),
        ),
        accountList: Type.Optional(
          Type.Array(
            Type.Object({
              account: Type.Optional(Type.String({ description: 'Account identifier to invest.' })),
              amtToInvest: Type.Optional(
                Type.Number({
                  description: 'Amount of cash to invest in the model from the account.',
                }),
              ),
            }),
            { description: 'Collection of accounts to invest in a model.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/invest-divest-positions',
    tbValidator(
      'json',
      Type.Object({
        reqID: Type.Optional(
          Type.Integer({ description: 'Request identifier to uniquely track a request.' }),
        ),
        model: Type.Optional(
          Type.String({ description: 'Define the model to retrieve accounts from.' }),
        ),
        subscriptionStatus: Type.Optional(
          Type.Integer({ description: 'Describes if the model is in polling mode.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/list',
    tbValidator(
      'json',
      Type.Object({
        reqID: Type.Integer({
          description: 'Request identifier to uniquely track a request.',
          examples: [540608],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/positions',
    tbValidator(
      'json',
      Type.Object({
        reqID: Type.Optional(
          Type.Integer({
            description: 'Request identifier to uniquely track a request.',
            examples: [540609],
          }),
        ),
        model: Type.Optional(
          Type.String({ description: 'Name of your model.', examples: ['Sample-Model'] }),
        ),
        sortField: Type.Optional(
          Type.Union(
            [
              Type.Literal('actual'),
              Type.Literal('actualRangeMax'),
              Type.Literal('actualRangeMin'),
              Type.Literal('ccy'),
              Type.Literal('conid'),
              Type.Literal('dlv'),
              Type.Literal('instrumentImbalance'),
              Type.Literal('instrument'),
              Type.Literal('mismatchType'),
              Type.Literal('mv'),
              Type.Literal('position'),
              Type.Literal('target'),
            ],
            {
              description:
                "Field to sort the response by.\n  * `actual` - Current actual model allocation for the instrument.\n  * `actualRangeMax` - Maximum actual model allocation allowed for the instrument.\n  * `actualRangeMin` - Minimum actual model allocation allowed for the instrument.\n  * `ccy` - Currency of the instrument.\n  * `conid` - Contract identifier, or conid.\n  * `dlv` - Market value.\n  * `instrumentImbalance` - How far an instrument's actual allocation is from its model.\n  * `instrument` - Symbol of the security.\n  * `mv` - Market value of the model position.\n  * `position` - Number of shares held by the model.\n  * `target` - Target percentage of an instrument held within a model.\n",
            },
          ),
        ),
        sortDirection: Type.Optional(
          Type.Union([Type.Literal('ASC'), Type.Literal('DESC')], {
            description:
              'Direction to sort the request by.\n * `ASC` - Sort from greatest to smallest.\n * `DESC` - Sort from smallest to greatest.\n',
          }),
        ),
        limit: Type.Optional(
          Type.Integer({ description: 'Maximum number of positions to return.', examples: [10] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/rebalance/to-existing-targets',
    tbValidator(
      'json',
      Type.Object({
        reqID: Type.Integer({
          description: 'Request identifier to uniquely track a request.',
          examples: [398899],
        }),
        model: Type.String({
          description: 'Name of the model to rebalance.',
          examples: ['Sample-Model'],
        }),
        subscriptionKey: Type.Optional(
          Type.String({
            description:
              'Subscription key returned by a prior polling response. Send an empty string on the initial request; supply the returned key on follow-up poll requests.\n',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/rebalance/to-new-targets',
    tbValidator(
      'json',
      Type.Object({
        reqID: Type.Integer({
          description: 'Request identifier to uniquely track a request.',
          examples: [398896],
        }),
        model: Type.String({
          description: 'Name of the model to rebalance.',
          examples: ['Sample-Model'],
        }),
        positionTargets: Type.Array(
          Type.Object({
            conid: Type.Optional(
              Type.Integer({
                description: 'Contract identifier for the instrument to target.',
                examples: [1715006],
              }),
            ),
            target: Type.Optional(
              Type.Number({
                description:
                  'Target allocation for the instrument, expressed as a fraction of the model (e.g. `0.3` = 30%).',
                examples: [0],
              }),
            ),
            locked: Type.Optional(
              Type.Boolean({
                description:
                  'Whether the target is locked and should not be adjusted by the rebalancer.',
              }),
            ),
          }),
          { description: 'Full replacement list of position targets for the model.' },
        ),
        cashTargets: Type.Array(
          Type.Object({
            ccy: Type.Optional(
              Type.String({
                description: 'Currency code of the cash target (ISO 4217).',
                examples: ['USD'],
              }),
            ),
            target: Type.Optional(
              Type.Number({
                description:
                  'Target allocation for the currency, expressed as a fraction of the model.',
                examples: [0],
              }),
            ),
            locked: Type.Optional(
              Type.Boolean({
                description:
                  'Whether the cash target is locked and should not be adjusted by the rebalancer.',
              }),
            ),
          }),
          { description: 'Full replacement list of currency cash targets for the model.' },
        ),
        subscriptionKey: Type.Optional(
          Type.String({
            description:
              'Subscription key returned by a prior polling response. Send an empty string on the initial request; supply the returned key on follow-up poll requests.\n',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/rebalance/to-specific-targets',
    tbValidator(
      'json',
      Type.Object({
        reqID: Type.Integer({
          description: 'Request identifier to uniquely track a request.',
          examples: [398899],
        }),
        model: Type.String({
          description: 'Name of the model to rebalance.',
          examples: ['MODEL-API-DEMO'],
        }),
        positionTargets: Type.Array(
          Type.Object({
            conid: Type.Optional(
              Type.Integer({
                description: 'Contract identifier for the instrument to target.',
                examples: [268084],
              }),
            ),
            target: Type.Optional(
              Type.Number({
                description:
                  'Target allocation for the instrument, expressed as a fraction of the model.',
                examples: [0],
              }),
            ),
            locked: Type.Optional(
              Type.Boolean({
                description:
                  'Whether the target is locked and should not be adjusted by the rebalancer.',
              }),
            ),
          }),
          {
            description:
              'Position targets to override for the model. Only these instruments are adjusted; the rest of the model is preserved.',
          },
        ),
        subscriptionKey: Type.Optional(
          Type.String({
            description: 'Subscription key. Send an empty string on the initial request.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/save',
    tbValidator(
      'json',
      Type.Object({
        cashTargets: Type.Array(
          Type.Object({
            ccy: Type.Optional(
              Type.String({ description: 'Currency code to hold positions.', examples: ['USD'] }),
            ),
            target: Type.Optional(
              Type.Number({
                description: 'Percentage of model to distribute to the given currency.',
                examples: [0],
              }),
            ),
          }),
          { description: 'Array target cash objects' },
        ),
        desc: Type.String({
          description: 'Personal description of model to read in IBKR GUI elements.',
        }),
        isStatic: Type.Boolean({
          description:
            'Determine if investing and rebalancing should be handled statically or dynamically.\n * `true` - Static models will always use the original targets.\n * `false` - Dynamic models will adjust allocation in response to market movements.\n',
        }),
        model: Type.String({ description: 'Name of your model.', examples: ['Sample-Model'] }),
        positionTargets: Type.Array(
          Type.Object({
            conid: Type.Optional(
              Type.Integer({
                description: 'Contract identifier, conid, to designate which security to hold.',
                examples: [265598],
              }),
            ),
            target: Type.Optional(
              Type.Number({
                description: 'Percentage of model to distribute to the given currency.',
                examples: [0],
              }),
            ),
          }),
          { description: 'List containing all contracts to hold in the model.' },
        ),
        reqID: Type.Integer({
          description: 'Request identifier to uniquely track a request.',
          examples: [540607],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/submit-transfers',
    tbValidator(
      'json',
      Type.Object({
        reqID: Type.Optional(
          Type.Integer({ description: 'Request identifier to uniquely track a request.' }),
        ),
        fpOrderId: Type.Optional(
          Type.Integer({
            description:
              'Order identifier to monitor the order transmissions. Will be set to a valid id if and only if any transfers are present in the response. Otherwise, -1 is returned.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/summary',
    tbValidator(
      'json',
      Type.Object({
        reqID: Type.Optional(
          Type.Integer({
            description: 'Request identifier to uniquely track a request.',
            examples: [540609],
          }),
        ),
        model: Type.Optional(
          Type.String({ description: 'Name of your model.', examples: ['Sample-Model'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/tws-invest-divest',
    tbValidator(
      'json',
      Type.Object({
        reqID: Type.Integer({
          description: 'Request identifier to uniquely track a request.',
          examples: [398889],
        }),
        account: Type.Optional(
          Type.String({
            description:
              'Single U-account identifier submitting the invest/divest instructions. Mutually exclusive with `accountList` and `group`.\n',
            examples: ['DU12349'],
          }),
        ),
        accountList: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'Explicit list of U-account identifiers to invest/divest. Each `amtToInvest` value in `modelList` is divided equally across the listed accounts. Mutually exclusive with `account` and `group`.\n',
            examples: [['DU12349', 'DU12350', 'DU12351']],
          }),
        ),
        group: Type.Optional(
          Type.String({
            description:
              'Name of an FA pre-trade allocation group whose member accounts should receive the invest/divest instructions. Use `"All"` to target every account under the advisor. When supplied, each `amtToInvest` value in `modelList` is divided equally across the resolved group members. Mutually exclusive with `account` and `accountList`.\n',
            examples: ['Group1'],
          }),
        ),
        modelList: Type.Array(
          Type.Object({
            investCurrency: Type.Optional(
              Type.String({
                description: 'Currency (ISO 4217) of the invest/divest amount.',
                examples: ['USD'],
              }),
            ),
            amtToInvest: Type.Optional(
              Type.Number({
                description:
                  'Amount of cash to invest into the model. Use a negative value to divest.',
                examples: [1000],
              }),
            ),
            model: Type.Optional(
              Type.String({
                description: 'Destination model for the invest/divest instruction.',
                examples: ['MODEL-API-DEMO'],
              }),
            ),
          }),
          { description: 'List of invest/divest instructions, one per model destination.' },
        ),
        subscriptionKey: Type.Optional(
          Type.String({
            description: 'Subscription key. Send an empty string on the initial request.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fyi/deliveryoptions/device',
    tbValidator('json', FyiEnableDeviceOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fyi/settings/:typecode',
    tbValidator('param', Type.Object({ typecode: TypecodesSchema })),
    tbValidator(
      'json',
      Type.Object({
        enabled: Type.Optional(
          Type.Boolean({ description: 'the notification should be enabled or disabled.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/account',
    tbValidator(
      'json',
      Type.Object({
        acctId: Type.Optional(
          Type.String({
            description: 'Identifier for the unique account to retrieve information from.',
            examples: ['U1234567'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/api/iserver/account/allocation/group', (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/api/iserver/account/allocation/group',
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({
          description:
            'Name used to refer to your allocation group. If prev_name is specified, this will become the new name of the group.',
          examples: ['Group_1_NetLiq'],
        }),
        prev_name: Type.Optional(
          Type.String({
            description:
              'Can be used to rename a group. Using this field will recognize the previous name, while the "name" filed will mark the updated name.',
            examples: ['Group_0_NetLiq'],
          }),
        ),
        accounts: Type.Array(
          Type.Object({
            name: Type.String({
              description: 'The accountId of a given sub-account.',
              examples: ['U1234567'],
            }),
            amount: Type.Optional(
              Type.Integer({
                description:
                  'The total distribution value for each sub-account for user-defined allocation methods.',
                examples: [10],
              }),
            ),
          }),
          {
            description:
              'An array of accounts that should be held in the allocation group and, if using a User-specified allocaiton method, the value correlated to the allocation.',
          },
        ),
        default_method: AllocationMethodSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/account/allocation/group',
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({
          description:
            'Name used to refer to your allocation group. If prev_name is specified, this will become the new name of the group.',
          examples: ['Group_1_NetLiq'],
        }),
        accounts: Type.Array(
          Type.Object({
            name: Type.String({
              description: 'The accountId of a given sub-account.',
              examples: ['U1234567'],
            }),
            amount: Type.Optional(
              Type.Integer({
                description:
                  'The total distribution value for each sub-account for user-defined allocation methods.',
                examples: [10],
              }),
            ),
          }),
          {
            description:
              'An array of accounts that should be held in the allocation group and, if using a User-specified allocaiton method, the value correlated to the allocation.',
          },
        ),
        default_method: AllocationMethodSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/account/allocation/group/delete',
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({
          description: 'Name of an existing allocation group.',
          examples: ['Group_1_NetLiq'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/account/allocation/group/single',
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({
          description: 'Name of an existing allocation group.',
          examples: ['Group_1_NetLiq'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/api/iserver/account/allocation/presets', (c) => { throw new Error('Not implemented') })
  .post('/v1/api/iserver/account/allocation/presets', tbValidator('json', PresetsSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/api/iserver/account/:accountId/alert',
    tbValidator('param', Type.Object({ accountId: Type.String({ examples: ['U1234567'] }) })),
    tbValidator('json', AlertCreationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/account/:accountId/alert/activate',
    tbValidator('param', Type.Object({ accountId: Type.String({ examples: ['U1234567'] }) })),
    tbValidator('json', AlertActivationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/account/:accountId/order/:orderId',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String({ examples: ['DU123456'] }),
        orderId: Type.String({ examples: ['1799796559'] }),
      }),
    ),
    tbValidator('json', SingleOrderSubmissionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/api/iserver/account/:accountId/order/:orderId',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String({ examples: ['DU123456'] }),
        orderId: Type.String({ examples: ['1799796559'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        extOperator: Type.Optional(Type.String()),
        manualIndicator: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        manualCancelTime: Type.Optional(Type.String({ examples: ['1799796559'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/account/:accountId/orders',
    tbValidator('param', Type.Object({ accountId: Type.String({ examples: ['DU123456'] }) })),
    tbValidator('json', OrdersSubmissionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/account/:accountId/orders/whatif',
    tbValidator('param', Type.Object({ accountId: Type.String({ examples: ['DU123456'] }) })),
    tbValidator('json', OrdersSubmissionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/account/:modelCode/orders',
    tbValidator('param', Type.Object({ modelCode: Type.String({ examples: ['Sample-Model'] }) })),
    tbValidator(
      'json',
      Type.Object({
        orders: Type.Array(
          Type.Object({
            acctId: Type.Optional(
              Type.String({
                description: 'Sub-account identifier the order applies to under the model.',
                examples: ['DU12345'],
              }),
            ),
            conid: Type.Optional(
              Type.Integer({
                description: 'Contract identifier for the instrument to trade.',
                examples: [265598],
              }),
            ),
            conidex: Type.Optional(
              Type.String({
                description:
                  'Combined contract identifier and routing destination in the form `<conid>@<exchange>`. Optional; if omitted, IBKR default routing is used.\n',
                examples: ['265598@SMART'],
              }),
            ),
            secType: Type.Optional(
              Type.String({
                description: 'Security type (e.g. `STK`, `OPT`, `FUT`, `CASH`).',
                examples: ['STK'],
              }),
            ),
            cOID: Type.Optional(
              Type.String({
                description:
                  'Client order identifier. Must be unique per order and can be used to correlate submissions with downstream events.\n',
                examples: ['my-model-order-001'],
              }),
            ),
            parentId: Type.Optional(
              Type.String({
                description:
                  '`cOID` of the parent order when submitting child orders in a bracket or OCA group.\n',
              }),
            ),
            orderType: Type.Optional(
              Type.Union(
                [
                  Type.Literal('MKT'),
                  Type.Literal('LMT'),
                  Type.Literal('STP'),
                  Type.Literal('STOP_LIMIT'),
                  Type.Literal('MIDPRICE'),
                  Type.Literal('TRAIL'),
                  Type.Literal('TRAILLMT'),
                ],
                { description: 'Order type.', examples: ['MKT'] },
              ),
            ),
            listingExchange: Type.Optional(
              Type.String({
                description: 'Preferred listing exchange for the instrument.',
                examples: ['SMART'],
              }),
            ),
            isSingleGroup: Type.Optional(
              Type.Boolean({ description: 'True to submit the order set as a single OCA group.' }),
            ),
            outsideRTH: Type.Optional(
              Type.Boolean({
                description: 'True to allow the order to execute outside regular trading hours.',
              }),
            ),
            price: Type.Optional(
              Type.Number({
                description: 'Limit price. Required for `LMT` and `STOP_LIMIT` order types.',
              }),
            ),
            auxPrice: Type.Optional(
              Type.Number({
                description:
                  'Stop or trailing price. Required for `STP`, `STOP_LIMIT`, and trailing order types.',
              }),
            ),
            side: Type.Optional(
              Type.Union([Type.Literal('BUY'), Type.Literal('SELL')], {
                description: 'Order side.',
                examples: ['BUY'],
              }),
            ),
            ticker: Type.Optional(
              Type.String({ description: 'Instrument ticker symbol.', examples: ['AAPL'] }),
            ),
            tif: Type.Optional(
              Type.Union(
                [
                  Type.Literal('DAY'),
                  Type.Literal('IOC'),
                  Type.Literal('GTC'),
                  Type.Literal('OPG'),
                  Type.Literal('PAX'),
                  Type.Literal('ERL'),
                  Type.Literal('EPD'),
                ],
                { description: 'Time in force for the order.', examples: ['DAY'] },
              ),
            ),
            trailingAmt: Type.Optional(
              Type.Number({ description: 'Trailing amount for `TRAIL` / `TRAILLMT` order types.' }),
            ),
            trailingType: Type.Optional(
              Type.Union([Type.Literal('amt'), Type.Literal('%')], {
                description: 'Trailing amount type.',
              }),
            ),
            referrer: Type.Optional(
              Type.String({
                description: 'Optional referrer identifier used for internal tracking.',
                examples: ['ModelPortfolio'],
              }),
            ),
            quantity: Type.Optional(
              Type.Number({
                description: 'Share quantity to trade. Mutually exclusive with `cashQty`.',
                examples: [100],
              }),
            ),
            cashQty: Type.Optional(
              Type.Number({
                description:
                  'Cash-denominated quantity to trade. Mutually exclusive with `quantity`.',
              }),
            ),
            fxQty: Type.Optional(
              Type.Number({ description: 'FX quantity for currency conversion orders.' }),
            ),
            useAdaptive: Type.Optional(
              Type.Boolean({
                description: 'True to route the order using the IB Adaptive algorithm.',
              }),
            ),
            isCcyConv: Type.Optional(
              Type.Boolean({ description: 'True if the order is a currency conversion order.' }),
            ),
            allocationMethod: Type.Optional(
              Type.String({
                description:
                  "FA allocation method used to distribute the order across the model's sub-accounts (e.g. `AvailableEquity`, `NetLiq`, `EqualQuantity`, `PctChange`).\n",
                examples: ['AvailableEquity'],
              }),
            ),
            strategy: Type.Optional(
              Type.String({ description: 'Optional algorithmic execution strategy name.' }),
            ),
            strategyParameters: Type.Optional(
              Type.Object(
                {},
                { description: 'Parameters passed to the selected algorithmic strategy.' },
              ),
            ),
          }),
          {
            description: 'Collection of order instructions to submit against the model portfolio.',
          },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/auth/ssodh/init',
    tbValidator('json', BrokerageSessionInitRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/api/iserver/auth/status', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/api/iserver/contract/rules',
    tbValidator(
      'json',
      Type.Object({
        conid: Type.Integer({ description: 'Contract identifier for the interested contract.' }),
        isBuy: Type.Optional(
          Type.Boolean({
            description:
              'Side of the market rules apply too. Set to true for Buy Orders, set to false for Sell orders.',
            default: true,
          }),
        ),
        modifyOrder: Type.Optional(
          Type.Boolean({
            description: 'Used to find trading rules related to an existing order.',
            default: false,
          }),
        ),
        orderId: Type.Optional(
          Type.Integer({
            description: 'Specify the order identifier used for tracking a given order.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/dynaccount',
    tbValidator(
      'json',
      Type.Object({
        acctId: Type.String({
          description: 'The account ID that should be set for future requests.',
          examples: ['U1234567'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/marketdata/unsubscribe',
    tbValidator(
      'json',
      Type.Object({
        conid: Type.Optional(
          Type.Integer({
            description:
              'The IB contract ID of the instrument whose market data feed is to be unsubscribed.',
            examples: [265598],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/notification',
    tbValidator(
      'json',
      Type.Object({
        orderId: Type.Optional(
          Type.Integer({
            description:
              'IB-assigned order identifier obtained from the ntf websocket message that delivered the server prompt.',
            examples: [987654321],
          }),
        ),
        reqId: Type.Optional(
          Type.String({
            description:
              'IB-assigned request identifier obtained from the ntf websocket message that delivered the server prompt.',
            examples: ['12345'],
          }),
        ),
        text: Type.Optional(
          Type.String({
            description:
              'The selected value from the "options" array delivered in the server prompt ntf websocket message.',
            examples: ['Yes'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/questions/suppress',
    tbValidator(
      'json',
      Type.Object({
        messageIds: Type.Optional(
          Type.Array(
            Type.Union(
              [
                Type.Literal('o163'),
                Type.Literal('o354'),
                Type.Literal('o382'),
                Type.Literal('o383'),
                Type.Literal('o403'),
                Type.Literal('o451'),
                Type.Literal('o2136'),
                Type.Literal('o2137'),
                Type.Literal('o2165'),
                Type.Literal('o10082'),
                Type.Literal('o10138'),
                Type.Literal('o10151'),
                Type.Literal('o10152'),
                Type.Literal('o10153'),
                Type.Literal('o10164'),
                Type.Literal('o10223'),
                Type.Literal('o10288'),
                Type.Literal('o10331'),
                Type.Literal('o10332'),
                Type.Literal('o10333'),
                Type.Literal('o10334'),
                Type.Literal('o10335'),
                Type.Literal('o10336'),
                Type.Literal('p6'),
                Type.Literal('p12'),
              ],
              {
                description:
                  'A warning message to be pre-approved.\n  * `o163` - The following order exceeds the price percentage limit\n  * `o354` - """You are submitting an order without market data. We strongly recommend against this as it may result in erroneous and unexpected trades. Are you sure you want to submit this order?"""\n  * `o382` - The following value exceeds the tick size limit\n  * `o383` - """The following order \\""BUY 650 AAPL NASDAQ.NMS\\"" size exceeds the Size Limit of 500.\\nAre you sure you want to submit this order?"""\n  * `o403` - """This order will most likely trigger and fill immediately.\\nAre you sure you want to submit this order?"""\n  * `o451` - """The following order \\""BUY 650 AAPL NASDAQ.NMS\\"" value estimate of 124,995.00 USD exceeds \\nthe Total Value Limit of 100,000 USD.\\nAre you sure you want to submit this order?"""\n  * `o2136` - Mixed allocation order warning\n  * `o2137` - Cross side order warning\n  * `o2165` - Warns that instrument does not support trading in fractions outside regular trading hours\n  * `o10082` - Called Bond warning\n  * `o10138` - The following order size modification exceeds the size modification limit.\n  * `o10151` - Warns about risks with Market Orders\n  * `o10152` - Warns about risks associated with stop orders once they become active\n  * `o10153` - <h4>Confirm Mandatory Cap Price</h4>To avoid trading at a price that is not consistent with a fair and orderly market, IB may set a cap (for a buy order) or sell order). THIS MAY CAUSE AN ORDER THAT WOULD OTHERWISE BE MARKETABLE TO NOT BE TRADED.\n  * `o10164` - """Traders are responsible for understanding cash quantity details, which are provided on a best efforts basis only."""\n  * `o10223` - """<h4>Cash Quantity Order Confirmation</h4>Orders that express size using a monetary value (cash quantity) are provided on a non-guaranteed basis. The system simulates the order by cancelling it once the specified amount is spent (for buy orders) or collected (for sell orders). In addition to the monetary value, the order uses a maximum size that is calculated using the Cash Quantity Estimate Factor, which you can modify in Presets."""\n  * `o10288` - Warns about risks associated with market orders for Crypto\n  * `o10331` - """You are about to submit a stop order. Please be aware of the various stop order types available and the risks associated with each one.\\nAre you sure you want to submit this order?"""\n  * `o10332` - OSL Digital Securities LTD Crypto Order Warning\n  * `o10333` - Option Exercise at the Money warning\n  * `o10334` - Warns that order will be placed into current omnibus account instead of currently selected global account.\n  * `o10335` - Serves internal Rapid Entry window.\n  * `o10336` - This security has limited liquidity. If you choose to trade this security, there is a heightened risk that you may not be able to close your position at the time you wish, at a price you wish, and/or without incurring a loss. Confirm that you understand the risks of trading illiquid securities.\n  * `Are you sure you want to submit this order?\n  * `p6` - This order will be distributed over multiple accounts. We strongly suggest you familiarize yourself with our allocation facilities before submitting orders.\n  * `p12` - "If your order is not immediately executable, our systems may, depending on market conditions, reject your order if its limit price is more than the allowed amount away from the reference price at that time. If this happens, you will not receive a fill. This is a control designed to ensure that we comply with our regulatory obligations to avoid submitting disruptive orders to the marketplace.\\\\nUse the Price Management Algo?"\n',
              },
            ),
            { description: 'Array of order reply messageId identifier strings to be suppressed.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/api/iserver/questions/suppress/reset', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/api/iserver/reply/:replyId',
    tbValidator(
      'param',
      Type.Object({ replyId: Type.String({ examples: ['99097238-9824-4830-84ef-46979aa22593'] }) }),
    ),
    tbValidator(
      'json',
      Type.Object({
        confirmed: Type.Optional(
          Type.Boolean({
            description:
              'Value of true answers the question in the affirmative and proceeds with order submission.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/scanner/run',
    tbValidator('json', IserverScannerRunRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/secdef/search',
    tbValidator(
      'query',
      Type.Object({
        symbol: Type.Optional(
          Type.String({
            description:
              'The ticker symbol, bond issuer type, or company name of the equity you are looking to trade.',
            examples: ['AAPL'],
          }),
        ),
        secType: Type.Optional(
          Type.Union([Type.Literal('STK'), Type.Literal('IND'), Type.Literal('BOND')], {
            default: 'STK',
          }),
        ),
        name: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        more: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        fund: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        fundFamilyConidEx: Type.Optional(Type.String()),
        pattern: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        referrer: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/secdef/search',
    tbValidator(
      'json',
      Type.Object({
        symbol: Type.String({
          description:
            'The ticker symbol, bond issuer type, or company name of the equity you are looking to trade.',
          examples: ['AAPL'],
        }),
        secType: Type.Optional(
          Type.Union([Type.Literal('STK'), Type.Literal('IND'), Type.Literal('BOND')], {
            description:
              'Available underlying security types:\n  * `STK` - Represents an underlying as a Stock security type.\n  * `IND` - Represents an underlying as an Index security type.\n  * `BOND` - Represents an underlying as a Bond security type.\n',
            default: 'STK',
          }),
        ),
        name: Type.Optional(
          Type.Boolean({
            description:
              "Denotes if the symbol value is the ticker symbol or part of the company's name.",
          }),
        ),
        more: Type.Optional(Type.Boolean()),
        fund: Type.Optional(Type.Boolean({ description: 'fund search' })),
        fundFamilyConidEx: Type.Optional(Type.String()),
        pattern: Type.Optional(Type.Boolean({ description: 'pattern search' })),
        referrer: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/watchlist',
    tbValidator('query', Type.Object({ id: Type.String({ examples: ['1234'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/watchlist',
    tbValidator(
      'json',
      Type.Object({
        id: Type.String({
          description:
            'Must be a number, digits 0-9 only. Must be unique relative to other watchlist IDs.',
        }),
        name: Type.String({
          description: 'Arbitrary human-readable name to be displayed in TWS and Client Portal.',
        }),
        rows: Type.Array(
          Type.Object({ C: Type.Optional(Type.String({ description: 'Conid as string.' })) }),
          {
            uniqueItems: true,
            description:
              'Array of JSON objects corresponding to watchlist rows, one per instruments.',
          },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/api/iserver/watchlist',
    tbValidator('query', Type.Object({ id: Type.String({ examples: ['1234'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/api/logout', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/api/oauth/access_token',
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(
          Type.String({
            examples: [
              'OAuth oauth_verifier="1e1dc5666e87ca5a18e0",oauth_token="e0d75b4c5c1d2c0f2af7",oauth_consumer_key="TESTCONS",oauth_nonce="v235...456h",oauth_signature="af1%252...0nd2",oauth_signature_method="RSA-SHA256",oauth_timestamp="1714489450",realm="test_realm"',
            ],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/oauth/live_session_token',
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(
          Type.String({
            examples: [
              'OAuth diffie_hellman_challenge="b393...g6f3",oauth_token="56786fc07bcbabc4584",oauth_consumer_key="TESTCONS",oauth_nonce="v235...456h",oauth_signature="af1%252...0nd2",oauth_signature_method="RSA-SHA256",oauth_timestamp="1714489460",realm="test_realm"',
            ],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/oauth/request_token',
    tbValidator('header', Type.Object({ authorization: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/pa/allocation',
    tbValidator(
      'json',
      Type.Object({
        acctIds: Type.Array(
          Type.String({
            description: 'Include each account ID as a string to receive data for.',
            examples: ['DU123456'],
          }),
        ),
        type: Type.Union(
          [
            Type.Literal('FINANCIAL_INSTRUMENT'),
            Type.Literal('ASSET_CLASS'),
            Type.Literal('SECTOR'),
            Type.Literal('REGION'),
            Type.Literal('COUNTRY'),
            Type.Literal('ALL'),
          ],
          {
            description:
              'The allocation category type. One of FINANCIAL_INSTRUMENT, ASSET_CLASS, SECTOR, REGION, COUNTRY, or ALL. Case insensitive. When ALL is specified, the response includes allocations for every category type.\n',
          },
        ),
        currency: Type.Optional(
          Type.String({
            description:
              'Three character currency code. The base currency to use for the NAV calculation in the response.\n',
            default: 'USD',
          }),
        ),
        date: Type.Optional(
          Type.String({
            description:
              'Optional. Formatted as yyyymmdd. If specified, should be prior to the current day. If not specified, request will be for the current day. If the request is for current day and current day data is not available, then the response will be for the previous business day.\n',
          }),
        ),
        model: Type.Optional(
          Type.String({
            description: 'Optional. Model portfolio name to use for the allocation calculation.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/pa/allperiods',
    tbValidator(
      'query',
      Type.Object({
        param: Type.Optional(
          Type.String({
            description: 'only one account. If defined, accounts passed in request body ignored',
          }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        acctIds: Type.Optional(
          Type.Array(Type.String({ examples: ['["DU123456"]'] }), {
            description:
              'An array of strings containing each account identifier to retrieve performance details for.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/pa/performance',
    tbValidator(
      'json',
      Type.Object({
        acctIds: Type.Optional(
          Type.Array(Type.Any(), {
            description:
              'An array of strings containing each account identifier to retrieve performance details for.',
          }),
        ),
        period: Type.Optional(
          Type.Union(
            [
              Type.Literal('1D'),
              Type.Literal('7D'),
              Type.Literal('MTD'),
              Type.Literal('1M'),
              Type.Literal('3M'),
              Type.Literal('6M'),
              Type.Literal('12M'),
              Type.Literal('YTD'),
            ],
            {
              description:
                'Specify the period for which the account should be analyzed. Available period lengths:\n  * `1D` - The last 24 hours.\n  * `7D` - The last 7 full days.\n  * `MTD` - Performance since the 1st of the month.\n  * `1M` - A full calendar month from the last full trade day.\n  * `3M` - 3 full calendar months from the last full trade day.\n  * `6M` - 6 full calendar months from the last full trade day.\n  * `12M` - 12 full calendar month from the last full trade day.\n  * `YTD` - Performance since January 1st.\n',
              default: '12M',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/pa/transactions',
    tbValidator(
      'json',
      Type.Object({
        acctIds: Type.Optional(
          Type.Array(
            Type.String({
              description: 'Include each account ID as a string to receive data for.',
              examples: ['DU123456'],
            }),
          ),
        ),
        conids: Type.Optional(
          Type.Array(
            Type.Integer({
              description:
                'Include contract ID to receive data for.  Conids may be passed as integers or strings. Only supports one contract id at a time.\n',
              examples: [265598],
            }),
          ),
        ),
        currency: Type.Optional(
          Type.String({
            description: 'Define the currency to display price amounts with.',
            default: 'USD',
          }),
        ),
        days: Type.Optional(
          Type.Integer({
            description: 'Specify the number of days to receive transaction data for.',
            default: 90,
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/portfolio/:accountId/positions/invalidate',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String({
          description: 'Account ID whose cached portfolio positions will be discarded.',
          examples: ['DU123456'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/api/tickle', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/api/acesws/:accountId/signatures-and-owners',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String({
          description: 'The account identifier to receive information for',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/contract/trading-schedule',
    tbValidator(
      'query',
      Type.Object({
        conid: Type.String({
          description: 'Provide the contract identifier to retrieve the trading schedule for.',
        }),
        exchange: Type.Optional(
          Type.String({
            description:
              'Accepts the exchange to retrieve data from. Primary exchange is assumed by default.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/api/forecast/category/tree', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/api/forecast/contract/details',
    tbValidator(
      'query',
      Type.Object({
        conid: Type.String({
          description: 'Provide the contract identifier to retrieve the information for.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/forecast/contract/market',
    tbValidator(
      'query',
      Type.Object({
        underlyingConid: Type.String({
          description: 'Underlying event index contract identifier.',
        }),
        exchange: Type.Optional(Type.String({ description: 'Exchange to filter contract by.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/forecast/contract/rules',
    tbValidator(
      'query',
      Type.Object({
        conid: Type.String({
          description: 'Provide the contract identifier to retrieve rules for.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/forecast/contract/schedules',
    tbValidator(
      'query',
      Type.Object({
        conid: Type.String({
          description: 'Provide the contract identifier to retrieve the trading schedule for.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/api/fyi/deliveryoptions', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/api/fyi/disclaimer/:typecode',
    tbValidator('param', Type.Object({ typecode: TypecodesSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/api/fyi/disclaimer/:typecode',
    tbValidator('param', Type.Object({ typecode: TypecodesSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/fyi/notifications',
    tbValidator(
      'query',
      Type.Object({
        max: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        include: Type.Optional(
          Type.Any({
            description: 'Include only the specified typecode notifications in the request.',
          }),
        ),
        exclude: Type.Optional(
          Type.Any({
            description: 'Include all subscribed notifications except the typecodes passed here.',
          }),
        ),
        id: Type.Optional(
          Type.Any({
            description:
              'if more required, notifcationId of last notification should be used to define next batch border',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/api/fyi/settings', (c) => { throw new Error('Not implemented') })
  .get('/v1/api/fyi/unreadnumber', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/api/iserver/account/alert/:alertId',
    tbValidator(
      'param',
      Type.Object({
        alertId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ type: Type.Literal('Q', { description: 'queryType' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/api/iserver/account/allocation/accounts', (c) => { throw new Error('Not implemented') })
  .get('/v1/api/iserver/account/allocation/models', (c) => { throw new Error('Not implemented') })
  .get('/v1/api/iserver/account/mta', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/api/iserver/account/order/status/:orderId',
    tbValidator(
      'param',
      Type.Object({
        orderId: Type.String({
          description: 'The IB-assigned order ID of the desired order ticket.',
          examples: ['1799796559'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/account/orders',
    tbValidator(
      'query',
      Type.Object({
        filters: Type.Optional(
          Type.Union(
            [
              Type.Literal('inactive'),
              Type.Literal('pending_submit'),
              Type.Literal('pre_submitted'),
              Type.Literal('submitted'),
              Type.Literal('filled'),
              Type.Literal('pending_cancel'),
              Type.Literal('cancelled'),
              Type.Literal('warn_state'),
              Type.Literal('sort_by_time'),
            ],
            { examples: ['filled'] },
          ),
        ),
        force: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/api/iserver/account/pnl/partitioned', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/api/iserver/account/search/:searchPattern',
    tbValidator(
      'param',
      Type.Object({
        searchPattern: Type.String({
          description:
            'The pattern used to describe credentials to search for. Including part of part of an account ID will return the full value.',
          examples: ['U123'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/account/trades',
    tbValidator(
      'query',
      Type.Object({
        days: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/account/:accountId/alerts',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String({
          description: 'Identifier for the unique account to retrieve information from.',
          examples: ['U1234567'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/account/:accountId/summary',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String({
          description: 'Pass the account identifier to receive information for.',
          examples: ['U1234567'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/account/:accountId/summary/available_funds',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String({
          description: 'Pass the account identifier to receive information for.',
          examples: ['U1234567'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/account/:accountId/summary/balances',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String({
          description: 'Pass the account identifier to receive information for.',
          examples: ['U1234567'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/account/:accountId/summary/margins',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String({
          description: 'Pass the account identifier to receive information for.',
          examples: ['U1234567'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/account/:accountId/summary/market_value',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String({
          description: 'Pass the account identifier to receive information for.',
          examples: ['U1234567'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/api/iserver/accounts', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/api/iserver/contract/:conid/algos',
    tbValidator(
      'param',
      Type.Object({
        conid: Type.String({
          description: 'Contract identifier for the requested contract of interest.',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        algos: Type.Optional(
          Type.Union([Type.Literal('Adaptive'), Type.Literal('Vwap')], {
            description:
              'List of algo ids delimited by ";" to filter by. Max of 8 algos ids can be specified. Case sensitive to algo id.\n',
          }),
        ),
        addDescription: Type.Optional(
          Type.Union([Type.Literal(0), Type.Literal(1)], {
            description:
              'Whether or not to add algo descriptions to response. Set to 1 for yes, 0 for no.',
            default: 0,
          }),
        ),
        addParams: Type.Optional(
          Type.Union([Type.Literal(0), Type.Literal(1)], {
            description: 'Whether or not to show algo parameters. Set to 1 for yes, 0 for no.',
            default: 0,
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/contract/:conid/info',
    tbValidator(
      'param',
      Type.Object({
        conid: Type.String({
          description: 'Contract identifier for the requested contract of interest.',
          examples: ['265598'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/contract/:conid/info-and-rules',
    tbValidator(
      'param',
      Type.Object({
        conid: Type.String({
          description: 'Contract identifier for the requested contract of interest.',
          examples: ['265598'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/currency/pairs',
    tbValidator(
      'query',
      Type.Object({
        currency: Type.String({
          description: 'Specify the target currency you would like to receive official pairs of.',
          examples: ['USD'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/exchangerate',
    tbValidator(
      'query',
      Type.Object({
        target: Type.String({
          description: 'Specify the quote currency to request data for.',
          examples: ['EUR'],
        }),
        source: Type.String({
          description: 'Specify the base currency to request data for.',
          examples: ['USD'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/marketdata/history',
    tbValidator(
      'query',
      Type.Object({
        conid: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        period: Type.Optional(Type.String({ examples: ['6d'], default: '1d' })),
        bar: Type.Optional(Type.String({ examples: ['5min'], default: '1min' })),
        exchange: Type.Optional(Type.String({ examples: ['NASDAQ'] })),
        outsideRth: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        startTime: Type.Optional(UtcDateTimeSchema),
        direction: Type.Optional(Type.Union([Type.Literal(-1), Type.Literal(1)], { default: -1 })),
        source: Type.Optional(Type.String({ examples: ['Midpoint'], default: 'Last' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/marketdata/snapshot',
    tbValidator(
      'query',
      Type.Object({
        conids: Type.String({
          description:
            'Contract identifiers for the contracts of interest. May provide a comma-separated series of contract identifiers. A maximum of 100 conids may be specified at one time.\n',
          examples: ['265598,8314'],
        }),
        fields: Type.Optional(MdFieldsSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/api/iserver/marketdata/unsubscribeall', (c) => { throw new Error('Not implemented') })
  .get('/v1/api/iserver/scanner/params', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/api/iserver/secdef/bond-filters',
    tbValidator(
      'query',
      Type.Object({
        symbol: Type.String({
          description: 'This should always be set to "BOND"',
          examples: ['BOND'],
        }),
        issuerId: Type.String({
          description:
            'Specifies the issuerId of the bond issuer type. IssuerId can be retrieved from the /iserver/secdef/search endpoint searching for a genric bond symbol and using the BOND secType.\n',
          examples: ['e1400715'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/secdef/info',
    tbValidator(
      'query',
      Type.Object({
        conid: Type.Optional(
          Type.String({
            description:
              'Contract identifier of the underlying. May also pass the final derivative conid directly.',
            examples: ['265598'],
          }),
        ),
        sectype: Type.Optional(
          Type.Any({ description: 'Security type of the requested contract of interest.' }),
        ),
        month: Type.Optional(
          Type.Any({ description: 'Expiration month for the given derivative.' }),
        ),
        exchange: Type.Optional(
          Type.Any({
            description:
              'Designate the exchange you wish to receive information for in relation to the contract.',
          }),
        ),
        strike: Type.Optional(
          Type.Any({ description: 'Set the strike price for the requested contract details' }),
        ),
        right: Type.Optional(
          Type.Union([Type.Literal('C'), Type.Literal('P')], {
            description:
              'Set the right for the given contract. * `C` - for Call options. * `P` - for Put options.\n',
          }),
        ),
        issuerId: Type.Optional(
          Type.String({
            description: 'Set the issuerId for the given bond issuer type.',
            examples: ['e1234567'],
          }),
        ),
        filters: Type.Optional(
          Type.Any({
            description:
              'comma separted list of additional filters. Applicable when SecTyp is BOND',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/secdef/strikes',
    tbValidator(
      'query',
      Type.Object({
        conid: Type.String({
          description:
            'Contract identifier of the underlying. May also pass the final derivative conid directly.',
          examples: ['265598'],
        }),
        sectype: Type.Union([Type.Literal('OPT'), Type.Literal('FOP'), Type.Literal('WAR')], {
          description:
            'Security type of the requested contract of interest. Valid asset classes are:\n * `FOP` - Futures Option\n * `OPT` - Option\n * `WAR` - Warrant\n',
        }),
        month: Type.String({
          description:
            'Expiration month for the given derivative. Expiration months can be retrieved from /iserver/secdef/search under an {object}/sections/{object}/months\n',
          examples: ['JAN24'],
        }),
        exchange: Type.Optional(
          Type.String({
            description:
              'Exchange from which derivatives should be retrieved from. This field is mandatory when requesting Futures Options strikes.\n',
            examples: ['CME'],
            default: 'SMART',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/watchlists',
    tbValidator(
      'query',
      Type.Object({
        SC: Type.Optional(Type.Literal('USER_WATCHLIST', { examples: ['USER_WATCHLIST'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/api/portfolio/accounts', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/api/portfolio/positions/:conid',
    tbValidator(
      'param',
      Type.Object({
        conid: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/api/portfolio/subaccounts', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/api/portfolio/subaccounts2',
    tbValidator(
      'param',
      Type.Object({ accountId: Type.String({ description: 'accountId', examples: ['DU123456'] }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        nocache: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/portfolio/:accountId/allocation',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String({ description: 'Account ID whose allocations are requested.' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        model: Type.Optional(
          Type.String({
            description:
              'Model code to be used with the request. Use syntax model=MP.{modelCode} to query allocations within a specific model portfolio.',
            examples: ['MP.Sample-Model'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/portfolio/:accountId/combo/positions',
    tbValidator(
      'query',
      Type.Object({
        nocache: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/portfolio/:accountId/ledger',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String({
          description: 'Account ID whose ledger data is requested.',
          examples: ['DU123456'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        model: Type.Optional(
          Type.String({
            description:
              'Model code to be used with the request. Use syntax model=MP.{modelCode} to query ledger data within a specific model portfolio.',
            examples: ['MP.Sample-Model'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/portfolio/:accountId/meta',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String({
          description: 'Account ID whose attributes are requested.',
          examples: ['DU123456'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/portfolio/:accountId/position/:conid',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String({
          description: 'Account ID whose position in the given instrument is requested.',
          examples: ['DU123456'],
        }),
        conid: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        model: Type.Optional(
          Type.String({
            description:
              'Model code to be used with the request. Use syntax model=MP.{modelCode} to query positions within a specific model portfolio.',
            examples: ['MP.Sample-Model'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/portfolio/:accountId/positions/:pageId',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String({
          description: 'Account ID whose positions are requested.',
          examples: ['DU123456'],
        }),
        pageId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        model: Type.Optional(
          Type.String({
            description:
              'Model code to be used with the request. Use syntax model=MP.{modelCode} to query positions within a specific model portfolio.',
            examples: ['MP.Sample-Model'],
          }),
        ),
        sort: Type.Optional(
          Type.Any({
            description:
              'sorting of result positions by specified field. Defaulted to "name" field.',
            examples: ['name'],
          }),
        ),
        direction: Type.Optional(
          Type.Any({
            description:
              'Sorting direction. Possible values "a" - ascending, "d" - descending. Defaulted to "a"',
            examples: ['a'],
          }),
        ),
        waitForSecDef: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/portfolio/:accountId/summary',
    tbValidator(
      'param',
      Type.Object({ accountId: Type.String({ description: 'accountId', examples: ['DU123456'] }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        model: Type.Optional(
          Type.String({
            description:
              'Model code to be used with the request. Use syntax model=MP.{modelCode} to query summary data within a specific model portfolio.',
            examples: ['MP.Sample-Model'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/portfolio2/:accountId/positions',
    tbValidator(
      'param',
      Type.Object({ accountId: Type.String({ description: 'accountId', examples: ['DU123456'] }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        model: Type.Optional(
          Type.String({
            description:
              'Model code to be used with the request. Use syntax model=MP.{modelCode} to query positions within a specific model portfolio.',
            examples: ['MP.Sample-Model'],
          }),
        ),
        direction: Type.Optional(
          Type.Union([Type.Literal('a'), Type.Literal('d')], {
            description:
              'The chronologic order of orders to sort by.\n  * `a` - Display in ascending order.\n  * `d` - Display in descending order.\n',
            default: 'a',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/api/sso/validate', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/api/trsrv/all-conids',
    tbValidator(
      'query',
      Type.Object({
        exchange: Type.String({
          description: 'Exchange from which derivatives should be retrieved from.',
          examples: ['AMEX'],
        }),
        assetClass: Type.Optional(Type.Any({ description: 'asset class', default: 'STK' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/trsrv/futures',
    tbValidator(
      'query',
      Type.Object({
        symbols: Type.String({
          description:
            'Indicate the symbol(s) of the underlier you are trying to retrieve futures on. Accepts comma delimited string of symbols.',
          examples: ['ES,MES'],
        }),
        exchange: Type.Optional(
          Type.String({
            description: 'Primary listing exchange for the Future.',
            examples: ['CME'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/trsrv/secdef',
    tbValidator(
      'query',
      Type.Object({
        conids: Type.String({
          description: 'A comma separated series of contract IDs.',
          examples: ['265598,8314'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/trsrv/secdef/schedule',
    tbValidator(
      'query',
      Type.Object({
        assetClass: Type.Union(
          [
            Type.Literal('STK'),
            Type.Literal('OPT'),
            Type.Literal('FUT'),
            Type.Literal('CFD'),
            Type.Literal('WAR'),
            Type.Literal('SWP'),
            Type.Literal('FND'),
            Type.Literal('BND'),
            Type.Literal('ICS'),
          ],
          {
            description:
              'Specify the security type of the given contract. Valid asset classes are:\n * `STK` - Stock\n * `OPT` - Option\n * `FUT` - Future\n * `CFD` - Contract for Difference\n * `WAR` - Warrant\n * `SWP` - Forex\n * `FND` - Mutual Fund\n * `BND` - Bond\n * `ICS` - Inter-Commodity Spread\n',
          },
        ),
        symbol: Type.String({
          description: 'Specify the symbol for your contract.',
          examples: ['AAPL'],
        }),
        exchange: Type.Optional(
          Type.String({
            description: 'Specify the primary exchange of your contract.',
            examples: ['NASDAQ'],
          }),
        ),
        exchangeFilter: Type.Optional(
          Type.String({
            description: 'Specify all exchanges you want to retrieve data from.',
            examples: ['AMEX,NASDAQ,NYSE'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/trsrv/stocks',
    tbValidator(
      'query',
      Type.Object({
        symbols: Type.String({
          description:
            'Comma-separated list of stock symbols. Symbols must contain only capitalized letters.',
          examples: ['AAPL,IBKR'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/ws',
    tbValidator(
      'query',
      Type.Object({
        bearer_token: Type.Optional(
          Type.String({
            examples: [
              'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJXRUJfQVBJIiwiYXVkIjoiMTA3MzAzMDQwIiwiaXNzIjoiY29tLmliLnNzbyIsImlhdCI6MTc2ODQ5MTU5MjI3MSwianRpIjoiNTc0NDA3M2VkMjFmMzVmYzEzY2Q0OGMwMzFmZDQ1YTZkMzBmYTgxYiIsImN0cCI6InRlc3RfRFU1MjQwNjg1In0.Idv3egiV0T29ndJjnSpZO8bJc4xQXuHj6W0mzVpZ3Lo',
            ],
          }),
        ),
        oauth_token: Type.Optional(Type.String({ examples: ['a1b2c3d4'] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ connection: Type.Literal('Upgrade'), upgrade: Type.Literal('websocket') }),
    ),
    tbValidator(
      'cookie',
      Type.Object({ api: Type.String({ examples: ['c8fh17fnjr01hfnrh39rhfh8shd1hd93'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/api/fyi/deliveryoptions/email',
    tbValidator(
      'query',
      Type.Object({
        enabled: Type.Any({
          description: 'Enable or disable your email. Value format: true: Enable; false: Disable\n',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/api/fyi/notifications/:notificationId',
    tbValidator(
      'param',
      Type.Object({
        notificationId: Type.Any({
          description:
            'Code used to signify a specific notification to mark. Value received from /fyi/notifications',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/api/fyi/deliveryoptions/:deviceId',
    tbValidator(
      'param',
      Type.Object({
        deviceId: Type.Any({
          description:
            "Display the device identifier to delete from IB's saved list. Can be retrieved from /fyi/deliveryoptions.\n",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/api/iserver/account/:accountId/alert/:alertId',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String({ examples: ['U1234567'] }),
        alertId: Type.String({
          description:
            'order_id returned from the original alert creation, or from the list of available alerts.',
          examples: ['9876543210'],
        }),
      }),
    ),
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
