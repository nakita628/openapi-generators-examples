import * as z from 'zod'

export const TransactionsSchema = z
  .object({
    cashier: z
      .string()
      .meta({ description: 'Pretty print of counter signing party', examples: ['Miller'] })
      .exactOptional(),
    timeStamp: z
      .int()
      .meta({ description: 'Cross signed timestamp of transaction', examples: [1606777200000] })
      .exactOptional(),
    txid: z
      .string()
      .meta({
        description: 'Unique hash of this transaction as provided by counter signing party',
        examples: ['722d30b2-b46f-4ed4-a8cd-16d262180d37'],
      })
      .exactOptional(),
    txtype: z
      .string()
      .meta({
        description: 'Type of transaction per cashier implementation and schema',
        examples: ['bank.incGSB'],
      })
      .exactOptional(),
    value: z
      .int()
      .meta({ description: 'Amount covered by transaction', examples: [1337] })
      .exactOptional(),
  })
  .meta({ ref: 'Transactions' })

export type Transactions = z.infer<typeof TransactionsSchema>

export const BalanceSchema = z
  .object({
    balance: z
      .int()
      .meta({ description: 'Sum owned - sum due by account', examples: [20] })
      .exactOptional(),
    haben: z
      .int()
      .meta({ description: 'Sum owned by account', examples: [20] })
      .exactOptional(),
    soll: z
      .int()
      .meta({ description: 'Sum due by account', examples: [20] })
      .exactOptional(),
    txs: z.array(TransactionsSchema).exactOptional(),
    variation: z
      .enum(['gsb', 'erzeugung', 'eigenstrom', 'co2', 'baeume'])
      .meta({ description: 'Type of subbalance (sub account)' })
      .exactOptional(),
  })
  .meta({ ref: 'Balance' })

export type Balance = z.infer<typeof BalanceSchema>

export const DispatchLocationSchema = z
  .object({
    energy: z
      .number()
      .meta({ description: 'Percentage of energy', examples: [0.2345677] })
      .exactOptional(),
    location: z
      .object({})
      .meta({ description: 'GeoJSON encoded location of target or source of green energy.' })
      .exactOptional(),
  })
  .meta({ ref: 'DispatchLocation' })

export type DispatchLocation = z.infer<typeof DispatchLocationSchema>

export const ForecastItemSchema = z
  .object({
    co2_g_oekostrom: z
      .int()
      .meta({ description: 'CO2 footprint in Gramm per kwh (only Green Power)', examples: [23] })
      .exactOptional(),
    energyprice: z
      .number()
      .meta({
        description: 'Local/regional energyprice modification (cent per kWh or euro per MWh).',
        examples: [-0.219],
      })
      .exactOptional(),
    epochtime: z
      .int()
      .meta({ description: 'Timestamps in Seconds', examples: [1609293600] })
      .exactOptional(),
    gsi: z
      .int()
      .meta({
        description: 'Actual GreenPowerIndex for given Timestamp (between 0-100)',
        examples: [43],
      })
      .exactOptional(),
    scaled: z
      .boolean()
      .meta({ description: 'Indicates if scaling is in operation to predict values' })
      .exactOptional(),
    sci: z
      .int()
      .meta({ description: 'Subindex just for Solar Energy', examples: [43] })
      .exactOptional(),
    timeStamp: z
      .int()
      .meta({ description: 'Timestamp in Standard Milliseconds', examples: [1609293600000] })
      .exactOptional(),
  })
  .meta({ ref: 'ForecastItem' })

export type ForecastItem = z.infer<typeof ForecastItemSchema>

export const MarketDataSchema = z
  .object({
    end_timestamp: z
      .int()
      .meta({ description: 'Timestamp in Standard Milliseconds', examples: [1609293600000] })
      .exactOptional(),
    marketprice: z
      .number()
      .meta({
        description: 'Actual Marketprice for regional green power in EUR per MWh',
        examples: [43],
      })
      .exactOptional(),
    start_timestamp: z
      .int()
      .meta({ description: 'Timestamp in Standard Milliseconds', examples: [1609293600000] })
      .exactOptional(),
  })
  .meta({ ref: 'MarketData' })

