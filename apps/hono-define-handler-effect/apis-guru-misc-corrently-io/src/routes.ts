import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

export type Ommeters = Schema.Schema.Type<typeof OmmetersSchema>

export const getAlternativeEaseeLastSessionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      username: Schema.optionalKey(Schema.String),
      password: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(EaseeChargerSchema)),
})

export const getAlternativeOcppLastSessionsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(EaseeChargerSchema)),
})

export const getAlternativeOpenmeterActivitiesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(OmmetersSchema)),
})

export const getAlternativeOpenmeterMetersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(OmmetersSchema)),
})

export const getAlternativeOpenmeterReadingsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(OmmetersSchema)),
})

export const getGsiBestHourHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      zip: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      timeframe: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      hours: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Boolean.annotate({
      description: 'true if device should be turned on now. false if not.',
    }),
  ),
})

export const getGsiDispatchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      zip: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      avg_distance_km: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'Averaged geospatial distance in kilometers between energy generation and usage at requested location.',
        }),
      ),
      dispatch_from: Schema.optionalKey(
        Schema.Array(DispatchLocationSchema).annotate({
          description: 'List of current sources of green energy (into requested location)',
        }),
      ),
      dispatch_target: Schema.optionalKey(
        Schema.Array(DispatchLocationSchema).annotate({
          description: 'List of current targets of green energy (out of requested location)',
        }),
      ),
      postmix: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description: 'Green Energy Mix after dispatch of given city',
        }),
      ),
      premix: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description: 'Green Energy Mix prior to dispatch of given city',
        }),
      ),
      timeframe: Schema.optionalKey(
        Schema.Struct({
          end: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Ending time of window evaluated for this request/dispatches.',
            }),
          ),
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Starting time of window evaluated in order to get dispatches',
            }),
          ),
        }).annotate({ description: 'Evaluated timeframe for this request' }),
      ),
    }),
  ),
})

export const getGsiMarketdataHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ zip: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(MarketDataSchema).annotate({
          description: 'Energyprice for the upcomming hours',
        }),
      ),
    }),
  ),
})

export const getGsiPredictionHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      zip: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      forecast: Schema.optionalKey(
        Schema.Array(ForecastItemSchema).annotate({
          description: 'Prediction for the upcomming hours',
        }),
      ),
      location: Schema.optionalKey(
        Schema.Struct({
          city: Schema.optionalKey(
            Schema.String.annotate({ description: 'Pretty Print city name' }),
          ),
          zip: Schema.optionalKey(
            Schema.String.annotate({ description: 'Zipcode (Postleitzahl)' }),
          ),
        }).annotate({ description: 'Standarized location info sourced for prediction' }),
      ),
      matrix: Schema.optionalKey(
        Schema.Struct({
          h0: Schema.optionalKey(
            Schema.Struct({
              avg_1: Schema.optionalKey(
                Schema.String.annotate({ description: 'device should run in 1 hour' }),
              ),
              avg_2: Schema.optionalKey(
                Schema.String.annotate({ description: 'device should run in 2 hours' }),
              ),
              avg_3: Schema.optionalKey(
                Schema.String.annotate({ description: 'device should run in 3 hour' }),
              ),
            }).annotate({ description: 'Indicates number of hours a device should run' }),
          ),
        }).annotate({ description: 'Device switching recommendation.' }),
      ),
    }),
  ),
})

export const getMeteringReadingHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      '1.8.0': Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Reading as provided as input in Wh',
        }),
      ),
      '1.8.1': Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Green energy calculated using Green Power Index (GrünstromIndex) in Wh',
        }),
      ),
      '1.8.2': Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Grey energy calculated using Green Power Index (GrünstromIndex) in Wh',
        }),
      ),
      _processingTime: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Time this reading got imported into consensus (e.q. signed timestamp).',
        }),
      ),
      account: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Stromkonto/Metering address allocated (this is not the MELOID!)',
        }),
      ),
      co2_g_oekostrom: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'CO2 Emission of metered energy in a green energy mix (e.q. Ökostromtarif)',
        }),
      ),
      co2_g_standard: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'CO2 Emission of metered energy in a standard mix',
        }),
      ),
      credits: Schema.optionalKey(
        Schema.Unknown.annotate({
          description:
            'Update credits this meter has. Gets refilled automtically to prevent too frequent updates',
        }),
      ),
      timeStamp: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'API Consensus time this reading was fully received',
        }),
      ),
      ttl: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Time to Live for this reader. If no update is provided it gets decommissioned.',
        }),
      ),
    }),
  ),
})

