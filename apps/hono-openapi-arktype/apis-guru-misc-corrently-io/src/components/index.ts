import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const TransactionsSchema = type({
  'cashier?': type('string').describe('Pretty print of counter signing party'),
  'timeStamp?': type('number.integer').describe('Cross signed timestamp of transaction'),
  'txid?': type('string').describe(
    'Unique hash of this transaction as provided by counter signing party',
  ),
  'txtype?': type('string').describe('Type of transaction per cashier implementation and schema'),
  'value?': type('number.integer').describe('Amount covered by transaction'),
}).configure({ ref: 'Transactions' })

export type Transactions = typeof TransactionsSchema.infer

export const BalanceSchema = type({
  'balance?': type('number.integer').describe('Sum owned - sum due by account'),
  'haben?': type('number.integer').describe('Sum owned by account'),
  'soll?': type('number.integer').describe('Sum due by account'),
  'txs?': type(TransactionsSchema).array(),
  'variation?': type("'gsb' | 'erzeugung' | 'eigenstrom' | 'co2' | 'baeume'").describe(
    'Type of subbalance (sub account)',
  ),
}).configure({ ref: 'Balance' })

export type Balance = typeof BalanceSchema.infer

export const DispatchLocationSchema = type({
  'energy?': type('number').describe('Percentage of energy'),
  'location?': type({}).describe('GeoJSON encoded location of target or source of green energy.'),
}).configure({ ref: 'DispatchLocation' })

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
}).configure({ ref: 'ForecastItem' })

export type ForecastItem = typeof ForecastItemSchema.infer

export const MarketDataSchema = type({
  'end_timestamp?': type('number.integer').describe('Timestamp in Standard Milliseconds'),
  'marketprice?': type('number').describe(
    'Actual Marketprice for regional green power in EUR per MWh',
  ),
  'start_timestamp?': type('number.integer').describe('Timestamp in Standard Milliseconds'),
}).configure({ ref: 'MarketData' })

export type MarketData = typeof MarketDataSchema.infer

export const Tariffh0Schema = type({
  'ap?': type('number.integer').describe(
    'Energy price in cent per kwh. (Arbeitspreis) including all taxes and fees.',
  ),
  'gp?': type('number.integer').describe(
    'Base price in euro per montah (Grundpreis) including all taxes and fees.',
  ),
}).configure({ ref: 'Tariffh0' })

export type Tariffh0 = typeof Tariffh0Schema.infer

export const Componentsh0Schema = scope({
  Componentsh0Schema: {
    'components?': ['Componentsh0Schema[]', '@', 'Sub components of this price'],
    'describtion?': ['string', '@', 'What is this price component about'],
    'mutlityplier?': ['string', '@', 'Frequency/dependency of component'],
    'per?': ['number', '@', 'Single unit price multiyplier is based on'],
    'sum?': ['number', '@', 'Total sum in Euro for this price component.'],
  },
})
  .export()
  .Componentsh0Schema.configure({ ref: 'componentsh0' })

export type Componentsh0 = typeof Componentsh0Schema.infer

export const EaseeChargerSchema = type({
  'id?': type('string').describe('Given ID by easee api'),
  'lastSession?': type('string').describe('lastSession Info as given by easee API'),
  'name?': type('string').describe('Name set for charger'),
}).configure({ ref: 'easee-charger' })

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
}).configure({ ref: 'ommeters' })

export type Ommeters = typeof OmmetersSchema.infer
