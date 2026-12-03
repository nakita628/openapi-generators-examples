import { Schema } from 'effect'

export const TransactionsSchema = Schema.Struct({
  cashier: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Pretty print of counter signing party',
      jsonSchemaExamples: ['Miller'],
    }),
  ),
  timeStamp: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Cross signed timestamp of transaction',
      jsonSchemaExamples: [1606777200000],
    }),
  ),
  txid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique hash of this transaction as provided by counter signing party',
      jsonSchemaExamples: ['722d30b2-b46f-4ed4-a8cd-16d262180d37'],
    }),
  ),
  txtype: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of transaction per cashier implementation and schema',
      jsonSchemaExamples: ['bank.incGSB'],
    }),
  ),
  value: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Amount covered by transaction',
      jsonSchemaExamples: [1337],
    }),
  ),
}).annotate({ identifier: 'Transactions' })

export type Transactions = Schema.Schema.Type<typeof TransactionsSchema>

export const BalanceSchema = Schema.Struct({
  balance: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Sum owned - sum due by account',
      jsonSchemaExamples: [20],
    }),
  ),
  haben: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Sum owned by account',
      jsonSchemaExamples: [20],
    }),
  ),
  soll: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Sum due by account',
      jsonSchemaExamples: [20],
    }),
  ),
  txs: Schema.optionalKey(Schema.Array(TransactionsSchema)),
  variation: Schema.optionalKey(
    Schema.Literals(['gsb', 'erzeugung', 'eigenstrom', 'co2', 'baeume']).annotate({
      description: 'Type of subbalance (sub account)',
    }),
  ),
}).annotate({ identifier: 'Balance' })

export type Balance = Schema.Schema.Type<typeof BalanceSchema>

export const DispatchLocationSchema = Schema.Struct({
  energy: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Percentage of energy',
      jsonSchemaExamples: [0.2345677],
    }),
  ),
  location: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'GeoJSON encoded location of target or source of green energy.',
    }),
  ),
}).annotate({ identifier: 'DispatchLocation' })

export type DispatchLocation = Schema.Schema.Type<typeof DispatchLocationSchema>

export const ForecastItemSchema = Schema.Struct({
  co2_g_oekostrom: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'CO2 footprint in Gramm per kwh (only Green Power)',
      jsonSchemaExamples: [23],
    }),
  ),
  energyprice: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Local/regional energyprice modification (cent per kWh or euro per MWh).',
      jsonSchemaExamples: [-0.219],
    }),
  ),
  epochtime: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamps in Seconds',
      jsonSchemaExamples: [1609293600],
    }),
  ),
  gsi: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Actual GreenPowerIndex for given Timestamp (between 0-100)',
      jsonSchemaExamples: [43],
    }),
  ),
  scaled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if scaling is in operation to predict values',
    }),
  ),
  sci: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Subindex just for Solar Energy',
      jsonSchemaExamples: [43],
    }),
  ),
  timeStamp: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp in Standard Milliseconds',
      jsonSchemaExamples: [1609293600000],
    }),
  ),
}).annotate({ identifier: 'ForecastItem' })

export type ForecastItem = Schema.Schema.Type<typeof ForecastItemSchema>

export const MarketDataSchema = Schema.Struct({
  end_timestamp: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp in Standard Milliseconds',
      jsonSchemaExamples: [1609293600000],
    }),
  ),
  marketprice: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Actual Marketprice for regional green power in EUR per MWh',
      jsonSchemaExamples: [43],
    }),
  ),
  start_timestamp: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp in Standard Milliseconds',
      jsonSchemaExamples: [1609293600000],
    }),
  ),
}).annotate({ identifier: 'MarketData' })

export type MarketData = Schema.Schema.Type<typeof MarketDataSchema>

export const Tariffh0Schema = Schema.Struct({
  ap: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Energy price in cent per kwh. (Arbeitspreis) including all taxes and fees.',
      jsonSchemaExamples: [22.12],
    }),
  ),
  gp: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Base price in euro per montah (Grundpreis) including all taxes and fees.',
      jsonSchemaExamples: [7.5],
    }),
  ),
}).annotate({ identifier: 'Tariffh0' })

export type Tariffh0 = Schema.Schema.Type<typeof Tariffh0Schema>

type Componentsh0Type = {
  components?: readonly Componentsh0Type[]
  describtion?: string
  mutlityplier?: string
  per?: number
  sum?: number
}

export const Componentsh0Schema: Schema.Codec<Componentsh0Type, unknown> = Schema.Struct({
  components: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => Componentsh0Schema)).annotate({
      description: 'Sub components of this price',
    }),
  ),
  describtion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'What is this price component about',
      jsonSchemaExamples: ['Grundgebühr'],
    }),
  ),
  mutlityplier: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Frequency/dependency of component',
      jsonSchemaExamples: ['month'],
    }),
  ),
  per: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Single unit price multiyplier is based on',
      jsonSchemaExamples: [0.012],
    }),
  ),
  sum: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Total sum in Euro for this price component.',
      jsonSchemaExamples: [22.12],
    }),
  ),
}).annotate({ identifier: 'componentsh0' })

export type Componentsh0 = Schema.Schema.Type<typeof Componentsh0Schema>

export const EaseeChargerSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Given ID by easee api',
      jsonSchemaExamples: ['EH780684'],
    }),
  ),
  lastSession: Schema.optionalKey(
    Schema.String.annotate({ description: 'lastSession Info as given by easee API' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name set for charger' })),
}).annotate({ identifier: 'easee-charger' })

export type EaseeCharger = Schema.Schema.Type<typeof EaseeChargerSchema>

export const OmmetersSchema = Schema.Struct({
  currentScalingFactor: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Factor imposed on metered current by a transducer',
    }),
  ),
  loadProfileType: Schema.optionalKey(
    Schema.String.annotate({ description: 'Metering load profile type associated with the meter' }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({ description: 'Basic address information for geo coding' }),
  ),
  manufacturerId: Schema.optionalKey(
    Schema.String.annotate({ description: 'DLMS manufacturerId' }),
  ),
  measurementType: Schema.optionalKey(
    Schema.String.annotate({ description: 'Physical quantity being measured by the meter' }),
  ),
  meta: Schema.optionalKey(
    Schema.String.annotate({ description: 'Statistical metadata for this household' }),
  ),
  meterId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'identifier to be used in other methods like readings or activities.',
      jsonSchemaExamples: [
        'gAAAAABgsYVSfcCjJZV5w2wGBTzOXCihY7dMaDyypwcbJzAELvxeCDaXiy65H2QwtY-7usSOfoqEIomTJjQb1yyIXZfFnTY2pmLgIu_DVw1rjppFte56yWBD5Fgrmbh2KyOkMNUr8zxO',
      ],
    }),
  ),
  scalingFactor: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Factor imposed on metered current AND voltage by a transducer',
    }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'Device type of the meter' })),
  voltageScalingFactor: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Factor imposed on metered voltage by a transducer',
    }),
  ),
}).annotate({ identifier: 'ommeters' })

export type Ommeters = Schema.Schema.Type<typeof OmmetersSchema>
