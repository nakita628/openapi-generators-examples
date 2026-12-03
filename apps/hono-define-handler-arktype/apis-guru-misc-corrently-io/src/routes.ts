import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const TransactionsSchema = type({
  'cashier?': type('string').describe('Pretty print of counter signing party'),
  'timeStamp?': type('number.integer').describe('Cross signed timestamp of transaction'),
  'txid?': type('string').describe(
    'Unique hash of this transaction as provided by counter signing party',
  ),
  'txtype?': type('string').describe('Type of transaction per cashier implementation and schema'),
  'value?': type('number.integer').describe('Amount covered by transaction'),
})

export type Transactions = typeof TransactionsSchema.infer

export const BalanceSchema = type({
  'balance?': type('number.integer').describe('Sum owned - sum due by account'),
  'haben?': type('number.integer').describe('Sum owned by account'),
  'soll?': type('number.integer').describe('Sum due by account'),
  'txs?': type(TransactionsSchema).array(),
  'variation?': type("'gsb' | 'erzeugung' | 'eigenstrom' | 'co2' | 'baeume'").describe(
    'Type of subbalance (sub account)',
  ),
})

export type Balance = typeof BalanceSchema.infer

export const DispatchLocationSchema = type({
  'energy?': type('number').describe('Percentage of energy'),
  'location?': type({}).describe('GeoJSON encoded location of target or source of green energy.'),
})

export type DispatchLocation = typeof DispatchLocationSchema.infer

export const ForecastItemSchema = type({
  'co2_g_oekostrom?': type('number.integer').describe(
    'CO2 footprint in Gramm per kwh (only Green Power)',
  ),
  'energyprice?': type('number').describe(
    'Local/regional energyprice modification (cent per kWh or euro per MWh).',
  ),
  'epochtime?': type('number.integer').describe('Timestamps in Seconds'),
  'gsi?': type('number.integer').describe(
    'Actual GreenPowerIndex for given Timestamp (between 0-100)',
  ),
  'scaled?': type('boolean').describe('Indicates if scaling is in operation to predict values'),
  'sci?': type('number.integer').describe('Subindex just for Solar Energy'),
  'timeStamp?': type('number.integer').describe('Timestamp in Standard Milliseconds'),
})

export type ForecastItem = typeof ForecastItemSchema.infer

export const MarketDataSchema = type({
  'end_timestamp?': type('number.integer').describe('Timestamp in Standard Milliseconds'),
  'marketprice?': type('number').describe(
    'Actual Marketprice for regional green power in EUR per MWh',
  ),
  'start_timestamp?': type('number.integer').describe('Timestamp in Standard Milliseconds'),
})

export type MarketData = typeof MarketDataSchema.infer

export const Tariffh0Schema = type({
  'ap?': type('number.integer').describe(
    'Energy price in cent per kwh. (Arbeitspreis) including all taxes and fees.',
  ),
  'gp?': type('number.integer').describe(
    'Base price in euro per montah (Grundpreis) including all taxes and fees.',
  ),
})

export type Tariffh0 = typeof Tariffh0Schema.infer

export const Componentsh0Schema = scope({
  Componentsh0Schema: {
    'components?': ['Componentsh0Schema[]', '@', 'Sub components of this price'],
    'describtion?': ['string', '@', 'What is this price component about'],
    'mutlityplier?': ['string', '@', 'Frequency/dependency of component'],
    'per?': ['number', '@', 'Single unit price multiyplier is based on'],
    'sum?': ['number', '@', 'Total sum in Euro for this price component.'],
  },
}).export().Componentsh0Schema

export type Componentsh0 = typeof Componentsh0Schema.infer

export const EaseeChargerSchema = type({
  'id?': type('string').describe('Given ID by easee api'),
  'lastSession?': type('string').describe('lastSession Info as given by easee API'),
  'name?': type('string').describe('Name set for charger'),
})

