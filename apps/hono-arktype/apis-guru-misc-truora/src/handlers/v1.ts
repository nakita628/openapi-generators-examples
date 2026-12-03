import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CreateBehaviorInputSchema,
  CreateContinuousCheckInputSchema,
  CreateReportInputSchema,
  UpdateContinuousCheckInputSchema,
} from '../components'

export const v1Handler = new Hono()
  .post('/v1/behavior', sValidator('form', CreateBehaviorInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/checks',
    sValidator('query', type({ 'start_key?': 'string', 'report_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/checks',
    sValidator('header', type({ 'truora-priority?': "'low' | 'medium' | 'high'" })),
    sValidator(
      'form',
      type({
        'birth_certificate?': type('string').describe('Person birth certificate'),
        'company_name?': type('string').describe(
          'Company name "Don\'t forget this required field to complete background checks in Brazil"',
        ),
        country: type("'ALL' | 'BR' | 'CL' | 'CO' | 'CR' | 'EC' | 'MX' | 'PE' | 'AR'").describe(
          'Document country',
        ),
        'date_of_birth?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe(
          'Person birthdate. This date is used to get some additional information about a person and to filter homonyms in some cases. YYYY-MM-DD format, Required for complete background checks in Brazil',
        ),
        'diplomatic_id?': type('string').describe('Diplomatic ID'),
        'driver_license?': type('string').describe("Driver's license number"),
        'escrow?': type('string').describe('Colombian escrow'),
        'first_name?': type('string').describe(
          'Person or entity first name. If the document type and number are not provided, the report might include homonyms. Required when searching by first name, Required in order to get complete background checks in Brazil',
        ),
        'force_creation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Forces a new background check creation when true. Reuses recently created background checks otherwise',
          ),
        'foreign_id?': type('string').describe('Person foreign ID'),
        'issue_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe(
          'Person document issue date in "YYYY-mm-dd" format (e.g. 2008-12-31) . This date is used to get some additional information about a person in some cases',
        ),
        'last_name?': type('string').describe(
          'Person or entity last name. If the document type and number are not provided, the report might include homonyms. Required when searching by last name. Required in order to get complete background checks in Brazil',
        ),
        'license_plate?': type('string').describe('Vehicle license plate'),
        'national_id?': type('string').describe('National ID'),
        'native_country?': type('string').describe('Country of birth'),
        'owner_document_id?': type('string').describe('National ID of the vehicle owner'),
        'owner_document_type?': type('string').describe('National ID, foreign ID, or tax ID'),
        'passport?': type('string').describe('Person passport'),
        'payment_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('Payment day of a vehicle circulation permit (Chile only)'),
        'pep?': type('string').describe('ID for Venezuelans working in Colombia'),
        'phone_number?': type('string').describe(
          'Person phone number. Required by law to notify the person their background is being checked',
        ),
        'professional_card?': type('string').describe('Professional ID card'),
        'ptp?': type('string').describe('ID for Venezuelans working in Peru'),
        'region?': type
          .enumerated(
            'DF',
            'AC',
            'AL',
            'AP',
            'AM',
            'BA',
            'CE',
            'ES',
            'GO',
            'MA',
            'MT',
            'MS',
            'MG',
            'PA',
            'PB',
            'PR',
            'PE',
            'PI',
            'RJ',
            'RN',
            'RS',
            'RO',
            'RR',
            'SC',
            'SP',
            'SE',
            'TO',
          )
          .describe(
            'Region where the background is to be checked in addition to the region where the person is from. By default, background checks in Brazil are performed in the region where the person is from. Required for Brazil only. Allowed values are: DF: Distrito Federal, AC: Acre, AL: Alagoas, AP: Amapá, AM: Amazonas, BA: Bahía, CE: Ceará, ES: Espírito Santo, GO: Goiás, MA: Maranhão, MT: Mato Grosso, MS: Mato Grosso do Sul, MG: Minas Gerais, PA: Pará, PB: Paraíba, PR: Paraná, PE: Pernambuco, PI: Piauí, RJ: Río de Janeiro, RN: Río Grande do Norte, RS: Río Grande do Sul, RO: Rondônia, RR: Roraima, SC: Santa Catarina, SP: São Paulo, SE: Sergipe, TO : Tocantins.',
          ),
        'report_id?': type('string').describe(
          'Report ID the background check will be inserted into',
        ),
        'state_id?': type('string').describe(
          ' Used for the RG (Registro Geral) identification in Brazil. This identification has different formats according to the state that issues the document. It can have numbers and letters but other characters (- * , . ) are omitted, Required in order to get complete background checks in Brazil',
        ),
        'tax_id?': type('string').describe('Company ID used for tax payments'),
        type: type("'person' | 'vehicle' | 'company' | 'custom_type_name'").describe(
          'Background check type',
        ),
        'user_authorized?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Indicates whether the person subject to the validation authorized the validation. Must be true in order to proceed [Required for API key V1 or later]',
          ),
        'vehicle_id?': type('string').describe('Vehicle license plate'),
        'verification_code?': type('string').describe(
          'Verification code registered for criminal records in Peru only',
        ),
        'watch?': type('string').describe(
          'Indicates whether the check score is to be periodically revised and its frequency. It can be daily, weekly, monthly, yearly or have a custom frequency written as a number accompanied by d: day, w: week, m: month, y: year for instance: 3d: every three days, 2w: every two weeks. Ignore this field if the check is only to be performed once',
        ),
      }).describe('Represents paramaters required to create a background check'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/checks/health',
    sValidator(
      'query',
      type({
        'country?': 'string',
        'unixTimestampSeconds?': 'string',
        'unixtimezoneOffsetSeconds?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/checks/:check_id', sValidator('param', type({ check_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/checks/:check_id/details',
    sValidator('param', type({ check_id: 'string' })),
    sValidator('query', type({ 'start_key?': 'string', 'lang?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/checks/:check_id/pdf',
    sValidator('param', type({ check_id: 'string' })),
    sValidator('query', type({ 'lang?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/checks/:check_id/pdf', sValidator('param', type({ check_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/v1/config', sValidator('query', type({ 'start_key?': 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/config',
    sValidator(
      'form',
      type({
        country: type("'ALL' | 'BR' | 'CL' | 'CO' | 'CR' | 'EC' | 'MX' | 'PE' | 'AR'").describe(
          'Country where this set of rules applies. Use "all" if the check type searches by name by relying on international databases',
        ),
        'dataset_affiliations_and_insurances?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
          .describe('Affiliation and insurance weight for score calculation. From 0 to 1'),
        'dataset_alert_in_media?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
          .describe('Alert in media weight for score calculation. From 0 to 1'),
        'dataset_business_background?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
          .describe('Business background weight for score calculation. From 0 to 1'),
        'dataset_criminal_record?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
          .describe('Criminal record weight for score calculation. From 0 to 1'),
        'dataset_driving_licenses?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
          .describe('Driving license weight for score calculation. From 0 to 1'),
        'dataset_international_background?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
          .describe('International background weight for score calculation. From 0 to 1'),
        'dataset_legal_background?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
          .describe('Legal background weight for score calculation. From 0 to 1'),
        'dataset_personal_identity?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
          .describe('Personal identity weight for score calculation. From 0 to 1'),
        'dataset_professional_background?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
          .describe('Professional background weight for score calculation. From 0 to 1'),
        'dataset_taxes_and_finances?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
          .describe('Taxes and financial background weight for score calculation. From 0 to 1'),
        'dataset_traffic_fines?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
          .describe('Traffic fines weight for score calculation. From 0 to 1'),
        'dataset_vehicle_information?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
          .describe('Vehicle information weight for score calculation. From 0 to 1'),
        'dataset_vehicle_permits?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
          .describe('Vehicle certificate background weight for score calculation. From 0 to 1'),
        type: type('string').describe(
          'Score configuration name. It cannot be person, vehicle, or company',
        ),
      }).describe('Represents paramaters required to create a score configuration'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/config',
    sValidator(
      'form',
      type({
        country: type("'ALL' | 'BR' | 'CL' | 'CO' | 'CR' | 'EC' | 'MX' | 'PE' | 'AR'").describe(
          'Country where this set of rules applies. Use "all" if the check type searches by name by relying on international databases',
        ),
        'dataset_affiliations_and_insurances?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
          .describe('Affiliation and insurance weight for score calculation. From 0 to 1'),
        'dataset_alert_in_media?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
          .describe('Alert in media weight for score calculation. From 0 to 1'),
        'dataset_business_background?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
          .describe('Business background weight for score calculation. From 0 to 1'),
        'dataset_criminal_record?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
          .describe('Criminal record weight for score calculation. From 0 to 1'),
        'dataset_driving_licenses?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
          .describe('Driving license weight for score calculation. From 0 to 1'),
        'dataset_international_background?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
          .describe('International background weight for score calculation. From 0 to 1'),
        'dataset_legal_background?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
          .describe('Legal background weight for score calculation. From 0 to 1'),
        'dataset_personal_identity?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
          .describe('Personal identity weight for score calculation. From 0 to 1'),
        'dataset_professional_background?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
          .describe('Professional background weight for score calculation. From 0 to 1'),
        'dataset_taxes_and_finances?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
          .describe('Taxes and financial background weight for score calculation. From 0 to 1'),
        'dataset_traffic_fines?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
          .describe('Traffic fines weight for score calculation. From 0 to 1'),
        'dataset_vehicle_information?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
          .describe('Vehicle information weight for score calculation. From 0 to 1'),
        'dataset_vehicle_permits?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
          .describe('Vehicle certificate background weight for score calculation. From 0 to 1'),
        type: type('string').describe(
          'Score configuration name. It cannot be person, vehicle, or company',
        ),
      }).describe('Represents paramaters required to create a score configuration'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/config',
    sValidator(
      'query',
      type({
        type: 'string',
        'country?': "'BR' | 'CL' | 'CO' | 'CR' | 'EC' | 'MX' | 'PE' | 'ALL'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/continuous-checks', (c) => { throw new Error('Not implemented') })
  .post('/v1/continuous-checks', sValidator('form', CreateContinuousCheckInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/continuous-checks/:continuous_check_id',
    sValidator(
      'param',
      type({
        continuous_check_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/continuous-checks/:continuous_check_id',
    sValidator(
      'param',
      type({
        continuous_check_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator('form', UpdateContinuousCheckInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/continuous-checks/:continuous_check_id/history',
    sValidator('param', type({ continuous_check_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/hooks', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/hooks',
    sValidator(
      'form',
      type({
        'actions?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe(
            'Actions you want to be notified. Possible inputs are created, started, and finished or any combination of those three',
          ),
        event_type: type("'all' | 'check' | 'continuous_check'").describe(
          'The entity events the client wants to subscribe',
        ),
        'status?': type("'enabled' | 'disabled'").describe(
          'indicates whether the hook is active or not. enabled by default',
        ),
        'subscriber_address?': type('string').describe(
          'Email address where the notification is to be sent. Required if subscriber_type was set to email',
        ),
        'subscriber_language?': type
          .enumerated(
            'af',
            'ar',
            'ca',
            'cs',
            'da',
            'de',
            'el',
            'en',
            'es',
            'fi',
            'fr',
            'he',
            'hi',
            'hr',
            'hu',
            'id',
            'it',
            'ja',
            'ko',
            'ms',
            'nb',
            'nl',
            'pl',
            'pt',
            'pr-BR',
            'ro',
            'ru',
            'sv',
            'th',
            'tl',
            'tr',
            'vi',
            'zh',
            'zh-CN',
            'zh-HK',
          )
          .describe('Language for the notification to be sent'),
        'subscriber_name?': type('string').describe('Name of the person to be notified'),
        subscriber_type: type("'web' | 'email'").describe(
          'A platform with an endpoint ready to process the information',
        ),
        'subscriber_url?': type('string').describe(
          'URL where the notification is to be sent. Required only if subscriber_type is set to web',
        ),
      }).describe('Creates a hook related to previous created check.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/hooks/:hook_id',
    sValidator('param', type({ hook_id: 'string' })),
    sValidator(
      'form',
      type({
        'actions?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe(
            'Actions you want to be notified. Possible inputs are created, started, and finished or any combination of those three',
          ),
        event_type: type("'all' | 'check' | 'continuous_check'").describe(
          'The entity events the client wants to subscribe',
        ),
        'status?': type("'enabled' | 'disabled'").describe(
          'indicates whether the hook is active or not. enabled by default',
        ),
        'subscriber_address?': type('string').describe(
          'Email address where the notification is to be sent. Required if subscriber_type was set to email',
        ),
        'subscriber_language?': type
          .enumerated(
            'af',
            'ar',
            'ca',
            'cs',
            'da',
            'de',
            'el',
            'en',
            'es',
            'fi',
            'fr',
            'he',
            'hi',
            'hr',
            'hu',
            'id',
            'it',
            'ja',
            'ko',
            'ms',
            'nb',
            'nl',
            'pl',
            'pt',
            'pr-BR',
            'ro',
            'ru',
            'sv',
            'th',
            'tl',
            'tr',
            'vi',
            'zh',
            'zh-CN',
            'zh-HK',
          )
          .describe('Language for the notification to be sent'),
        'subscriber_name?': type('string').describe('Name of the person to be notified'),
        subscriber_type: type("'web' | 'email'").describe(
          'A platform with an endpoint ready to process the information',
        ),
        'subscriber_url?': type('string').describe(
          'URL where the notification is to be sent. Required only if subscriber_type is set to web',
        ),
      }).describe('Creates a hook related to previous created check.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/hooks/:hook_id', sValidator('param', type({ hook_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/reports',
    sValidator('query', type({ 'start_key?': 'string', 'username?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/reports', sValidator('form', CreateReportInputSchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/reports/:report_id', sValidator('param', type({ report_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/reports/:report_id/upload',
    sValidator('param', type({ report_id: 'string' })),
    sValidator(
      'form',
      type({
        file: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('File[]')
          .describe('Uploaded file name'),
      }).describe('Represents the parameters required to perform a batch upload'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
