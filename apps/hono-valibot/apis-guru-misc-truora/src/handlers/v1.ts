import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('query', v.partial(v.object({ start_key: v.string(), report_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/checks',
    sValidator(
      'header',
      v.partial(v.object({ 'truora-priority': v.picklist(['low', 'medium', 'high']) })),
    ),
    sValidator(
      'form',
      v.pipe(
        v.object({
          birth_certificate: v.optional(
            v.pipe(v.string(), v.description('Person birth certificate')),
          ),
          company_name: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Company name "Don\'t forget this required field to complete background checks in Brazil"',
              ),
            ),
          ),
          country: v.pipe(
            v.picklist(['ALL', 'BR', 'CL', 'CO', 'CR', 'EC', 'MX', 'PE', 'AR']),
            v.description('Document country'),
          ),
          date_of_birth: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              v.description(
                'Person birthdate. This date is used to get some additional information about a person and to filter homonyms in some cases. YYYY-MM-DD format, Required for complete background checks in Brazil',
              ),
            ),
          ),
          diplomatic_id: v.optional(v.pipe(v.string(), v.description('Diplomatic ID'))),
          driver_license: v.optional(v.pipe(v.string(), v.description("Driver's license number"))),
          escrow: v.optional(v.pipe(v.string(), v.description('Colombian escrow'))),
          first_name: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Person or entity first name. If the document type and number are not provided, the report might include homonyms. Required when searching by first name, Required in order to get complete background checks in Brazil',
              ),
            ),
          ),
          force_creation: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description(
                'Forces a new background check creation when true. Reuses recently created background checks otherwise',
              ),
            ),
          ),
          foreign_id: v.optional(v.pipe(v.string(), v.description('Person foreign ID'))),
          issue_date: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              v.description(
                'Person document issue date in "YYYY-mm-dd" format (e.g. 2008-12-31) . This date is used to get some additional information about a person in some cases',
              ),
            ),
          ),
          last_name: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Person or entity last name. If the document type and number are not provided, the report might include homonyms. Required when searching by last name. Required in order to get complete background checks in Brazil',
              ),
            ),
          ),
          license_plate: v.optional(v.pipe(v.string(), v.description('Vehicle license plate'))),
          national_id: v.optional(v.pipe(v.string(), v.description('National ID'))),
          native_country: v.optional(v.pipe(v.string(), v.description('Country of birth'))),
          owner_document_id: v.optional(
            v.pipe(v.string(), v.description('National ID of the vehicle owner')),
          ),
          owner_document_type: v.optional(
            v.pipe(v.string(), v.description('National ID, foreign ID, or tax ID')),
          ),
          passport: v.optional(v.pipe(v.string(), v.description('Person passport'))),
          payment_date: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              v.description('Payment day of a vehicle circulation permit (Chile only)'),
            ),
          ),
          pep: v.optional(
            v.pipe(v.string(), v.description('ID for Venezuelans working in Colombia')),
          ),
          phone_number: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Person phone number. Required by law to notify the person their background is being checked',
              ),
            ),
          ),
          professional_card: v.optional(v.pipe(v.string(), v.description('Professional ID card'))),
          ptp: v.optional(v.pipe(v.string(), v.description('ID for Venezuelans working in Peru'))),
          region: v.optional(
            v.pipe(
              v.picklist([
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
              ]),
              v.description(
                'Region where the background is to be checked in addition to the region where the person is from. By default, background checks in Brazil are performed in the region where the person is from. Required for Brazil only. Allowed values are: DF: Distrito Federal, AC: Acre, AL: Alagoas, AP: Amapá, AM: Amazonas, BA: Bahía, CE: Ceará, ES: Espírito Santo, GO: Goiás, MA: Maranhão, MT: Mato Grosso, MS: Mato Grosso do Sul, MG: Minas Gerais, PA: Pará, PB: Paraíba, PR: Paraná, PE: Pernambuco, PI: Piauí, RJ: Río de Janeiro, RN: Río Grande do Norte, RS: Río Grande do Sul, RO: Rondônia, RR: Roraima, SC: Santa Catarina, SP: São Paulo, SE: Sergipe, TO : Tocantins.',
              ),
            ),
          ),
          report_id: v.optional(
            v.pipe(
              v.string(),
              v.description('Report ID the background check will be inserted into'),
            ),
          ),
          state_id: v.optional(
            v.pipe(
              v.string(),
              v.description(
                ' Used for the RG (Registro Geral) identification in Brazil. This identification has different formats according to the state that issues the document. It can have numbers and letters but other characters (- * , . ) are omitted, Required in order to get complete background checks in Brazil',
              ),
            ),
          ),
          tax_id: v.optional(v.pipe(v.string(), v.description('Company ID used for tax payments'))),
          type: v.pipe(
            v.picklist(['person', 'vehicle', 'company', 'custom_type_name']),
            v.description('Background check type'),
          ),
          user_authorized: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description(
                'Indicates whether the person subject to the validation authorized the validation. Must be true in order to proceed [Required for API key V1 or later]',
              ),
            ),
          ),
          vehicle_id: v.optional(v.pipe(v.string(), v.description('Vehicle license plate'))),
          verification_code: v.optional(
            v.pipe(
              v.string(),
              v.description('Verification code registered for criminal records in Peru only'),
            ),
          ),
          watch: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Indicates whether the check score is to be periodically revised and its frequency. It can be daily, weekly, monthly, yearly or have a custom frequency written as a number accompanied by d: day, w: week, m: month, y: year for instance: 3d: every three days, 2w: every two weeks. Ignore this field if the check is only to be performed once',
              ),
            ),
          ),
        }),
        v.description('Represents paramaters required to create a background check'),
        v.metadata({
          examples: [
            {
              country: {},
              date_of_birth: 'string',
              expedition_date: 'string',
              first_name: 'string',
              force_creation: true,
              last_name: 'string',
              license_plate: 'string',
              national_id: 'string',
              report_id: 'string',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/checks/health',
    sValidator(
      'query',
      v.partial(
        v.object({
          country: v.string(),
          unixTimestampSeconds: v.string(),
          unixtimezoneOffsetSeconds: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/checks/:check_id', sValidator('param', v.object({ check_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/checks/:check_id/details',
    sValidator('param', v.object({ check_id: v.string() })),
    sValidator('query', v.partial(v.object({ start_key: v.string(), lang: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/checks/:check_id/pdf',
    sValidator('param', v.object({ check_id: v.string() })),
    sValidator('query', v.partial(v.object({ lang: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/checks/:check_id/pdf',
    sValidator('param', v.object({ check_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/config', sValidator('query', v.partial(v.object({ start_key: v.string() }))), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/config',
    sValidator(
      'form',
      v.pipe(
        v.object({
          country: v.pipe(
            v.picklist(['ALL', 'BR', 'CL', 'CO', 'CR', 'EC', 'MX', 'PE', 'AR']),
            v.description(
              'Country where this set of rules applies. Use "all" if the check type searches by name by relying on international databases',
            ),
          ),
          dataset_affiliations_and_insurances: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({
                  type: 'number',
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.description('Affiliation and insurance weight for score calculation. From 0 to 1'),
            ),
          ),
          dataset_alert_in_media: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({
                  type: 'number',
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.description('Alert in media weight for score calculation. From 0 to 1'),
            ),
          ),
          dataset_business_background: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({
                  type: 'number',
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.description('Business background weight for score calculation. From 0 to 1'),
            ),
          ),
          dataset_criminal_record: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({
                  type: 'number',
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.description('Criminal record weight for score calculation. From 0 to 1'),
            ),
          ),
          dataset_driving_licenses: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({
                  type: 'number',
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.description('Driving license weight for score calculation. From 0 to 1'),
            ),
          ),
          dataset_international_background: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({
                  type: 'number',
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.description('International background weight for score calculation. From 0 to 1'),
            ),
          ),
          dataset_legal_background: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({
                  type: 'number',
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.description('Legal background weight for score calculation. From 0 to 1'),
            ),
          ),
          dataset_personal_identity: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({
                  type: 'number',
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.description('Personal identity weight for score calculation. From 0 to 1'),
            ),
          ),
          dataset_professional_background: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({
                  type: 'number',
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.description('Professional background weight for score calculation. From 0 to 1'),
            ),
          ),
          dataset_taxes_and_finances: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({
                  type: 'number',
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.description(
                'Taxes and financial background weight for score calculation. From 0 to 1',
              ),
            ),
          ),
          dataset_traffic_fines: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({
                  type: 'number',
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.description('Traffic fines weight for score calculation. From 0 to 1'),
            ),
          ),
          dataset_vehicle_information: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({
                  type: 'number',
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.description('Vehicle information weight for score calculation. From 0 to 1'),
            ),
          ),
          dataset_vehicle_permits: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({
                  type: 'number',
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.description(
                'Vehicle certificate background weight for score calculation. From 0 to 1',
              ),
            ),
          ),
          type: v.pipe(
            v.string(),
            v.description('Score configuration name. It cannot be person, vehicle, or company'),
          ),
        }),
        v.description('Represents paramaters required to create a score configuration'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/config',
    sValidator(
      'form',
      v.pipe(
        v.object({
          country: v.pipe(
            v.picklist(['ALL', 'BR', 'CL', 'CO', 'CR', 'EC', 'MX', 'PE', 'AR']),
            v.description(
              'Country where this set of rules applies. Use "all" if the check type searches by name by relying on international databases',
            ),
          ),
          dataset_affiliations_and_insurances: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({
                  type: 'number',
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.description('Affiliation and insurance weight for score calculation. From 0 to 1'),
            ),
          ),
          dataset_alert_in_media: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({
                  type: 'number',
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.description('Alert in media weight for score calculation. From 0 to 1'),
            ),
          ),
          dataset_business_background: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({
                  type: 'number',
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.description('Business background weight for score calculation. From 0 to 1'),
            ),
          ),
          dataset_criminal_record: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({
                  type: 'number',
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.description('Criminal record weight for score calculation. From 0 to 1'),
            ),
          ),
          dataset_driving_licenses: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({
                  type: 'number',
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.description('Driving license weight for score calculation. From 0 to 1'),
            ),
          ),
          dataset_international_background: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({
                  type: 'number',
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.description('International background weight for score calculation. From 0 to 1'),
            ),
          ),
          dataset_legal_background: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({
                  type: 'number',
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.description('Legal background weight for score calculation. From 0 to 1'),
            ),
          ),
          dataset_personal_identity: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({
                  type: 'number',
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.description('Personal identity weight for score calculation. From 0 to 1'),
            ),
          ),
          dataset_professional_background: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({
                  type: 'number',
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.description('Professional background weight for score calculation. From 0 to 1'),
            ),
          ),
          dataset_taxes_and_finances: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({
                  type: 'number',
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.description(
                'Taxes and financial background weight for score calculation. From 0 to 1',
              ),
            ),
          ),
          dataset_traffic_fines: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({
                  type: 'number',
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.description('Traffic fines weight for score calculation. From 0 to 1'),
            ),
          ),
          dataset_vehicle_information: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({
                  type: 'number',
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.description('Vehicle information weight for score calculation. From 0 to 1'),
            ),
          ),
          dataset_vehicle_permits: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({
                  type: 'number',
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.description(
                'Vehicle certificate background weight for score calculation. From 0 to 1',
              ),
            ),
          ),
          type: v.pipe(
            v.string(),
            v.description('Score configuration name. It cannot be person, vehicle, or company'),
          ),
        }),
        v.description('Represents paramaters required to create a score configuration'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/config',
    sValidator(
      'query',
      v.object({
        type: v.string(),
        country: v.optional(v.picklist(['BR', 'CL', 'CO', 'CR', 'EC', 'MX', 'PE', 'ALL'])),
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
      v.object({
        continuous_check_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/continuous-checks/:continuous_check_id',
    sValidator(
      'param',
      v.object({
        continuous_check_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    sValidator('form', UpdateContinuousCheckInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/continuous-checks/:continuous_check_id/history',
    sValidator('param', v.object({ continuous_check_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/hooks', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/hooks',
    sValidator(
      'form',
      v.pipe(
        v.object({
          actions: v.optional(
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
              v.description(
                'Actions you want to be notified. Possible inputs are created, started, and finished or any combination of those three',
              ),
            ),
          ),
          event_type: v.pipe(
            v.picklist(['all', 'check', 'continuous_check']),
            v.description('The entity events the client wants to subscribe'),
          ),
          status: v.optional(
            v.pipe(
              v.picklist(['enabled', 'disabled']),
              v.description('indicates whether the hook is active or not. enabled by default'),
            ),
          ),
          subscriber_address: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Email address where the notification is to be sent. Required if subscriber_type was set to email',
              ),
            ),
          ),
          subscriber_language: v.optional(
            v.pipe(
              v.picklist([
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
              ]),
              v.description('Language for the notification to be sent'),
            ),
          ),
          subscriber_name: v.optional(
            v.pipe(v.string(), v.description('Name of the person to be notified')),
          ),
          subscriber_type: v.pipe(
            v.picklist(['web', 'email']),
            v.description('A platform with an endpoint ready to process the information'),
          ),
          subscriber_url: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'URL where the notification is to be sent. Required only if subscriber_type is set to web',
              ),
            ),
          ),
        }),
        v.description('Creates a hook related to previous created check.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/hooks/:hook_id',
    sValidator('param', v.object({ hook_id: v.string() })),
    sValidator(
      'form',
      v.pipe(
        v.object({
          actions: v.optional(
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
              v.description(
                'Actions you want to be notified. Possible inputs are created, started, and finished or any combination of those three',
              ),
            ),
          ),
          event_type: v.pipe(
            v.picklist(['all', 'check', 'continuous_check']),
            v.description('The entity events the client wants to subscribe'),
          ),
          status: v.optional(
            v.pipe(
              v.picklist(['enabled', 'disabled']),
              v.description('indicates whether the hook is active or not. enabled by default'),
            ),
          ),
          subscriber_address: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Email address where the notification is to be sent. Required if subscriber_type was set to email',
              ),
            ),
          ),
          subscriber_language: v.optional(
            v.pipe(
              v.picklist([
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
              ]),
              v.description('Language for the notification to be sent'),
            ),
          ),
          subscriber_name: v.optional(
            v.pipe(v.string(), v.description('Name of the person to be notified')),
          ),
          subscriber_type: v.pipe(
            v.picklist(['web', 'email']),
            v.description('A platform with an endpoint ready to process the information'),
          ),
          subscriber_url: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'URL where the notification is to be sent. Required only if subscriber_type is set to web',
              ),
            ),
          ),
        }),
        v.description('Creates a hook related to previous created check.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/hooks/:hook_id', sValidator('param', v.object({ hook_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/reports',
    sValidator('query', v.partial(v.object({ start_key: v.string(), username: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/reports', sValidator('form', CreateReportInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/reports/:report_id',
    sValidator('param', v.object({ report_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/reports/:report_id/upload',
    sValidator('param', v.object({ report_id: v.string() })),
    sValidator(
      'form',
      v.pipe(
        v.object({
          file: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.file()),
            ),
            v.description('Uploaded file name'),
          ),
        }),
        v.description('Represents the parameters required to perform a batch upload'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