export type MarketData = z.infer<typeof MarketDataSchema>

export const Tariffh0Schema = z
  .object({
    ap: z
      .int()
      .meta({
        description: 'Energy price in cent per kwh. (Arbeitspreis) including all taxes and fees.',
        examples: [22.12],
      })
      .exactOptional(),
    gp: z
      .int()
      .meta({
        description: 'Base price in euro per montah (Grundpreis) including all taxes and fees.',
        examples: [7.5],
      })
      .exactOptional(),
  })
  .meta({ ref: 'Tariffh0' })

export type Tariffh0 = z.infer<typeof Tariffh0Schema>

type Componentsh0Type = {
  components?: Componentsh0Type[]
  describtion?: string
  mutlityplier?: string
  per?: number
  sum?: number
}

export const Componentsh0Schema: z.ZodType<Componentsh0Type> = z
  .object({
    components: z
      .array(z.lazy(() => Componentsh0Schema))
      .meta({ description: 'Sub components of this price' })
      .exactOptional(),
    describtion: z
      .string()
      .meta({ description: 'What is this price component about', examples: ['Grundgebühr'] })
      .exactOptional(),
    mutlityplier: z
      .string()
      .meta({ description: 'Frequency/dependency of component', examples: ['month'] })
      .exactOptional(),
    per: z
      .number()
      .meta({ description: 'Single unit price multiyplier is based on', examples: [0.012] })
      .exactOptional(),
    sum: z
      .number()
      .meta({ description: 'Total sum in Euro for this price component.', examples: [22.12] })
      .exactOptional(),
  })
  .meta({ ref: 'componentsh0' })

export type Componentsh0 = z.infer<typeof Componentsh0Schema>

export const EaseeChargerSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'Given ID by easee api', examples: ['EH780684'] })
      .exactOptional(),
    lastSession: z
      .string()
      .meta({ description: 'lastSession Info as given by easee API' })
      .exactOptional(),
    name: z.string().meta({ description: 'Name set for charger' }).exactOptional(),
  })
  .meta({ ref: 'easee-charger' })

export type EaseeCharger = z.infer<typeof EaseeChargerSchema>

export const OmmetersSchema = z
  .object({
    currentScalingFactor: z
      .int()
      .meta({ description: 'Factor imposed on metered current by a transducer' })
      .exactOptional(),
    loadProfileType: z
      .string()
      .meta({ description: 'Metering load profile type associated with the meter' })
      .exactOptional(),
    location: z
      .string()
      .meta({ description: 'Basic address information for geo coding' })
      .exactOptional(),
    manufacturerId: z.string().meta({ description: 'DLMS manufacturerId' }).exactOptional(),
    measurementType: z
      .string()
      .meta({ description: 'Physical quantity being measured by the meter' })
      .exactOptional(),
    meta: z
      .string()
      .meta({ description: 'Statistical metadata for this household' })
      .exactOptional(),
    meterId: z
      .string()
      .meta({
        description: 'identifier to be used in other methods like readings or activities.',
        examples: [
          'gAAAAABgsYVSfcCjJZV5w2wGBTzOXCihY7dMaDyypwcbJzAELvxeCDaXiy65H2QwtY-7usSOfoqEIomTJjQb1yyIXZfFnTY2pmLgIu_DVw1rjppFte56yWBD5Fgrmbh2KyOkMNUr8zxO',
        ],
      })
      .exactOptional(),
    scalingFactor: z
      .int()
      .meta({ description: 'Factor imposed on metered current AND voltage by a transducer' })
      .exactOptional(),
    type: z.string().meta({ description: 'Device type of the meter' }).exactOptional(),
    voltageScalingFactor: z
      .int()
      .meta({ description: 'Factor imposed on metered voltage by a transducer' })
      .exactOptional(),
  })
  .meta({ ref: 'ommeters' })

export type Ommeters = z.infer<typeof OmmetersSchema>
