import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        reqID: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'Request identifier to uniquely track a request.',
            examples: [540608],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/api/fa/fa-preset/save', sValidator('json', ModelPresetsResponseSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/api/fa/is-full-master',
    sValidator(
      'json',
      z.object({
        reqID: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'Request identifier to uniquely track a request.',
            examples: [398899],
          }),
        subscriptionKey: z
          .string()
          .meta({ description: 'Subscription key. Send an empty string on the initial request.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/accounts-details',
    sValidator(
      'json',
      z.object({
        calcPnls: z
          .boolean()
          .meta({ description: 'Determine if Profit and Loss values' })
          .exactOptional(),
        model: z
          .string()
          .meta({ description: 'Request model to pull account details from.' })
          .exactOptional(),
        reqID: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'Request identifier to uniquely track a request.',
            examples: [540608],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/cash-analyzer',
    sValidator(
      'json',
      z.object({
        reqID: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'Request identifier to uniquely track a request.',
            examples: [398899],
          }),
        subscriptionKey: z
          .string()
          .meta({ description: 'Subscription key. Send an empty string on the initial request.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/invest-divest',
    sValidator(
      'json',
      z.object({
        reqID: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Request identifier to uniquely track a request.' })
          .exactOptional(),
        model: z
          .string()
          .meta({ description: 'Define the model to invest accounts into.' })
          .exactOptional(),
        accountList: z
          .array(
            z.object({
              account: z
                .string()
                .meta({ description: 'Account identifier to invest.' })
                .exactOptional(),
              amtToInvest: z
                .number()
                .meta({ description: 'Amount of cash to invest in the model from the account.' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Collection of accounts to invest in a model.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/invest-divest-positions',
    sValidator(
      'json',
      z.object({
        reqID: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Request identifier to uniquely track a request.' })
          .exactOptional(),
        model: z
          .string()
          .meta({ description: 'Define the model to retrieve accounts from.' })
          .exactOptional(),
        subscriptionStatus: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Describes if the model is in polling mode.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/list',
    sValidator(
      'json',
      z.object({
        reqID: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'Request identifier to uniquely track a request.',
            examples: [540608],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/positions',
    sValidator(
      'json',
      z.object({
        reqID: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'Request identifier to uniquely track a request.',
            examples: [540609],
          })
          .exactOptional(),
        model: z
          .string()
          .meta({ description: 'Name of your model.', examples: ['Sample-Model'] })
          .exactOptional(),
        sortField: z
          .enum([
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
          ])
          .meta({
            description:
              "Field to sort the response by.\n  * `actual` - Current actual model allocation for the instrument.\n  * `actualRangeMax` - Maximum actual model allocation allowed for the instrument.\n  * `actualRangeMin` - Minimum actual model allocation allowed for the instrument.\n  * `ccy` - Currency of the instrument.\n  * `conid` - Contract identifier, or conid.\n  * `dlv` - Market value.\n  * `instrumentImbalance` - How far an instrument's actual allocation is from its model.\n  * `instrument` - Symbol of the security.\n  * `mv` - Market value of the model position.\n  * `position` - Number of shares held by the model.\n  * `target` - Target percentage of an instrument held within a model.\n",
          })
          .exactOptional(),
        sortDirection: z
          .enum(['ASC', 'DESC'])
          .meta({
            description:
              'Direction to sort the request by.\n * `ASC` - Sort from greatest to smallest.\n * `DESC` - Sort from smallest to greatest.\n',
          })
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Maximum number of positions to return.', examples: [10] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/rebalance/to-existing-targets',
    sValidator(
      'json',
      z.object({
        reqID: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'Request identifier to uniquely track a request.',
            examples: [398899],
          }),
        model: z
          .string()
          .meta({ description: 'Name of the model to rebalance.', examples: ['Sample-Model'] }),
        subscriptionKey: z
          .string()
          .meta({
            description:
              'Subscription key returned by a prior polling response. Send an empty string on the initial request; supply the returned key on follow-up poll requests.\n',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/rebalance/to-new-targets',
    sValidator(
      'json',
      z.object({
        reqID: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'Request identifier to uniquely track a request.',
            examples: [398896],
          }),
        model: z
          .string()
          .meta({ description: 'Name of the model to rebalance.', examples: ['Sample-Model'] }),
        positionTargets: z
          .array(
            z.object({
              conid: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description: 'Contract identifier for the instrument to target.',
                  examples: [1715006],
                })
                .exactOptional(),
              target: z
                .number()
                .meta({
                  description:
                    'Target allocation for the instrument, expressed as a fraction of the model (e.g. `0.3` = 30%).',
                  examples: [0],
                })
                .exactOptional(),
              locked: z
                .boolean()
                .meta({
                  description:
                    'Whether the target is locked and should not be adjusted by the rebalancer.',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Full replacement list of position targets for the model.' }),
        cashTargets: z
          .array(
            z.object({
              ccy: z
                .string()
                .meta({
                  description: 'Currency code of the cash target (ISO 4217).',
                  examples: ['USD'],
                })
                .exactOptional(),
              target: z
                .number()
                .meta({
                  description:
                    'Target allocation for the currency, expressed as a fraction of the model.',
                  examples: [0],
                })
                .exactOptional(),
              locked: z
                .boolean()
                .meta({
                  description:
                    'Whether the cash target is locked and should not be adjusted by the rebalancer.',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Full replacement list of currency cash targets for the model.' }),
        subscriptionKey: z
          .string()
          .meta({
            description:
              'Subscription key returned by a prior polling response. Send an empty string on the initial request; supply the returned key on follow-up poll requests.\n',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/rebalance/to-specific-targets',
    sValidator(
      'json',
      z.object({
        reqID: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'Request identifier to uniquely track a request.',
            examples: [398899],
          }),
        model: z
          .string()
          .meta({ description: 'Name of the model to rebalance.', examples: ['MODEL-API-DEMO'] }),
        positionTargets: z
          .array(
            z.object({
              conid: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description: 'Contract identifier for the instrument to target.',
                  examples: [268084],
                })
                .exactOptional(),
              target: z
                .number()
                .meta({
                  description:
                    'Target allocation for the instrument, expressed as a fraction of the model.',
                  examples: [0],
                })
                .exactOptional(),
              locked: z
                .boolean()
                .meta({
                  description:
                    'Whether the target is locked and should not be adjusted by the rebalancer.',
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'Position targets to override for the model. Only these instruments are adjusted; the rest of the model is preserved.',
          }),
        subscriptionKey: z
          .string()
          .meta({ description: 'Subscription key. Send an empty string on the initial request.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/save',
    sValidator(
      'json',
      z.object({
        cashTargets: z
          .array(
            z.object({
              ccy: z
                .string()
                .meta({ description: 'Currency code to hold positions.', examples: ['USD'] })
                .exactOptional(),
              target: z
                .number()
                .meta({
                  description: 'Percentage of model to distribute to the given currency.',
                  examples: [0],
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Array target cash objects' }),
        desc: z
          .string()
          .meta({ description: 'Personal description of model to read in IBKR GUI elements.' }),
        isStatic: z
          .boolean()
          .meta({
            description:
              'Determine if investing and rebalancing should be handled statically or dynamically.\n * `true` - Static models will always use the original targets.\n * `false` - Dynamic models will adjust allocation in response to market movements.\n',
          }),
        model: z.string().meta({ description: 'Name of your model.', examples: ['Sample-Model'] }),
        positionTargets: z
          .array(
            z.object({
              conid: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description: 'Contract identifier, conid, to designate which security to hold.',
                  examples: [265598],
                })
                .exactOptional(),
              target: z
                .number()
                .meta({
                  description: 'Percentage of model to distribute to the given currency.',
                  examples: [0],
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'List containing all contracts to hold in the model.' }),
        reqID: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'Request identifier to uniquely track a request.',
            examples: [540607],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/submit-transfers',
    sValidator(
      'json',
      z.object({
        reqID: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Request identifier to uniquely track a request.' })
          .exactOptional(),
        fpOrderId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Order identifier to monitor the order transmissions. Will be set to a valid id if and only if any transfers are present in the response. Otherwise, -1 is returned.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/summary',
    sValidator(
      'json',
      z.object({
        reqID: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'Request identifier to uniquely track a request.',
            examples: [540609],
          })
          .exactOptional(),
        model: z
          .string()
          .meta({ description: 'Name of your model.', examples: ['Sample-Model'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/tws-invest-divest',
    sValidator(
      'json',
      z.object({
        reqID: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'Request identifier to uniquely track a request.',
            examples: [398889],
          }),
        account: z
          .string()
          .meta({
            description:
              'Single U-account identifier submitting the invest/divest instructions. Mutually exclusive with `accountList` and `group`.\n',
            examples: ['DU12349'],
          })
          .exactOptional(),
        accountList: z
          .array(z.string())
          .meta({
            description:
              'Explicit list of U-account identifiers to invest/divest. Each `amtToInvest` value in `modelList` is divided equally across the listed accounts. Mutually exclusive with `account` and `group`.\n',
            examples: [['DU12349', 'DU12350', 'DU12351']],
          })
          .exactOptional(),
        group: z
          .string()
          .meta({
            description:
              'Name of an FA pre-trade allocation group whose member accounts should receive the invest/divest instructions. Use `"All"` to target every account under the advisor. When supplied, each `amtToInvest` value in `modelList` is divided equally across the resolved group members. Mutually exclusive with `account` and `accountList`.\n',
            examples: ['Group1'],
          })
          .exactOptional(),
        modelList: z
          .array(
            z.object({
              investCurrency: z
                .string()
                .meta({
                  description: 'Currency (ISO 4217) of the invest/divest amount.',
                  examples: ['USD'],
                })
                .exactOptional(),
              amtToInvest: z
                .number()
                .meta({
                  description:
                    'Amount of cash to invest into the model. Use a negative value to divest.',
                  examples: [1000],
                })
                .exactOptional(),
              model: z
                .string()
                .meta({
                  description: 'Destination model for the invest/divest instruction.',
                  examples: ['MODEL-API-DEMO'],
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'List of invest/divest instructions, one per model destination.' }),
        subscriptionKey: z
          .string()
          .meta({ description: 'Subscription key. Send an empty string on the initial request.' })
          .exactOptional(),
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
    sValidator('param', z.object({ typecode: TypecodesSchema })),
    sValidator(
      'json',
      z.object({
        enabled: z
          .boolean()
          .meta({ description: 'the notification should be enabled or disabled.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/account',
    sValidator(
      'json',
      z.object({
        acctId: z
          .string()
          .meta({
            description: 'Identifier for the unique account to retrieve information from.',
            examples: ['U1234567'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/api/iserver/account/allocation/group', (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/api/iserver/account/allocation/group',
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .meta({
            description:
              'Name used to refer to your allocation group. If prev_name is specified, this will become the new name of the group.',
            examples: ['Group_1_NetLiq'],
          }),
        prev_name: z
          .string()
          .meta({
            description:
              'Can be used to rename a group. Using this field will recognize the previous name, while the "name" filed will mark the updated name.',
            examples: ['Group_0_NetLiq'],
          })
          .exactOptional(),
        accounts: z
          .array(
            z.object({
              name: z
                .string()
                .meta({
                  description: 'The accountId of a given sub-account.',
                  examples: ['U1234567'],
                }),
              amount: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description:
                    'The total distribution value for each sub-account for user-defined allocation methods.',
                  examples: [10],
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'An array of accounts that should be held in the allocation group and, if using a User-specified allocaiton method, the value correlated to the allocation.',
          }),
        default_method: AllocationMethodSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/account/allocation/group',
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .meta({
            description:
              'Name used to refer to your allocation group. If prev_name is specified, this will become the new name of the group.',
            examples: ['Group_1_NetLiq'],
          }),
        accounts: z
          .array(
            z.object({
              name: z
                .string()
                .meta({
                  description: 'The accountId of a given sub-account.',
                  examples: ['U1234567'],
                }),
              amount: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description:
                    'The total distribution value for each sub-account for user-defined allocation methods.',
                  examples: [10],
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'An array of accounts that should be held in the allocation group and, if using a User-specified allocaiton method, the value correlated to the allocation.',
          }),
        default_method: AllocationMethodSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/account/allocation/group/delete',
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .meta({
            description: 'Name of an existing allocation group.',
            examples: ['Group_1_NetLiq'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/account/allocation/group/single',
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .meta({
            description: 'Name of an existing allocation group.',
            examples: ['Group_1_NetLiq'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/api/iserver/account/allocation/presets', (c) => { throw new Error('Not implemented') })
  .post('/v1/api/iserver/account/allocation/presets', sValidator('json', PresetsSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/api/iserver/account/:accountId/alert',
    sValidator('param', z.object({ accountId: z.string().meta({ examples: ['U1234567'] }) })),
    sValidator('json', AlertCreationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/account/:accountId/alert/activate',
    sValidator('param', z.object({ accountId: z.string().meta({ examples: ['U1234567'] }) })),
    sValidator('json', AlertActivationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/account/:accountId/order/:orderId',
    sValidator(
      'param',
      z.object({
        accountId: z.string().meta({ examples: ['DU123456'] }),
        orderId: z.string().meta({ examples: ['1799796559'] }),
      }),
    ),
    sValidator('json', SingleOrderSubmissionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/api/iserver/account/:accountId/order/:orderId',
    sValidator(
      'param',
      z.object({
        accountId: z.string().meta({ examples: ['DU123456'] }),
        orderId: z.string().meta({ examples: ['1799796559'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        extOperator: z.string().exactOptional(),
        manualIndicator: z.stringbool().exactOptional(),
        manualCancelTime: z
          .string()
          .meta({ examples: ['1799796559'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/account/:accountId/orders',
    sValidator('param', z.object({ accountId: z.string().meta({ examples: ['DU123456'] }) })),
    sValidator('json', OrdersSubmissionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/account/:accountId/orders/whatif',
    sValidator('param', z.object({ accountId: z.string().meta({ examples: ['DU123456'] }) })),
    sValidator('json', OrdersSubmissionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/account/:modelCode/orders',
    sValidator('param', z.object({ modelCode: z.string().meta({ examples: ['Sample-Model'] }) })),
    sValidator(
      'json',
      z.object({
        orders: z
          .array(
            z.object({
              acctId: z
                .string()
                .meta({
                  description: 'Sub-account identifier the order applies to under the model.',
                  examples: ['DU12345'],
                })
                .exactOptional(),
              conid: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description: 'Contract identifier for the instrument to trade.',
                  examples: [265598],
                })
                .exactOptional(),
              conidex: z
                .string()
                .meta({
                  description:
                    'Combined contract identifier and routing destination in the form `<conid>@<exchange>`. Optional; if omitted, IBKR default routing is used.\n',
                  examples: ['265598@SMART'],
                })
                .exactOptional(),
              secType: z
                .string()
                .meta({
                  description: 'Security type (e.g. `STK`, `OPT`, `FUT`, `CASH`).',
                  examples: ['STK'],
                })
                .exactOptional(),
              cOID: z
                .string()
                .meta({
                  description:
                    'Client order identifier. Must be unique per order and can be used to correlate submissions with downstream events.\n',
                  examples: ['my-model-order-001'],
                })
                .exactOptional(),
              parentId: z
                .string()
                .meta({
                  description:
                    '`cOID` of the parent order when submitting child orders in a bracket or OCA group.\n',
                })
                .exactOptional(),
              orderType: z
                .enum(['MKT', 'LMT', 'STP', 'STOP_LIMIT', 'MIDPRICE', 'TRAIL', 'TRAILLMT'])
                .meta({ description: 'Order type.', examples: ['MKT'] })
                .exactOptional(),
              listingExchange: z
                .string()
                .meta({
                  description: 'Preferred listing exchange for the instrument.',
                  examples: ['SMART'],
                })
                .exactOptional(),
              isSingleGroup: z
                .boolean()
                .meta({ description: 'True to submit the order set as a single OCA group.' })
                .exactOptional(),
              outsideRTH: z
                .boolean()
                .meta({
                  description: 'True to allow the order to execute outside regular trading hours.',
                })
                .exactOptional(),
              price: z
                .number()
                .meta({
                  description: 'Limit price. Required for `LMT` and `STOP_LIMIT` order types.',
                })
                .exactOptional(),
              auxPrice: z
                .number()
                .meta({
                  description:
                    'Stop or trailing price. Required for `STP`, `STOP_LIMIT`, and trailing order types.',
                })
                .exactOptional(),
              side: z
                .enum(['BUY', 'SELL'])
                .meta({ description: 'Order side.', examples: ['BUY'] })
                .exactOptional(),
              ticker: z
                .string()
                .meta({ description: 'Instrument ticker symbol.', examples: ['AAPL'] })
                .exactOptional(),
              tif: z
                .enum(['DAY', 'IOC', 'GTC', 'OPG', 'PAX', 'ERL', 'EPD'])
                .meta({ description: 'Time in force for the order.', examples: ['DAY'] })
                .exactOptional(),
              trailingAmt: z
                .number()
                .meta({ description: 'Trailing amount for `TRAIL` / `TRAILLMT` order types.' })
                .exactOptional(),
              trailingType: z
                .enum(['amt', '%'])
                .meta({ description: 'Trailing amount type.' })
                .exactOptional(),
              referrer: z
                .string()
                .meta({
                  description: 'Optional referrer identifier used for internal tracking.',
                  examples: ['ModelPortfolio'],
                })
                .exactOptional(),
              quantity: z
                .number()
                .meta({
                  description: 'Share quantity to trade. Mutually exclusive with `cashQty`.',
                  examples: [100],
                })
                .exactOptional(),
              cashQty: z
                .number()
                .meta({
                  description:
                    'Cash-denominated quantity to trade. Mutually exclusive with `quantity`.',
                })
                .exactOptional(),
              fxQty: z
                .number()
                .meta({ description: 'FX quantity for currency conversion orders.' })
                .exactOptional(),
              useAdaptive: z
                .boolean()
                .meta({ description: 'True to route the order using the IB Adaptive algorithm.' })
                .exactOptional(),
              isCcyConv: z
                .boolean()
                .meta({ description: 'True if the order is a currency conversion order.' })
                .exactOptional(),
              allocationMethod: z
                .string()
                .meta({
                  description:
                    "FA allocation method used to distribute the order across the model's sub-accounts (e.g. `AvailableEquity`, `NetLiq`, `EqualQuantity`, `PctChange`).\n",
                  examples: ['AvailableEquity'],
                })
                .exactOptional(),
              strategy: z
                .string()
                .meta({ description: 'Optional algorithmic execution strategy name.' })
                .exactOptional(),
              strategyParameters: z
                .object({})
                .meta({ description: 'Parameters passed to the selected algorithmic strategy.' })
                .exactOptional(),
            }),
          )
          .meta({
            description: 'Collection of order instructions to submit against the model portfolio.',
          }),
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
      z.object({
        conid: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Contract identifier for the interested contract.' }),
        isBuy: z
          .boolean()
          .default(true)
          .meta({
            description:
              'Side of the market rules apply too. Set to true for Buy Orders, set to false for Sell orders.',
          })
          .exactOptional(),
        modifyOrder: z
          .boolean()
          .default(false)
          .meta({ description: 'Used to find trading rules related to an existing order.' })
          .exactOptional(),
        orderId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Specify the order identifier used for tracking a given order.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/dynaccount',
    sValidator(
      'json',
      z.object({
        acctId: z
          .string()
          .meta({
            description: 'The account ID that should be set for future requests.',
            examples: ['U1234567'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/marketdata/unsubscribe',
    sValidator(
      'json',
      z.object({
        conid: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The IB contract ID of the instrument whose market data feed is to be unsubscribed.',
            examples: [265598],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/notification',
    sValidator(
      'json',
      z.object({
        orderId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'IB-assigned order identifier obtained from the ntf websocket message that delivered the server prompt.',
            examples: [987654321],
          })
          .exactOptional(),
        reqId: z
          .string()
          .meta({
            description:
              'IB-assigned request identifier obtained from the ntf websocket message that delivered the server prompt.',
            examples: ['12345'],
          })
          .exactOptional(),
        text: z
          .string()
          .meta({
            description:
              'The selected value from the "options" array delivered in the server prompt ntf websocket message.',
            examples: ['Yes'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/questions/suppress',
    sValidator(
      'json',
      z.object({
        messageIds: z
          .array(
            z
              .enum([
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
              ])
              .meta({
                description:
                  'A warning message to be pre-approved.\n  * `o163` - The following order exceeds the price percentage limit\n  * `o354` - """You are submitting an order without market data. We strongly recommend against this as it may result in erroneous and unexpected trades. Are you sure you want to submit this order?"""\n  * `o382` - The following value exceeds the tick size limit\n  * `o383` - """The following order \\""BUY 650 AAPL NASDAQ.NMS\\"" size exceeds the Size Limit of 500.\\nAre you sure you want to submit this order?"""\n  * `o403` - """This order will most likely trigger and fill immediately.\\nAre you sure you want to submit this order?"""\n  * `o451` - """The following order \\""BUY 650 AAPL NASDAQ.NMS\\"" value estimate of 124,995.00 USD exceeds \\nthe Total Value Limit of 100,000 USD.\\nAre you sure you want to submit this order?"""\n  * `o2136` - Mixed allocation order warning\n  * `o2137` - Cross side order warning\n  * `o2165` - Warns that instrument does not support trading in fractions outside regular trading hours\n  * `o10082` - Called Bond warning\n  * `o10138` - The following order size modification exceeds the size modification limit.\n  * `o10151` - Warns about risks with Market Orders\n  * `o10152` - Warns about risks associated with stop orders once they become active\n  * `o10153` - <h4>Confirm Mandatory Cap Price</h4>To avoid trading at a price that is not consistent with a fair and orderly market, IB may set a cap (for a buy order) or sell order). THIS MAY CAUSE AN ORDER THAT WOULD OTHERWISE BE MARKETABLE TO NOT BE TRADED.\n  * `o10164` - """Traders are responsible for understanding cash quantity details, which are provided on a best efforts basis only."""\n  * `o10223` - """<h4>Cash Quantity Order Confirmation</h4>Orders that express size using a monetary value (cash quantity) are provided on a non-guaranteed basis. The system simulates the order by cancelling it once the specified amount is spent (for buy orders) or collected (for sell orders). In addition to the monetary value, the order uses a maximum size that is calculated using the Cash Quantity Estimate Factor, which you can modify in Presets."""\n  * `o10288` - Warns about risks associated with market orders for Crypto\n  * `o10331` - """You are about to submit a stop order. Please be aware of the various stop order types available and the risks associated with each one.\\nAre you sure you want to submit this order?"""\n  * `o10332` - OSL Digital Securities LTD Crypto Order Warning\n  * `o10333` - Option Exercise at the Money warning\n  * `o10334` - Warns that order will be placed into current omnibus account instead of currently selected global account.\n  * `o10335` - Serves internal Rapid Entry window.\n  * `o10336` - This security has limited liquidity. If you choose to trade this security, there is a heightened risk that you may not be able to close your position at the time you wish, at a price you wish, and/or without incurring a loss. Confirm that you understand the risks of trading illiquid securities.\n  * `Are you sure you want to submit this order?\n  * `p6` - This order will be distributed over multiple accounts. We strongly suggest you familiarize yourself with our allocation facilities before submitting orders.\n  * `p12` - "If your order is not immediately executable, our systems may, depending on market conditions, reject your order if its limit price is more than the allowed amount away from the reference price at that time. If this happens, you will not receive a fill. This is a control designed to ensure that we comply with our regulatory obligations to avoid submitting disruptive orders to the marketplace.\\\\nUse the Price Management Algo?"\n',
              }),
          )
          .meta({
            description: 'Array of order reply messageId identifier strings to be suppressed.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/api/iserver/questions/suppress/reset', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/api/iserver/reply/:replyId',
    sValidator(
      'param',
      z.object({
        replyId: z.string().meta({ examples: ['99097238-9824-4830-84ef-46979aa22593'] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        confirmed: z
          .boolean()
          .meta({
            description:
              'Value of true answers the question in the affirmative and proceeds with order submission.',
          })
          .exactOptional(),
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
      z.object({
        symbol: z
          .string()
          .meta({
            description:
              'The ticker symbol, bond issuer type, or company name of the equity you are looking to trade.',
            examples: ['AAPL'],
          })
          .exactOptional(),
        secType: z.enum(['STK', 'IND', 'BOND']).default('STK').exactOptional(),
        name: z
          .stringbool()
          .meta({
            description:
              "Denotes if the symbol value is the ticker symbol or part of the company's name.",
          })
          .exactOptional(),
        more: z.stringbool().exactOptional(),
        fund: z.stringbool().meta({ description: 'fund search' }).exactOptional(),
        fundFamilyConidEx: z.string().exactOptional(),
        pattern: z.stringbool().meta({ description: 'pattern search' }).exactOptional(),
        referrer: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/secdef/search',
    sValidator(
      'json',
      z.object({
        symbol: z
          .string()
          .meta({
            description:
              'The ticker symbol, bond issuer type, or company name of the equity you are looking to trade.',
            examples: ['AAPL'],
          }),
        secType: z
          .enum(['STK', 'IND', 'BOND'])
          .default('STK')
          .meta({
            description:
              'Available underlying security types:\n  * `STK` - Represents an underlying as a Stock security type.\n  * `IND` - Represents an underlying as an Index security type.\n  * `BOND` - Represents an underlying as a Bond security type.\n',
          })
          .exactOptional(),
        name: z
          .boolean()
          .meta({
            description:
              "Denotes if the symbol value is the ticker symbol or part of the company's name.",
          })
          .exactOptional(),
        more: z.boolean().exactOptional(),
        fund: z.boolean().meta({ description: 'fund search' }).exactOptional(),
        fundFamilyConidEx: z.string().exactOptional(),
        pattern: z.boolean().meta({ description: 'pattern search' }).exactOptional(),
        referrer: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/watchlist',
    sValidator('query', z.object({ id: z.string().meta({ examples: ['1234'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/watchlist',
    sValidator(
      'json',
      z.object({
        id: z
          .string()
          .meta({
            description:
              'Must be a number, digits 0-9 only. Must be unique relative to other watchlist IDs.',
          }),
        name: z
          .string()
          .meta({
            description: 'Arbitrary human-readable name to be displayed in TWS and Client Portal.',
          }),
        rows: z
          .array(
            z.object({ C: z.string().meta({ description: 'Conid as string.' }).exactOptional() }),
          )
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'Array of JSON objects corresponding to watchlist rows, one per instruments.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/api/iserver/watchlist',
    sValidator('query', z.object({ id: z.string().meta({ examples: ['1234'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/api/logout', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/api/oauth/access_token',
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'OAuth oauth_verifier="1e1dc5666e87ca5a18e0",oauth_token="e0d75b4c5c1d2c0f2af7",oauth_consumer_key="TESTCONS",oauth_nonce="v235...456h",oauth_signature="af1%252...0nd2",oauth_signature_method="RSA-SHA256",oauth_timestamp="1714489450",realm="test_realm"',
            ],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/oauth/live_session_token',
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'OAuth diffie_hellman_challenge="b393...g6f3",oauth_token="56786fc07bcbabc4584",oauth_consumer_key="TESTCONS",oauth_nonce="v235...456h",oauth_signature="af1%252...0nd2",oauth_signature_method="RSA-SHA256",oauth_timestamp="1714489460",realm="test_realm"',
            ],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/oauth/request_token',
    sValidator('header', z.object({ authorization: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/pa/allocation',
    sValidator(
      'json',
      z.object({
        acctIds: z.array(
          z
            .string()
            .meta({
              description: 'Include each account ID as a string to receive data for.',
              examples: ['DU123456'],
            }),
        ),
        type: z
          .enum(['FINANCIAL_INSTRUMENT', 'ASSET_CLASS', 'SECTOR', 'REGION', 'COUNTRY', 'ALL'])
          .meta({
            description:
              'The allocation category type. One of FINANCIAL_INSTRUMENT, ASSET_CLASS, SECTOR, REGION, COUNTRY, or ALL. Case insensitive. When ALL is specified, the response includes allocations for every category type.\n',
          }),
        currency: z
          .string()
          .default('USD')
          .meta({
            description:
              'Three character currency code. The base currency to use for the NAV calculation in the response.\n',
          })
          .exactOptional(),
        date: z
          .string()
          .meta({
            description:
              'Optional. Formatted as yyyymmdd. If specified, should be prior to the current day. If not specified, request will be for the current day. If the request is for current day and current day data is not available, then the response will be for the previous business day.\n',
          })
          .exactOptional(),
        model: z
          .string()
          .meta({
            description: 'Optional. Model portfolio name to use for the allocation calculation.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/pa/allperiods',
    sValidator(
      'query',
      z.object({
        param: z
          .string()
          .meta({
            description: 'only one account. If defined, accounts passed in request body ignored',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        acctIds: z
          .array(z.string().meta({ examples: ['["DU123456"]'] }))
          .meta({
            description:
              'An array of strings containing each account identifier to retrieve performance details for.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/pa/performance',
    sValidator(
      'json',
      z.object({
        acctIds: z
          .array(z.any())
          .meta({
            description:
              'An array of strings containing each account identifier to retrieve performance details for.',
          })
          .exactOptional(),
        period: z
          .enum(['1D', '7D', 'MTD', '1M', '3M', '6M', '12M', 'YTD'])
          .default('12M')
          .meta({
            description:
              'Specify the period for which the account should be analyzed. Available period lengths:\n  * `1D` - The last 24 hours.\n  * `7D` - The last 7 full days.\n  * `MTD` - Performance since the 1st of the month.\n  * `1M` - A full calendar month from the last full trade day.\n  * `3M` - 3 full calendar months from the last full trade day.\n  * `6M` - 6 full calendar months from the last full trade day.\n  * `12M` - 12 full calendar month from the last full trade day.\n  * `YTD` - Performance since January 1st.\n',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/pa/transactions',
    sValidator(
      'json',
      z.object({
        acctIds: z
          .array(
            z
              .string()
              .meta({
                description: 'Include each account ID as a string to receive data for.',
                examples: ['DU123456'],
              }),
          )
          .exactOptional(),
        conids: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'Include contract ID to receive data for.  Conids may be passed as integers or strings. Only supports one contract id at a time.\n',
                examples: [265598],
              }),
          )
          .exactOptional(),
        currency: z
          .string()
          .default('USD')
          .meta({ description: 'Define the currency to display price amounts with.' })
          .exactOptional(),
        days: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(90n)
          .meta({ description: 'Specify the number of days to receive transaction data for.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/portfolio/:accountId/positions/invalidate',
    sValidator(
      'param',
      z.object({
        accountId: z
          .string()
          .meta({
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
    sValidator(
      'param',
      z.object({
        accountId: z
          .string()
          .meta({ description: 'The account identifier to receive information for' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/contract/trading-schedule',
    sValidator(
      'query',
      z.object({
        conid: z
          .string()
          .meta({
            description: 'Provide the contract identifier to retrieve the trading schedule for.',
          }),
        exchange: z
          .string()
          .meta({
            description:
              'Accepts the exchange to retrieve data from. Primary exchange is assumed by default.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/api/forecast/category/tree', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/api/forecast/contract/details',
    sValidator(
      'query',
      z.object({
        conid: z
          .string()
          .meta({
            description: 'Provide the contract identifier to retrieve the information for.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/forecast/contract/market',
    sValidator(
      'query',
      z.object({
        underlyingConid: z
          .string()
          .meta({ description: 'Underlying event index contract identifier.' }),
        exchange: z
          .string()
          .meta({ description: 'Exchange to filter contract by.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/forecast/contract/rules',
    sValidator(
      'query',
      z.object({
        conid: z
          .string()
          .meta({ description: 'Provide the contract identifier to retrieve rules for.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/forecast/contract/schedules',
    sValidator(
      'query',
      z.object({
        conid: z
          .string()
          .meta({
            description: 'Provide the contract identifier to retrieve the trading schedule for.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/api/fyi/deliveryoptions', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/api/fyi/disclaimer/:typecode',
    sValidator('param', z.object({ typecode: TypecodesSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/api/fyi/disclaimer/:typecode',
    sValidator('param', z.object({ typecode: TypecodesSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/fyi/notifications',
    sValidator(
      'query',
      z.object({
        max: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'Specify the maximum number of notifications to receive. Can request a maximum of 10 notifications.\n',
            examples: [10],
          }),
        include: z
          .any()
          .meta({
            description: 'Include only the specified typecode notifications in the request.',
          })
          .exactOptional(),
        exclude: z
          .any()
          .meta({
            description: 'Include all subscribed notifications except the typecodes passed here.',
          })
          .exactOptional(),
        id: z
          .any()
          .meta({
            description:
              'if more required, notifcationId of last notification should be used to define next batch border',
          })
          .exactOptional(),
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
      z.object({
        alertId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'alert identifier, internally referenced as order id' }),
      }),
    ),
    sValidator('query', z.object({ type: z.literal('Q').meta({ description: 'queryType' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/api/iserver/account/allocation/accounts', (c) => { throw new Error('Not implemented') })
  .get('/v1/api/iserver/account/allocation/models', (c) => { throw new Error('Not implemented') })
  .get('/v1/api/iserver/account/mta', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/api/iserver/account/order/status/:orderId',
    sValidator(
      'param',
      z.object({
        orderId: z
          .string()
          .meta({
            description: 'The IB-assigned order ID of the desired order ticket.',
            examples: ['1799796559'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/account/orders',
    sValidator(
      'query',
      z.object({
        filters: z
          .enum([
            'inactive',
            'pending_submit',
            'pre_submitted',
            'submitted',
            'filled',
            'pending_cancel',
            'cancelled',
            'warn_state',
            'sort_by_time',
          ])
          .meta({ examples: ['filled'] })
          .exactOptional(),
        force: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/api/iserver/account/pnl/partitioned', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/api/iserver/account/search/:searchPattern',
    sValidator(
      'param',
      z.object({
        searchPattern: z
          .string()
          .meta({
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
    sValidator(
      'query',
      z.object({
        days: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [3] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/account/:accountId/alerts',
    sValidator(
      'param',
      z.object({
        accountId: z
          .string()
          .meta({
            description: 'Identifier for the unique account to retrieve information from.',
            examples: ['U1234567'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/account/:accountId/summary',
    sValidator(
      'param',
      z.object({
        accountId: z
          .string()
          .meta({
            description: 'Pass the account identifier to receive information for.',
            examples: ['U1234567'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/account/:accountId/summary/available_funds',
    sValidator(
      'param',
      z.object({
        accountId: z
          .string()
          .meta({
            description: 'Pass the account identifier to receive information for.',
            examples: ['U1234567'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/account/:accountId/summary/balances',
    sValidator(
      'param',
      z.object({
        accountId: z
          .string()
          .meta({
            description: 'Pass the account identifier to receive information for.',
            examples: ['U1234567'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/account/:accountId/summary/margins',
    sValidator(
      'param',
      z.object({
        accountId: z
          .string()
          .meta({
            description: 'Pass the account identifier to receive information for.',
            examples: ['U1234567'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/account/:accountId/summary/market_value',
    sValidator(
      'param',
      z.object({
        accountId: z
          .string()
          .meta({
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
    sValidator(
      'param',
      z.object({
        conid: z
          .string()
          .meta({ description: 'Contract identifier for the requested contract of interest.' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        algos: z
          .enum(['Adaptive', 'Vwap'])
          .meta({
            description:
              'List of algo ids delimited by ";" to filter by. Max of 8 algos ids can be specified. Case sensitive to algo id.\n',
          })
          .exactOptional(),
        addDescription: z.coerce
          .bigint()
          .pipe(z.union([z.literal(0n), z.literal(1n)]))
          .default(0n)
          .meta({
            description:
              'Whether or not to add algo descriptions to response. Set to 1 for yes, 0 for no.',
          })
          .exactOptional(),
        addParams: z.coerce
          .bigint()
          .pipe(z.union([z.literal(0n), z.literal(1n)]))
          .default(0n)
          .meta({
            description: 'Whether or not to show algo parameters. Set to 1 for yes, 0 for no.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/contract/:conid/info',
    sValidator(
      'param',
      z.object({
        conid: z
          .string()
          .meta({
            description: 'Contract identifier for the requested contract of interest.',
            examples: ['265598'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/contract/:conid/info-and-rules',
    sValidator(
      'param',
      z.object({
        conid: z
          .string()
          .meta({
            description: 'Contract identifier for the requested contract of interest.',
            examples: ['265598'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/currency/pairs',
    sValidator(
      'query',
      z.object({
        currency: z
          .string()
          .meta({
            description: 'Specify the target currency you would like to receive official pairs of.',
            examples: ['USD'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/exchangerate',
    sValidator(
      'query',
      z.object({
        target: z
          .string()
          .meta({
            description: 'Specify the quote currency to request data for.',
            examples: ['EUR'],
          }),
        source: z
          .string()
          .meta({
            description: 'Specify the base currency to request data for.',
            examples: ['USD'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/marketdata/history',
    sValidator(
      'query',
      z.object({
        conid: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [265598] }),
        period: z
          .string()
          .default('1d')
          .meta({ examples: ['6d'] }),
        bar: z
          .string()
          .default('1min')
          .meta({ examples: ['5min'] }),
        exchange: z
          .string()
          .meta({ examples: ['NASDAQ'] })
          .exactOptional(),
        outsideRth: z.stringbool().default(false).exactOptional(),
        startTime: UtcDateTimeSchema.exactOptional(),
        direction: z.coerce
          .bigint()
          .pipe(z.union([z.literal(-1n), z.literal(1n)]))
          .default(-1n)
          .exactOptional(),
        source: z
          .string()
          .default('Last')
          .meta({ examples: ['Midpoint'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/marketdata/snapshot',
    sValidator(
      'query',
      z.object({
        conids: z
          .string()
          .meta({
            description:
              'Contract identifiers for the contracts of interest. May provide a comma-separated series of contract identifiers. A maximum of 100 conids may be specified at one time.\n',
            examples: ['265598,8314'],
          }),
        fields: MdFieldsSchema.exactOptional(),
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
      z.object({
        symbol: z
          .string()
          .meta({ description: 'This should always be set to "BOND"', examples: ['BOND'] }),
        issuerId: z
          .string()
          .meta({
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
    sValidator(
      'query',
      z.object({
        conid: z
          .string()
          .meta({
            description:
              'Contract identifier of the underlying. May also pass the final derivative conid directly.',
            examples: ['265598'],
          })
          .exactOptional(),
        sectype: z
          .any()
          .meta({ description: 'Security type of the requested contract of interest.' })
          .exactOptional(),
        month: z
          .any()
          .meta({ description: 'Expiration month for the given derivative.' })
          .exactOptional(),
        exchange: z
          .any()
          .meta({
            description:
              'Designate the exchange you wish to receive information for in relation to the contract.',
          })
          .exactOptional(),
        strike: z
          .any()
          .meta({ description: 'Set the strike price for the requested contract details' })
          .exactOptional(),
        right: z
          .enum(['C', 'P'])
          .meta({
            description:
              'Set the right for the given contract. * `C` - for Call options. * `P` - for Put options.\n',
          })
          .exactOptional(),
        issuerId: z
          .string()
          .meta({
            description: 'Set the issuerId for the given bond issuer type.',
            examples: ['e1234567'],
          })
          .exactOptional(),
        filters: z
          .any()
          .meta({
            description:
              'comma separted list of additional filters. Applicable when SecTyp is BOND',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/secdef/strikes',
    sValidator(
      'query',
      z.object({
        conid: z
          .string()
          .meta({
            description:
              'Contract identifier of the underlying. May also pass the final derivative conid directly.',
            examples: ['265598'],
          }),
        sectype: z
          .enum(['OPT', 'FOP', 'WAR'])
          .meta({
            description:
              'Security type of the requested contract of interest. Valid asset classes are:\n * `FOP` - Futures Option\n * `OPT` - Option\n * `WAR` - Warrant\n',
          }),
        month: z
          .string()
          .meta({
            description:
              'Expiration month for the given derivative. Expiration months can be retrieved from /iserver/secdef/search under an {object}/sections/{object}/months\n',
            examples: ['JAN24'],
          }),
        exchange: z
          .string()
          .default('SMART')
          .meta({
            description:
              'Exchange from which derivatives should be retrieved from. This field is mandatory when requesting Futures Options strikes.\n',
            examples: ['CME'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/watchlists',
    sValidator(
      'query',
      z.object({
        SC: z
          .literal('USER_WATCHLIST')
          .meta({ examples: ['USER_WATCHLIST'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/api/portfolio/accounts', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/api/portfolio/positions/:conid',
    sValidator(
      'param',
      z.object({
        conid: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description: 'Conid of the instrument for which positions are requested.',
            examples: [8314],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/api/portfolio/subaccounts', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/api/portfolio/subaccounts2',
    sValidator(
      'param',
      z.object({
        accountId: z.string().meta({ description: 'accountId', examples: ['DU123456'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        nocache: z
          .stringbool()
          .default(false)
          .meta({ description: 'Set if request should be made without caching.' })
          .exactOptional(),
        page: z.coerce
          .bigint()
          .pipe(z.int64().min(0n))
          .meta({
            description:
              'Page number of sub-accounts to return. Indexed from 0. Sub-accounts returned per page depends on pageSize.',
            examples: [2],
          })
          .exactOptional(),
        pageSize: z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(1000n))
          .default(20n)
          .meta({ description: 'Number of accounts to return per page.', examples: [2] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/portfolio/:accountId/allocation',
    sValidator(
      'param',
      z.object({
        accountId: z.string().meta({ description: 'Account ID whose allocations are requested.' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        model: z
          .string()
          .meta({
            description:
              'Model code to be used with the request. Use syntax model=MP.{modelCode} to query allocations within a specific model portfolio.',
            examples: ['MP.Sample-Model'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/portfolio/:accountId/combo/positions',
    sValidator(
      'query',
      z.object({
        nocache: z
          .stringbool()
          .default(false)
          .meta({ description: 'Set if request should be made without caching.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/portfolio/:accountId/ledger',
    sValidator(
      'param',
      z.object({
        accountId: z
          .string()
          .meta({
            description: 'Account ID whose ledger data is requested.',
            examples: ['DU123456'],
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        model: z
          .string()
          .meta({
            description:
              'Model code to be used with the request. Use syntax model=MP.{modelCode} to query ledger data within a specific model portfolio.',
            examples: ['MP.Sample-Model'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/portfolio/:accountId/meta',
    sValidator(
      'param',
      z.object({
        accountId: z
          .string()
          .meta({
            description: 'Account ID whose attributes are requested.',
            examples: ['DU123456'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/portfolio/:accountId/position/:conid',
    sValidator(
      'param',
      z.object({
        accountId: z
          .string()
          .meta({
            description: 'Account ID whose position in the given instrument is requested.',
            examples: ['DU123456'],
          }),
        conid: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description: 'Conid of the instrument whose position in the account is requested.',
            examples: [265598],
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        model: z
          .string()
          .meta({
            description:
              'Model code to be used with the request. Use syntax model=MP.{modelCode} to query positions within a specific model portfolio.',
            examples: ['MP.Sample-Model'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/portfolio/:accountId/positions/:pageId',
    sValidator(
      'param',
      z.object({
        accountId: z
          .string()
          .meta({
            description: 'Account ID whose positions are requested.',
            examples: ['DU123456'],
          }),
        pageId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'Paginates positions response. Indexed from 0. Max 100 positions returned per page. Defaulted to 0.',
            examples: [1],
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        model: z
          .string()
          .meta({
            description:
              'Model code to be used with the request. Use syntax model=MP.{modelCode} to query positions within a specific model portfolio.',
            examples: ['MP.Sample-Model'],
          })
          .exactOptional(),
        sort: z
          .any()
          .meta({
            description:
              'sorting of result positions by specified field. Defaulted to "name" field.',
            examples: ['name'],
          })
          .exactOptional(),
        direction: z
          .any()
          .meta({
            description:
              'Sorting direction. Possible values "a" - ascending, "d" - descending. Defaulted to "a"',
            examples: ['a'],
          })
          .exactOptional(),
        waitForSecDef: z
          .stringbool()
          .meta({
            description:
              'Forcing to wait for all security definition to be received. If false, position may not have secDef portion',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/portfolio/:accountId/summary',
    sValidator(
      'param',
      z.object({
        accountId: z.string().meta({ description: 'accountId', examples: ['DU123456'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        model: z
          .string()
          .meta({
            description:
              'Model code to be used with the request. Use syntax model=MP.{modelCode} to query summary data within a specific model portfolio.',
            examples: ['MP.Sample-Model'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/portfolio2/:accountId/positions',
    sValidator(
      'param',
      z.object({
        accountId: z.string().meta({ description: 'accountId', examples: ['DU123456'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        model: z
          .string()
          .meta({
            description:
              'Model code to be used with the request. Use syntax model=MP.{modelCode} to query positions within a specific model portfolio.',
            examples: ['MP.Sample-Model'],
          })
          .exactOptional(),
        direction: z
          .enum(['a', 'd'])
          .default('a')
          .meta({
            description:
              'The chronologic order of orders to sort by.\n  * `a` - Display in ascending order.\n  * `d` - Display in descending order.\n',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/api/sso/validate', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/api/trsrv/all-conids',
    sValidator(
      'query',
      z.object({
        exchange: z
          .string()
          .meta({
            description: 'Exchange from which derivatives should be retrieved from.',
            examples: ['AMEX'],
          }),
        assetClass: z.any().default('STK').meta({ description: 'asset class' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/trsrv/futures',
    sValidator(
      'query',
      z.object({
        symbols: z
          .string()
          .meta({
            description:
              'Indicate the symbol(s) of the underlier you are trying to retrieve futures on. Accepts comma delimited string of symbols.',
            examples: ['ES,MES'],
          }),
        exchange: z
          .string()
          .meta({ description: 'Primary listing exchange for the Future.', examples: ['CME'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/trsrv/secdef',
    sValidator(
      'query',
      z.object({
        conids: z
          .string()
          .meta({
            description: 'A comma separated series of contract IDs.',
            examples: ['265598,8314'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/trsrv/secdef/schedule',
    sValidator(
      'query',
      z.object({
        assetClass: z
          .enum(['STK', 'OPT', 'FUT', 'CFD', 'WAR', 'SWP', 'FND', 'BND', 'ICS'])
          .meta({
            description:
              'Specify the security type of the given contract. Valid asset classes are:\n * `STK` - Stock\n * `OPT` - Option\n * `FUT` - Future\n * `CFD` - Contract for Difference\n * `WAR` - Warrant\n * `SWP` - Forex\n * `FND` - Mutual Fund\n * `BND` - Bond\n * `ICS` - Inter-Commodity Spread\n',
          }),
        symbol: z
          .string()
          .meta({ description: 'Specify the symbol for your contract.', examples: ['AAPL'] }),
        exchange: z
          .string()
          .meta({
            description: 'Specify the primary exchange of your contract.',
            examples: ['NASDAQ'],
          })
          .exactOptional(),
        exchangeFilter: z
          .string()
          .meta({
            description: 'Specify all exchanges you want to retrieve data from.',
            examples: ['AMEX,NASDAQ,NYSE'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/trsrv/stocks',
    sValidator(
      'query',
      z.object({
        symbols: z
          .string()
          .meta({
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
    sValidator(
      'query',
      z.object({
        bearer_token: z
          .string()
          .meta({
            examples: [
              'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJXRUJfQVBJIiwiYXVkIjoiMTA3MzAzMDQwIiwiaXNzIjoiY29tLmliLnNzbyIsImlhdCI6MTc2ODQ5MTU5MjI3MSwianRpIjoiNTc0NDA3M2VkMjFmMzVmYzEzY2Q0OGMwMzFmZDQ1YTZkMzBmYTgxYiIsImN0cCI6InRlc3RfRFU1MjQwNjg1In0.Idv3egiV0T29ndJjnSpZO8bJc4xQXuHj6W0mzVpZ3Lo',
            ],
          })
          .exactOptional(),
        oauth_token: z
          .string()
          .meta({ examples: ['a1b2c3d4'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({ connection: z.literal('Upgrade'), upgrade: z.literal('websocket') }),
    ),
    sValidator(
      'cookie',
      z.object({ api: z.string().meta({ examples: ['c8fh17fnjr01hfnrh39rhfh8shd1hd93'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/api/fyi/deliveryoptions/email',
    sValidator(
      'query',
      z.object({
        enabled: z
          .any()
          .meta({
            description:
              'Enable or disable your email. Value format: true: Enable; false: Disable\n',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/api/fyi/notifications/:notificationId',
    sValidator(
      'param',
      z.object({
        notificationId: z
          .any()
          .meta({
            description:
              'Code used to signify a specific notification to mark. Value received from /fyi/notifications',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/api/fyi/deliveryoptions/:deviceId',
    sValidator(
      'param',
      z.object({
        deviceId: z
          .any()
          .meta({
            description:
              "Display the device identifier to delete from IB's saved list. Can be retrieved from /fyi/deliveryoptions.\n",
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/api/iserver/account/:accountId/alert/:alertId',
    sValidator(
      'param',
      z.object({
        accountId: z.string().meta({ examples: ['U1234567'] }),
        alertId: z
          .string()
          .meta({
            description:
              'order_id returned from the original alert creation, or from the list of available alerts.',
            examples: ['9876543210'],
          }),
      }),
    ),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