export type EaseeCharger = typeof EaseeChargerSchema.infer

export const OmmetersSchema = type({
  'currentScalingFactor?': type('number.integer').describe(
    'Factor imposed on metered current by a transducer',
  ),
  'loadProfileType?': type('string').describe(
    'Metering load profile type associated with the meter',
  ),
  'location?': type('string').describe('Basic address information for geo coding'),
  'manufacturerId?': type('string').describe('DLMS manufacturerId'),
  'measurementType?': type('string').describe('Physical quantity being measured by the meter'),
  'meta?': type('string').describe('Statistical metadata for this household'),
  'meterId?': type('string').describe(
    'identifier to be used in other methods like readings or activities.',
  ),
  'scalingFactor?': type('number.integer').describe(
    'Factor imposed on metered current AND voltage by a transducer',
  ),
  'type?': type('string').describe('Device type of the meter'),
  'voltageScalingFactor?': type('number.integer').describe(
    'Factor imposed on metered voltage by a transducer',
  ),
})

export type Ommeters = typeof OmmetersSchema.infer

export const getAlternativeEaseeLastSessionsHandler = defineHandler({
  query: { '~standard': type({ 'username?': 'string', 'password?': 'string' })['~standard'] },
  response: { '~standard': type(EaseeChargerSchema).array()['~standard'] },
})

export const getAlternativeOcppLastSessionsHandler = defineHandler({
  response: { '~standard': type(EaseeChargerSchema).array()['~standard'] },
})

export const getAlternativeOpenmeterActivitiesHandler = defineHandler({
  response: { '~standard': type(OmmetersSchema).array()['~standard'] },
})

export const getAlternativeOpenmeterMetersHandler = defineHandler({
  response: { '~standard': type(OmmetersSchema).array()['~standard'] },
})

export const getAlternativeOpenmeterReadingsHandler = defineHandler({
  response: { '~standard': type(OmmetersSchema).array()['~standard'] },
})

