import { Type, type Static } from 'typebox'

export const TransactionsSchema = Type.Object(
  {
    cashier: Type.Optional(
      Type.String({ description: 'Pretty print of counter signing party', examples: ['Miller'] }),
    ),
    timeStamp: Type.Optional(
      Type.Integer({
        description: 'Cross signed timestamp of transaction',
        examples: [1606777200000],
      }),
    ),
    txid: Type.Optional(
      Type.String({
        description: 'Unique hash of this transaction as provided by counter signing party',
        examples: ['722d30b2-b46f-4ed4-a8cd-16d262180d37'],
      }),
    ),
    txtype: Type.Optional(
      Type.String({
        description: 'Type of transaction per cashier implementation and schema',
        examples: ['bank.incGSB'],
      }),
    ),
    value: Type.Optional(
      Type.Integer({ description: 'Amount covered by transaction', examples: [1337] }),
    ),
  },
  { ref: 'Transactions' },
)

export type Transactions = Static<typeof TransactionsSchema>

export const BalanceSchema = Type.Object(
  {
    balance: Type.Optional(
      Type.Integer({ description: 'Sum owned - sum due by account', examples: [20] }),
    ),
    haben: Type.Optional(Type.Integer({ description: 'Sum owned by account', examples: [20] })),
    soll: Type.Optional(Type.Integer({ description: 'Sum due by account', examples: [20] })),
    txs: Type.Optional(Type.Array(TransactionsSchema)),
    variation: Type.Optional(
      Type.Union(
        [
          Type.Literal('gsb'),
          Type.Literal('erzeugung'),
          Type.Literal('eigenstrom'),
          Type.Literal('co2'),
          Type.Literal('baeume'),
        ],
        { description: 'Type of subbalance (sub account)' },
      ),
    ),
  },
  { ref: 'Balance' },
)

export type Balance = Static<typeof BalanceSchema>

export const DispatchLocationSchema = Type.Object(
  {
    energy: Type.Optional(
      Type.Number({ description: 'Percentage of energy', examples: [0.2345677] }),
    ),
    location: Type.Optional(
      Type.Object(
        {},
        { description: 'GeoJSON encoded location of target or source of green energy.' },
      ),
    ),
  },
  { ref: 'DispatchLocation' },
)

export type DispatchLocation = Static<typeof DispatchLocationSchema>

export const ForecastItemSchema = Type.Object(
  {
    co2_g_oekostrom: Type.Optional(
      Type.Integer({
        description: 'CO2 footprint in Gramm per kwh (only Green Power)',
        examples: [23],
      }),
    ),
    energyprice: Type.Optional(
      Type.Number({
        description: 'Local/regional energyprice modification (cent per kWh or euro per MWh).',
        examples: [-0.219],
      }),
    ),
    epochtime: Type.Optional(
      Type.Integer({ description: 'Timestamps in Seconds', examples: [1609293600] }),
    ),
    gsi: Type.Optional(
      Type.Integer({
        description: 'Actual GreenPowerIndex for given Timestamp (between 0-100)',
        examples: [43],
      }),
    ),
    scaled: Type.Optional(
      Type.Boolean({ description: 'Indicates if scaling is in operation to predict values' }),
    ),
    sci: Type.Optional(
      Type.Integer({ description: 'Subindex just for Solar Energy', examples: [43] }),
    ),
    timeStamp: Type.Optional(
      Type.Integer({
        description: 'Timestamp in Standard Milliseconds',
        examples: [1609293600000],
      }),
    ),
  },
  { ref: 'ForecastItem' },
)

export type ForecastItem = Static<typeof ForecastItemSchema>

export const MarketDataSchema = Type.Object(
  {
    end_timestamp: Type.Optional(
      Type.Integer({
        description: 'Timestamp in Standard Milliseconds',
        examples: [1609293600000],
      }),
    ),
    marketprice: Type.Optional(
      Type.Number({
        description: 'Actual Marketprice for regional green power in EUR per MWh',
        examples: [43],
      }),
    ),
    start_timestamp: Type.Optional(
      Type.Integer({
        description: 'Timestamp in Standard Milliseconds',
        examples: [1609293600000],
      }),
    ),
  },
  { ref: 'MarketData' },
)

