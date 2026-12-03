import { t } from 'elysia'

export const TransactionsSchema = t.Object({
  cashier: t.Optional(
    t.String({ example: 'Miller', description: 'Pretty print of counter signing party' }),
  ),
  timeStamp: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1606777200000,
      description: 'Cross signed timestamp of transaction',
    }),
  ),
  txid: t.Optional(
    t.String({
      example: '722d30b2-b46f-4ed4-a8cd-16d262180d37',
      description: 'Unique hash of this transaction as provided by counter signing party',
    }),
  ),
  txtype: t.Optional(
    t.String({
      example: 'bank.incGSB',
      description: 'Type of transaction per cashier implementation and schema',
    }),
  ),
  value: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1337,
      description: 'Amount covered by transaction',
    }),
  ),
})

export const BalanceSchema = t.Object({
  balance: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 20,
      description: 'Sum owned - sum due by account',
    }),
  ),
  haben: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 20, description: 'Sum owned by account' }),
  ),
  soll: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 20, description: 'Sum due by account' }),
  ),
  txs: t.Optional(t.Array(TransactionsSchema)),
  variation: t.Optional(
    t.UnionEnum(['gsb', 'erzeugung', 'eigenstrom', 'co2', 'baeume'], {
      description: 'Type of subbalance (sub account)',
      default: undefined,
    }),
  ),
})

export const DispatchLocationSchema = t.Object({
  energy: t.Optional(t.Number({ example: 0.2345677, description: 'Percentage of energy' })),
  location: t.Optional(
    t.Object({}, { description: 'GeoJSON encoded location of target or source of green energy.' }),
  ),
})

export const ForecastItemSchema = t.Object({
  co2_g_oekostrom: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 23,
      description: 'CO2 footprint in Gramm per kwh (only Green Power)',
    }),
  ),
  energyprice: t.Optional(
    t.Number({
      example: -0.219,
      description: 'Local/regional energyprice modification (cent per kWh or euro per MWh).',
    }),
  ),
  epochtime: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1609293600,
      description: 'Timestamps in Seconds',
    }),
  ),
  gsi: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 43,
      description: 'Actual GreenPowerIndex for given Timestamp (between 0-100)',
    }),
  ),
  scaled: t.Optional(
    t.Boolean({ description: 'Indicates if scaling is in operation to predict values' }),
  ),
  sci: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 43,
      description: 'Subindex just for Solar Energy',
    }),
  ),
  timeStamp: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1609293600000,
      description: 'Timestamp in Standard Milliseconds',
    }),
  ),
})

export const MarketDataSchema = t.Object({
  end_timestamp: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1609293600000,
      description: 'Timestamp in Standard Milliseconds',
    }),
  ),
  marketprice: t.Optional(
    t.Number({
      example: 43,
      description: 'Actual Marketprice for regional green power in EUR per MWh',
    }),
  ),
  start_timestamp: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1609293600000,
      description: 'Timestamp in Standard Milliseconds',
    }),
  ),
})

export const Tariffh0Schema = t.Object({
  ap: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 22.12,
      description: 'Energy price in cent per kwh. (Arbeitspreis) including all taxes and fees.',
    }),
  ),
  gp: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 7.5,
      description: 'Base price in euro per montah (Grundpreis) including all taxes and fees.',
    }),
  ),
})

export const Componentsh0Schema = t.Recursive((Self) =>
  t.Object({
    components: t.Optional(t.Array(Self, { description: 'Sub components of this price' })),
    describtion: t.Optional(
      t.String({ example: 'Grundgebühr', description: 'What is this price component about' }),
    ),
    mutlityplier: t.Optional(
      t.String({ example: 'month', description: 'Frequency/dependency of component' }),
    ),
    per: t.Optional(
      t.Number({
        format: 'double',
        example: 0.012,
        description: 'Single unit price multiyplier is based on',
      }),
    ),
    sum: t.Optional(
      t.Number({
        format: 'double',
        example: 22.12,
        description: 'Total sum in Euro for this price component.',
      }),
    ),
  }),
)

export const EaseeChargerSchema = t.Object({
  id: t.Optional(t.String({ example: 'EH780684', description: 'Given ID by easee api' })),
  lastSession: t.Optional(t.String({ description: 'lastSession Info as given by easee API' })),
  name: t.Optional(t.String({ description: 'Name set for charger' })),
})

export const OmmetersSchema = t.Object({
  currentScalingFactor: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Factor imposed on metered current by a transducer',
    }),
  ),
  loadProfileType: t.Optional(
    t.String({ description: 'Metering load profile type associated with the meter' }),
  ),
  location: t.Optional(t.String({ description: 'Basic address information for geo coding' })),
  manufacturerId: t.Optional(t.String({ description: 'DLMS manufacturerId' })),
  measurementType: t.Optional(
    t.String({ description: 'Physical quantity being measured by the meter' }),
  ),
  meta: t.Optional(t.String({ description: 'Statistical metadata for this household' })),
  meterId: t.Optional(
    t.String({
      example:
        'gAAAAABgsYVSfcCjJZV5w2wGBTzOXCihY7dMaDyypwcbJzAELvxeCDaXiy65H2QwtY-7usSOfoqEIomTJjQb1yyIXZfFnTY2pmLgIu_DVw1rjppFte56yWBD5Fgrmbh2KyOkMNUr8zxO',
      description: 'identifier to be used in other methods like readings or activities.',
    }),
  ),
  scalingFactor: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Factor imposed on metered current AND voltage by a transducer',
    }),
  ),
  type: t.Optional(t.String({ description: 'Device type of the meter' })),
  voltageScalingFactor: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Factor imposed on metered voltage by a transducer',
    }),
  ),
})