export const postMeteringReadingHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      '1.8.0': Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Meter Reading (prefered in Wh)',
        }),
      ),
      account: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Stromkonto account (address) associated with this metering.',
        }),
      ),
      energy: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Alias for 1.8.0' }),
      ),
      secret: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Some private password you might choose on first update. However you need to use the same secret on every further posts.',
        }),
      ),
      value: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Alias for 1.8.0' }),
      ),
      zip: Schema.optionalKey(
        Schema.String.annotate({ description: 'Zipcode (Postleitzahl) of metered location' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      '1.8.0': Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Reading as provided as input in Wh',
        }),
      ),
      '1.8.1': Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Green energy calculated using Green Power Index (GrünstromIndex) in Wh',
        }),
      ),
      '1.8.2': Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Grey energy calculated using Green Power Index (GrünstromIndex) in Wh',
        }),
      ),
      _processingTime: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Time this reading got imported into consensus (e.q. signed timestamp).',
        }),
      ),
      account: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Stromkonto/Metering address allocated (this is not the MELOID!)',
        }),
      ),
      co2_g_oekostrom: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'CO2 Emission of metered energy in a green energy mix (e.q. Ökostromtarif)',
        }),
      ),
      co2_g_standard: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'CO2 Emission of metered energy in a standard mix',
        }),
      ),
      timeStamp: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'API Consensus time this reading was fully received',
        }),
      ),
    }),
  ),
})

export const postQuittungCommitHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.String.annotate({
      description:
        'Unique ID of a receipt. It might be used via https://api.corrently.io/v2.0/quittung/pdf?token= to retrieve a PDF version of receipt or via   https://corrently.de/service/quittung.html?token= to get online version.',
    }),
  ),
})

export const postQuittungCreateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.String.annotate({
      description:
        "Token for this receipt. It might be extended as 'token' parameter to retrieve actual receipt [sample](https://corrently.de/service/quittung.html?token=0x3C4750bf93aa96e55A0d60be334B6b6E14DCe5bc)",
    }),
  ),
})

export const postQuittungPrepareHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.String.annotate({ description: 'All collected values for an account (eq. session).' }),
  ),
})

export const postQuittungTseHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Unknown.annotate({ description: 'JSON object that got signed by TSE.' }),
      ),
      publickey: Schema.optionalKey(Schema.String.annotate({ description: 'Public Key of TSE' })),
      raw: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Datastring of JSON Object as it got used to create signature.',
        }),
      ),
      signature: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Resulting signature by signing raw datastring using private key of TSE.',
        }),
      ),
    }),
  ),
})

export const postQuittungTsedataHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.optionalKey(Schema.String) })),
})

export const postQuittungTsesignatureHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.optionalKey(Schema.String) })),
})

export const getQuittungZugferdHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.optionalKey(Schema.String) })),
})

export const getStromkontoBalancesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Array(BalanceSchema)),
})

export const getStromkontoChoicesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Array(BalanceSchema)),
})

export const postStromkontoLoginHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Literals(['registered', 'unregistered']).annotate({
          description:
            'Registration status of a user. In case unregistered gets returned use the `register` endpoint to (re-)register.',
        }),
      ),
    }),
  ),
})

export const postStromkontoPrepareTransactionHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      account: Schema.optionalKey(
        Schema.String.annotate({ description: 'Stromkonto account address of sender' }),
      ),
      signature: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Signature per Stromkonto setting (might be simple email confirmation link)',
        }),
      ),
      to: Schema.optionalKey(
        Schema.String.annotate({ description: 'Stromkonto account address of reciever' }),
      ),
      value: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Amount to transfer (in Watthours for electricity, or pcs for trees)',
        }),
      ),
      variation: Schema.optionalKey(
        Schema.Literals(['gsb', 'erzeugung', 'eigenstrom', 'co2', 'baeume']),
      ),
    }),
  ),
})

export const postStromkontoRegisterHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.optionalKey(Schema.String),
      first_name: Schema.optionalKey(Schema.String),
      last_name: Schema.optionalKey(Schema.String),
      zipcode: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getTariffComponentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      zipcode: Schema.optionalKey(Schema.String),
      email: Schema.optionalKey(Schema.String),
      kwha: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      milliseconds: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      wh: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Componentsh0Schema),
})

export const getTariffSlph0Handler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ zipcode: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Array(Tariffh0Schema)),
})

export const getWimStatusHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ vid: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      wim_started: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Starting time of process',
          jsonSchemaExamples: [1615914297977],
        }),
      ),
      wim_status: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Latest Status',
          jsonSchemaExamples: ['Erfolgreiche Prüfung'],
        }),
      ),
    }),
  ),
})