export const getGsiBestHourHandler = defineHandler({
  query: {
    '~standard': type({
      'zip?': 'string',
      'key?': 'string',
      'timeframe?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'hours?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type('boolean').describe('true if device should be turned on now. false if not.')[
      '~standard'
    ],
  },
})

export const getGsiDispatchHandler = defineHandler({
  query: { '~standard': type({ 'zip?': 'string', 'key?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'avg_distance_km?': type('number').describe(
        'Averaged geospatial distance in kilometers between energy generation and usage at requested location.',
      ),
      'dispatch_from?': type(DispatchLocationSchema)
        .array()
        .describe('List of current sources of green energy (into requested location)'),
      'dispatch_target?': type(DispatchLocationSchema)
        .array()
        .describe('List of current targets of green energy (out of requested location)'),
      'postmix?': type({}).describe('Green Energy Mix after dispatch of given city'),
      'premix?': type({}).describe('Green Energy Mix prior to dispatch of given city'),
      'timeframe?': type({
        'end?': type('number.integer').describe(
          'Ending time of window evaluated for this request/dispatches.',
        ),
        'start?': type('number.integer').describe(
          'Starting time of window evaluated in order to get dispatches',
        ),
      }).describe('Evaluated timeframe for this request'),
    })['~standard'],
  },
})

export const getGsiMarketdataHandler = defineHandler({
  query: { '~standard': type({ 'zip?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'data?': type(MarketDataSchema).array().describe('Energyprice for the upcomming hours'),
    })['~standard'],
  },
})

export const getGsiPredictionHandler = defineHandler({
  query: { '~standard': type({ 'zip?': 'string', 'key?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'forecast?': type(ForecastItemSchema).array().describe('Prediction for the upcomming hours'),
      'location?': type({
        'city?': type('string').describe('Pretty Print city name'),
        'zip?': type('string').describe('Zipcode (Postleitzahl)'),
      }).describe('Standarized location info sourced for prediction'),
      'matrix?': type({
        'h0?': type({
          'avg_1?': type('string').describe('device should run in 1 hour'),
          'avg_2?': type('string').describe('device should run in 2 hours'),
          'avg_3?': type('string').describe('device should run in 3 hour'),
        }).describe('Indicates number of hours a device should run'),
      }).describe('Device switching recommendation.'),
    })['~standard'],
  },
})

export const getMeteringReadingHandler = defineHandler({
  query: { '~standard': type({ 'account?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      '1.8.0?': type('number.integer').describe('Reading as provided as input in Wh'),
      '1.8.1?': type('number.integer').describe(
        'Green energy calculated using Green Power Index (GrünstromIndex) in Wh',
      ),
      '1.8.2?': type('number.integer').describe(
        'Grey energy calculated using Green Power Index (GrünstromIndex) in Wh',
      ),
      '_processingTime?': type('number.integer').describe(
        'Time this reading got imported into consensus (e.q. signed timestamp).',
      ),
      'account?': type('string').describe(
        'Stromkonto/Metering address allocated (this is not the MELOID!)',
      ),
      'co2_g_oekostrom?': type('number.integer').describe(
        'CO2 Emission of metered energy in a green energy mix (e.q. Ökostromtarif)',
      ),
      'co2_g_standard?': type('number.integer').describe(
        'CO2 Emission of metered energy in a standard mix',
      ),
      'credits?': type('unknown').describe(
        'Update credits this meter has. Gets refilled automtically to prevent too frequent updates',
      ),
      'timeStamp?': type('number.integer').describe(
        'API Consensus time this reading was fully received',
      ),
      'ttl?': type('number.integer').describe(
        'Time to Live for this reader. If no update is provided it gets decommissioned.',
      ),
    })['~standard'],
  },
})

export const postMeteringReadingHandler = defineHandler({
  json: {
    '~standard': type({
      '1.8.0?': type('number.integer').describe('Meter Reading (prefered in Wh)'),
      'account?': type('string').describe(
        'Stromkonto account (address) associated with this metering.',
      ),
      'energy?': type('number.integer').describe('Alias for 1.8.0'),
      'secret?': type('string').describe(
        'Some private password you might choose on first update. However you need to use the same secret on every further posts.',
      ),
      'value?': type('number.integer').describe('Alias for 1.8.0'),
      'zip?': type('string').describe('Zipcode (Postleitzahl) of metered location'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      '1.8.0?': type('number.integer').describe('Reading as provided as input in Wh'),
      '1.8.1?': type('number.integer').describe(
        'Green energy calculated using Green Power Index (GrünstromIndex) in Wh',
      ),
      '1.8.2?': type('number.integer').describe(
        'Grey energy calculated using Green Power Index (GrünstromIndex) in Wh',
      ),
      '_processingTime?': type('number.integer').describe(
        'Time this reading got imported into consensus (e.q. signed timestamp).',
      ),
      'account?': type('string').describe(
        'Stromkonto/Metering address allocated (this is not the MELOID!)',
      ),
      'co2_g_oekostrom?': type('number.integer').describe(
        'CO2 Emission of metered energy in a green energy mix (e.q. Ökostromtarif)',
      ),
      'co2_g_standard?': type('number.integer').describe(
        'CO2 Emission of metered energy in a standard mix',
      ),
      'timeStamp?': type('number.integer').describe(
        'API Consensus time this reading was fully received',
      ),
    })['~standard'],
  },
})

export const postQuittungCommitHandler = defineHandler({
  json: { '~standard': type({ 'account?': 'string' })['~standard'] },
  response: {
    '~standard': type('string').describe(
      'Unique ID of a receipt. It might be used via https://api.corrently.io/v2.0/quittung/pdf?token= to retrieve a PDF version of receipt or via   https://corrently.de/service/quittung.html?token= to get online version.',
    )['~standard'],
  },
})

export const postQuittungCreateHandler = defineHandler({
  json: { '~standard': type({ 'email?': 'string' })['~standard'] },
  response: {
    '~standard': type('string').describe(
      "Token for this receipt. It might be extended as 'token' parameter to retrieve actual receipt [sample](https://corrently.de/service/quittung.html?token=0x3C4750bf93aa96e55A0d60be334B6b6E14DCe5bc)",
    )['~standard'],
  },
})

export const postQuittungPrepareHandler = defineHandler({
  json: { '~standard': type({ 'account?': 'string' })['~standard'] },
  response: {
    '~standard': type('string').describe('All collected values for an account (eq. session).')[
      '~standard'
    ],
  },
})

export const postQuittungTseHandler = defineHandler({
  query: { '~standard': type({ 'account?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'data?': type('unknown').describe('JSON object that got signed by TSE.'),
      'publickey?': type('string').describe('Public Key of TSE'),
      'raw?': type('string').describe(
        'Datastring of JSON Object as it got used to create signature.',
      ),
      'signature?': type('string').describe(
        'Resulting signature by signing raw datastring using private key of TSE.',
      ),
    })['~standard'],
  },
})

export const postQuittungTsedataHandler = defineHandler({
  query: { '~standard': type({ 'account?': 'string' })['~standard'] },
})

export const postQuittungTsesignatureHandler = defineHandler({
  query: { '~standard': type({ 'account?': 'string' })['~standard'] },
})

export const getQuittungZugferdHandler = defineHandler({
  query: { '~standard': type({ 'account?': 'string' })['~standard'] },
})

export const getStromkontoBalancesHandler = defineHandler({
  query: { '~standard': type({ 'account?': 'string' })['~standard'] },
  response: { '~standard': type(BalanceSchema).array()['~standard'] },
})

export const getStromkontoChoicesHandler = defineHandler({
  query: { '~standard': type({ 'account?': 'string' })['~standard'] },
  response: { '~standard': type(BalanceSchema).array()['~standard'] },
})

export const postStromkontoLoginHandler = defineHandler({
  json: { '~standard': type({ 'email?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'status?': type("'registered' | 'unregistered'").describe(
        'Registration status of a user. In case unregistered gets returned use the `register` endpoint to (re-)register.',
      ),
    })['~standard'],
  },
})

export const postStromkontoPrepareTransactionHandler = defineHandler({
  json: {
    '~standard': type({
      'account?': type('string').describe('Stromkonto account address of sender'),
      'signature?': type('string').describe(
        'Signature per Stromkonto setting (might be simple email confirmation link)',
      ),
      'to?': type('string').describe('Stromkonto account address of reciever'),
      'value?': type('number.integer').describe(
        'Amount to transfer (in Watthours for electricity, or pcs for trees)',
      ),
      'variation?': "'gsb' | 'erzeugung' | 'eigenstrom' | 'co2' | 'baeume'",
    })['~standard'],
  },
})

export const postStromkontoRegisterHandler = defineHandler({
  json: {
    '~standard': type({
      'email?': 'string',
      'first_name?': 'string',
      'last_name?': 'string',
      'zipcode?': 'string',
    })['~standard'],
  },
})

export const getTariffComponentsHandler = defineHandler({
  query: {
    '~standard': type({
      'zipcode?': 'string',
      'email?': 'string',
      'kwha?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'milliseconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'wh?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': Componentsh0Schema['~standard'] },
})

export const getTariffSlph0Handler = defineHandler({
  query: { '~standard': type({ 'zipcode?': 'string' })['~standard'] },
  response: { '~standard': type(Tariffh0Schema).array()['~standard'] },
})

export const getWimStatusHandler = defineHandler({
  query: { '~standard': type({ 'vid?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'wim_started?': type('number.integer').describe('Starting time of process'),
      'wim_status?': type('string').describe('Latest Status'),
    })['~standard'],
  },
})
