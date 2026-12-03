import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const TransactionsSchema = v.partial(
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
)

export type Transactions = v.InferOutput<typeof TransactionsSchema>

export const BalanceSchema = v.partial(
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
)

export type Balance = v.InferOutput<typeof BalanceSchema>

export const DispatchLocationSchema = v.partial(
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
)

export type DispatchLocation = v.InferOutput<typeof DispatchLocationSchema>

export const ForecastItemSchema = v.partial(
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
)

export type ForecastItem = v.InferOutput<typeof ForecastItemSchema>

export const MarketDataSchema = v.partial(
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
)

export type MarketData = v.InferOutput<typeof MarketDataSchema>

export const Tariffh0Schema = v.partial(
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
)

export type Tariffh0 = v.InferOutput<typeof Tariffh0Schema>

type Componentsh0Type = {
  components?: Componentsh0Type[] | undefined
  describtion?: string | undefined
  mutlityplier?: string | undefined
  per?: number | undefined
  sum?: number | undefined
}

export const Componentsh0Schema: v.GenericSchema<Componentsh0Type> = v.partial(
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
)

export type Componentsh0 = v.InferOutput<typeof Componentsh0Schema>

export const EaseeChargerSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('Given ID by easee api'),
      v.metadata({ examples: ['EH780684'] }),
    ),
    lastSession: v.pipe(v.string(), v.description('lastSession Info as given by easee API')),
    name: v.pipe(v.string(), v.description('Name set for charger')),
  }),
)

export type EaseeCharger = v.InferOutput<typeof EaseeChargerSchema>

export const OmmetersSchema = v.partial(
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
)

export type Ommeters = v.InferOutput<typeof OmmetersSchema>

export const getAlternativeEaseeLastSessionsHandler = defineHandler({
  query: v.partial(v.object({ username: v.string(), password: v.string() })),
  response: v.array(EaseeChargerSchema),
})

export const getAlternativeOcppLastSessionsHandler = defineHandler({
  response: v.array(EaseeChargerSchema),
})

export const getAlternativeOpenmeterActivitiesHandler = defineHandler({
  response: v.array(OmmetersSchema),
})

export const getAlternativeOpenmeterMetersHandler = defineHandler({
  response: v.array(OmmetersSchema),
})

export const getAlternativeOpenmeterReadingsHandler = defineHandler({
  response: v.array(OmmetersSchema),
})

