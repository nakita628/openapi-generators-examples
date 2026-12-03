import * as v from 'valibot'

export const TransactionsSchema = v.pipe(
  v.partial(
    v.object({
      cashier: v.pipe(
        v.string(),
        v.description('Pretty print of counter signing party'),
        v.metadata({ examples: ['Miller'] }),
      ),
      timeStamp: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Cross signed timestamp of transaction'),
        v.metadata({ examples: [1606777200000] }),
      ),
      txid: v.pipe(
        v.string(),
        v.description('Unique hash of this transaction as provided by counter signing party'),
        v.metadata({ examples: ['722d30b2-b46f-4ed4-a8cd-16d262180d37'] }),
      ),
      txtype: v.pipe(
        v.string(),
        v.description('Type of transaction per cashier implementation and schema'),
        v.metadata({ examples: ['bank.incGSB'] }),
      ),
      value: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Amount covered by transaction'),
        v.metadata({ examples: [1337] }),
      ),
    }),
  ),
  v.metadata({ ref: 'Transactions' }),
)

export type Transactions = v.InferOutput<typeof TransactionsSchema>

export const BalanceSchema = v.pipe(
  v.partial(
    v.object({
      balance: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Sum owned - sum due by account'),
        v.metadata({ examples: [20] }),
      ),
      haben: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Sum owned by account'),
        v.metadata({ examples: [20] }),
      ),
      soll: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Sum due by account'),
        v.metadata({ examples: [20] }),
      ),
      txs: v.array(TransactionsSchema),
      variation: v.pipe(
        v.picklist(['gsb', 'erzeugung', 'eigenstrom', 'co2', 'baeume']),
        v.description('Type of subbalance (sub account)'),
      ),
    }),
  ),
  v.metadata({ ref: 'Balance' }),
)

export type Balance = v.InferOutput<typeof BalanceSchema>

export const DispatchLocationSchema = v.pipe(
  v.partial(
    v.object({
      energy: v.pipe(
        v.number(),
        v.description('Percentage of energy'),
        v.metadata({ examples: [0.2345677] }),
      ),
      location: v.pipe(
        v.object({}),
        v.description('GeoJSON encoded location of target or source of green energy.'),
      ),
    }),
  ),
  v.metadata({ ref: 'DispatchLocation' }),
)

export type DispatchLocation = v.InferOutput<typeof DispatchLocationSchema>

export const ForecastItemSchema = v.pipe(
  v.partial(
    v.object({
      co2_g_oekostrom: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('CO2 footprint in Gramm per kwh (only Green Power)'),
        v.metadata({ examples: [23] }),
      ),
      energyprice: v.pipe(
        v.number(),
        v.description('Local/regional energyprice modification (cent per kWh or euro per MWh).'),
        v.metadata({ examples: [-0.219] }),
      ),
      epochtime: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Timestamps in Seconds'),
        v.metadata({ examples: [1609293600] }),
      ),
      gsi: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Actual GreenPowerIndex for given Timestamp (between 0-100)'),
        v.metadata({ examples: [43] }),
      ),
      scaled: v.pipe(
        v.boolean(),
        v.description('Indicates if scaling is in operation to predict values'),
      ),
      sci: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Subindex just for Solar Energy'),
        v.metadata({ examples: [43] }),
      ),
      timeStamp: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Timestamp in Standard Milliseconds'),
        v.metadata({ examples: [1609293600000] }),
      ),
    }),
  ),
  v.metadata({ ref: 'ForecastItem' }),
)

export type ForecastItem = v.InferOutput<typeof ForecastItemSchema>

export const MarketDataSchema = v.pipe(
  v.partial(
    v.object({
      end_timestamp: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Timestamp in Standard Milliseconds'),
        v.metadata({ examples: [1609293600000] }),
      ),
      marketprice: v.pipe(
        v.number(),
        v.description('Actual Marketprice for regional green power in EUR per MWh'),
        v.metadata({ examples: [43] }),
      ),
      start_timestamp: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Timestamp in Standard Milliseconds'),
        v.metadata({ examples: [1609293600000] }),
      ),
    }),
  ),
  v.metadata({ ref: 'MarketData' }),
)

