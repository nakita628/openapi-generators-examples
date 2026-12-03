import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator(
      'json',
      type({
        reqID: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Request identifier to uniquely track a request.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/api/fa/fa-preset/save', sValidator('json', ModelPresetsResponseSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/api/fa/is-full-master',
    sValidator(
      'json',
      type({
        reqID: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Request identifier to uniquely track a request.'),
        'subscriptionKey?': type('string').describe(
          'Subscription key. Send an empty string on the initial request.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/accounts-details',
    sValidator(
      'json',
      type({
        'calcPnls?': type('boolean').describe('Determine if Profit and Loss values'),
        'model?': type('string').describe('Request model to pull account details from.'),
        'reqID?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Request identifier to uniquely track a request.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/cash-analyzer',
    sValidator(
      'json',
      type({
        reqID: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Request identifier to uniquely track a request.'),
        'subscriptionKey?': type('string').describe(
          'Subscription key. Send an empty string on the initial request.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/invest-divest',
    sValidator(
      'json',
      type({
        'reqID?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Request identifier to uniquely track a request.'),
        'model?': type('string').describe('Define the model to invest accounts into.'),
        'accountList?': type(
          type({
            'account?': type('string').describe('Account identifier to invest.'),
            'amtToInvest?': type('number').describe(
              'Amount of cash to invest in the model from the account.',
            ),
          }),
        )
          .array()
          .describe('Collection of accounts to invest in a model.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/invest-divest-positions',
    sValidator(
      'json',
      type({
        'reqID?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Request identifier to uniquely track a request.'),
        'model?': type('string').describe('Define the model to retrieve accounts from.'),
        'subscriptionStatus?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Describes if the model is in polling mode.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/list',
    sValidator(
      'json',
      type({
        reqID: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Request identifier to uniquely track a request.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/positions',
    sValidator(
      'json',
      type({
        'reqID?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Request identifier to uniquely track a request.'),
        'model?': type('string').describe('Name of your model.'),
        'sortField?': type(
          "'actual' | 'actualRangeMax' | 'actualRangeMin' | 'ccy' | 'conid' | 'dlv' | 'instrumentImbalance' | 'instrument' | 'mismatchType' | 'mv' | 'position' | 'target'",
        ).describe(
          "Field to sort the response by.\n  * `actual` - Current actual model allocation for the instrument.\n  * `actualRangeMax` - Maximum actual model allocation allowed for the instrument.\n  * `actualRangeMin` - Minimum actual model allocation allowed for the instrument.\n  * `ccy` - Currency of the instrument.\n  * `conid` - Contract identifier, or conid.\n  * `dlv` - Market value.\n  * `instrumentImbalance` - How far an instrument's actual allocation is from its model.\n  * `instrument` - Symbol of the security.\n  * `mv` - Market value of the model position.\n  * `position` - Number of shares held by the model.\n  * `target` - Target percentage of an instrument held within a model.\n",
        ),
        'sortDirection?': type("'ASC' | 'DESC'").describe(
          'Direction to sort the request by.\n * `ASC` - Sort from greatest to smallest.\n * `DESC` - Sort from smallest to greatest.\n',
        ),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Maximum number of positions to return.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/rebalance/to-existing-targets',
    sValidator(
      'json',
      type({
        reqID: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Request identifier to uniquely track a request.'),
        model: type('string').describe('Name of the model to rebalance.'),
        'subscriptionKey?': type('string').describe(
          'Subscription key returned by a prior polling response. Send an empty string on the initial request; supply the returned key on follow-up poll requests.\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/rebalance/to-new-targets',
    sValidator(
      'json',
      type({
        reqID: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Request identifier to uniquely track a request.'),
        model: type('string').describe('Name of the model to rebalance.'),
        positionTargets: type(
          type({
            'conid?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Contract identifier for the instrument to target.'),
            'target?': type('number').describe(
              'Target allocation for the instrument, expressed as a fraction of the model (e.g. `0.3` = 30%).',
            ),
            'locked?': type('boolean').describe(
              'Whether the target is locked and should not be adjusted by the rebalancer.',
            ),
          }),
        )
          .array()
          .describe('Full replacement list of position targets for the model.'),
        cashTargets: type(
          type({
            'ccy?': type('string').describe('Currency code of the cash target (ISO 4217).'),
            'target?': type('number').describe(
              'Target allocation for the currency, expressed as a fraction of the model.',
            ),
            'locked?': type('boolean').describe(
              'Whether the cash target is locked and should not be adjusted by the rebalancer.',
            ),
          }),
        )
          .array()
          .describe('Full replacement list of currency cash targets for the model.'),
        'subscriptionKey?': type('string').describe(
          'Subscription key returned by a prior polling response. Send an empty string on the initial request; supply the returned key on follow-up poll requests.\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/rebalance/to-specific-targets',
    sValidator(
      'json',
      type({
        reqID: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Request identifier to uniquely track a request.'),
        model: type('string').describe('Name of the model to rebalance.'),
        positionTargets: type(
          type({
            'conid?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Contract identifier for the instrument to target.'),
            'target?': type('number').describe(
              'Target allocation for the instrument, expressed as a fraction of the model.',
            ),
            'locked?': type('boolean').describe(
              'Whether the target is locked and should not be adjusted by the rebalancer.',
            ),
          }),
        )
          .array()
          .describe(
            'Position targets to override for the model. Only these instruments are adjusted; the rest of the model is preserved.',
          ),
        'subscriptionKey?': type('string').describe(
          'Subscription key. Send an empty string on the initial request.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/save',
    sValidator(
      'json',
      type({
        cashTargets: type(
          type({
            'ccy?': type('string').describe('Currency code to hold positions.'),
            'target?': type('number').describe(
              'Percentage of model to distribute to the given currency.',
            ),
          }),
        )
          .array()
          .describe('Array target cash objects'),
        desc: type('string').describe(
          'Personal description of model to read in IBKR GUI elements.',
        ),
        isStatic: type('boolean').describe(
          'Determine if investing and rebalancing should be handled statically or dynamically.\n * `true` - Static models will always use the original targets.\n * `false` - Dynamic models will adjust allocation in response to market movements.\n',
        ),
        model: type('string').describe('Name of your model.'),
        positionTargets: type(
          type({
            'conid?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Contract identifier, conid, to designate which security to hold.'),
            'target?': type('number').describe(
              'Percentage of model to distribute to the given currency.',
            ),
          }),
        )
          .array()
          .describe('List containing all contracts to hold in the model.'),
        reqID: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Request identifier to uniquely track a request.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/submit-transfers',
    sValidator(
      'json',
      type({
        'reqID?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Request identifier to uniquely track a request.'),
        'fpOrderId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Order identifier to monitor the order transmissions. Will be set to a valid id if and only if any transfers are present in the response. Otherwise, -1 is returned.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/summary',
    sValidator(
      'json',
      type({
        'reqID?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Request identifier to uniquely track a request.'),
        'model?': type('string').describe('Name of your model.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/tws-invest-divest',
    sValidator(
      'json',
      type({
        reqID: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Request identifier to uniquely track a request.'),
        'account?': type('string').describe(
          'Single U-account identifier submitting the invest/divest instructions. Mutually exclusive with `accountList` and `group`.\n',
        ),
        'accountList?': type('string[]').describe(
          'Explicit list of U-account identifiers to invest/divest. Each `amtToInvest` value in `modelList` is divided equally across the listed accounts. Mutually exclusive with `account` and `group`.\n',
        ),
        'group?': type('string').describe(
          'Name of an FA pre-trade allocation group whose member accounts should receive the invest/divest instructions. Use `"All"` to target every account under the advisor. When supplied, each `amtToInvest` value in `modelList` is divided equally across the resolved group members. Mutually exclusive with `account` and `accountList`.\n',
        ),
        modelList: type(
          type({
            'investCurrency?': type('string').describe(
              'Currency (ISO 4217) of the invest/divest amount.',
            ),
            'amtToInvest?': type('number').describe(
              'Amount of cash to invest into the model. Use a negative value to divest.',
            ),
            'model?': type('string').describe(
              'Destination model for the invest/divest instruction.',
            ),
          }),
        )
          .array()
          .describe('List of invest/divest instructions, one per model destination.'),
        'subscriptionKey?': type('string').describe(
          'Subscription key. Send an empty string on the initial request.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fyi/deliveryoptions/device',
    sValidator('json', FyiEnableDeviceOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fyi/settings/:typecode',
    sValidator('param', type({ typecode: TypecodesSchema })),
    sValidator(
      'json',
      type({
        'enabled?': type('boolean').describe('the notification should be enabled or disabled.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/account',
    sValidator(
      'json',
      type({
        'acctId?': type('string').describe(
          'Identifier for the unique account to retrieve information from.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/api/iserver/account/allocation/group', (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/api/iserver/account/allocation/group',
    sValidator(
      'json',
      type({
        name: type('string').describe(
          'Name used to refer to your allocation group. If prev_name is specified, this will become the new name of the group.',
        ),
        'prev_name?': type('string').describe(
          'Can be used to rename a group. Using this field will recognize the previous name, while the "name" filed will mark the updated name.',
        ),
        accounts: type(
          type({
            name: type('string').describe('The accountId of a given sub-account.'),
            'amount?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The total distribution value for each sub-account for user-defined allocation methods.',
              ),
          }),
        )
          .array()
          .describe(
            'An array of accounts that should be held in the allocation group and, if using a User-specified allocaiton method, the value correlated to the allocation.',
          ),
        default_method: AllocationMethodSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/account/allocation/group',
    sValidator(
      'json',
      type({
        name: type('string').describe(
          'Name used to refer to your allocation group. If prev_name is specified, this will become the new name of the group.',
        ),
        accounts: type(
          type({
            name: type('string').describe('The accountId of a given sub-account.'),
            'amount?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The total distribution value for each sub-account for user-defined allocation methods.',
              ),
          }),
        )
          .array()
          .describe(
            'An array of accounts that should be held in the allocation group and, if using a User-specified allocaiton method, the value correlated to the allocation.',
          ),
        default_method: AllocationMethodSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/account/allocation/group/delete',
    sValidator(
      'json',
      type({ name: type('string').describe('Name of an existing allocation group.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/account/allocation/group/single',
    sValidator(
      'json',
      type({ name: type('string').describe('Name of an existing allocation group.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/api/iserver/account/allocation/presets', (c) => { throw new Error('Not implemented') })
  .post('/v1/api/iserver/account/allocation/presets', sValidator('json', PresetsSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/api/iserver/account/:accountId/alert',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('json', AlertCreationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/account/:accountId/alert/activate',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('json', AlertActivationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/account/:accountId/order/:orderId',
    sValidator('param', type({ accountId: 'string', orderId: 'string' })),
    sValidator('json', SingleOrderSubmissionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/api/iserver/account/:accountId/order/:orderId',
    sValidator('param', type({ accountId: 'string', orderId: 'string' })),
    sValidator(
      'query',
      type({
        'extOperator?': 'string',
        'manualIndicator?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'manualCancelTime?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/account/:accountId/orders',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('json', OrdersSubmissionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/account/:accountId/orders/whatif',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('json', OrdersSubmissionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/account/:modelCode/orders',
    sValidator('param', type({ modelCode: 'string' })),
    sValidator(
      'json',
      type({
        orders: type(
          type({
            'acctId?': type('string').describe(
              'Sub-account identifier the order applies to under the model.',
            ),
            'conid?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Contract identifier for the instrument to trade.'),
            'conidex?': type('string').describe(
              'Combined contract identifier and routing destination in the form `<conid>@<exchange>`. Optional; if omitted, IBKR default routing is used.\n',
            ),
            'secType?': type('string').describe(
              'Security type (e.g. `STK`, `OPT`, `FUT`, `CASH`).',
            ),
            'cOID?': type('string').describe(
              'Client order identifier. Must be unique per order and can be used to correlate submissions with downstream events.\n',
            ),
            'parentId?': type('string').describe(
              '`cOID` of the parent order when submitting child orders in a bracket or OCA group.\n',
            ),
            'orderType?': type(
              "'MKT' | 'LMT' | 'STP' | 'STOP_LIMIT' | 'MIDPRICE' | 'TRAIL' | 'TRAILLMT'",
            ).describe('Order type.'),
            'listingExchange?': type('string').describe(
              'Preferred listing exchange for the instrument.',
            ),
            'isSingleGroup?': type('boolean').describe(
              'True to submit the order set as a single OCA group.',
            ),
            'outsideRTH?': type('boolean').describe(
              'True to allow the order to execute outside regular trading hours.',
            ),
            'price?': type('number').describe(
              'Limit price. Required for `LMT` and `STOP_LIMIT` order types.',
            ),
            'auxPrice?': type('number').describe(
              'Stop or trailing price. Required for `STP`, `STOP_LIMIT`, and trailing order types.',
            ),
            'side?': type("'BUY' | 'SELL'").describe('Order side.'),
            'ticker?': type('string').describe('Instrument ticker symbol.'),
            'tif?': type("'DAY' | 'IOC' | 'GTC' | 'OPG' | 'PAX' | 'ERL' | 'EPD'").describe(
              'Time in force for the order.',
            ),
            'trailingAmt?': type('number').describe(
              'Trailing amount for `TRAIL` / `TRAILLMT` order types.',
            ),
            'trailingType?': type("'amt' | '%'").describe('Trailing amount type.'),
            'referrer?': type('string').describe(
              'Optional referrer identifier used for internal tracking.',
            ),
            'quantity?': type('number').describe(
              'Share quantity to trade. Mutually exclusive with `cashQty`.',
            ),
            'cashQty?': type('number').describe(
              'Cash-denominated quantity to trade. Mutually exclusive with `quantity`.',
            ),
            'fxQty?': type('number').describe('FX quantity for currency conversion orders.'),
            'useAdaptive?': type('boolean').describe(
              'True to route the order using the IB Adaptive algorithm.',
            ),
            'isCcyConv?': type('boolean').describe(
              'True if the order is a currency conversion order.',
            ),
            'allocationMethod?': type('string').describe(
              "FA allocation method used to distribute the order across the model's sub-accounts (e.g. `AvailableEquity`, `NetLiq`, `EqualQuantity`, `PctChange`).\n",
            ),
            'strategy?': type('string').describe('Optional algorithmic execution strategy name.'),
            'strategyParameters?': type({}).describe(
              'Parameters passed to the selected algorithmic strategy.',
            ),
          }),
        )
          .array()
          .describe('Collection of order instructions to submit against the model portfolio.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/auth/ssodh/init',
    sValidator('json', BrokerageSessionInitRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/api/iserver/auth/status', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/api/iserver/contract/rules',
    sValidator(
      'json',
      type({
        conid: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Contract identifier for the interested contract.'),
        'isBuy?': type('boolean').describe(
          'Side of the market rules apply too. Set to true for Buy Orders, set to false for Sell orders.',
        ),
        'modifyOrder?': type('boolean').describe(
          'Used to find trading rules related to an existing order.',
        ),
        'orderId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Specify the order identifier used for tracking a given order.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/dynaccount',
    sValidator(
      'json',
      type({
        acctId: type('string').describe('The account ID that should be set for future requests.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/marketdata/unsubscribe',
    sValidator(
      'json',
      type({
        'conid?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The IB contract ID of the instrument whose market data feed is to be unsubscribed.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/notification',
    sValidator(
      'json',
      type({
        'orderId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'IB-assigned order identifier obtained from the ntf websocket message that delivered the server prompt.',
          ),
        'reqId?': type('string').describe(
          'IB-assigned request identifier obtained from the ntf websocket message that delivered the server prompt.',
        ),
        'text?': type('string').describe(
          'The selected value from the "options" array delivered in the server prompt ntf websocket message.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/questions/suppress',
    sValidator(
      'json',
      type({
        'messageIds?': type(
          type
            .enumerated(
              'o163',
              'o354',
              'o382',
              'o383',
              'o403',
              'o451',
              'o2136',
              'o2137',
              'o2165',
              'o10082',
              'o10138',
              'o10151',
              'o10152',
              'o10153',
              'o10164',
              'o10223',
              'o10288',
              'o10331',
              'o10332',
              'o10333',
              'o10334',
              'o10335',
              'o10336',
              'p6',
              'p12',
            )
            .describe(
              'A warning message to be pre-approved.\n  * `o163` - The following order exceeds the price percentage limit\n  * `o354` - """You are submitting an order without market data. We strongly recommend against this as it may result in erroneous and unexpected trades. Are you sure you want to submit this order?"""\n  * `o382` - The following value exceeds the tick size limit\n  * `o383` - """The following order \\""BUY 650 AAPL NASDAQ.NMS\\"" size exceeds the Size Limit of 500.\\nAre you sure you want to submit this order?"""\n  * `o403` - """This order will most likely trigger and fill immediately.\\nAre you sure you want to submit this order?"""\n  * `o451` - """The following order \\""BUY 650 AAPL NASDAQ.NMS\\"" value estimate of 124,995.00 USD exceeds \\nthe Total Value Limit of 100,000 USD.\\nAre you sure you want to submit this order?"""\n  * `o2136` - Mixed allocation order warning\n  * `o2137` - Cross side order warning\n  * `o2165` - Warns that instrument does not support trading in fractions outside regular trading hours\n  * `o10082` - Called Bond warning\n  * `o10138` - The following order size modification exceeds the size modification limit.\n  * `o10151` - Warns about risks with Market Orders\n  * `o10152` - Warns about risks associated with stop orders once they become active\n  * `o10153` - <h4>Confirm Mandatory Cap Price</h4>To avoid trading at a price that is not consistent with a fair and orderly market, IB may set a cap (for a buy order) or sell order). THIS MAY CAUSE AN ORDER THAT WOULD OTHERWISE BE MARKETABLE TO NOT BE TRADED.\n  * `o10164` - """Traders are responsible for understanding cash quantity details, which are provided on a best efforts basis only."""\n  * `o10223` - """<h4>Cash Quantity Order Confirmation</h4>Orders that express size using a monetary value (cash quantity) are provided on a non-guaranteed basis. The system simulates the order by cancelling it once the specified amount is spent (for buy orders) or collected (for sell orders). In addition to the monetary value, the order uses a maximum size that is calculated using the Cash Quantity Estimate Factor, which you can modify in Presets."""\n  * `o10288` - Warns about risks associated with market orders for Crypto\n  * `o10331` - """You are about to submit a stop order. Please be aware of the various stop order types available and the risks associated with each one.\\nAre you sure you want to submit this order?"""\n  * `o10332` - OSL Digital Securities LTD Crypto Order Warning\n  * `o10333` - Option Exercise at the Money warning\n  * `o10334` - Warns that order will be placed into current omnibus account instead of currently selected global account.\n  * `o10335` - Serves internal Rapid Entry window.\n  * `o10336` - This security has limited liquidity. If you choose to trade this security, there is a heightened risk that you may not be able to close your position at the time you wish, at a price you wish, and/or without incurring a loss. Confirm that you understand the risks of trading illiquid securities.\n  * `Are you sure you want to submit this order?\n  * `p6` - This order will be distributed over multiple accounts. We strongly suggest you familiarize yourself with our allocation facilities before submitting orders.\n  * `p12` - "If your order is not immediately executable, our systems may, depending on market conditions, reject your order if its limit price is more than the allowed amount away from the reference price at that time. If this happens, you will not receive a fill. This is a control designed to ensure that we comply with our regulatory obligations to avoid submitting disruptive orders to the marketplace.\\\\nUse the Price Management Algo?"\n',
            ),
        )
          .array()
          .describe('Array of order reply messageId identifier strings to be suppressed.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/api/iserver/questions/suppress/reset', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/api/iserver/reply/:replyId',
    sValidator('param', type({ replyId: 'string' })),
    sValidator(
      'json',
      type({
        'confirmed?': type('boolean').describe(
          'Value of true answers the question in the affirmative and proceeds with order submission.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/scanner/run',
    sValidator('json', IserverScannerRunRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/secdef/search',
    sValidator(
      'query',
      type({
        'symbol?': type('string').describe(
          'The ticker symbol, bond issuer type, or company name of the equity you are looking to trade.',
        ),
        'secType?': "'STK' | 'IND' | 'BOND'",
        'name?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            "Denotes if the symbol value is the ticker symbol or part of the company's name.",
          ),
        'more?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'fund?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('fund search'),
        'fundFamilyConidEx?': 'string',
        'pattern?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('pattern search'),
        'referrer?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/secdef/search',
    sValidator(
      'json',
      type({
        symbol: type('string').describe(
          'The ticker symbol, bond issuer type, or company name of the equity you are looking to trade.',
        ),
        'secType?': type("'STK' | 'IND' | 'BOND'").describe(
          'Available underlying security types:\n  * `STK` - Represents an underlying as a Stock security type.\n  * `IND` - Represents an underlying as an Index security type.\n  * `BOND` - Represents an underlying as a Bond security type.\n',
        ),
        'name?': type('boolean').describe(
          "Denotes if the symbol value is the ticker symbol or part of the company's name.",
        ),
        'more?': 'boolean',
        'fund?': type('boolean').describe('fund search'),
        'fundFamilyConidEx?': 'string',
        'pattern?': type('boolean').describe('pattern search'),
        'referrer?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/api/iserver/watchlist', sValidator('query', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/api/iserver/watchlist',
    sValidator(
      'json',
      type({
        id: type('string').describe(
          'Must be a number, digits 0-9 only. Must be unique relative to other watchlist IDs.',
        ),
        name: type('string').describe(
          'Arbitrary human-readable name to be displayed in TWS and Client Portal.',
        ),
        rows: type(type({ 'C?': type('string').describe('Conid as string.') }))
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Array of JSON objects corresponding to watchlist rows, one per instruments.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/api/iserver/watchlist', sValidator('query', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/v1/api/logout', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/api/oauth/access_token',
    sValidator('header', type({ 'authorization?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/oauth/live_session_token',
    sValidator('header', type({ 'authorization?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/oauth/request_token',
    sValidator('header', type({ 'authorization?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/pa/allocation',
    sValidator(
      'json',
      type({
        acctIds: type(
          type('string').describe('Include each account ID as a string to receive data for.'),
        ).array(),
        type: type(
          "'FINANCIAL_INSTRUMENT' | 'ASSET_CLASS' | 'SECTOR' | 'REGION' | 'COUNTRY' | 'ALL'",
        ).describe(
          'The allocation category type. One of FINANCIAL_INSTRUMENT, ASSET_CLASS, SECTOR, REGION, COUNTRY, or ALL. Case insensitive. When ALL is specified, the response includes allocations for every category type.\n',
        ),
        'currency?': type('string').describe(
          'Three character currency code. The base currency to use for the NAV calculation in the response.\n',
        ),
        'date?': type('string').describe(
          'Optional. Formatted as yyyymmdd. If specified, should be prior to the current day. If not specified, request will be for the current day. If the request is for current day and current day data is not available, then the response will be for the previous business day.\n',
        ),
        'model?': type('string').describe(
          'Optional. Model portfolio name to use for the allocation calculation.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/pa/allperiods',
    sValidator(
      'query',
      type({
        'param?': type('string').describe(
          'only one account. If defined, accounts passed in request body ignored',
        ),
      }),
    ),
    sValidator(
      'json',
      type({
        'acctIds?': type('string[]').describe(
          'An array of strings containing each account identifier to retrieve performance details for.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/pa/performance',
    sValidator(
      'json',
      type({
        'acctIds?': type('unknown[]').describe(
          'An array of strings containing each account identifier to retrieve performance details for.',
        ),
        'period?': type("'1D' | '7D' | 'MTD' | '1M' | '3M' | '6M' | '12M' | 'YTD'").describe(
          'Specify the period for which the account should be analyzed. Available period lengths:\n  * `1D` - The last 24 hours.\n  * `7D` - The last 7 full days.\n  * `MTD` - Performance since the 1st of the month.\n  * `1M` - A full calendar month from the last full trade day.\n  * `3M` - 3 full calendar months from the last full trade day.\n  * `6M` - 6 full calendar months from the last full trade day.\n  * `12M` - 12 full calendar month from the last full trade day.\n  * `YTD` - Performance since January 1st.\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/pa/transactions',
    sValidator(
      'json',
      type({
        'acctIds?': type(
          type('string').describe('Include each account ID as a string to receive data for.'),
        ).array(),
        'conids?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'Include contract ID to receive data for.  Conids may be passed as integers or strings. Only supports one contract id at a time.\n',
            ),
        ).array(),
        'currency?': type('string').describe('Define the currency to display price amounts with.'),
        'days?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Specify the number of days to receive transaction data for.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/portfolio/:accountId/positions/invalidate',
    sValidator(
      'param',
      type({
        accountId: type('string').describe(
          'Account ID whose cached portfolio positions will be discarded.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/api/tickle', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/api/acesws/:accountId/signatures-and-owners',
    sValidator(
      'param',
      type({
        accountId: type('string').describe('The account identifier to receive information for'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/contract/trading-schedule',
    sValidator(
      'query',
      type({
        conid: type('string').describe(
          'Provide the contract identifier to retrieve the trading schedule for.',
        ),
        'exchange?': type('string').describe(
          'Accepts the exchange to retrieve data from. Primary exchange is assumed by default.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/api/forecast/category/tree', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/api/forecast/contract/details',
    sValidator(
      'query',
      type({
        conid: type('string').describe(
          'Provide the contract identifier to retrieve the information for.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/forecast/contract/market',
    sValidator(
      'query',
      type({
        underlyingConid: type('string').describe('Underlying event index contract identifier.'),
        'exchange?': type('string').describe('Exchange to filter contract by.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/forecast/contract/rules',
    sValidator(
      'query',
      type({
        conid: type('string').describe('Provide the contract identifier to retrieve rules for.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/forecast/contract/schedules',
    sValidator(
      'query',
      type({
        conid: type('string').describe(
          'Provide the contract identifier to retrieve the trading schedule for.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/api/fyi/deliveryoptions', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/api/fyi/disclaimer/:typecode',
    sValidator('param', type({ typecode: TypecodesSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/api/fyi/disclaimer/:typecode',
    sValidator('param', type({ typecode: TypecodesSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/fyi/notifications',
    sValidator(
      'query',
      type({
        max: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the maximum number of notifications to receive. Can request a maximum of 10 notifications.\n',
          ),
        'include?': type('unknown').describe(
          'Include only the specified typecode notifications in the request.',
        ),
        'exclude?': type('unknown').describe(
          'Include all subscribed notifications except the typecodes passed here.',
        ),
        'id?': type('unknown').describe(
          'if more required, notifcationId of last notification should be used to define next batch border',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/api/fyi/settings', (c) => { throw new Error('Not implemented') })
  .get('/v1/api/fyi/unreadnumber', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/api/iserver/account/alert/:alertId',
    sValidator(
      'param',
      type({
        alertId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('alert identifier, internally referenced as order id'),
      }),
    ),
    sValidator('query', type({ type: type("'Q'").describe('queryType') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/api/iserver/account/allocation/accounts', (c) => { throw new Error('Not implemented') })
  .get('/v1/api/iserver/account/allocation/models', (c) => { throw new Error('Not implemented') })
  .get('/v1/api/iserver/account/mta', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/api/iserver/account/order/status/:orderId',
    sValidator(
      'param',
      type({
        orderId: type('string').describe('The IB-assigned order ID of the desired order ticket.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/account/orders',
    sValidator(
      'query',
      type({
        'filters?':
          "'inactive' | 'pending_submit' | 'pre_submitted' | 'submitted' | 'filled' | 'pending_cancel' | 'cancelled' | 'warn_state' | 'sort_by_time'",
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/api/iserver/account/pnl/partitioned', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/api/iserver/account/search/:searchPattern',
    sValidator(
      'param',
      type({
        searchPattern: type('string').describe(
          'The pattern used to describe credentials to search for. Including part of part of an account ID will return the full value.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/account/trades',
    sValidator(
      'query',
      type({
        'days?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/account/:accountId/alerts',
    sValidator(
      'param',
      type({
        accountId: type('string').describe(
          'Identifier for the unique account to retrieve information from.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/account/:accountId/summary',
    sValidator(
      'param',
      type({
        accountId: type('string').describe(
          'Pass the account identifier to receive information for.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/account/:accountId/summary/available_funds',
    sValidator(
      'param',
      type({
        accountId: type('string').describe(
          'Pass the account identifier to receive information for.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/account/:accountId/summary/balances',
    sValidator(
      'param',
      type({
        accountId: type('string').describe(
          'Pass the account identifier to receive information for.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/account/:accountId/summary/margins',
    sValidator(
      'param',
      type({
        accountId: type('string').describe(
          'Pass the account identifier to receive information for.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/account/:accountId/summary/market_value',
    sValidator(
      'param',
      type({
        accountId: type('string').describe(
          'Pass the account identifier to receive information for.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/api/iserver/accounts', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/api/iserver/contract/:conid/algos',
    sValidator(
      'param',
      type({
        conid: type('string').describe(
          'Contract identifier for the requested contract of interest.',
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'algos?': type("'Adaptive' | 'Vwap'").describe(
          'List of algo ids delimited by ";" to filter by. Max of 8 algos ids can be specified. Case sensitive to algo id.\n',
        ),
        'addDescription?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .to('0n | 1n')
          .describe(
            'Whether or not to add algo descriptions to response. Set to 1 for yes, 0 for no.',
          ),
        'addParams?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .to('0n | 1n')
          .describe('Whether or not to show algo parameters. Set to 1 for yes, 0 for no.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/contract/:conid/info',
    sValidator(
      'param',
      type({
        conid: type('string').describe(
          'Contract identifier for the requested contract of interest.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/contract/:conid/info-and-rules',
    sValidator(
      'param',
      type({
        conid: type('string').describe(
          'Contract identifier for the requested contract of interest.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/currency/pairs',
    sValidator(
      'query',
      type({
        currency: type('string').describe(
          'Specify the target currency you would like to receive official pairs of.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/exchangerate',
    sValidator(
      'query',
      type({
        target: type('string').describe('Specify the quote currency to request data for.'),
        source: type('string').describe('Specify the base currency to request data for.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/marketdata/history',
    sValidator(
      'query',
      type({
        conid: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        period: 'string',
        bar: 'string',
        'exchange?': 'string',
        'outsideRth?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'startTime?': UtcDateTimeSchema,
        'direction?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .to('-1n | 1n'),
        'source?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/marketdata/snapshot',
    sValidator(
      'query',
      type({
        conids: type('string').describe(
          'Contract identifiers for the contracts of interest. May provide a comma-separated series of contract identifiers. A maximum of 100 conids may be specified at one time.\n',
        ),
        'fields?': MdFieldsSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/api/iserver/marketdata/unsubscribeall', (c) => { throw new Error('Not implemented') })
  .get('/v1/api/iserver/scanner/params', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/api/iserver/secdef/bond-filters',
    sValidator(
      'query',
      type({
        symbol: type('string').describe('This should always be set to "BOND"'),
        issuerId: type('string').describe(
          'Specifies the issuerId of the bond issuer type. IssuerId can be retrieved from the /iserver/secdef/search endpoint searching for a genric bond symbol and using the BOND secType.\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/secdef/info',
    sValidator(
      'query',
      type({
        'conid?': type('string').describe(
          'Contract identifier of the underlying. May also pass the final derivative conid directly.',
        ),
        'sectype?': type('unknown').describe(
          'Security type of the requested contract of interest.',
        ),
        'month?': type('unknown').describe('Expiration month for the given derivative.'),
        'exchange?': type('unknown').describe(
          'Designate the exchange you wish to receive information for in relation to the contract.',
        ),
        'strike?': type('unknown').describe(
          'Set the strike price for the requested contract details',
        ),
        'right?': type("'C' | 'P'").describe(
          'Set the right for the given contract. * `C` - for Call options. * `P` - for Put options.\n',
        ),
        'issuerId?': type('string').describe('Set the issuerId for the given bond issuer type.'),
        'filters?': type('unknown').describe(
          'comma separted list of additional filters. Applicable when SecTyp is BOND',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/secdef/strikes',
    sValidator(
      'query',
      type({
        conid: type('string').describe(
          'Contract identifier of the underlying. May also pass the final derivative conid directly.',
        ),
        sectype: type("'OPT' | 'FOP' | 'WAR'").describe(
          'Security type of the requested contract of interest. Valid asset classes are:\n * `FOP` - Futures Option\n * `OPT` - Option\n * `WAR` - Warrant\n',
        ),
        month: type('string').describe(
          'Expiration month for the given derivative. Expiration months can be retrieved from /iserver/secdef/search under an {object}/sections/{object}/months\n',
        ),
        'exchange?': type('string').describe(
          'Exchange from which derivatives should be retrieved from. This field is mandatory when requesting Futures Options strikes.\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/watchlists',
    sValidator('query', type({ 'SC?': "'USER_WATCHLIST'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/api/portfolio/accounts', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/api/portfolio/positions/:conid',
    sValidator(
      'param',
      type({
        conid: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Conid of the instrument for which positions are requested.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/api/portfolio/subaccounts', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/api/portfolio/subaccounts2',
    sValidator('param', type({ accountId: type('string').describe('accountId') })),
    sValidator(
      'query',
      type({
        'nocache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Set if request should be made without caching.'),
        'page?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe(
            'Page number of sub-accounts to return. Indexed from 0. Sub-accounts returned per page depends on pageSize.',
          ),
        'pageSize?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000'))
          .describe('Number of accounts to return per page.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/portfolio/:accountId/allocation',
    sValidator(
      'param',
      type({ accountId: type('string').describe('Account ID whose allocations are requested.') }),
    ),
    sValidator(
      'query',
      type({
        'model?': type('string').describe(
          'Model code to be used with the request. Use syntax model=MP.{modelCode} to query allocations within a specific model portfolio.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/portfolio/:accountId/combo/positions',
    sValidator(
      'query',
      type({
        'nocache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Set if request should be made without caching.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/portfolio/:accountId/ledger',
    sValidator(
      'param',
      type({ accountId: type('string').describe('Account ID whose ledger data is requested.') }),
    ),
    sValidator(
      'query',
      type({
        'model?': type('string').describe(
          'Model code to be used with the request. Use syntax model=MP.{modelCode} to query ledger data within a specific model portfolio.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/portfolio/:accountId/meta',
    sValidator(
      'param',
      type({ accountId: type('string').describe('Account ID whose attributes are requested.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/portfolio/:accountId/position/:conid',
    sValidator(
      'param',
      type({
        accountId: type('string').describe(
          'Account ID whose position in the given instrument is requested.',
        ),
        conid: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Conid of the instrument whose position in the account is requested.'),
      }),
    ),
    sValidator(
      'query',
      type({
        'model?': type('string').describe(
          'Model code to be used with the request. Use syntax model=MP.{modelCode} to query positions within a specific model portfolio.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/portfolio/:accountId/positions/:pageId',
    sValidator(
      'param',
      type({
        accountId: type('string').describe('Account ID whose positions are requested.'),
        pageId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Paginates positions response. Indexed from 0. Max 100 positions returned per page. Defaulted to 0.',
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'model?': type('string').describe(
          'Model code to be used with the request. Use syntax model=MP.{modelCode} to query positions within a specific model portfolio.',
        ),
        'sort?': type('unknown').describe(
          'sorting of result positions by specified field. Defaulted to "name" field.',
        ),
        'direction?': type('unknown').describe(
          'Sorting direction. Possible values "a" - ascending, "d" - descending. Defaulted to "a"',
        ),
        'waitForSecDef?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Forcing to wait for all security definition to be received. If false, position may not have secDef portion',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/portfolio/:accountId/summary',
    sValidator('param', type({ accountId: type('string').describe('accountId') })),
    sValidator(
      'query',
      type({
        'model?': type('string').describe(
          'Model code to be used with the request. Use syntax model=MP.{modelCode} to query summary data within a specific model portfolio.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/portfolio2/:accountId/positions',
    sValidator('param', type({ accountId: type('string').describe('accountId') })),
    sValidator(
      'query',
      type({
        'model?': type('string').describe(
          'Model code to be used with the request. Use syntax model=MP.{modelCode} to query positions within a specific model portfolio.',
        ),
        'direction?': type("'a' | 'd'").describe(
          'The chronologic order of orders to sort by.\n  * `a` - Display in ascending order.\n  * `d` - Display in descending order.\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/api/sso/validate', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/api/trsrv/all-conids',
    sValidator(
      'query',
      type({
        exchange: type('string').describe(
          'Exchange from which derivatives should be retrieved from.',
        ),
        'assetClass?': type('unknown').describe('asset class'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/trsrv/futures',
    sValidator(
      'query',
      type({
        symbols: type('string').describe(
          'Indicate the symbol(s) of the underlier you are trying to retrieve futures on. Accepts comma delimited string of symbols.',
        ),
        'exchange?': type('string').describe('Primary listing exchange for the Future.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/trsrv/secdef',
    sValidator(
      'query',
      type({ conids: type('string').describe('A comma separated series of contract IDs.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/trsrv/secdef/schedule',
    sValidator(
      'query',
      type({
        assetClass: type(
          "'STK' | 'OPT' | 'FUT' | 'CFD' | 'WAR' | 'SWP' | 'FND' | 'BND' | 'ICS'",
        ).describe(
          'Specify the security type of the given contract. Valid asset classes are:\n * `STK` - Stock\n * `OPT` - Option\n * `FUT` - Future\n * `CFD` - Contract for Difference\n * `WAR` - Warrant\n * `SWP` - Forex\n * `FND` - Mutual Fund\n * `BND` - Bond\n * `ICS` - Inter-Commodity Spread\n',
        ),
        symbol: type('string').describe('Specify the symbol for your contract.'),
        'exchange?': type('string').describe('Specify the primary exchange of your contract.'),
        'exchangeFilter?': type('string').describe(
          'Specify all exchanges you want to retrieve data from.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/trsrv/stocks',
    sValidator(
      'query',
      type({
        symbols: type('string').describe(
          'Comma-separated list of stock symbols. Symbols must contain only capitalized letters.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/ws',
    sValidator('query', type({ 'bearer_token?': 'string', 'oauth_token?': 'string' })),
    sValidator('header', type({ connection: "'Upgrade'", upgrade: "'websocket'" })),
    sValidator('cookie', type({ api: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/api/fyi/deliveryoptions/email',
    sValidator(
      'query',
      type({
        enabled: type('unknown').describe(
          'Enable or disable your email. Value format: true: Enable; false: Disable\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/api/fyi/notifications/:notificationId',
    sValidator(
      'param',
      type({
        notificationId: type('unknown').describe(
          'Code used to signify a specific notification to mark. Value received from /fyi/notifications',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/api/fyi/deliveryoptions/:deviceId',
    sValidator(
      'param',
      type({
        deviceId: type('unknown').describe(
          "Display the device identifier to delete from IB's saved list. Can be retrieved from /fyi/deliveryoptions.\n",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/api/iserver/account/:accountId/alert/:alertId',
    sValidator(
      'param',
      type({
        accountId: 'string',
        alertId: type('string').describe(
          'order_id returned from the original alert creation, or from the list of available alerts.',
        ),
      }),
    ),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