export const getGsiBestHourHandler = defineHandler({
  query: v.partial(
    v.object({
      zip: v.string(),
      key: v.string(),
      timeframe: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      hours: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.pipe(
    v.boolean(),
    v.description('true if device should be turned on now. false if not.'),
  ),
})

export const getGsiDispatchHandler = defineHandler({
  query: v.partial(v.object({ zip: v.string(), key: v.string() })),
  response: v.partial(
    v.object({
      avg_distance_km: v.pipe(
        v.number(),
        v.description(
          'Averaged geospatial distance in kilometers between energy generation and usage at requested location.',
        ),
      ),
      dispatch_from: v.pipe(
        v.array(DispatchLocationSchema),
        v.description('List of current sources of green energy (into requested location)'),
      ),
      dispatch_target: v.pipe(
        v.array(DispatchLocationSchema),
        v.description('List of current targets of green energy (out of requested location)'),
      ),
      postmix: v.pipe(v.object({}), v.description('Green Energy Mix after dispatch of given city')),
      premix: v.pipe(
        v.object({}),
        v.description('Green Energy Mix prior to dispatch of given city'),
      ),
      timeframe: v.pipe(
        v.partial(
          v.object({
            end: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Ending time of window evaluated for this request/dispatches.'),
            ),
            start: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Starting time of window evaluated in order to get dispatches'),
            ),
          }),
        ),
        v.description('Evaluated timeframe for this request'),
      ),
    }),
  ),
})

export const getGsiMarketdataHandler = defineHandler({
  query: v.partial(v.object({ zip: v.string() })),
  response: v.partial(
    v.object({
      data: v.pipe(v.array(MarketDataSchema), v.description('Energyprice for the upcomming hours')),
    }),
  ),
})

export const getGsiPredictionHandler = defineHandler({
  query: v.partial(v.object({ zip: v.string(), key: v.string() })),
  response: v.partial(
    v.object({
      forecast: v.pipe(
        v.array(ForecastItemSchema),
        v.description('Prediction for the upcomming hours'),
      ),
      location: v.pipe(
        v.partial(
          v.object({
            city: v.pipe(v.string(), v.description('Pretty Print city name')),
            zip: v.pipe(v.string(), v.description('Zipcode (Postleitzahl)')),
          }),
        ),
        v.description('Standarized location info sourced for prediction'),
      ),
      matrix: v.pipe(
        v.partial(
          v.object({
            h0: v.pipe(
              v.partial(
                v.object({
                  avg_1: v.pipe(v.string(), v.description('device should run in 1 hour')),
                  avg_2: v.pipe(v.string(), v.description('device should run in 2 hours')),
                  avg_3: v.pipe(v.string(), v.description('device should run in 3 hour')),
                }),
              ),
              v.description('Indicates number of hours a device should run'),
            ),
          }),
        ),
        v.description('Device switching recommendation.'),
      ),
    }),
  ),
})

export const getMeteringReadingHandler = defineHandler({
  query: v.partial(v.object({ account: v.string() })),
  response: v.partial(
    v.object({
      '1.8.0': v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Reading as provided as input in Wh'),
      ),
      '1.8.1': v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Green energy calculated using Green Power Index (GrünstromIndex) in Wh'),
      ),
      '1.8.2': v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Grey energy calculated using Green Power Index (GrünstromIndex) in Wh'),
      ),
      _processingTime: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Time this reading got imported into consensus (e.q. signed timestamp).'),
      ),
      account: v.pipe(
        v.string(),
        v.description('Stromkonto/Metering address allocated (this is not the MELOID!)'),
      ),
      co2_g_oekostrom: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('CO2 Emission of metered energy in a green energy mix (e.q. Ökostromtarif)'),
      ),
      co2_g_standard: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('CO2 Emission of metered energy in a standard mix'),
      ),
      credits: v.pipe(
        v.any(),
        v.description(
          'Update credits this meter has. Gets refilled automtically to prevent too frequent updates',
        ),
      ),
      timeStamp: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('API Consensus time this reading was fully received'),
      ),
      ttl: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Time to Live for this reader. If no update is provided it gets decommissioned.',
        ),
      ),
    }),
  ),
})

export const postMeteringReadingHandler = defineHandler({
  json: v.partial(
    v.object({
      '1.8.0': v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Meter Reading (prefered in Wh)'),
      ),
      account: v.pipe(
        v.string(),
        v.description('Stromkonto account (address) associated with this metering.'),
      ),
      energy: v.pipe(v.pipe(v.number(), v.integer()), v.description('Alias for 1.8.0')),
      secret: v.pipe(
        v.string(),
        v.description(
          'Some private password you might choose on first update. However you need to use the same secret on every further posts.',
        ),
      ),
      value: v.pipe(v.pipe(v.number(), v.integer()), v.description('Alias for 1.8.0')),
      zip: v.pipe(v.string(), v.description('Zipcode (Postleitzahl) of metered location')),
    }),
  ),
  response: v.partial(
    v.object({
      '1.8.0': v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Reading as provided as input in Wh'),
      ),
      '1.8.1': v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Green energy calculated using Green Power Index (GrünstromIndex) in Wh'),
      ),
      '1.8.2': v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Grey energy calculated using Green Power Index (GrünstromIndex) in Wh'),
      ),
      _processingTime: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Time this reading got imported into consensus (e.q. signed timestamp).'),
      ),
      account: v.pipe(
        v.string(),
        v.description('Stromkonto/Metering address allocated (this is not the MELOID!)'),
      ),
      co2_g_oekostrom: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('CO2 Emission of metered energy in a green energy mix (e.q. Ökostromtarif)'),
      ),
      co2_g_standard: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('CO2 Emission of metered energy in a standard mix'),
      ),
      timeStamp: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('API Consensus time this reading was fully received'),
      ),
    }),
  ),
})

