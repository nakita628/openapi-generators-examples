import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const TransactionsSchema = z.object({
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

export type Transactions = z.infer<typeof TransactionsSchema>

export const BalanceSchema = z.object({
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

export type Balance = z.infer<typeof BalanceSchema>

export const DispatchLocationSchema = z.object({
  energy: z
    .number()
    .meta({ description: 'Percentage of energy', examples: [0.2345677] })
    .exactOptional(),
  location: z
    .object({})
    .meta({ description: 'GeoJSON encoded location of target or source of green energy.' })
    .exactOptional(),
})

export type DispatchLocation = z.infer<typeof DispatchLocationSchema>

export const ForecastItemSchema = z.object({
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

export type ForecastItem = z.infer<typeof ForecastItemSchema>

export const MarketDataSchema = z.object({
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

export type MarketData = z.infer<typeof MarketDataSchema>

export const Tariffh0Schema = z.object({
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

export type Tariffh0 = z.infer<typeof Tariffh0Schema>

type Componentsh0Type = {
  components?: Componentsh0Type[]
  describtion?: string
  mutlityplier?: string
  per?: number
  sum?: number
}

export const Componentsh0Schema: z.ZodType<Componentsh0Type> = z.object({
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

export type Componentsh0 = z.infer<typeof Componentsh0Schema>

export const EaseeChargerSchema = z.object({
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

export type EaseeCharger = z.infer<typeof EaseeChargerSchema>

export const OmmetersSchema = z.object({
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
  meta: z.string().meta({ description: 'Statistical metadata for this household' }).exactOptional(),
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

export type Ommeters = z.infer<typeof OmmetersSchema>

export const getAlternativeEaseeLastSessionsHandler = defineHandler({
  query: z.object({ username: z.string().exactOptional(), password: z.string().exactOptional() }),
  response: z.array(EaseeChargerSchema),
})

export const getAlternativeOcppLastSessionsHandler = defineHandler({
  response: z.array(EaseeChargerSchema),
})

export const getAlternativeOpenmeterActivitiesHandler = defineHandler({
  response: z.array(OmmetersSchema),
})

export const getAlternativeOpenmeterMetersHandler = defineHandler({
  response: z.array(OmmetersSchema),
})

export const getAlternativeOpenmeterReadingsHandler = defineHandler({
  response: z.array(OmmetersSchema),
})

export const getGsiBestHourHandler = defineHandler({
  query: z.object({
    zip: z.string().exactOptional(),
    key: z.string().exactOptional(),
    timeframe: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    hours: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z
    .boolean()
    .meta({ description: 'true if device should be turned on now. false if not.' }),
})

export const getGsiDispatchHandler = defineHandler({
  query: z.object({ zip: z.string().exactOptional(), key: z.string().exactOptional() }),
  response: z.object({
    avg_distance_km: z
      .number()
      .meta({
        description:
          'Averaged geospatial distance in kilometers between energy generation and usage at requested location.',
      })
      .exactOptional(),
    dispatch_from: z
      .array(DispatchLocationSchema)
      .meta({ description: 'List of current sources of green energy (into requested location)' })
      .exactOptional(),
    dispatch_target: z
      .array(DispatchLocationSchema)
      .meta({ description: 'List of current targets of green energy (out of requested location)' })
      .exactOptional(),
    postmix: z
      .object({})
      .meta({ description: 'Green Energy Mix after dispatch of given city' })
      .exactOptional(),
    premix: z
      .object({})
      .meta({ description: 'Green Energy Mix prior to dispatch of given city' })
      .exactOptional(),
    timeframe: z
      .object({
        end: z
          .int()
          .meta({ description: 'Ending time of window evaluated for this request/dispatches.' })
          .exactOptional(),
        start: z
          .int()
          .meta({ description: 'Starting time of window evaluated in order to get dispatches' })
          .exactOptional(),
      })
      .meta({ description: 'Evaluated timeframe for this request' })
      .exactOptional(),
  }),
})

export const getGsiMarketdataHandler = defineHandler({
  query: z.object({ zip: z.string().exactOptional() }),
  response: z.object({
    data: z
      .array(MarketDataSchema)
      .meta({ description: 'Energyprice for the upcomming hours' })
      .exactOptional(),
  }),
})

export const getGsiPredictionHandler = defineHandler({
  query: z.object({ zip: z.string().exactOptional(), key: z.string().exactOptional() }),
  response: z.object({
    forecast: z
      .array(ForecastItemSchema)
      .meta({ description: 'Prediction for the upcomming hours' })
      .exactOptional(),
    location: z
      .object({
        city: z.string().meta({ description: 'Pretty Print city name' }).exactOptional(),
        zip: z.string().meta({ description: 'Zipcode (Postleitzahl)' }).exactOptional(),
      })
      .meta({ description: 'Standarized location info sourced for prediction' })
      .exactOptional(),
    matrix: z
      .object({
        h0: z
          .object({
            avg_1: z.string().meta({ description: 'device should run in 1 hour' }).exactOptional(),
            avg_2: z.string().meta({ description: 'device should run in 2 hours' }).exactOptional(),
            avg_3: z.string().meta({ description: 'device should run in 3 hour' }).exactOptional(),
          })
          .meta({ description: 'Indicates number of hours a device should run' })
          .exactOptional(),
      })
      .meta({ description: 'Device switching recommendation.' })
      .exactOptional(),
  }),
})

export const getMeteringReadingHandler = defineHandler({
  query: z.object({ account: z.string().exactOptional() }),
  response: z.object({
    '1.8.0': z.int().meta({ description: 'Reading as provided as input in Wh' }).exactOptional(),
    '1.8.1': z
      .int()
      .meta({
        description: 'Green energy calculated using Green Power Index (GrünstromIndex) in Wh',
      })
      .exactOptional(),
    '1.8.2': z
      .int()
      .meta({
        description: 'Grey energy calculated using Green Power Index (GrünstromIndex) in Wh',
      })
      .exactOptional(),
    _processingTime: z
      .int()
      .meta({
        description: 'Time this reading got imported into consensus (e.q. signed timestamp).',
      })
      .exactOptional(),
    account: z
      .string()
      .meta({ description: 'Stromkonto/Metering address allocated (this is not the MELOID!)' })
      .exactOptional(),
    co2_g_oekostrom: z
      .int()
      .meta({
        description: 'CO2 Emission of metered energy in a green energy mix (e.q. Ökostromtarif)',
      })
      .exactOptional(),
    co2_g_standard: z
      .int()
      .meta({ description: 'CO2 Emission of metered energy in a standard mix' })
      .exactOptional(),
    credits: z
      .any()
      .meta({
        description:
          'Update credits this meter has. Gets refilled automtically to prevent too frequent updates',
      })
      .exactOptional(),
    timeStamp: z
      .int()
      .meta({ description: 'API Consensus time this reading was fully received' })
      .exactOptional(),
    ttl: z
      .int()
      .meta({
        description:
          'Time to Live for this reader. If no update is provided it gets decommissioned.',
      })
      .exactOptional(),
  }),
})

export const postMeteringReadingHandler = defineHandler({
  json: z.object({
    '1.8.0': z.int().meta({ description: 'Meter Reading (prefered in Wh)' }).exactOptional(),
    account: z
      .string()
      .meta({ description: 'Stromkonto account (address) associated with this metering.' })
      .exactOptional(),
    energy: z.int().meta({ description: 'Alias for 1.8.0' }).exactOptional(),
    secret: z
      .string()
      .meta({
        description:
          'Some private password you might choose on first update. However you need to use the same secret on every further posts.',
      })
      .exactOptional(),
    value: z.int().meta({ description: 'Alias for 1.8.0' }).exactOptional(),
    zip: z
      .string()
      .meta({ description: 'Zipcode (Postleitzahl) of metered location' })
      .exactOptional(),
  }),
  response: z.object({
    '1.8.0': z.int().meta({ description: 'Reading as provided as input in Wh' }).exactOptional(),
    '1.8.1': z
      .int()
      .meta({
        description: 'Green energy calculated using Green Power Index (GrünstromIndex) in Wh',
      })
      .exactOptional(),
    '1.8.2': z
      .int()
      .meta({
        description: 'Grey energy calculated using Green Power Index (GrünstromIndex) in Wh',
      })
      .exactOptional(),
    _processingTime: z
      .int()
      .meta({
        description: 'Time this reading got imported into consensus (e.q. signed timestamp).',
      })
      .exactOptional(),
    account: z
      .string()
      .meta({ description: 'Stromkonto/Metering address allocated (this is not the MELOID!)' })
      .exactOptional(),
    co2_g_oekostrom: z
      .int()
      .meta({
        description: 'CO2 Emission of metered energy in a green energy mix (e.q. Ökostromtarif)',
      })
      .exactOptional(),
    co2_g_standard: z
      .int()
      .meta({ description: 'CO2 Emission of metered energy in a standard mix' })
      .exactOptional(),
    timeStamp: z
      .int()
      .meta({ description: 'API Consensus time this reading was fully received' })
      .exactOptional(),
  }),
})

export const postQuittungCommitHandler = defineHandler({
  json: z.object({ account: z.string().exactOptional() }),
  response: z
    .string()
    .meta({
      description:
        'Unique ID of a receipt. It might be used via https://api.corrently.io/v2.0/quittung/pdf?token= to retrieve a PDF version of receipt or via   https://corrently.de/service/quittung.html?token= to get online version.',
    }),
})

export const postQuittungCreateHandler = defineHandler({
  json: z.object({ email: z.string().exactOptional() }),
  response: z
    .string()
    .meta({
      description:
        "Token for this receipt. It might be extended as 'token' parameter to retrieve actual receipt [sample](https://corrently.de/service/quittung.html?token=0x3C4750bf93aa96e55A0d60be334B6b6E14DCe5bc)",
    }),
})

export const postQuittungPrepareHandler = defineHandler({
  json: z.object({ account: z.string().exactOptional() }),
  response: z.string().meta({ description: 'All collected values for an account (eq. session).' }),
})

export const postQuittungTseHandler = defineHandler({
  query: z.object({ account: z.string().exactOptional() }),
  response: z.object({
    data: z.any().meta({ description: 'JSON object that got signed by TSE.' }).exactOptional(),
    publickey: z.string().meta({ description: 'Public Key of TSE' }).exactOptional(),
    raw: z
      .string()
      .meta({ description: 'Datastring of JSON Object as it got used to create signature.' })
      .exactOptional(),
    signature: z
      .string()
      .meta({
        description: 'Resulting signature by signing raw datastring using private key of TSE.',
      })
      .exactOptional(),
  }),
})

export const postQuittungTsedataHandler = defineHandler({
  query: z.object({ account: z.string().exactOptional() }),
})

export const postQuittungTsesignatureHandler = defineHandler({
  query: z.object({ account: z.string().exactOptional() }),
})

export const getQuittungZugferdHandler = defineHandler({
  query: z.object({ account: z.string().exactOptional() }),
})

export const getStromkontoBalancesHandler = defineHandler({
  query: z.object({ account: z.string().exactOptional() }),
  response: z.array(BalanceSchema),
})

export const getStromkontoChoicesHandler = defineHandler({
  query: z.object({ account: z.string().exactOptional() }),
  response: z.array(BalanceSchema),
})

export const postStromkontoLoginHandler = defineHandler({
  json: z.object({ email: z.string().exactOptional() }),
  response: z.object({
    status: z
      .enum(['registered', 'unregistered'])
      .meta({
        description:
          'Registration status of a user. In case unregistered gets returned use the `register` endpoint to (re-)register.',
      })
      .exactOptional(),
  }),
})

export const postStromkontoPrepareTransactionHandler = defineHandler({
  json: z.object({
    account: z
      .string()
      .meta({ description: 'Stromkonto account address of sender' })
      .exactOptional(),
    signature: z
      .string()
      .meta({
        description: 'Signature per Stromkonto setting (might be simple email confirmation link)',
      })
      .exactOptional(),
    to: z.string().meta({ description: 'Stromkonto account address of reciever' }).exactOptional(),
    value: z
      .int()
      .meta({ description: 'Amount to transfer (in Watthours for electricity, or pcs for trees)' })
      .exactOptional(),
    variation: z.enum(['gsb', 'erzeugung', 'eigenstrom', 'co2', 'baeume']).exactOptional(),
  }),
})

export const postStromkontoRegisterHandler = defineHandler({
  json: z.object({
    email: z.string().exactOptional(),
    first_name: z.string().exactOptional(),
    last_name: z.string().exactOptional(),
    zipcode: z.string().exactOptional(),
  }),
})

export const getTariffComponentsHandler = defineHandler({
  query: z.object({
    zipcode: z.string().exactOptional(),
    email: z.string().exactOptional(),
    kwha: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    milliseconds: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    wh: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: Componentsh0Schema,
})

export const getTariffSlph0Handler = defineHandler({
  query: z.object({ zipcode: z.string().exactOptional() }),
  response: z.array(Tariffh0Schema),
})

export const getWimStatusHandler = defineHandler({
  query: z.object({ vid: z.string().exactOptional() }),
  response: z.object({
    wim_started: z
      .int()
      .meta({ description: 'Starting time of process', examples: [1615914297977] })
      .exactOptional(),
    wim_status: z
      .string()
      .meta({ description: 'Latest Status', examples: ['Erfolgreiche Prüfung'] })
      .exactOptional(),
  }),
})
