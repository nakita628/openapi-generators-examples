import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reqID: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description: 'Request identifier to uniquely track a request.',
              jsonSchemaExamples: [540608],
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/fa-preset/save',
    sValidator('json', Schema.toStandardSchemaV1(ModelPresetsResponseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/is-full-master',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reqID: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description: 'Request identifier to uniquely track a request.',
              jsonSchemaExamples: [398899],
            }),
          subscriptionKey: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Subscription key. Send an empty string on the initial request.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/accounts-details',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          calcPnls: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Determine if Profit and Loss values' }),
          ),
          model: Schema.optionalKey(
            Schema.String.annotate({ description: 'Request model to pull account details from.' }),
          ),
          reqID: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'Request identifier to uniquely track a request.',
                jsonSchemaExamples: [540608],
              }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reqID: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description: 'Request identifier to uniquely track a request.',
              jsonSchemaExamples: [398899],
            }),
          subscriptionKey: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Subscription key. Send an empty string on the initial request.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/invest-divest',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reqID: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'Request identifier to uniquely track a request.' }),
          ),
          model: Schema.optionalKey(
            Schema.String.annotate({ description: 'Define the model to invest accounts into.' }),
          ),
          accountList: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                account: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Account identifier to invest.' }),
                ),
                amtToInvest: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'Amount of cash to invest in the model from the account.',
                  }),
                ),
              }),
            ).annotate({ description: 'Collection of accounts to invest in a model.' }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reqID: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'Request identifier to uniquely track a request.' }),
          ),
          model: Schema.optionalKey(
            Schema.String.annotate({ description: 'Define the model to retrieve accounts from.' }),
          ),
          subscriptionStatus: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'Describes if the model is in polling mode.' }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reqID: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description: 'Request identifier to uniquely track a request.',
              jsonSchemaExamples: [540608],
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/positions',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reqID: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'Request identifier to uniquely track a request.',
                jsonSchemaExamples: [540609],
              }),
          ),
          model: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name of your model.',
              jsonSchemaExamples: ['Sample-Model'],
            }),
          ),
          sortField: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description:
                "Field to sort the response by.\n  * `actual` - Current actual model allocation for the instrument.\n  * `actualRangeMax` - Maximum actual model allocation allowed for the instrument.\n  * `actualRangeMin` - Minimum actual model allocation allowed for the instrument.\n  * `ccy` - Currency of the instrument.\n  * `conid` - Contract identifier, or conid.\n  * `dlv` - Market value.\n  * `instrumentImbalance` - How far an instrument's actual allocation is from its model.\n  * `instrument` - Symbol of the security.\n  * `mv` - Market value of the model position.\n  * `position` - Number of shares held by the model.\n  * `target` - Target percentage of an instrument held within a model.\n",
            }),
          ),
          sortDirection: Schema.optionalKey(
            Schema.Literals(['ASC', 'DESC']).annotate({
              description:
                'Direction to sort the request by.\n * `ASC` - Sort from greatest to smallest.\n * `DESC` - Sort from smallest to greatest.\n',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'Maximum number of positions to return.',
                jsonSchemaExamples: [10],
              }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reqID: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description: 'Request identifier to uniquely track a request.',
              jsonSchemaExamples: [398899],
            }),
          model: Schema.String.annotate({
            description: 'Name of the model to rebalance.',
            jsonSchemaExamples: ['Sample-Model'],
          }),
          subscriptionKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subscription key returned by a prior polling response. Send an empty string on the initial request; supply the returned key on follow-up poll requests.\n',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/rebalance/to-new-targets',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reqID: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description: 'Request identifier to uniquely track a request.',
              jsonSchemaExamples: [398896],
            }),
          model: Schema.String.annotate({
            description: 'Name of the model to rebalance.',
            jsonSchemaExamples: ['Sample-Model'],
          }),
          positionTargets: Schema.Array(
            Schema.Struct({
              conid: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({
                    description: 'Contract identifier for the instrument to target.',
                    jsonSchemaExamples: [1715006],
                  }),
              ),
              target: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Target allocation for the instrument, expressed as a fraction of the model (e.g. `0.3` = 30%).',
                  jsonSchemaExamples: [0],
                }),
              ),
              locked: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the target is locked and should not be adjusted by the rebalancer.',
                }),
              ),
            }),
          ).annotate({ description: 'Full replacement list of position targets for the model.' }),
          cashTargets: Schema.Array(
            Schema.Struct({
              ccy: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Currency code of the cash target (ISO 4217).',
                  jsonSchemaExamples: ['USD'],
                }),
              ),
              target: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Target allocation for the currency, expressed as a fraction of the model.',
                  jsonSchemaExamples: [0],
                }),
              ),
              locked: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the cash target is locked and should not be adjusted by the rebalancer.',
                }),
              ),
            }),
          ).annotate({
            description: 'Full replacement list of currency cash targets for the model.',
          }),
          subscriptionKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subscription key returned by a prior polling response. Send an empty string on the initial request; supply the returned key on follow-up poll requests.\n',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/rebalance/to-specific-targets',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reqID: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description: 'Request identifier to uniquely track a request.',
              jsonSchemaExamples: [398899],
            }),
          model: Schema.String.annotate({
            description: 'Name of the model to rebalance.',
            jsonSchemaExamples: ['MODEL-API-DEMO'],
          }),
          positionTargets: Schema.Array(
            Schema.Struct({
              conid: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({
                    description: 'Contract identifier for the instrument to target.',
                    jsonSchemaExamples: [268084],
                  }),
              ),
              target: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Target allocation for the instrument, expressed as a fraction of the model.',
                  jsonSchemaExamples: [0],
                }),
              ),
              locked: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the target is locked and should not be adjusted by the rebalancer.',
                }),
              ),
            }),
          ).annotate({
            description:
              'Position targets to override for the model. Only these instruments are adjusted; the rest of the model is preserved.',
          }),
          subscriptionKey: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Subscription key. Send an empty string on the initial request.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/save',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cashTargets: Schema.Array(
            Schema.Struct({
              ccy: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Currency code to hold positions.',
                  jsonSchemaExamples: ['USD'],
                }),
              ),
              target: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'Percentage of model to distribute to the given currency.',
                  jsonSchemaExamples: [0],
                }),
              ),
            }),
          ).annotate({ description: 'Array target cash objects' }),
          desc: Schema.String.annotate({
            description: 'Personal description of model to read in IBKR GUI elements.',
          }),
          isStatic: Schema.Boolean.annotate({
            description:
              'Determine if investing and rebalancing should be handled statically or dynamically.\n * `true` - Static models will always use the original targets.\n * `false` - Dynamic models will adjust allocation in response to market movements.\n',
          }),
          model: Schema.String.annotate({
            description: 'Name of your model.',
            jsonSchemaExamples: ['Sample-Model'],
          }),
          positionTargets: Schema.Array(
            Schema.Struct({
              conid: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({
                    description: 'Contract identifier, conid, to designate which security to hold.',
                    jsonSchemaExamples: [265598],
                  }),
              ),
              target: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'Percentage of model to distribute to the given currency.',
                  jsonSchemaExamples: [0],
                }),
              ),
            }),
          ).annotate({ description: 'List containing all contracts to hold in the model.' }),
          reqID: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description: 'Request identifier to uniquely track a request.',
              jsonSchemaExamples: [540607],
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/submit-transfers',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reqID: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'Request identifier to uniquely track a request.' }),
          ),
          fpOrderId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'Order identifier to monitor the order transmissions. Will be set to a valid id if and only if any transfers are present in the response. Otherwise, -1 is returned.',
              }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reqID: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'Request identifier to uniquely track a request.',
                jsonSchemaExamples: [540609],
              }),
          ),
          model: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name of your model.',
              jsonSchemaExamples: ['Sample-Model'],
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reqID: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description: 'Request identifier to uniquely track a request.',
              jsonSchemaExamples: [398889],
            }),
          account: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Single U-account identifier submitting the invest/divest instructions. Mutually exclusive with `accountList` and `group`.\n',
              jsonSchemaExamples: ['DU12349'],
            }),
          ),
          accountList: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Explicit list of U-account identifiers to invest/divest. Each `amtToInvest` value in `modelList` is divided equally across the listed accounts. Mutually exclusive with `account` and `group`.\n',
              jsonSchemaExamples: [['DU12349', 'DU12350', 'DU12351']],
            }),
          ),
          group: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of an FA pre-trade allocation group whose member accounts should receive the invest/divest instructions. Use `"All"` to target every account under the advisor. When supplied, each `amtToInvest` value in `modelList` is divided equally across the resolved group members. Mutually exclusive with `account` and `accountList`.\n',
              jsonSchemaExamples: ['Group1'],
            }),
          ),
          modelList: Schema.Array(
            Schema.Struct({
              investCurrency: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Currency (ISO 4217) of the invest/divest amount.',
                  jsonSchemaExamples: ['USD'],
                }),
              ),
              amtToInvest: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Amount of cash to invest into the model. Use a negative value to divest.',
                  jsonSchemaExamples: [1000],
                }),
              ),
              model: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Destination model for the invest/divest instruction.',
                  jsonSchemaExamples: ['MODEL-API-DEMO'],
                }),
              ),
            }),
          ).annotate({
            description: 'List of invest/divest instructions, one per model destination.',
          }),
          subscriptionKey: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Subscription key. Send an empty string on the initial request.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fyi/deliveryoptions/device',
    sValidator('json', Schema.toStandardSchemaV1(FyiEnableDeviceOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fyi/settings/:typecode',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ typecode: TypecodesSchema }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'the notification should be enabled or disabled.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acctId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Identifier for the unique account to retrieve information from.',
              jsonSchemaExamples: ['U1234567'],
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description:
              'Name used to refer to your allocation group. If prev_name is specified, this will become the new name of the group.',
            jsonSchemaExamples: ['Group_1_NetLiq'],
          }),
          prev_name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Can be used to rename a group. Using this field will recognize the previous name, while the "name" filed will mark the updated name.',
              jsonSchemaExamples: ['Group_0_NetLiq'],
            }),
          ),
          accounts: Schema.Array(
            Schema.Struct({
              name: Schema.String.annotate({
                description: 'The accountId of a given sub-account.',
                jsonSchemaExamples: ['U1234567'],
              }),
              amount: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({
                    description:
                      'The total distribution value for each sub-account for user-defined allocation methods.',
                    jsonSchemaExamples: [10],
                  }),
              ),
            }),
          ).annotate({
            description:
              'An array of accounts that should be held in the allocation group and, if using a User-specified allocaiton method, the value correlated to the allocation.',
          }),
          default_method: AllocationMethodSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/account/allocation/group',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description:
              'Name used to refer to your allocation group. If prev_name is specified, this will become the new name of the group.',
            jsonSchemaExamples: ['Group_1_NetLiq'],
          }),
          accounts: Schema.Array(
            Schema.Struct({
              name: Schema.String.annotate({
                description: 'The accountId of a given sub-account.',
                jsonSchemaExamples: ['U1234567'],
              }),
              amount: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({
                    description:
                      'The total distribution value for each sub-account for user-defined allocation methods.',
                    jsonSchemaExamples: [10],
                  }),
              ),
            }),
          ).annotate({
            description:
              'An array of accounts that should be held in the allocation group and, if using a User-specified allocaiton method, the value correlated to the allocation.',
          }),
          default_method: AllocationMethodSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/account/allocation/group/delete',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description: 'Name of an existing allocation group.',
            jsonSchemaExamples: ['Group_1_NetLiq'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/account/allocation/group/single',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description: 'Name of an existing allocation group.',
            jsonSchemaExamples: ['Group_1_NetLiq'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/api/iserver/account/allocation/presets', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/api/iserver/account/allocation/presets',
    sValidator('json', Schema.toStandardSchemaV1(PresetsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/account/:accountId/alert',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String.annotate({ jsonSchemaExamples: ['U1234567'] }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AlertCreationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/account/:accountId/alert/activate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String.annotate({ jsonSchemaExamples: ['U1234567'] }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AlertActivationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/account/:accountId/order/:orderId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({ jsonSchemaExamples: ['DU123456'] }),
          orderId: Schema.String.annotate({ jsonSchemaExamples: ['1799796559'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SingleOrderSubmissionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/api/iserver/account/:accountId/order/:orderId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({ jsonSchemaExamples: ['DU123456'] }),
          orderId: Schema.String.annotate({ jsonSchemaExamples: ['1799796559'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          extOperator: Schema.optionalKey(Schema.String),
          manualIndicator: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          manualCancelTime: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1799796559'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/account/:accountId/orders',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String.annotate({ jsonSchemaExamples: ['DU123456'] }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OrdersSubmissionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/account/:accountId/orders/whatif',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String.annotate({ jsonSchemaExamples: ['DU123456'] }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OrdersSubmissionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/account/:modelCode/orders',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          modelCode: Schema.String.annotate({ jsonSchemaExamples: ['Sample-Model'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orders: Schema.Array(
            Schema.Struct({
              acctId: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Sub-account identifier the order applies to under the model.',
                  jsonSchemaExamples: ['DU12345'],
                }),
              ),
              conid: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({
                    description: 'Contract identifier for the instrument to trade.',
                    jsonSchemaExamples: [265598],
                  }),
              ),
              conidex: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Combined contract identifier and routing destination in the form `<conid>@<exchange>`. Optional; if omitted, IBKR default routing is used.\n',
                  jsonSchemaExamples: ['265598@SMART'],
                }),
              ),
              secType: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Security type (e.g. `STK`, `OPT`, `FUT`, `CASH`).',
                  jsonSchemaExamples: ['STK'],
                }),
              ),
              cOID: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Client order identifier. Must be unique per order and can be used to correlate submissions with downstream events.\n',
                  jsonSchemaExamples: ['my-model-order-001'],
                }),
              ),
              parentId: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    '`cOID` of the parent order when submitting child orders in a bracket or OCA group.\n',
                }),
              ),
              orderType: Schema.optionalKey(
                Schema.Literals([
                  'MKT',
                  'LMT',
                  'STP',
                  'STOP_LIMIT',
                  'MIDPRICE',
                  'TRAIL',
                  'TRAILLMT',
                ]).annotate({ description: 'Order type.', jsonSchemaExamples: ['MKT'] }),
              ),
              listingExchange: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Preferred listing exchange for the instrument.',
                  jsonSchemaExamples: ['SMART'],
                }),
              ),
              isSingleGroup: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'True to submit the order set as a single OCA group.',
                }),
              ),
              outsideRTH: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'True to allow the order to execute outside regular trading hours.',
                }),
              ),
              price: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'Limit price. Required for `LMT` and `STOP_LIMIT` order types.',
                }),
              ),
              auxPrice: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Stop or trailing price. Required for `STP`, `STOP_LIMIT`, and trailing order types.',
                }),
              ),
              side: Schema.optionalKey(
                Schema.Literals(['BUY', 'SELL']).annotate({
                  description: 'Order side.',
                  jsonSchemaExamples: ['BUY'],
                }),
              ),
              ticker: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Instrument ticker symbol.',
                  jsonSchemaExamples: ['AAPL'],
                }),
              ),
              tif: Schema.optionalKey(
                Schema.Literals(['DAY', 'IOC', 'GTC', 'OPG', 'PAX', 'ERL', 'EPD']).annotate({
                  description: 'Time in force for the order.',
                  jsonSchemaExamples: ['DAY'],
                }),
              ),
              trailingAmt: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'Trailing amount for `TRAIL` / `TRAILLMT` order types.',
                }),
              ),
              trailingType: Schema.optionalKey(
                Schema.Literals(['amt', '%']).annotate({ description: 'Trailing amount type.' }),
              ),
              referrer: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Optional referrer identifier used for internal tracking.',
                  jsonSchemaExamples: ['ModelPortfolio'],
                }),
              ),
              quantity: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'Share quantity to trade. Mutually exclusive with `cashQty`.',
                  jsonSchemaExamples: [100],
                }),
              ),
              cashQty: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Cash-denominated quantity to trade. Mutually exclusive with `quantity`.',
                }),
              ),
              fxQty: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'FX quantity for currency conversion orders.',
                }),
              ),
              useAdaptive: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'True to route the order using the IB Adaptive algorithm.',
                }),
              ),
              isCcyConv: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'True if the order is a currency conversion order.',
                }),
              ),
              allocationMethod: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "FA allocation method used to distribute the order across the model's sub-accounts (e.g. `AvailableEquity`, `NetLiq`, `EqualQuantity`, `PctChange`).\n",
                  jsonSchemaExamples: ['AvailableEquity'],
                }),
              ),
              strategy: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Optional algorithmic execution strategy name.',
                }),
              ),
              strategyParameters: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description: 'Parameters passed to the selected algorithmic strategy.',
                }),
              ),
            }),
          ).annotate({
            description: 'Collection of order instructions to submit against the model portfolio.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/auth/ssodh/init',
    sValidator('json', Schema.toStandardSchemaV1(BrokerageSessionInitRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/api/iserver/auth/status', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/api/iserver/contract/rules',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conid: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'Contract identifier for the interested contract.' }),
          isBuy: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            description:
              'Side of the market rules apply too. Set to true for Buy Orders, set to false for Sell orders.',
          }),
          modifyOrder: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Used to find trading rules related to an existing order.' }),
          orderId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'Specify the order identifier used for tracking a given order.',
              }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/dynaccount',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acctId: Schema.String.annotate({
            description: 'The account ID that should be set for future requests.',
            jsonSchemaExamples: ['U1234567'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/marketdata/unsubscribe',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conid: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'The IB contract ID of the instrument whose market data feed is to be unsubscribed.',
                jsonSchemaExamples: [265598],
              }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'IB-assigned order identifier obtained from the ntf websocket message that delivered the server prompt.',
                jsonSchemaExamples: [987654321],
              }),
          ),
          reqId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'IB-assigned request identifier obtained from the ntf websocket message that delivered the server prompt.',
              jsonSchemaExamples: ['12345'],
            }),
          ),
          text: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The selected value from the "options" array delivered in the server prompt ntf websocket message.',
              jsonSchemaExamples: ['Yes'],
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messageIds: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              ]).annotate({
                description:
                  'A warning message to be pre-approved.\n  * `o163` - The following order exceeds the price percentage limit\n  * `o354` - """You are submitting an order without market data. We strongly recommend against this as it may result in erroneous and unexpected trades. Are you sure you want to submit this order?"""\n  * `o382` - The following value exceeds the tick size limit\n  * `o383` - """The following order \\""BUY 650 AAPL NASDAQ.NMS\\"" size exceeds the Size Limit of 500.\\nAre you sure you want to submit this order?"""\n  * `o403` - """This order will most likely trigger and fill immediately.\\nAre you sure you want to submit this order?"""\n  * `o451` - """The following order \\""BUY 650 AAPL NASDAQ.NMS\\"" value estimate of 124,995.00 USD exceeds \\nthe Total Value Limit of 100,000 USD.\\nAre you sure you want to submit this order?"""\n  * `o2136` - Mixed allocation order warning\n  * `o2137` - Cross side order warning\n  * `o2165` - Warns that instrument does not support trading in fractions outside regular trading hours\n  * `o10082` - Called Bond warning\n  * `o10138` - The following order size modification exceeds the size modification limit.\n  * `o10151` - Warns about risks with Market Orders\n  * `o10152` - Warns about risks associated with stop orders once they become active\n  * `o10153` - <h4>Confirm Mandatory Cap Price</h4>To avoid trading at a price that is not consistent with a fair and orderly market, IB may set a cap (for a buy order) or sell order). THIS MAY CAUSE AN ORDER THAT WOULD OTHERWISE BE MARKETABLE TO NOT BE TRADED.\n  * `o10164` - """Traders are responsible for understanding cash quantity details, which are provided on a best efforts basis only."""\n  * `o10223` - """<h4>Cash Quantity Order Confirmation</h4>Orders that express size using a monetary value (cash quantity) are provided on a non-guaranteed basis. The system simulates the order by cancelling it once the specified amount is spent (for buy orders) or collected (for sell orders). In addition to the monetary value, the order uses a maximum size that is calculated using the Cash Quantity Estimate Factor, which you can modify in Presets."""\n  * `o10288` - Warns about risks associated with market orders for Crypto\n  * `o10331` - """You are about to submit a stop order. Please be aware of the various stop order types available and the risks associated with each one.\\nAre you sure you want to submit this order?"""\n  * `o10332` - OSL Digital Securities LTD Crypto Order Warning\n  * `o10333` - Option Exercise at the Money warning\n  * `o10334` - Warns that order will be placed into current omnibus account instead of currently selected global account.\n  * `o10335` - Serves internal Rapid Entry window.\n  * `o10336` - This security has limited liquidity. If you choose to trade this security, there is a heightened risk that you may not be able to close your position at the time you wish, at a price you wish, and/or without incurring a loss. Confirm that you understand the risks of trading illiquid securities.\n  * `Are you sure you want to submit this order?\n  * `p6` - This order will be distributed over multiple accounts. We strongly suggest you familiarize yourself with our allocation facilities before submitting orders.\n  * `p12` - "If your order is not immediately executable, our systems may, depending on market conditions, reject your order if its limit price is more than the allowed amount away from the reference price at that time. If this happens, you will not receive a fill. This is a control designed to ensure that we comply with our regulatory obligations to avoid submitting disruptive orders to the marketplace.\\\\nUse the Price Management Algo?"\n',
              }),
            ).annotate({
              description: 'Array of order reply messageId identifier strings to be suppressed.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          replyId: Schema.String.annotate({
            jsonSchemaExamples: ['99097238-9824-4830-84ef-46979aa22593'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          confirmed: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Value of true answers the question in the affirmative and proceeds with order submission.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/scanner/run',
    sValidator('json', Schema.toStandardSchemaV1(IserverScannerRunRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/secdef/search',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ticker symbol, bond issuer type, or company name of the equity you are looking to trade.',
              jsonSchemaExamples: ['AAPL'],
            }),
          ),
          secType: Schema.Literals(['STK', 'IND', 'BOND']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('STK')),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  "Denotes if the symbol value is the ticker symbol or part of the company's name.",
              }),
          ),
          more: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          fund: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: 'fund search' }),
          ),
          fundFamilyConidEx: Schema.optionalKey(Schema.String),
          pattern: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: 'pattern search' }),
          ),
          referrer: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/secdef/search',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.String.annotate({
            description:
              'The ticker symbol, bond issuer type, or company name of the equity you are looking to trade.',
            jsonSchemaExamples: ['AAPL'],
          }),
          secType: Schema.Literals(['STK', 'IND', 'BOND'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('STK')))
            .annotate({
              description:
                'Available underlying security types:\n  * `STK` - Represents an underlying as a Stock security type.\n  * `IND` - Represents an underlying as an Index security type.\n  * `BOND` - Represents an underlying as a Bond security type.\n',
            }),
          name: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Denotes if the symbol value is the ticker symbol or part of the company's name.",
            }),
          ),
          more: Schema.optionalKey(Schema.Boolean),
          fund: Schema.optionalKey(Schema.Boolean.annotate({ description: 'fund search' })),
          fundFamilyConidEx: Schema.optionalKey(Schema.String),
          pattern: Schema.optionalKey(Schema.Boolean.annotate({ description: 'pattern search' })),
          referrer: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/watchlist',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['1234'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/watchlist',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            description:
              'Must be a number, digits 0-9 only. Must be unique relative to other watchlist IDs.',
          }),
          name: Schema.String.annotate({
            description: 'Arbitrary human-readable name to be displayed in TWS and Client Portal.',
          }),
          rows: Schema.Array(
            Schema.Struct({
              C: Schema.optionalKey(Schema.String.annotate({ description: 'Conid as string.' })),
            }),
          )
            .check(Schema.isUnique())
            .annotate({
              description:
                'Array of JSON objects corresponding to watchlist rows, one per instruments.',
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/api/iserver/watchlist',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['1234'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/api/logout', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/api/oauth/access_token',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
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
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/pa/allocation',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acctIds: Schema.Array(
            Schema.String.annotate({
              description: 'Include each account ID as a string to receive data for.',
              jsonSchemaExamples: ['DU123456'],
            }),
          ),
          type: Schema.Literals([
            'FINANCIAL_INSTRUMENT',
            'ASSET_CLASS',
            'SECTOR',
            'REGION',
            'COUNTRY',
            'ALL',
          ]).annotate({
            description:
              'The allocation category type. One of FINANCIAL_INSTRUMENT, ASSET_CLASS, SECTOR, REGION, COUNTRY, or ALL. Case insensitive. When ALL is specified, the response includes allocations for every category type.\n',
          }),
          currency: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('USD'))).annotate({
            description:
              'Three character currency code. The base currency to use for the NAV calculation in the response.\n',
          }),
          date: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. Formatted as yyyymmdd. If specified, should be prior to the current day. If not specified, request will be for the current day. If the request is for current day and current day data is not available, then the response will be for the previous business day.\n',
            }),
          ),
          model: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional. Model portfolio name to use for the allocation calculation.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/pa/allperiods',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          param: Schema.optionalKey(
            Schema.String.annotate({
              description: 'only one account. If defined, accounts passed in request body ignored',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acctIds: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['["DU123456"]'] })).annotate(
              {
                description:
                  'An array of strings containing each account identifier to retrieve performance details for.',
              },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acctIds: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description:
                'An array of strings containing each account identifier to retrieve performance details for.',
            }),
          ),
          period: Schema.Literals(['1D', '7D', 'MTD', '1M', '3M', '6M', '12M', 'YTD'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('12M')))
            .annotate({
              description:
                'Specify the period for which the account should be analyzed. Available period lengths:\n  * `1D` - The last 24 hours.\n  * `7D` - The last 7 full days.\n  * `MTD` - Performance since the 1st of the month.\n  * `1M` - A full calendar month from the last full trade day.\n  * `3M` - 3 full calendar months from the last full trade day.\n  * `6M` - 6 full calendar months from the last full trade day.\n  * `12M` - 12 full calendar month from the last full trade day.\n  * `YTD` - Performance since January 1st.\n',
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/pa/transactions',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acctIds: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'Include each account ID as a string to receive data for.',
                jsonSchemaExamples: ['DU123456'],
              }),
            ),
          ),
          conids: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                )
                .annotate({
                  description:
                    'Include contract ID to receive data for.  Conids may be passed as integers or strings. Only supports one contract id at a time.\n',
                  jsonSchemaExamples: [265598],
                }),
            ),
          ),
          currency: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('USD'))).annotate({
            description: 'Define the currency to display price amounts with.',
          }),
          days: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(90n)))
            .annotate({
              description: 'Specify the number of days to receive transaction data for.',
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/portfolio/:accountId/positions/invalidate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({
            description: 'Account ID whose cached portfolio positions will be discarded.',
            jsonSchemaExamples: ['DU123456'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/api/tickle', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/api/acesws/:accountId/signatures-and-owners',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({
            description: 'The account identifier to receive information for',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/contract/trading-schedule',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conid: Schema.String.annotate({
            description: 'Provide the contract identifier to retrieve the trading schedule for.',
          }),
          exchange: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Accepts the exchange to retrieve data from. Primary exchange is assumed by default.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/api/forecast/category/tree', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/api/forecast/contract/details',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conid: Schema.String.annotate({
            description: 'Provide the contract identifier to retrieve the information for.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/forecast/contract/market',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          underlyingConid: Schema.String.annotate({
            description: 'Underlying event index contract identifier.',
          }),
          exchange: Schema.optionalKey(
            Schema.String.annotate({ description: 'Exchange to filter contract by.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/forecast/contract/rules',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conid: Schema.String.annotate({
            description: 'Provide the contract identifier to retrieve rules for.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/forecast/contract/schedules',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conid: Schema.String.annotate({
            description: 'Provide the contract identifier to retrieve the trading schedule for.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/api/fyi/deliveryoptions', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/api/fyi/disclaimer/:typecode',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ typecode: TypecodesSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/api/fyi/disclaimer/:typecode',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ typecode: TypecodesSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/fyi/notifications',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({
            description:
              'Specify the maximum number of notifications to receive. Can request a maximum of 10 notifications.\n',
            jsonSchemaExamples: [10],
          }),
          include: Schema.optionalKey(
            Schema.Unknown.annotate({
              description: 'Include only the specified typecode notifications in the request.',
            }),
          ),
          exclude: Schema.optionalKey(
            Schema.Unknown.annotate({
              description: 'Include all subscribed notifications except the typecodes passed here.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'if more required, notifcationId of last notification should be used to define next batch border',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/api/fyi/settings', (c) => { throw new Error('Not implemented') })
  .get('/v1/api/fyi/unreadnumber', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/api/iserver/account/alert/:alertId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alertId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ description: 'alert identifier, internally referenced as order id' }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ type: Schema.Literal('Q').annotate({ description: 'queryType' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/api/iserver/account/allocation/accounts', (c) => { throw new Error('Not implemented') })
  .get('/v1/api/iserver/account/allocation/models', (c) => { throw new Error('Not implemented') })
  .get('/v1/api/iserver/account/mta', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/api/iserver/account/order/status/:orderId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderId: Schema.String.annotate({
            description: 'The IB-assigned order ID of the desired order ticket.',
            jsonSchemaExamples: ['1799796559'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/account/orders',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filters: Schema.optionalKey(
            Schema.Literals([
              'inactive',
              'pending_submit',
              'pre_submitted',
              'submitted',
              'filled',
              'pending_cancel',
              'cancelled',
              'warn_state',
              'sort_by_time',
            ]).annotate({ jsonSchemaExamples: ['filled'] }),
          ),
          force: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          searchPattern: Schema.String.annotate({
            description:
              'The pattern used to describe credentials to search for. Including part of part of an account ID will return the full value.',
            jsonSchemaExamples: ['U123'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/account/trades',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          days: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ jsonSchemaExamples: [3] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({
            description: 'Identifier for the unique account to retrieve information from.',
            jsonSchemaExamples: ['U1234567'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/account/:accountId/summary',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({
            description: 'Pass the account identifier to receive information for.',
            jsonSchemaExamples: ['U1234567'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/account/:accountId/summary/available_funds',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({
            description: 'Pass the account identifier to receive information for.',
            jsonSchemaExamples: ['U1234567'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/account/:accountId/summary/balances',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({
            description: 'Pass the account identifier to receive information for.',
            jsonSchemaExamples: ['U1234567'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/account/:accountId/summary/margins',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({
            description: 'Pass the account identifier to receive information for.',
            jsonSchemaExamples: ['U1234567'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/account/:accountId/summary/market_value',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({
            description: 'Pass the account identifier to receive information for.',
            jsonSchemaExamples: ['U1234567'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/api/iserver/accounts', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/api/iserver/contract/:conid/algos',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conid: Schema.String.annotate({
            description: 'Contract identifier for the requested contract of interest.',
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          algos: Schema.optionalKey(
            Schema.Literals(['Adaptive', 'Vwap']).annotate({
              description:
                'List of algo ids delimited by ";" to filter by. Max of 8 algos ids can be specified. Case sensitive to algo id.\n',
            }),
          ),
          addDescription: Schema.BigIntFromString.pipe(Schema.decodeTo(Schema.Literals([0n, 1n])))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0n)))
            .annotate({
              description:
                'Whether or not to add algo descriptions to response. Set to 1 for yes, 0 for no.',
            }),
          addParams: Schema.BigIntFromString.pipe(Schema.decodeTo(Schema.Literals([0n, 1n])))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0n)))
            .annotate({
              description: 'Whether or not to show algo parameters. Set to 1 for yes, 0 for no.',
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/contract/:conid/info',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conid: Schema.String.annotate({
            description: 'Contract identifier for the requested contract of interest.',
            jsonSchemaExamples: ['265598'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/contract/:conid/info-and-rules',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conid: Schema.String.annotate({
            description: 'Contract identifier for the requested contract of interest.',
            jsonSchemaExamples: ['265598'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/currency/pairs',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          currency: Schema.String.annotate({
            description: 'Specify the target currency you would like to receive official pairs of.',
            jsonSchemaExamples: ['USD'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/exchangerate',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target: Schema.String.annotate({
            description: 'Specify the quote currency to request data for.',
            jsonSchemaExamples: ['EUR'],
          }),
          source: Schema.String.annotate({
            description: 'Specify the base currency to request data for.',
            jsonSchemaExamples: ['USD'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/marketdata/history',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conid: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ jsonSchemaExamples: [265598] }),
          period: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1d'))).annotate(
            { jsonSchemaExamples: ['6d'] },
          ),
          bar: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1min'))).annotate({
            jsonSchemaExamples: ['5min'],
          }),
          exchange: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['NASDAQ'] })),
          outsideRth: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          startTime: Schema.optionalKey(UtcDateTimeSchema),
          direction: Schema.BigIntFromString.pipe(Schema.decodeTo(Schema.Literals([-1n, 1n]))).pipe(
            Schema.withDecodingDefaultType(Effect.succeed(-1n)),
          ),
          source: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('Last')),
          ).annotate({ jsonSchemaExamples: ['Midpoint'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/marketdata/snapshot',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conids: Schema.String.annotate({
            description:
              'Contract identifiers for the contracts of interest. May provide a comma-separated series of contract identifiers. A maximum of 100 conids may be specified at one time.\n',
            jsonSchemaExamples: ['265598,8314'],
          }),
          fields: Schema.optionalKey(MdFieldsSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/api/iserver/marketdata/unsubscribeall', (c) => { throw new Error('Not implemented') })
  .get('/v1/api/iserver/scanner/params', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/api/iserver/secdef/bond-filters',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.String.annotate({
            description: 'This should always be set to "BOND"',
            jsonSchemaExamples: ['BOND'],
          }),
          issuerId: Schema.String.annotate({
            description:
              'Specifies the issuerId of the bond issuer type. IssuerId can be retrieved from the /iserver/secdef/search endpoint searching for a genric bond symbol and using the BOND secType.\n',
            jsonSchemaExamples: ['e1400715'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/secdef/info',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conid: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Contract identifier of the underlying. May also pass the final derivative conid directly.',
              jsonSchemaExamples: ['265598'],
            }),
          ),
          sectype: Schema.optionalKey(
            Schema.Unknown.annotate({
              description: 'Security type of the requested contract of interest.',
            }),
          ),
          month: Schema.optionalKey(
            Schema.Unknown.annotate({ description: 'Expiration month for the given derivative.' }),
          ),
          exchange: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'Designate the exchange you wish to receive information for in relation to the contract.',
            }),
          ),
          strike: Schema.optionalKey(
            Schema.Unknown.annotate({
              description: 'Set the strike price for the requested contract details',
            }),
          ),
          right: Schema.optionalKey(
            Schema.Literals(['C', 'P']).annotate({
              description:
                'Set the right for the given contract. * `C` - for Call options. * `P` - for Put options.\n',
            }),
          ),
          issuerId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Set the issuerId for the given bond issuer type.',
              jsonSchemaExamples: ['e1234567'],
            }),
          ),
          filters: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'comma separted list of additional filters. Applicable when SecTyp is BOND',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conid: Schema.String.annotate({
            description:
              'Contract identifier of the underlying. May also pass the final derivative conid directly.',
            jsonSchemaExamples: ['265598'],
          }),
          sectype: Schema.Literals(['OPT', 'FOP', 'WAR']).annotate({
            description:
              'Security type of the requested contract of interest. Valid asset classes are:\n * `FOP` - Futures Option\n * `OPT` - Option\n * `WAR` - Warrant\n',
          }),
          month: Schema.String.annotate({
            description:
              'Expiration month for the given derivative. Expiration months can be retrieved from /iserver/secdef/search under an {object}/sections/{object}/months\n',
            jsonSchemaExamples: ['JAN24'],
          }),
          exchange: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('SMART')),
          ).annotate({
            description:
              'Exchange from which derivatives should be retrieved from. This field is mandatory when requesting Futures Options strikes.\n',
            jsonSchemaExamples: ['CME'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/watchlists',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          SC: Schema.optionalKey(
            Schema.Literal('USER_WATCHLIST').annotate({ jsonSchemaExamples: ['USER_WATCHLIST'] }),
          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conid: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({
            description: 'Conid of the instrument for which positions are requested.',
            jsonSchemaExamples: [8314],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/api/portfolio/subaccounts', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/api/portfolio/subaccounts2',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({
            description: 'accountId',
            jsonSchemaExamples: ['DU123456'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nocache: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({ description: 'Set if request should be made without caching.' }),
          page: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            ).annotate({
              description:
                'Page number of sub-accounts to return. Indexed from 0. Sub-accounts returned per page depends on pageSize.',
              jsonSchemaExamples: [2],
            }),
          ),
          pageSize: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
            Schema.isLessThanOrEqualToBigInt(1000n),
          )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20n)))
            .annotate({
              description: 'Number of accounts to return per page.',
              jsonSchemaExamples: [2],
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/portfolio/:accountId/allocation',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({
            description: 'Account ID whose allocations are requested.',
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          model: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Model code to be used with the request. Use syntax model=MP.{modelCode} to query allocations within a specific model portfolio.',
              jsonSchemaExamples: ['MP.Sample-Model'],
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nocache: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({ description: 'Set if request should be made without caching.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/portfolio/:accountId/ledger',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({
            description: 'Account ID whose ledger data is requested.',
            jsonSchemaExamples: ['DU123456'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          model: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Model code to be used with the request. Use syntax model=MP.{modelCode} to query ledger data within a specific model portfolio.',
              jsonSchemaExamples: ['MP.Sample-Model'],
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({
            description: 'Account ID whose attributes are requested.',
            jsonSchemaExamples: ['DU123456'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/portfolio/:accountId/position/:conid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({
            description: 'Account ID whose position in the given instrument is requested.',
            jsonSchemaExamples: ['DU123456'],
          }),
          conid: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({
            description: 'Conid of the instrument whose position in the account is requested.',
            jsonSchemaExamples: [265598],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          model: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Model code to be used with the request. Use syntax model=MP.{modelCode} to query positions within a specific model portfolio.',
              jsonSchemaExamples: ['MP.Sample-Model'],
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({
            description: 'Account ID whose positions are requested.',
            jsonSchemaExamples: ['DU123456'],
          }),
          pageId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({
            description:
              'Paginates positions response. Indexed from 0. Max 100 positions returned per page. Defaulted to 0.',
            jsonSchemaExamples: [1],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          model: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Model code to be used with the request. Use syntax model=MP.{modelCode} to query positions within a specific model portfolio.',
              jsonSchemaExamples: ['MP.Sample-Model'],
            }),
          ),
          sort: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'sorting of result positions by specified field. Defaulted to "name" field.',
              jsonSchemaExamples: ['name'],
            }),
          ),
          direction: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'Sorting direction. Possible values "a" - ascending, "d" - descending. Defaulted to "a"',
              jsonSchemaExamples: ['a'],
            }),
          ),
          waitForSecDef: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  'Forcing to wait for all security definition to be received. If false, position may not have secDef portion',
              }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({
            description: 'accountId',
            jsonSchemaExamples: ['DU123456'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          model: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Model code to be used with the request. Use syntax model=MP.{modelCode} to query summary data within a specific model portfolio.',
              jsonSchemaExamples: ['MP.Sample-Model'],
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({
            description: 'accountId',
            jsonSchemaExamples: ['DU123456'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          model: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Model code to be used with the request. Use syntax model=MP.{modelCode} to query positions within a specific model portfolio.',
              jsonSchemaExamples: ['MP.Sample-Model'],
            }),
          ),
          direction: Schema.Literals(['a', 'd'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('a')))
            .annotate({
              description:
                'The chronologic order of orders to sort by.\n  * `a` - Display in ascending order.\n  * `d` - Display in descending order.\n',
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/api/sso/validate', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/api/trsrv/all-conids',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          exchange: Schema.String.annotate({
            description: 'Exchange from which derivatives should be retrieved from.',
            jsonSchemaExamples: ['AMEX'],
          }),
          assetClass: Schema.Unknown.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('STK')),
          ).annotate({ description: 'asset class' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/trsrv/futures',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbols: Schema.String.annotate({
            description:
              'Indicate the symbol(s) of the underlier you are trying to retrieve futures on. Accepts comma delimited string of symbols.',
            jsonSchemaExamples: ['ES,MES'],
          }),
          exchange: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Primary listing exchange for the Future.',
              jsonSchemaExamples: ['CME'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/trsrv/secdef',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conids: Schema.String.annotate({
            description: 'A comma separated series of contract IDs.',
            jsonSchemaExamples: ['265598,8314'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/trsrv/secdef/schedule',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assetClass: Schema.Literals([
            'STK',
            'OPT',
            'FUT',
            'CFD',
            'WAR',
            'SWP',
            'FND',
            'BND',
            'ICS',
          ]).annotate({
            description:
              'Specify the security type of the given contract. Valid asset classes are:\n * `STK` - Stock\n * `OPT` - Option\n * `FUT` - Future\n * `CFD` - Contract for Difference\n * `WAR` - Warrant\n * `SWP` - Forex\n * `FND` - Mutual Fund\n * `BND` - Bond\n * `ICS` - Inter-Commodity Spread\n',
          }),
          symbol: Schema.String.annotate({
            description: 'Specify the symbol for your contract.',
            jsonSchemaExamples: ['AAPL'],
          }),
          exchange: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Specify the primary exchange of your contract.',
              jsonSchemaExamples: ['NASDAQ'],
            }),
          ),
          exchangeFilter: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Specify all exchanges you want to retrieve data from.',
              jsonSchemaExamples: ['AMEX,NASDAQ,NYSE'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/trsrv/stocks',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbols: Schema.String.annotate({
            description:
              'Comma-separated list of stock symbols. Symbols must contain only capitalized letters.',
            jsonSchemaExamples: ['AAPL,IBKR'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/ws',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bearer_token: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJXRUJfQVBJIiwiYXVkIjoiMTA3MzAzMDQwIiwiaXNzIjoiY29tLmliLnNzbyIsImlhdCI6MTc2ODQ5MTU5MjI3MSwianRpIjoiNTc0NDA3M2VkMjFmMzVmYzEzY2Q0OGMwMzFmZDQ1YTZkMzBmYTgxYiIsImN0cCI6InRlc3RfRFU1MjQwNjg1In0.Idv3egiV0T29ndJjnSpZO8bJc4xQXuHj6W0mzVpZ3Lo',
              ],
            }),
          ),
          oauth_token: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['a1b2c3d4'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connection: Schema.Literal('Upgrade'),
          upgrade: Schema.Literal('websocket'),
        }),
      ),
    ),
    sValidator(
      'cookie',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api: Schema.String.annotate({ jsonSchemaExamples: ['c8fh17fnjr01hfnrh39rhfh8shd1hd93'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/api/fyi/deliveryoptions/email',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.Unknown.annotate({
            description:
              'Enable or disable your email. Value format: true: Enable; false: Disable\n',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/api/fyi/notifications/:notificationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          notificationId: Schema.Unknown.annotate({
            description:
              'Code used to signify a specific notification to mark. Value received from /fyi/notifications',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/api/fyi/deliveryoptions/:deviceId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deviceId: Schema.Unknown.annotate({
            description:
              "Display the device identifier to delete from IB's saved list. Can be retrieved from /fyi/deliveryoptions.\n",
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/api/iserver/account/:accountId/alert/:alertId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({ jsonSchemaExamples: ['U1234567'] }),
          alertId: Schema.String.annotate({
            description:
              'order_id returned from the original alert creation, or from the list of available alerts.',
            jsonSchemaExamples: ['9876543210'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