export const postQuittungCommitHandler = defineHandler({
  json: v.partial(v.object({ account: v.string() })),
  response: v.pipe(
    v.string(),
    v.description(
      'Unique ID of a receipt. It might be used via https://api.corrently.io/v2.0/quittung/pdf?token= to retrieve a PDF version of receipt or via   https://corrently.de/service/quittung.html?token= to get online version.',
    ),
  ),
})

export const postQuittungCreateHandler = defineHandler({
  json: v.partial(v.object({ email: v.string() })),
  response: v.pipe(
    v.string(),
    v.description(
      "Token for this receipt. It might be extended as 'token' parameter to retrieve actual receipt [sample](https://corrently.de/service/quittung.html?token=0x3C4750bf93aa96e55A0d60be334B6b6E14DCe5bc)",
    ),
  ),
})

export const postQuittungPrepareHandler = defineHandler({
  json: v.partial(v.object({ account: v.string() })),
  response: v.pipe(v.string(), v.description('All collected values for an account (eq. session).')),
})

export const postQuittungTseHandler = defineHandler({
  query: v.partial(v.object({ account: v.string() })),
  response: v.partial(
    v.object({
      data: v.pipe(v.any(), v.description('JSON object that got signed by TSE.')),
      publickey: v.pipe(v.string(), v.description('Public Key of TSE')),
      raw: v.pipe(
        v.string(),
        v.description('Datastring of JSON Object as it got used to create signature.'),
      ),
      signature: v.pipe(
        v.string(),
        v.description('Resulting signature by signing raw datastring using private key of TSE.'),
      ),
    }),
  ),
})

export const postQuittungTsedataHandler = defineHandler({
  query: v.partial(v.object({ account: v.string() })),
})

export const postQuittungTsesignatureHandler = defineHandler({
  query: v.partial(v.object({ account: v.string() })),
})

export const getQuittungZugferdHandler = defineHandler({
  query: v.partial(v.object({ account: v.string() })),
})

export const getStromkontoBalancesHandler = defineHandler({
  query: v.partial(v.object({ account: v.string() })),
  response: v.array(BalanceSchema),
})

export const getStromkontoChoicesHandler = defineHandler({
  query: v.partial(v.object({ account: v.string() })),
  response: v.array(BalanceSchema),
})

export const postStromkontoLoginHandler = defineHandler({
  json: v.partial(v.object({ email: v.string() })),
  response: v.partial(
    v.object({
      status: v.pipe(
        v.picklist(['registered', 'unregistered']),
        v.description(
          'Registration status of a user. In case unregistered gets returned use the `register` endpoint to (re-)register.',
        ),
      ),
    }),
  ),
})

export const postStromkontoPrepareTransactionHandler = defineHandler({
  json: v.partial(
    v.object({
      account: v.pipe(v.string(), v.description('Stromkonto account address of sender')),
      signature: v.pipe(
        v.string(),
        v.description('Signature per Stromkonto setting (might be simple email confirmation link)'),
      ),
      to: v.pipe(v.string(), v.description('Stromkonto account address of reciever')),
      value: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Amount to transfer (in Watthours for electricity, or pcs for trees)'),
      ),
      variation: v.picklist(['gsb', 'erzeugung', 'eigenstrom', 'co2', 'baeume']),
    }),
  ),
})

export const postStromkontoRegisterHandler = defineHandler({
  json: v.partial(
    v.object({
      email: v.string(),
      first_name: v.string(),
      last_name: v.string(),
      zipcode: v.string(),
    }),
  ),
})

export const getTariffComponentsHandler = defineHandler({
  query: v.partial(
    v.object({
      zipcode: v.string(),
      email: v.string(),
      kwha: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      milliseconds: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      wh: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: Componentsh0Schema,
})

export const getTariffSlph0Handler = defineHandler({
  query: v.partial(v.object({ zipcode: v.string() })),
  response: v.array(Tariffh0Schema),
})

export const getWimStatusHandler = defineHandler({
  query: v.partial(v.object({ vid: v.string() })),
  response: v.partial(
    v.object({
      wim_started: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Starting time of process'),
        v.metadata({ examples: [1615914297977] }),
      ),
      wim_status: v.pipe(
        v.string(),
        v.description('Latest Status'),
        v.metadata({ examples: ['Erfolgreiche Prüfung'] }),
      ),
    }),
  ),
})