export type MarketData = v.InferOutput<typeof MarketDataSchema>

export const Tariffh0Schema = v.pipe(
  v.partial(
    v.object({
      ap: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Energy price in cent per kwh. (Arbeitspreis) including all taxes and fees.'),
        v.metadata({ examples: [22.12] }),
      ),
      gp: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Base price in euro per montah (Grundpreis) including all taxes and fees.'),
        v.metadata({ examples: [7.5] }),
      ),
    }),
  ),
  v.metadata({ ref: 'Tariffh0' }),
)

export type Tariffh0 = v.InferOutput<typeof Tariffh0Schema>

type Componentsh0Type = {
  components?: Componentsh0Type[] | undefined
  describtion?: string | undefined
  mutlityplier?: string | undefined
  per?: number | undefined
  sum?: number | undefined
}

export const Componentsh0Schema: v.GenericSchema<Componentsh0Type> = v.pipe(
  v.partial(
    v.object({
      components: v.pipe(
        v.array(v.lazy(() => Componentsh0Schema)),
        v.description('Sub components of this price'),
      ),
      describtion: v.pipe(
        v.string(),
        v.description('What is this price component about'),
        v.metadata({ examples: ['Grundgebühr'] }),
      ),
      mutlityplier: v.pipe(
        v.string(),
        v.description('Frequency/dependency of component'),
        v.metadata({ examples: ['month'] }),
      ),
      per: v.pipe(
        v.number(),
        v.description('Single unit price multiyplier is based on'),
        v.metadata({ examples: [0.012] }),
      ),
      sum: v.pipe(
        v.number(),
        v.description('Total sum in Euro for this price component.'),
        v.metadata({ examples: [22.12] }),
      ),
    }),
  ),
  v.metadata({ ref: 'componentsh0' }),
)

export type Componentsh0 = v.InferOutput<typeof Componentsh0Schema>

export const EaseeChargerSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('Given ID by easee api'),
        v.metadata({ examples: ['EH780684'] }),
      ),
      lastSession: v.pipe(v.string(), v.description('lastSession Info as given by easee API')),
      name: v.pipe(v.string(), v.description('Name set for charger')),
    }),
  ),
  v.metadata({ ref: 'easee-charger' }),
)

export type EaseeCharger = v.InferOutput<typeof EaseeChargerSchema>

export const OmmetersSchema = v.pipe(
  v.partial(
    v.object({
      currentScalingFactor: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Factor imposed on metered current by a transducer'),
      ),
      loadProfileType: v.pipe(
        v.string(),
        v.description('Metering load profile type associated with the meter'),
      ),
      location: v.pipe(v.string(), v.description('Basic address information for geo coding')),
      manufacturerId: v.pipe(v.string(), v.description('DLMS manufacturerId')),
      measurementType: v.pipe(
        v.string(),
        v.description('Physical quantity being measured by the meter'),
      ),
      meta: v.pipe(v.string(), v.description('Statistical metadata for this household')),
      meterId: v.pipe(
        v.string(),
        v.description('identifier to be used in other methods like readings or activities.'),
        v.metadata({
          examples: [
            'gAAAAABgsYVSfcCjJZV5w2wGBTzOXCihY7dMaDyypwcbJzAELvxeCDaXiy65H2QwtY-7usSOfoqEIomTJjQb1yyIXZfFnTY2pmLgIu_DVw1rjppFte56yWBD5Fgrmbh2KyOkMNUr8zxO',
          ],
        }),
      ),
      scalingFactor: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Factor imposed on metered current AND voltage by a transducer'),
      ),
      type: v.pipe(v.string(), v.description('Device type of the meter')),
      voltageScalingFactor: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Factor imposed on metered voltage by a transducer'),
      ),
    }),
  ),
  v.metadata({ ref: 'ommeters' }),
)

export type Ommeters = v.InferOutput<typeof OmmetersSchema>
