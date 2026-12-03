import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        reqID: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Request identifier to uniquely track a request.'),
          v.metadata({ examples: [540608] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/api/fa/fa-preset/save', sValidator('json', ModelPresetsResponseSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/api/fa/is-full-master',
    sValidator(
      'json',
      v.object({
        reqID: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Request identifier to uniquely track a request.'),
          v.metadata({ examples: [398899] }),
        ),
        subscriptionKey: v.optional(
          v.pipe(
            v.string(),
            v.description('Subscription key. Send an empty string on the initial request.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/accounts-details',
    sValidator(
      'json',
      v.partial(
        v.object({
          calcPnls: v.pipe(v.boolean(), v.description('Determine if Profit and Loss values')),
          model: v.pipe(v.string(), v.description('Request model to pull account details from.')),
          reqID: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Request identifier to uniquely track a request.'),
            v.metadata({ examples: [540608] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/cash-analyzer',
    sValidator(
      'json',
      v.object({
        reqID: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Request identifier to uniquely track a request.'),
          v.metadata({ examples: [398899] }),
        ),
        subscriptionKey: v.optional(
          v.pipe(
            v.string(),
            v.description('Subscription key. Send an empty string on the initial request.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/invest-divest',
    sValidator(
      'json',
      v.partial(
        v.object({
          reqID: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Request identifier to uniquely track a request.'),
          ),
          model: v.pipe(v.string(), v.description('Define the model to invest accounts into.')),
          accountList: v.pipe(
            v.array(
              v.partial(
                v.object({
                  account: v.pipe(v.string(), v.description('Account identifier to invest.')),
                  amtToInvest: v.pipe(
                    v.number(),
                    v.description('Amount of cash to invest in the model from the account.'),
                  ),
                }),
              ),
            ),
            v.description('Collection of accounts to invest in a model.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/invest-divest-positions',
    sValidator(
      'json',
      v.partial(
        v.object({
          reqID: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Request identifier to uniquely track a request.'),
          ),
          model: v.pipe(v.string(), v.description('Define the model to retrieve accounts from.')),
          subscriptionStatus: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Describes if the model is in polling mode.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/list',
    sValidator(
      'json',
      v.object({
        reqID: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Request identifier to uniquely track a request.'),
          v.metadata({ examples: [540608] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/positions',
    sValidator(
      'json',
      v.partial(
        v.object({
          reqID: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Request identifier to uniquely track a request.'),
            v.metadata({ examples: [540609] }),
          ),
          model: v.pipe(
            v.string(),
            v.description('Name of your model.'),
            v.metadata({ examples: ['Sample-Model'] }),
          ),
          sortField: v.pipe(
            v.picklist([
              'actual',
              'actualRangeMax',
              'actualRangeMin',
              'ccy',
              'conid',
              'dlv',
              'instrumentImbalance',
              'instrument',
              'mismatchType',
              'mv',
              'position',
              'target',
            ]),
            v.description(
              "Field to sort the response by.\n  * `actual` - Current actual model allocation for the instrument.\n  * `actualRangeMax` - Maximum actual model allocation allowed for the instrument.\n  * `actualRangeMin` - Minimum actual model allocation allowed for the instrument.\n  * `ccy` - Currency of the instrument.\n  * `conid` - Contract identifier, or conid.\n  * `dlv` - Market value.\n  * `instrumentImbalance` - How far an instrument's actual allocation is from its model.\n  * `instrument` - Symbol of the security.\n  * `mv` - Market value of the model position.\n  * `position` - Number of shares held by the model.\n  * `target` - Target percentage of an instrument held within a model.\n",
            ),
          ),
          sortDirection: v.pipe(
            v.picklist(['ASC', 'DESC']),
            v.description(
              'Direction to sort the request by.\n * `ASC` - Sort from greatest to smallest.\n * `DESC` - Sort from smallest to greatest.\n',
            ),
          ),
          limit: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Maximum number of positions to return.'),
            v.metadata({ examples: [10] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/rebalance/to-existing-targets',
    sValidator(
      'json',
      v.object({
        reqID: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Request identifier to uniquely track a request.'),
          v.metadata({ examples: [398899] }),
        ),
        model: v.pipe(
          v.string(),
          v.description('Name of the model to rebalance.'),
          v.metadata({ examples: ['Sample-Model'] }),
        ),
        subscriptionKey: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Subscription key returned by a prior polling response. Send an empty string on the initial request; supply the returned key on follow-up poll requests.\n',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/rebalance/to-new-targets',
    sValidator(
      'json',
      v.object({
        reqID: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Request identifier to uniquely track a request.'),
          v.metadata({ examples: [398896] }),
        ),
        model: v.pipe(
          v.string(),
          v.description('Name of the model to rebalance.'),
          v.metadata({ examples: ['Sample-Model'] }),
        ),
        positionTargets: v.pipe(
          v.array(
            v.partial(
              v.object({
                conid: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description('Contract identifier for the instrument to target.'),
                  v.metadata({ examples: [1715006] }),
                ),
                target: v.pipe(
                  v.number(),
                  v.description(
                    'Target allocation for the instrument, expressed as a fraction of the model (e.g. `0.3` = 30%).',
                  ),
                  v.metadata({ examples: [0] }),
                ),
                locked: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the target is locked and should not be adjusted by the rebalancer.',
                  ),
                ),
              }),
            ),
          ),
          v.description('Full replacement list of position targets for the model.'),
        ),
        cashTargets: v.pipe(
          v.array(
            v.partial(
              v.object({
                ccy: v.pipe(
                  v.string(),
                  v.description('Currency code of the cash target (ISO 4217).'),
                  v.metadata({ examples: ['USD'] }),
                ),
                target: v.pipe(
                  v.number(),
                  v.description(
                    'Target allocation for the currency, expressed as a fraction of the model.',
                  ),
                  v.metadata({ examples: [0] }),
                ),
                locked: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the cash target is locked and should not be adjusted by the rebalancer.',
                  ),
                ),
              }),
            ),
          ),
          v.description('Full replacement list of currency cash targets for the model.'),
        ),
        subscriptionKey: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Subscription key returned by a prior polling response. Send an empty string on the initial request; supply the returned key on follow-up poll requests.\n',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/rebalance/to-specific-targets',
    sValidator(
      'json',
      v.object({
        reqID: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Request identifier to uniquely track a request.'),
          v.metadata({ examples: [398899] }),
        ),
        model: v.pipe(
          v.string(),
          v.description('Name of the model to rebalance.'),
          v.metadata({ examples: ['MODEL-API-DEMO'] }),
        ),
        positionTargets: v.pipe(
          v.array(
            v.partial(
              v.object({
                conid: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description('Contract identifier for the instrument to target.'),
                  v.metadata({ examples: [268084] }),
                ),
                target: v.pipe(
                  v.number(),
                  v.description(
                    'Target allocation for the instrument, expressed as a fraction of the model.',
                  ),
                  v.metadata({ examples: [0] }),
                ),
                locked: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the target is locked and should not be adjusted by the rebalancer.',
                  ),
                ),
              }),
            ),
          ),
          v.description(
            'Position targets to override for the model. Only these instruments are adjusted; the rest of the model is preserved.',
          ),
        ),
        subscriptionKey: v.optional(
          v.pipe(
            v.string(),
            v.description('Subscription key. Send an empty string on the initial request.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/save',
    sValidator(
      'json',
      v.object({
        cashTargets: v.pipe(
          v.array(
            v.partial(
              v.object({
                ccy: v.pipe(
                  v.string(),
                  v.description('Currency code to hold positions.'),
                  v.metadata({ examples: ['USD'] }),
                ),
                target: v.pipe(
                  v.number(),
                  v.description('Percentage of model to distribute to the given currency.'),
                  v.metadata({ examples: [0] }),
                ),
              }),
            ),
          ),
          v.description('Array target cash objects'),
        ),
        desc: v.pipe(
          v.string(),
          v.description('Personal description of model to read in IBKR GUI elements.'),
        ),
        isStatic: v.pipe(
          v.boolean(),
          v.description(
            'Determine if investing and rebalancing should be handled statically or dynamically.\n * `true` - Static models will always use the original targets.\n * `false` - Dynamic models will adjust allocation in response to market movements.\n',
          ),
        ),
        model: v.pipe(
          v.string(),
          v.description('Name of your model.'),
          v.metadata({ examples: ['Sample-Model'] }),
        ),
        positionTargets: v.pipe(
          v.array(
            v.partial(
              v.object({
                conid: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description('Contract identifier, conid, to designate which security to hold.'),
                  v.metadata({ examples: [265598] }),
                ),
                target: v.pipe(
                  v.number(),
                  v.description('Percentage of model to distribute to the given currency.'),
                  v.metadata({ examples: [0] }),
                ),
              }),
            ),
          ),
          v.description('List containing all contracts to hold in the model.'),
        ),
        reqID: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Request identifier to uniquely track a request.'),
          v.metadata({ examples: [540607] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/submit-transfers',
    sValidator(
      'json',
      v.partial(
        v.object({
          reqID: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Request identifier to uniquely track a request.'),
          ),
          fpOrderId: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Order identifier to monitor the order transmissions. Will be set to a valid id if and only if any transfers are present in the response. Otherwise, -1 is returned.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/summary',
    sValidator(
      'json',
      v.partial(
        v.object({
          reqID: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Request identifier to uniquely track a request.'),
            v.metadata({ examples: [540609] }),
          ),
          model: v.pipe(
            v.string(),
            v.description('Name of your model.'),
            v.metadata({ examples: ['Sample-Model'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/tws-invest-divest',
    sValidator(
      'json',
      v.object({
        reqID: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Request identifier to uniquely track a request.'),
          v.metadata({ examples: [398889] }),
        ),
        account: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Single U-account identifier submitting the invest/divest instructions. Mutually exclusive with `accountList` and `group`.\n',
            ),
            v.metadata({ examples: ['DU12349'] }),
          ),
        ),
        accountList: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Explicit list of U-account identifiers to invest/divest. Each `amtToInvest` value in `modelList` is divided equally across the listed accounts. Mutually exclusive with `account` and `group`.\n',
            ),
            v.metadata({ examples: [['DU12349', 'DU12350', 'DU12351']] }),
          ),
        ),
        group: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Name of an FA pre-trade allocation group whose member accounts should receive the invest/divest instructions. Use `"All"` to target every account under the advisor. When supplied, each `amtToInvest` value in `modelList` is divided equally across the resolved group members. Mutually exclusive with `account` and `accountList`.\n',
            ),
            v.metadata({ examples: ['Group1'] }),
          ),
        ),
        modelList: v.pipe(
          v.array(
            v.partial(
              v.object({
                investCurrency: v.pipe(
                  v.string(),
                  v.description('Currency (ISO 4217) of the invest/divest amount.'),
                  v.metadata({ examples: ['USD'] }),
                ),
                amtToInvest: v.pipe(
                  v.number(),
                  v.description(
                    'Amount of cash to invest into the model. Use a negative value to divest.',
                  ),
                  v.metadata({ examples: [1000] }),
                ),
                model: v.pipe(
                  v.string(),
                  v.description('Destination model for the invest/divest instruction.'),
                  v.metadata({ examples: ['MODEL-API-DEMO'] }),
                ),
              }),
            ),
          ),
          v.description('List of invest/divest instructions, one per model destination.'),
        ),
        subscriptionKey: v.optional(
          v.pipe(
            v.string(),
            v.description('Subscription key. Send an empty string on the initial request.'),
          ),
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
    sValidator('param', v.object({ typecode: TypecodesSchema })),
    sValidator(
      'json',
      v.partial(
        v.object({
          enabled: v.pipe(
            v.boolean(),
            v.description('the notification should be enabled or disabled.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/account',
    sValidator(
      'json',
      v.partial(
        v.object({
          acctId: v.pipe(
            v.string(),
            v.description('Identifier for the unique account to retrieve information from.'),
            v.metadata({ examples: ['U1234567'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/api/iserver/account/allocation/group', (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/api/iserver/account/allocation/group',
    sValidator(
      'json',
      v.object({
        name: v.pipe(
          v.string(),
          v.description(
            'Name used to refer to your allocation group. If prev_name is specified, this will become the new name of the group.',
          ),
          v.metadata({ examples: ['Group_1_NetLiq'] }),
        ),
        prev_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Can be used to rename a group. Using this field will recognize the previous name, while the "name" filed will mark the updated name.',
            ),
            v.metadata({ examples: ['Group_0_NetLiq'] }),
          ),
        ),
        accounts: v.pipe(
          v.array(
            v.object({
              name: v.pipe(
                v.string(),
                v.description('The accountId of a given sub-account.'),
                v.metadata({ examples: ['U1234567'] }),
              ),
              amount: v.optional(
                v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description(
                    'The total distribution value for each sub-account for user-defined allocation methods.',
                  ),
                  v.metadata({ examples: [10] }),
                ),
              ),
            }),
          ),
          v.description(
            'An array of accounts that should be held in the allocation group and, if using a User-specified allocaiton method, the value correlated to the allocation.',
          ),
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
      v.object({
        name: v.pipe(
          v.string(),
          v.description(
            'Name used to refer to your allocation group. If prev_name is specified, this will become the new name of the group.',
          ),
          v.metadata({ examples: ['Group_1_NetLiq'] }),
        ),
        accounts: v.pipe(
          v.array(
            v.object({
              name: v.pipe(
                v.string(),
                v.description('The accountId of a given sub-account.'),
                v.metadata({ examples: ['U1234567'] }),
              ),
              amount: v.optional(
                v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description(
                    'The total distribution value for each sub-account for user-defined allocation methods.',
                  ),
                  v.metadata({ examples: [10] }),
                ),
              ),
            }),
          ),
          v.description(
            'An array of accounts that should be held in the allocation group and, if using a User-specified allocaiton method, the value correlated to the allocation.',
          ),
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
      v.object({
        name: v.pipe(
          v.string(),
          v.description('Name of an existing allocation group.'),
          v.metadata({ examples: ['Group_1_NetLiq'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/account/allocation/group/single',
    sValidator(
      'json',
      v.object({
        name: v.pipe(
          v.string(),
          v.description('Name of an existing allocation group.'),
          v.metadata({ examples: ['Group_1_NetLiq'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/api/iserver/account/allocation/presets', (c) => { throw new Error('Not implemented') })
  .post('/v1/api/iserver/account/allocation/presets', sValidator('json', PresetsSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/api/iserver/account/:accountId/alert',
    sValidator(
      'param',
      v.object({ accountId: v.pipe(v.string(), v.metadata({ examples: ['U1234567'] })) }),
    ),
    sValidator('json', AlertCreationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/account/:accountId/alert/activate',
    sValidator(
      'param',
      v.object({ accountId: v.pipe(v.string(), v.metadata({ examples: ['U1234567'] })) }),
    ),
    sValidator('json', AlertActivationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/account/:accountId/order/:orderId',
    sValidator(
      'param',
      v.object({
        accountId: v.pipe(v.string(), v.metadata({ examples: ['DU123456'] })),
        orderId: v.pipe(v.string(), v.metadata({ examples: ['1799796559'] })),
      }),
    ),
    sValidator('json', SingleOrderSubmissionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/api/iserver/account/:accountId/order/:orderId',
    sValidator(
      'param',
      v.object({
        accountId: v.pipe(v.string(), v.metadata({ examples: ['DU123456'] })),
        orderId: v.pipe(v.string(), v.metadata({ examples: ['1799796559'] })),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          extOperator: v.string(),
          manualIndicator: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          manualCancelTime: v.pipe(v.string(), v.metadata({ examples: ['1799796559'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/account/:accountId/orders',
    sValidator(
      'param',
      v.object({ accountId: v.pipe(v.string(), v.metadata({ examples: ['DU123456'] })) }),
    ),
    sValidator('json', OrdersSubmissionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/account/:accountId/orders/whatif',
    sValidator(
      'param',
      v.object({ accountId: v.pipe(v.string(), v.metadata({ examples: ['DU123456'] })) }),
    ),
    sValidator('json', OrdersSubmissionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/account/:modelCode/orders',
    sValidator(
      'param',
      v.object({ modelCode: v.pipe(v.string(), v.metadata({ examples: ['Sample-Model'] })) }),
    ),
    sValidator(
      'json',
      v.object({
        orders: v.pipe(
          v.array(
            v.partial(
              v.object({
                acctId: v.pipe(
                  v.string(),
                  v.description('Sub-account identifier the order applies to under the model.'),
                  v.metadata({ examples: ['DU12345'] }),
                ),
                conid: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description('Contract identifier for the instrument to trade.'),
                  v.metadata({ examples: [265598] }),
                ),
                conidex: v.pipe(
                  v.string(),
                  v.description(
                    'Combined contract identifier and routing destination in the form `<conid>@<exchange>`. Optional; if omitted, IBKR default routing is used.\n',
                  ),
                  v.metadata({ examples: ['265598@SMART'] }),
                ),
                secType: v.pipe(
                  v.string(),
                  v.description('Security type (e.g. `STK`, `OPT`, `FUT`, `CASH`).'),
                  v.metadata({ examples: ['STK'] }),
                ),
                cOID: v.pipe(
                  v.string(),
                  v.description(
                    'Client order identifier. Must be unique per order and can be used to correlate submissions with downstream events.\n',
                  ),
                  v.metadata({ examples: ['my-model-order-001'] }),
                ),
                parentId: v.pipe(
                  v.string(),
                  v.description(
                    '`cOID` of the parent order when submitting child orders in a bracket or OCA group.\n',
                  ),
                ),
                orderType: v.pipe(
                  v.picklist(['MKT', 'LMT', 'STP', 'STOP_LIMIT', 'MIDPRICE', 'TRAIL', 'TRAILLMT']),
                  v.description('Order type.'),
                  v.metadata({ examples: ['MKT'] }),
                ),
                listingExchange: v.pipe(
                  v.string(),
                  v.description('Preferred listing exchange for the instrument.'),
                  v.metadata({ examples: ['SMART'] }),
                ),
                isSingleGroup: v.pipe(
                  v.boolean(),
                  v.description('True to submit the order set as a single OCA group.'),
                ),
                outsideRTH: v.pipe(
                  v.boolean(),
                  v.description(
                    'True to allow the order to execute outside regular trading hours.',
                  ),
                ),
                price: v.pipe(
                  v.number(),
                  v.description('Limit price. Required for `LMT` and `STOP_LIMIT` order types.'),
                ),
                auxPrice: v.pipe(
                  v.number(),
                  v.description(
                    'Stop or trailing price. Required for `STP`, `STOP_LIMIT`, and trailing order types.',
                  ),
                ),
                side: v.pipe(
                  v.picklist(['BUY', 'SELL']),
                  v.description('Order side.'),
                  v.metadata({ examples: ['BUY'] }),
                ),
                ticker: v.pipe(
                  v.string(),
                  v.description('Instrument ticker symbol.'),
                  v.metadata({ examples: ['AAPL'] }),
                ),
                tif: v.pipe(
                  v.picklist(['DAY', 'IOC', 'GTC', 'OPG', 'PAX', 'ERL', 'EPD']),
                  v.description('Time in force for the order.'),
                  v.metadata({ examples: ['DAY'] }),
                ),
                trailingAmt: v.pipe(
                  v.number(),
                  v.description('Trailing amount for `TRAIL` / `TRAILLMT` order types.'),
                ),
                trailingType: v.pipe(
                  v.picklist(['amt', '%']),
                  v.description('Trailing amount type.'),
                ),
                referrer: v.pipe(
                  v.string(),
                  v.description('Optional referrer identifier used for internal tracking.'),
                  v.metadata({ examples: ['ModelPortfolio'] }),
                ),
                quantity: v.pipe(
                  v.number(),
                  v.description('Share quantity to trade. Mutually exclusive with `cashQty`.'),
                  v.metadata({ examples: [100] }),
                ),
                cashQty: v.pipe(
                  v.number(),
                  v.description(
                    'Cash-denominated quantity to trade. Mutually exclusive with `quantity`.',
                  ),
                ),
                fxQty: v.pipe(
                  v.number(),
                  v.description('FX quantity for currency conversion orders.'),
                ),
                useAdaptive: v.pipe(
                  v.boolean(),
                  v.description('True to route the order using the IB Adaptive algorithm.'),
                ),
                isCcyConv: v.pipe(
                  v.boolean(),
                  v.description('True if the order is a currency conversion order.'),
                ),
                allocationMethod: v.pipe(
                  v.string(),
                  v.description(
                    "FA allocation method used to distribute the order across the model's sub-accounts (e.g. `AvailableEquity`, `NetLiq`, `EqualQuantity`, `PctChange`).\n",
                  ),
                  v.metadata({ examples: ['AvailableEquity'] }),
                ),
                strategy: v.pipe(
                  v.string(),
                  v.description('Optional algorithmic execution strategy name.'),
                ),
                strategyParameters: v.pipe(
                  v.object({}),
                  v.description('Parameters passed to the selected algorithmic strategy.'),
                ),
              }),
            ),
          ),
          v.description('Collection of order instructions to submit against the model portfolio.'),
        ),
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
      v.object({
        conid: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Contract identifier for the interested contract.'),
        ),
        isBuy: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'Side of the market rules apply too. Set to true for Buy Orders, set to false for Sell orders.',
          ),
        ),
        modifyOrder: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Used to find trading rules related to an existing order.'),
        ),
        orderId: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Specify the order identifier used for tracking a given order.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/dynaccount',
    sValidator(
      'json',
      v.object({
        acctId: v.pipe(
          v.string(),
          v.description('The account ID that should be set for future requests.'),
          v.metadata({ examples: ['U1234567'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/marketdata/unsubscribe',
    sValidator(
      'json',
      v.partial(
        v.object({
          conid: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The IB contract ID of the instrument whose market data feed is to be unsubscribed.',
            ),
            v.metadata({ examples: [265598] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/notification',
    sValidator(
      'json',
      v.partial(
        v.object({
          orderId: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'IB-assigned order identifier obtained from the ntf websocket message that delivered the server prompt.',
            ),
            v.metadata({ examples: [987654321] }),
          ),
          reqId: v.pipe(
            v.string(),
            v.description(
              'IB-assigned request identifier obtained from the ntf websocket message that delivered the server prompt.',
            ),
            v.metadata({ examples: ['12345'] }),
          ),
          text: v.pipe(
            v.string(),
            v.description(
              'The selected value from the "options" array delivered in the server prompt ntf websocket message.',
            ),
            v.metadata({ examples: ['Yes'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/questions/suppress',
    sValidator(
      'json',
      v.partial(
        v.object({
          messageIds: v.pipe(
            v.array(
              v.pipe(
                v.picklist([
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
                ]),
                v.description(
                  'A warning message to be pre-approved.\n  * `o163` - The following order exceeds the price percentage limit\n  * `o354` - """You are submitting an order without market data. We strongly recommend against this as it may result in erroneous and unexpected trades. Are you sure you want to submit this order?"""\n  * `o382` - The following value exceeds the tick size limit\n  * `o383` - """The following order \\""BUY 650 AAPL NASDAQ.NMS\\"" size exceeds the Size Limit of 500.\\nAre you sure you want to submit this order?"""\n  * `o403` - """This order will most likely trigger and fill immediately.\\nAre you sure you want to submit this order?"""\n  * `o451` - """The following order \\""BUY 650 AAPL NASDAQ.NMS\\"" value estimate of 124,995.00 USD exceeds \\nthe Total Value Limit of 100,000 USD.\\nAre you sure you want to submit this order?"""\n  * `o2136` - Mixed allocation order warning\n  * `o2137` - Cross side order warning\n  * `o2165` - Warns that instrument does not support trading in fractions outside regular trading hours\n  * `o10082` - Called Bond warning\n  * `o10138` - The following order size modification exceeds the size modification limit.\n  * `o10151` - Warns about risks with Market Orders\n  * `o10152` - Warns about risks associated with stop orders once they become active\n  * `o10153` - <h4>Confirm Mandatory Cap Price</h4>To avoid trading at a price that is not consistent with a fair and orderly market, IB may set a cap (for a buy order) or sell order). THIS MAY CAUSE AN ORDER THAT WOULD OTHERWISE BE MARKETABLE TO NOT BE TRADED.\n  * `o10164` - """Traders are responsible for understanding cash quantity details, which are provided on a best efforts basis only."""\n  * `o10223` - """<h4>Cash Quantity Order Confirmation</h4>Orders that express size using a monetary value (cash quantity) are provided on a non-guaranteed basis. The system simulates the order by cancelling it once the specified amount is spent (for buy orders) or collected (for sell orders). In addition to the monetary value, the order uses a maximum size that is calculated using the Cash Quantity Estimate Factor, which you can modify in Presets."""\n  * `o10288` - Warns about risks associated with market orders for Crypto\n  * `o10331` - """You are about to submit a stop order. Please be aware of the various stop order types available and the risks associated with each one.\\nAre you sure you want to submit this order?"""\n  * `o10332` - OSL Digital Securities LTD Crypto Order Warning\n  * `o10333` - Option Exercise at the Money warning\n  * `o10334` - Warns that order will be placed into current omnibus account instead of currently selected global account.\n  * `o10335` - Serves internal Rapid Entry window.\n  * `o10336` - This security has limited liquidity. If you choose to trade this security, there is a heightened risk that you may not be able to close your position at the time you wish, at a price you wish, and/or without incurring a loss. Confirm that you understand the risks of trading illiquid securities.\n  * `Are you sure you want to submit this order?\n  * `p6` - This order will be distributed over multiple accounts. We strongly suggest you familiarize yourself with our allocation facilities before submitting orders.\n  * `p12` - "If your order is not immediately executable, our systems may, depending on market conditions, reject your order if its limit price is more than the allowed amount away from the reference price at that time. If this happens, you will not receive a fill. This is a control designed to ensure that we comply with our regulatory obligations to avoid submitting disruptive orders to the marketplace.\\\\nUse the Price Management Algo?"\n',
                ),
              ),
            ),
            v.description('Array of order reply messageId identifier strings to be suppressed.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/api/iserver/questions/suppress/reset', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/api/iserver/reply/:replyId',
    sValidator(
      'param',
      v.object({
        replyId: v.pipe(
          v.string(),
          v.metadata({ examples: ['99097238-9824-4830-84ef-46979aa22593'] }),
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          confirmed: v.pipe(
            v.boolean(),
            v.description(
              'Value of true answers the question in the affirmative and proceeds with order submission.',
            ),
          ),
        }),
      ),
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
      v.object({
        symbol: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ticker symbol, bond issuer type, or company name of the equity you are looking to trade.',
            ),
            v.metadata({ examples: ['AAPL'] }),
          ),
        ),
        secType: v.optional(v.picklist(['STK', 'IND', 'BOND']), 'STK'),
        name: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              "Denotes if the symbol value is the ticker symbol or part of the company's name.",
            ),
          ),
        ),
        more: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        fund: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('fund search'),
          ),
        ),
        fundFamilyConidEx: v.optional(v.string()),
        pattern: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('pattern search'),
          ),
        ),
        referrer: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/secdef/search',
    sValidator(
      'json',
      v.object({
        symbol: v.pipe(
          v.string(),
          v.description(
            'The ticker symbol, bond issuer type, or company name of the equity you are looking to trade.',
          ),
          v.metadata({ examples: ['AAPL'] }),
        ),
        secType: v.pipe(
          v.optional(v.picklist(['STK', 'IND', 'BOND']), 'STK'),
          v.description(
            'Available underlying security types:\n  * `STK` - Represents an underlying as a Stock security type.\n  * `IND` - Represents an underlying as an Index security type.\n  * `BOND` - Represents an underlying as a Bond security type.\n',
          ),
        ),
        name: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Denotes if the symbol value is the ticker symbol or part of the company's name.",
            ),
          ),
        ),
        more: v.optional(v.boolean()),
        fund: v.optional(v.pipe(v.boolean(), v.description('fund search'))),
        fundFamilyConidEx: v.optional(v.string()),
        pattern: v.optional(v.pipe(v.boolean(), v.description('pattern search'))),
        referrer: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/watchlist',
    sValidator('query', v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1234'] })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/watchlist',
    sValidator(
      'json',
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'Must be a number, digits 0-9 only. Must be unique relative to other watchlist IDs.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('Arbitrary human-readable name to be displayed in TWS and Client Portal.'),
        ),
        rows: v.pipe(
          v.pipe(
            v.array(
              v.partial(v.object({ C: v.pipe(v.string(), v.description('Conid as string.')) })),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description(
            'Array of JSON objects corresponding to watchlist rows, one per instruments.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/api/iserver/watchlist',
    sValidator('query', v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1234'] })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/api/logout', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/api/oauth/access_token',
    sValidator(
      'header',
      v.partial(
        v.object({
          authorization: v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'OAuth oauth_verifier="1e1dc5666e87ca5a18e0",oauth_token="e0d75b4c5c1d2c0f2af7",oauth_consumer_key="TESTCONS",oauth_nonce="v235...456h",oauth_signature="af1%252...0nd2",oauth_signature_method="RSA-SHA256",oauth_timestamp="1714489450",realm="test_realm"',
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/oauth/live_session_token',
    sValidator(
      'header',
      v.partial(
        v.object({
          authorization: v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'OAuth diffie_hellman_challenge="b393...g6f3",oauth_token="56786fc07bcbabc4584",oauth_consumer_key="TESTCONS",oauth_nonce="v235...456h",oauth_signature="af1%252...0nd2",oauth_signature_method="RSA-SHA256",oauth_timestamp="1714489460",realm="test_realm"',
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/oauth/request_token',
    sValidator('header', v.partial(v.object({ authorization: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/pa/allocation',
    sValidator(
      'json',
      v.object({
        acctIds: v.array(
          v.pipe(
            v.string(),
            v.description('Include each account ID as a string to receive data for.'),
            v.metadata({ examples: ['DU123456'] }),
          ),
        ),
        type: v.pipe(
          v.picklist(['FINANCIAL_INSTRUMENT', 'ASSET_CLASS', 'SECTOR', 'REGION', 'COUNTRY', 'ALL']),
          v.description(
            'The allocation category type. One of FINANCIAL_INSTRUMENT, ASSET_CLASS, SECTOR, REGION, COUNTRY, or ALL. Case insensitive. When ALL is specified, the response includes allocations for every category type.\n',
          ),
        ),
        currency: v.pipe(
          v.optional(v.string(), 'USD'),
          v.description(
            'Three character currency code. The base currency to use for the NAV calculation in the response.\n',
          ),
        ),
        date: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Formatted as yyyymmdd. If specified, should be prior to the current day. If not specified, request will be for the current day. If the request is for current day and current day data is not available, then the response will be for the previous business day.\n',
            ),
          ),
        ),
        model: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional. Model portfolio name to use for the allocation calculation.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/pa/allperiods',
    sValidator(
      'query',
      v.partial(
        v.object({
          param: v.pipe(
            v.string(),
            v.description('only one account. If defined, accounts passed in request body ignored'),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          acctIds: v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['["DU123456"]'] }))),
            v.description(
              'An array of strings containing each account identifier to retrieve performance details for.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/pa/performance',
    sValidator(
      'json',
      v.object({
        acctIds: v.optional(
          v.pipe(
            v.array(v.any()),
            v.description(
              'An array of strings containing each account identifier to retrieve performance details for.',
            ),
          ),
        ),
        period: v.pipe(
          v.optional(v.picklist(['1D', '7D', 'MTD', '1M', '3M', '6M', '12M', 'YTD']), '12M'),
          v.description(
            'Specify the period for which the account should be analyzed. Available period lengths:\n  * `1D` - The last 24 hours.\n  * `7D` - The last 7 full days.\n  * `MTD` - Performance since the 1st of the month.\n  * `1M` - A full calendar month from the last full trade day.\n  * `3M` - 3 full calendar months from the last full trade day.\n  * `6M` - 6 full calendar months from the last full trade day.\n  * `12M` - 12 full calendar month from the last full trade day.\n  * `YTD` - Performance since January 1st.\n',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/pa/transactions',
    sValidator(
      'json',
      v.object({
        acctIds: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.description('Include each account ID as a string to receive data for.'),
              v.metadata({ examples: ['DU123456'] }),
            ),
          ),
        ),
        conids: v.optional(
          v.array(
            v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'Include contract ID to receive data for.  Conids may be passed as integers or strings. Only supports one contract id at a time.\n',
              ),
              v.metadata({ examples: [265598] }),
            ),
          ),
        ),
        currency: v.pipe(
          v.optional(v.string(), 'USD'),
          v.description('Define the currency to display price amounts with.'),
        ),
        days: v.pipe(
          v.optional(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            90n,
          ),
          v.description('Specify the number of days to receive transaction data for.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/portfolio/:accountId/positions/invalidate',
    sValidator(
      'param',
      v.object({
        accountId: v.pipe(
          v.string(),
          v.description('Account ID whose cached portfolio positions will be discarded.'),
          v.metadata({ examples: ['DU123456'] }),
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
      v.object({
        accountId: v.pipe(
          v.string(),
          v.description('The account identifier to receive information for'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/contract/trading-schedule',
    sValidator(
      'query',
      v.object({
        conid: v.pipe(
          v.string(),
          v.description('Provide the contract identifier to retrieve the trading schedule for.'),
        ),
        exchange: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Accepts the exchange to retrieve data from. Primary exchange is assumed by default.',
            ),
          ),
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
      v.object({
        conid: v.pipe(
          v.string(),
          v.description('Provide the contract identifier to retrieve the information for.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/forecast/contract/market',
    sValidator(
      'query',
      v.object({
        underlyingConid: v.pipe(
          v.string(),
          v.description('Underlying event index contract identifier.'),
        ),
        exchange: v.optional(v.pipe(v.string(), v.description('Exchange to filter contract by.'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/forecast/contract/rules',
    sValidator(
      'query',
      v.object({
        conid: v.pipe(
          v.string(),
          v.description('Provide the contract identifier to retrieve rules for.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/forecast/contract/schedules',
    sValidator(
      'query',
      v.object({
        conid: v.pipe(
          v.string(),
          v.description('Provide the contract identifier to retrieve the trading schedule for.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/api/fyi/deliveryoptions', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/api/fyi/disclaimer/:typecode',
    sValidator('param', v.object({ typecode: TypecodesSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/api/fyi/disclaimer/:typecode',
    sValidator('param', v.object({ typecode: TypecodesSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/fyi/notifications',
    sValidator(
      'query',
      v.object({
        max: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'Specify the maximum number of notifications to receive. Can request a maximum of 10 notifications.\n',
          ),
          v.metadata({ examples: [10] }),
        ),
        include: v.optional(
          v.pipe(
            v.any(),
            v.description('Include only the specified typecode notifications in the request.'),
          ),
        ),
        exclude: v.optional(
          v.pipe(
            v.any(),
            v.description('Include all subscribed notifications except the typecodes passed here.'),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'if more required, notifcationId of last notification should be used to define next batch border',
            ),
          ),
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
      v.object({
        alertId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('alert identifier, internally referenced as order id'),
        ),
      }),
    ),
    sValidator('query', v.object({ type: v.pipe(v.literal('Q'), v.description('queryType')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/api/iserver/account/allocation/accounts', (c) => { throw new Error('Not implemented') })
  .get('/v1/api/iserver/account/allocation/models', (c) => { throw new Error('Not implemented') })
  .get('/v1/api/iserver/account/mta', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/api/iserver/account/order/status/:orderId',
    sValidator(
      'param',
      v.object({
        orderId: v.pipe(
          v.string(),
          v.description('The IB-assigned order ID of the desired order ticket.'),
          v.metadata({ examples: ['1799796559'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/account/orders',
    sValidator(
      'query',
      v.partial(
        v.object({
          filters: v.pipe(
            v.picklist([
              'inactive',
              'pending_submit',
              'pre_submitted',
              'submitted',
              'filled',
              'pending_cancel',
              'cancelled',
              'warn_state',
              'sort_by_time',
            ]),
            v.metadata({ examples: ['filled'] }),
          ),
          force: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/api/iserver/account/pnl/partitioned', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/api/iserver/account/search/:searchPattern',
    sValidator(
      'param',
      v.object({
        searchPattern: v.pipe(
          v.string(),
          v.description(
            'The pattern used to describe credentials to search for. Including part of part of an account ID will return the full value.',
          ),
          v.metadata({ examples: ['U123'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/account/trades',
    sValidator(
      'query',
      v.partial(
        v.object({
          days: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [3] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/account/:accountId/alerts',
    sValidator(
      'param',
      v.object({
        accountId: v.pipe(
          v.string(),
          v.description('Identifier for the unique account to retrieve information from.'),
          v.metadata({ examples: ['U1234567'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/account/:accountId/summary',
    sValidator(
      'param',
      v.object({
        accountId: v.pipe(
          v.string(),
          v.description('Pass the account identifier to receive information for.'),
          v.metadata({ examples: ['U1234567'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/account/:accountId/summary/available_funds',
    sValidator(
      'param',
      v.object({
        accountId: v.pipe(
          v.string(),
          v.description('Pass the account identifier to receive information for.'),
          v.metadata({ examples: ['U1234567'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/account/:accountId/summary/balances',
    sValidator(
      'param',
      v.object({
        accountId: v.pipe(
          v.string(),
          v.description('Pass the account identifier to receive information for.'),
          v.metadata({ examples: ['U1234567'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/account/:accountId/summary/margins',
    sValidator(
      'param',
      v.object({
        accountId: v.pipe(
          v.string(),
          v.description('Pass the account identifier to receive information for.'),
          v.metadata({ examples: ['U1234567'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/account/:accountId/summary/market_value',
    sValidator(
      'param',
      v.object({
        accountId: v.pipe(
          v.string(),
          v.description('Pass the account identifier to receive information for.'),
          v.metadata({ examples: ['U1234567'] }),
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
      v.object({
        conid: v.pipe(
          v.string(),
          v.description('Contract identifier for the requested contract of interest.'),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        algos: v.optional(
          v.pipe(
            v.picklist(['Adaptive', 'Vwap']),
            v.description(
              'List of algo ids delimited by ";" to filter by. Max of 8 algos ids can be specified. Case sensitive to algo id.\n',
            ),
          ),
        ),
        addDescription: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.union([v.literal(0n), v.literal(1n)]),
            ),
            '0',
          ),
          v.description(
            'Whether or not to add algo descriptions to response. Set to 1 for yes, 0 for no.',
          ),
        ),
        addParams: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.union([v.literal(0n), v.literal(1n)]),
            ),
            '0',
          ),
          v.description('Whether or not to show algo parameters. Set to 1 for yes, 0 for no.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/contract/:conid/info',
    sValidator(
      'param',
      v.object({
        conid: v.pipe(
          v.string(),
          v.description('Contract identifier for the requested contract of interest.'),
          v.metadata({ examples: ['265598'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/contract/:conid/info-and-rules',
    sValidator(
      'param',
      v.object({
        conid: v.pipe(
          v.string(),
          v.description('Contract identifier for the requested contract of interest.'),
          v.metadata({ examples: ['265598'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/currency/pairs',
    sValidator(
      'query',
      v.object({
        currency: v.pipe(
          v.string(),
          v.description('Specify the target currency you would like to receive official pairs of.'),
          v.metadata({ examples: ['USD'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/exchangerate',
    sValidator(
      'query',
      v.object({
        target: v.pipe(
          v.string(),
          v.description('Specify the quote currency to request data for.'),
          v.metadata({ examples: ['EUR'] }),
        ),
        source: v.pipe(
          v.string(),
          v.description('Specify the base currency to request data for.'),
          v.metadata({ examples: ['USD'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/marketdata/history',
    sValidator(
      'query',
      v.object({
        conid: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [265598] }),
        ),
        period: v.pipe(v.optional(v.string(), '1d'), v.metadata({ examples: ['6d'] })),
        bar: v.pipe(v.optional(v.string(), '1min'), v.metadata({ examples: ['5min'] })),
        exchange: v.optional(v.pipe(v.string(), v.metadata({ examples: ['NASDAQ'] }))),
        outsideRth: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        startTime: v.optional(UtcDateTimeSchema),
        direction: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.union([v.literal(-1n), v.literal(1n)]),
          ),
          '-1',
        ),
        source: v.pipe(v.optional(v.string(), 'Last'), v.metadata({ examples: ['Midpoint'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/marketdata/snapshot',
    sValidator(
      'query',
      v.object({
        conids: v.pipe(
          v.string(),
          v.description(
            'Contract identifiers for the contracts of interest. May provide a comma-separated series of contract identifiers. A maximum of 100 conids may be specified at one time.\n',
          ),
          v.metadata({ examples: ['265598,8314'] }),
        ),
        fields: v.optional(MdFieldsSchema),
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
      v.object({
        symbol: v.pipe(
          v.string(),
          v.description('This should always be set to "BOND"'),
          v.metadata({ examples: ['BOND'] }),
        ),
        issuerId: v.pipe(
          v.string(),
          v.description(
            'Specifies the issuerId of the bond issuer type. IssuerId can be retrieved from the /iserver/secdef/search endpoint searching for a genric bond symbol and using the BOND secType.\n',
          ),
          v.metadata({ examples: ['e1400715'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/secdef/info',
    sValidator(
      'query',
      v.partial(
        v.object({
          conid: v.pipe(
            v.string(),
            v.description(
              'Contract identifier of the underlying. May also pass the final derivative conid directly.',
            ),
            v.metadata({ examples: ['265598'] }),
          ),
          sectype: v.pipe(
            v.any(),
            v.description('Security type of the requested contract of interest.'),
          ),
          month: v.pipe(v.any(), v.description('Expiration month for the given derivative.')),
          exchange: v.pipe(
            v.any(),
            v.description(
              'Designate the exchange you wish to receive information for in relation to the contract.',
            ),
          ),
          strike: v.pipe(
            v.any(),
            v.description('Set the strike price for the requested contract details'),
          ),
          right: v.pipe(
            v.picklist(['C', 'P']),
            v.description(
              'Set the right for the given contract. * `C` - for Call options. * `P` - for Put options.\n',
            ),
          ),
          issuerId: v.pipe(
            v.string(),
            v.description('Set the issuerId for the given bond issuer type.'),
            v.metadata({ examples: ['e1234567'] }),
          ),
          filters: v.pipe(
            v.any(),
            v.description(
              'comma separted list of additional filters. Applicable when SecTyp is BOND',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/secdef/strikes',
    sValidator(
      'query',
      v.object({
        conid: v.pipe(
          v.string(),
          v.description(
            'Contract identifier of the underlying. May also pass the final derivative conid directly.',
          ),
          v.metadata({ examples: ['265598'] }),
        ),
        sectype: v.pipe(
          v.picklist(['OPT', 'FOP', 'WAR']),
          v.description(
            'Security type of the requested contract of interest. Valid asset classes are:\n * `FOP` - Futures Option\n * `OPT` - Option\n * `WAR` - Warrant\n',
          ),
        ),
        month: v.pipe(
          v.string(),
          v.description(
            'Expiration month for the given derivative. Expiration months can be retrieved from /iserver/secdef/search under an {object}/sections/{object}/months\n',
          ),
          v.metadata({ examples: ['JAN24'] }),
        ),
        exchange: v.pipe(
          v.optional(v.string(), 'SMART'),
          v.description(
            'Exchange from which derivatives should be retrieved from. This field is mandatory when requesting Futures Options strikes.\n',
          ),
          v.metadata({ examples: ['CME'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/watchlists',
    sValidator(
      'query',
      v.partial(
        v.object({
          SC: v.pipe(v.literal('USER_WATCHLIST'), v.metadata({ examples: ['USER_WATCHLIST'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/api/portfolio/accounts', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/api/portfolio/positions/:conid',
    sValidator(
      'param',
      v.object({
        conid: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Conid of the instrument for which positions are requested.'),
          v.metadata({ examples: [8314] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/api/portfolio/subaccounts', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/api/portfolio/subaccounts2',
    sValidator(
      'param',
      v.object({
        accountId: v.pipe(
          v.string(),
          v.description('accountId'),
          v.metadata({ examples: ['DU123456'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        nocache: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description('Set if request should be made without caching.'),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(0n),
            ),
            v.description(
              'Page number of sub-accounts to return. Indexed from 0. Sub-accounts returned per page depends on pageSize.',
            ),
            v.metadata({ examples: [2] }),
          ),
        ),
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(1000n),
            ),
            '20',
          ),
          v.description('Number of accounts to return per page.'),
          v.metadata({ examples: [2] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/portfolio/:accountId/allocation',
    sValidator(
      'param',
      v.object({
        accountId: v.pipe(v.string(), v.description('Account ID whose allocations are requested.')),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          model: v.pipe(
            v.string(),
            v.description(
              'Model code to be used with the request. Use syntax model=MP.{modelCode} to query allocations within a specific model portfolio.',
            ),
            v.metadata({ examples: ['MP.Sample-Model'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/portfolio/:accountId/combo/positions',
    sValidator(
      'query',
      v.object({
        nocache: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description('Set if request should be made without caching.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/portfolio/:accountId/ledger',
    sValidator(
      'param',
      v.object({
        accountId: v.pipe(
          v.string(),
          v.description('Account ID whose ledger data is requested.'),
          v.metadata({ examples: ['DU123456'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          model: v.pipe(
            v.string(),
            v.description(
              'Model code to be used with the request. Use syntax model=MP.{modelCode} to query ledger data within a specific model portfolio.',
            ),
            v.metadata({ examples: ['MP.Sample-Model'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/portfolio/:accountId/meta',
    sValidator(
      'param',
      v.object({
        accountId: v.pipe(
          v.string(),
          v.description('Account ID whose attributes are requested.'),
          v.metadata({ examples: ['DU123456'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/portfolio/:accountId/position/:conid',
    sValidator(
      'param',
      v.object({
        accountId: v.pipe(
          v.string(),
          v.description('Account ID whose position in the given instrument is requested.'),
          v.metadata({ examples: ['DU123456'] }),
        ),
        conid: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Conid of the instrument whose position in the account is requested.'),
          v.metadata({ examples: [265598] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          model: v.pipe(
            v.string(),
            v.description(
              'Model code to be used with the request. Use syntax model=MP.{modelCode} to query positions within a specific model portfolio.',
            ),
            v.metadata({ examples: ['MP.Sample-Model'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/portfolio/:accountId/positions/:pageId',
    sValidator(
      'param',
      v.object({
        accountId: v.pipe(
          v.string(),
          v.description('Account ID whose positions are requested.'),
          v.metadata({ examples: ['DU123456'] }),
        ),
        pageId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'Paginates positions response. Indexed from 0. Max 100 positions returned per page. Defaulted to 0.',
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          model: v.pipe(
            v.string(),
            v.description(
              'Model code to be used with the request. Use syntax model=MP.{modelCode} to query positions within a specific model portfolio.',
            ),
            v.metadata({ examples: ['MP.Sample-Model'] }),
          ),
          sort: v.pipe(
            v.any(),
            v.description(
              'sorting of result positions by specified field. Defaulted to "name" field.',
            ),
            v.metadata({ examples: ['name'] }),
          ),
          direction: v.pipe(
            v.any(),
            v.description(
              'Sorting direction. Possible values "a" - ascending, "d" - descending. Defaulted to "a"',
            ),
            v.metadata({ examples: ['a'] }),
          ),
          waitForSecDef: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Forcing to wait for all security definition to be received. If false, position may not have secDef portion',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/portfolio/:accountId/summary',
    sValidator(
      'param',
      v.object({
        accountId: v.pipe(
          v.string(),
          v.description('accountId'),
          v.metadata({ examples: ['DU123456'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          model: v.pipe(
            v.string(),
            v.description(
              'Model code to be used with the request. Use syntax model=MP.{modelCode} to query summary data within a specific model portfolio.',
            ),
            v.metadata({ examples: ['MP.Sample-Model'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/portfolio2/:accountId/positions',
    sValidator(
      'param',
      v.object({
        accountId: v.pipe(
          v.string(),
          v.description('accountId'),
          v.metadata({ examples: ['DU123456'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        model: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Model code to be used with the request. Use syntax model=MP.{modelCode} to query positions within a specific model portfolio.',
            ),
            v.metadata({ examples: ['MP.Sample-Model'] }),
          ),
        ),
        direction: v.pipe(
          v.optional(v.picklist(['a', 'd']), 'a'),
          v.description(
            'The chronologic order of orders to sort by.\n  * `a` - Display in ascending order.\n  * `d` - Display in descending order.\n',
          ),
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
      v.object({
        exchange: v.pipe(
          v.string(),
          v.description('Exchange from which derivatives should be retrieved from.'),
          v.metadata({ examples: ['AMEX'] }),
        ),
        assetClass: v.pipe(v.optional(v.any(), 'STK'), v.description('asset class')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/trsrv/futures',
    sValidator(
      'query',
      v.object({
        symbols: v.pipe(
          v.string(),
          v.description(
            'Indicate the symbol(s) of the underlier you are trying to retrieve futures on. Accepts comma delimited string of symbols.',
          ),
          v.metadata({ examples: ['ES,MES'] }),
        ),
        exchange: v.optional(
          v.pipe(
            v.string(),
            v.description('Primary listing exchange for the Future.'),
            v.metadata({ examples: ['CME'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/trsrv/secdef',
    sValidator(
      'query',
      v.object({
        conids: v.pipe(
          v.string(),
          v.description('A comma separated series of contract IDs.'),
          v.metadata({ examples: ['265598,8314'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/trsrv/secdef/schedule',
    sValidator(
      'query',
      v.object({
        assetClass: v.pipe(
          v.picklist(['STK', 'OPT', 'FUT', 'CFD', 'WAR', 'SWP', 'FND', 'BND', 'ICS']),
          v.description(
            'Specify the security type of the given contract. Valid asset classes are:\n * `STK` - Stock\n * `OPT` - Option\n * `FUT` - Future\n * `CFD` - Contract for Difference\n * `WAR` - Warrant\n * `SWP` - Forex\n * `FND` - Mutual Fund\n * `BND` - Bond\n * `ICS` - Inter-Commodity Spread\n',
          ),
        ),
        symbol: v.pipe(
          v.string(),
          v.description('Specify the symbol for your contract.'),
          v.metadata({ examples: ['AAPL'] }),
        ),
        exchange: v.optional(
          v.pipe(
            v.string(),
            v.description('Specify the primary exchange of your contract.'),
            v.metadata({ examples: ['NASDAQ'] }),
          ),
        ),
        exchangeFilter: v.optional(
          v.pipe(
            v.string(),
            v.description('Specify all exchanges you want to retrieve data from.'),
            v.metadata({ examples: ['AMEX,NASDAQ,NYSE'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/trsrv/stocks',
    sValidator(
      'query',
      v.object({
        symbols: v.pipe(
          v.string(),
          v.description(
            'Comma-separated list of stock symbols. Symbols must contain only capitalized letters.',
          ),
          v.metadata({ examples: ['AAPL,IBKR'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/ws',
    sValidator(
      'query',
      v.partial(
        v.object({
          bearer_token: v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJXRUJfQVBJIiwiYXVkIjoiMTA3MzAzMDQwIiwiaXNzIjoiY29tLmliLnNzbyIsImlhdCI6MTc2ODQ5MTU5MjI3MSwianRpIjoiNTc0NDA3M2VkMjFmMzVmYzEzY2Q0OGMwMzFmZDQ1YTZkMzBmYTgxYiIsImN0cCI6InRlc3RfRFU1MjQwNjg1In0.Idv3egiV0T29ndJjnSpZO8bJc4xQXuHj6W0mzVpZ3Lo',
              ],
            }),
          ),
          oauth_token: v.pipe(v.string(), v.metadata({ examples: ['a1b2c3d4'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({ connection: v.literal('Upgrade'), upgrade: v.literal('websocket') }),
    ),
    sValidator(
      'cookie',
      v.object({
        api: v.pipe(v.string(), v.metadata({ examples: ['c8fh17fnjr01hfnrh39rhfh8shd1hd93'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/api/fyi/deliveryoptions/email',
    sValidator(
      'query',
      v.object({
        enabled: v.pipe(
          v.any(),
          v.description(
            'Enable or disable your email. Value format: true: Enable; false: Disable\n',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/api/fyi/notifications/:notificationId',
    sValidator(
      'param',
      v.object({
        notificationId: v.pipe(
          v.any(),
          v.description(
            'Code used to signify a specific notification to mark. Value received from /fyi/notifications',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/api/fyi/deliveryoptions/:deviceId',
    sValidator(
      'param',
      v.object({
        deviceId: v.pipe(
          v.any(),
          v.description(
            "Display the device identifier to delete from IB's saved list. Can be retrieved from /fyi/deliveryoptions.\n",
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/api/iserver/account/:accountId/alert/:alertId',
    sValidator(
      'param',
      v.object({
        accountId: v.pipe(v.string(), v.metadata({ examples: ['U1234567'] })),
        alertId: v.pipe(
          v.string(),
          v.description(
            'order_id returned from the original alert creation, or from the list of available alerts.',
          ),
          v.metadata({ examples: ['9876543210'] }),
        ),
      }),
    ),
    sValidator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