export type MarketData = Static<typeof MarketDataSchema>

export const Tariffh0Schema = Type.Object(
  {
    ap: Type.Optional(
      Type.Integer({
        description: 'Energy price in cent per kwh. (Arbeitspreis) including all taxes and fees.',
        examples: [22.12],
      }),
    ),
    gp: Type.Optional(
      Type.Integer({
        description: 'Base price in euro per montah (Grundpreis) including all taxes and fees.',
        examples: [7.5],
      }),
    ),
  },
  { ref: 'Tariffh0' },
)

export type Tariffh0 = Static<typeof Tariffh0Schema>

export const Componentsh0Schema = Type.Cyclic(
  {
    Componentsh0Schema: Type.Object({
      components: Type.Optional(
        Type.Array(Type.Ref('Componentsh0Schema'), { description: 'Sub components of this price' }),
      ),
      describtion: Type.Optional(
        Type.String({
          description: 'What is this price component about',
          examples: ['Grundgebühr'],
        }),
      ),
      mutlityplier: Type.Optional(
        Type.String({ description: 'Frequency/dependency of component', examples: ['month'] }),
      ),
      per: Type.Optional(
        Type.Number({
          description: 'Single unit price multiyplier is based on',
          examples: [0.012],
        }),
      ),
      sum: Type.Optional(
        Type.Number({
          description: 'Total sum in Euro for this price component.',
          examples: [22.12],
        }),
      ),
    }),
  },
  'Componentsh0Schema',
  { ref: 'componentsh0' },
)

export type Componentsh0 = Static<typeof Componentsh0Schema>

export const EaseeChargerSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'Given ID by easee api', examples: ['EH780684'] }),
    ),
    lastSession: Type.Optional(
      Type.String({ description: 'lastSession Info as given by easee API' }),
    ),
    name: Type.Optional(Type.String({ description: 'Name set for charger' })),
  },
  { ref: 'easee-charger' },
)

export type EaseeCharger = Static<typeof EaseeChargerSchema>

export const OmmetersSchema = Type.Object(
  {
    currentScalingFactor: Type.Optional(
      Type.Integer({ description: 'Factor imposed on metered current by a transducer' }),
    ),
    loadProfileType: Type.Optional(
      Type.String({ description: 'Metering load profile type associated with the meter' }),
    ),
    location: Type.Optional(
      Type.String({ description: 'Basic address information for geo coding' }),
    ),
    manufacturerId: Type.Optional(Type.String({ description: 'DLMS manufacturerId' })),
    measurementType: Type.Optional(
      Type.String({ description: 'Physical quantity being measured by the meter' }),
    ),
    meta: Type.Optional(Type.String({ description: 'Statistical metadata for this household' })),
    meterId: Type.Optional(
      Type.String({
        description: 'identifier to be used in other methods like readings or activities.',
        examples: [
          'gAAAAABgsYVSfcCjJZV5w2wGBTzOXCihY7dMaDyypwcbJzAELvxeCDaXiy65H2QwtY-7usSOfoqEIomTJjQb1yyIXZfFnTY2pmLgIu_DVw1rjppFte56yWBD5Fgrmbh2KyOkMNUr8zxO',
        ],
      }),
    ),
    scalingFactor: Type.Optional(
      Type.Integer({
        description: 'Factor imposed on metered current AND voltage by a transducer',
      }),
    ),
    type: Type.Optional(Type.String({ description: 'Device type of the meter' })),
    voltageScalingFactor: Type.Optional(
      Type.Integer({ description: 'Factor imposed on metered voltage by a transducer' }),
    ),
  },
  { ref: 'ommeters' },
)

export type Ommeters = Static<typeof OmmetersSchema>
