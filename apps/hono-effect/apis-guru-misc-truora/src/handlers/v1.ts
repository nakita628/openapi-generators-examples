import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  CreateBehaviorInputSchema,
  CreateContinuousCheckInputSchema,
  CreateReportInputSchema,
  UpdateContinuousCheckInputSchema,
} from '../components'

export const v1Handler = new Hono()
  .post(
    '/v1/behavior',
    sValidator('form', Schema.toStandardSchemaV1(CreateBehaviorInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/checks',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_key: Schema.optionalKey(Schema.String),
          report_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/checks',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'truora-priority': Schema.optionalKey(Schema.Literals(['low', 'medium', 'high'])),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          birth_certificate: Schema.optionalKey(
            Schema.String.annotate({ description: 'Person birth certificate' }),
          ),
          company_name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Company name "Don\'t forget this required field to complete background checks in Brazil"',
            }),
          ),
          country: Schema.Literals([
            'ALL',
            'BR',
            'CL',
            'CO',
            'CR',
            'EC',
            'MX',
            'PE',
            'AR',
          ]).annotate({ description: 'Document country' }),
          date_of_birth: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description:
                'Person birthdate. This date is used to get some additional information about a person and to filter homonyms in some cases. YYYY-MM-DD format, Required for complete background checks in Brazil',
            }),
          ),
          diplomatic_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Diplomatic ID' }),
          ),
          driver_license: Schema.optionalKey(
            Schema.String.annotate({ description: "Driver's license number" }),
          ),
          escrow: Schema.optionalKey(Schema.String.annotate({ description: 'Colombian escrow' })),
          first_name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Person or entity first name. If the document type and number are not provided, the report might include homonyms. Required when searching by first name, Required in order to get complete background checks in Brazil',
            }),
          ),
          force_creation: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  'Forces a new background check creation when true. Reuses recently created background checks otherwise',
              }),
          ),
          foreign_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Person foreign ID' }),
          ),
          issue_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description:
                'Person document issue date in "YYYY-mm-dd" format (e.g. 2008-12-31) . This date is used to get some additional information about a person in some cases',
            }),
          ),
          last_name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Person or entity last name. If the document type and number are not provided, the report might include homonyms. Required when searching by last name. Required in order to get complete background checks in Brazil',
            }),
          ),
          license_plate: Schema.optionalKey(
            Schema.String.annotate({ description: 'Vehicle license plate' }),
          ),
          national_id: Schema.optionalKey(Schema.String.annotate({ description: 'National ID' })),
          native_country: Schema.optionalKey(
            Schema.String.annotate({ description: 'Country of birth' }),
          ),
          owner_document_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'National ID of the vehicle owner' }),
          ),
          owner_document_type: Schema.optionalKey(
            Schema.String.annotate({ description: 'National ID, foreign ID, or tax ID' }),
          ),
          passport: Schema.optionalKey(Schema.String.annotate({ description: 'Person passport' })),
          payment_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ description: 'Payment day of a vehicle circulation permit (Chile only)' }),
          ),
          pep: Schema.optionalKey(
            Schema.String.annotate({ description: 'ID for Venezuelans working in Colombia' }),
          ),
          phone_number: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Person phone number. Required by law to notify the person their background is being checked',
            }),
          ),
          professional_card: Schema.optionalKey(
            Schema.String.annotate({ description: 'Professional ID card' }),
          ),
          ptp: Schema.optionalKey(
            Schema.String.annotate({ description: 'ID for Venezuelans working in Peru' }),
          ),
          region: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description:
                'Region where the background is to be checked in addition to the region where the person is from. By default, background checks in Brazil are performed in the region where the person is from. Required for Brazil only. Allowed values are: DF: Distrito Federal, AC: Acre, AL: Alagoas, AP: Amapá, AM: Amazonas, BA: Bahía, CE: Ceará, ES: Espírito Santo, GO: Goiás, MA: Maranhão, MT: Mato Grosso, MS: Mato Grosso do Sul, MG: Minas Gerais, PA: Pará, PB: Paraíba, PR: Paraná, PE: Pernambuco, PI: Piauí, RJ: Río de Janeiro, RN: Río Grande do Norte, RS: Río Grande do Sul, RO: Rondônia, RR: Roraima, SC: Santa Catarina, SP: São Paulo, SE: Sergipe, TO : Tocantins.',
            }),
          ),
          report_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Report ID the background check will be inserted into',
            }),
          ),
          state_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                ' Used for the RG (Registro Geral) identification in Brazil. This identification has different formats according to the state that issues the document. It can have numbers and letters but other characters (- * , . ) are omitted, Required in order to get complete background checks in Brazil',
            }),
          ),
          tax_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Company ID used for tax payments' }),
          ),
          type: Schema.Literals(['person', 'vehicle', 'company', 'custom_type_name']).annotate({
            description: 'Background check type',
          }),
          user_authorized: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  'Indicates whether the person subject to the validation authorized the validation. Must be true in order to proceed [Required for API key V1 or later]',
              }),
          ),
          vehicle_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Vehicle license plate' }),
          ),
          verification_code: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Verification code registered for criminal records in Peru only',
            }),
          ),
          watch: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Indicates whether the check score is to be periodically revised and its frequency. It can be daily, weekly, monthly, yearly or have a custom frequency written as a number accompanied by d: day, w: week, m: month, y: year for instance: 3d: every three days, 2w: every two weeks. Ignore this field if the check is only to be performed once',
            }),
          ),
        }).annotate({
          description: 'Represents paramaters required to create a background check',
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          country: Schema.optionalKey(Schema.String),
          unixTimestampSeconds: Schema.optionalKey(Schema.String),
          unixtimezoneOffsetSeconds: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/checks/:check_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ check_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/checks/:check_id/details',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ check_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_key: Schema.optionalKey(Schema.String),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/checks/:check_id/pdf',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ check_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/checks/:check_id/pdf',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ check_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/config',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ start_key: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/config',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          country: Schema.Literals([
            'ALL',
            'BR',
            'CL',
            'CO',
            'CR',
            'EC',
            'MX',
            'PE',
            'AR',
          ]).annotate({
            description:
              'Country where this set of rules applies. Use "all" if the check type searches by name by relying on international databases',
          }),
          dataset_affiliations_and_insurances: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({
                description: 'Affiliation and insurance weight for score calculation. From 0 to 1',
              }),
          ),
          dataset_alert_in_media: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({
                description: 'Alert in media weight for score calculation. From 0 to 1',
              }),
          ),
          dataset_business_background: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({
                description: 'Business background weight for score calculation. From 0 to 1',
              }),
          ),
          dataset_criminal_record: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({
                description: 'Criminal record weight for score calculation. From 0 to 1',
              }),
          ),
          dataset_driving_licenses: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({
                description: 'Driving license weight for score calculation. From 0 to 1',
              }),
          ),
          dataset_international_background: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({
                description: 'International background weight for score calculation. From 0 to 1',
              }),
          ),
          dataset_legal_background: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({
                description: 'Legal background weight for score calculation. From 0 to 1',
              }),
          ),
          dataset_personal_identity: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({
                description: 'Personal identity weight for score calculation. From 0 to 1',
              }),
          ),
          dataset_professional_background: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({
                description: 'Professional background weight for score calculation. From 0 to 1',
              }),
          ),
          dataset_taxes_and_finances: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({
                description:
                  'Taxes and financial background weight for score calculation. From 0 to 1',
              }),
          ),
          dataset_traffic_fines: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({ description: 'Traffic fines weight for score calculation. From 0 to 1' }),
          ),
          dataset_vehicle_information: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({
                description: 'Vehicle information weight for score calculation. From 0 to 1',
              }),
          ),
          dataset_vehicle_permits: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({
                description:
                  'Vehicle certificate background weight for score calculation. From 0 to 1',
              }),
          ),
          type: Schema.String.annotate({
            description: 'Score configuration name. It cannot be person, vehicle, or company',
          }),
        }).annotate({
          description: 'Represents paramaters required to create a score configuration',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/config',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          country: Schema.Literals([
            'ALL',
            'BR',
            'CL',
            'CO',
            'CR',
            'EC',
            'MX',
            'PE',
            'AR',
          ]).annotate({
            description:
              'Country where this set of rules applies. Use "all" if the check type searches by name by relying on international databases',
          }),
          dataset_affiliations_and_insurances: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({
                description: 'Affiliation and insurance weight for score calculation. From 0 to 1',
              }),
          ),
          dataset_alert_in_media: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({
                description: 'Alert in media weight for score calculation. From 0 to 1',
              }),
          ),
          dataset_business_background: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({
                description: 'Business background weight for score calculation. From 0 to 1',
              }),
          ),
          dataset_criminal_record: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({
                description: 'Criminal record weight for score calculation. From 0 to 1',
              }),
          ),
          dataset_driving_licenses: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({
                description: 'Driving license weight for score calculation. From 0 to 1',
              }),
          ),
          dataset_international_background: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({
                description: 'International background weight for score calculation. From 0 to 1',
              }),
          ),
          dataset_legal_background: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({
                description: 'Legal background weight for score calculation. From 0 to 1',
              }),
          ),
          dataset_personal_identity: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({
                description: 'Personal identity weight for score calculation. From 0 to 1',
              }),
          ),
          dataset_professional_background: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({
                description: 'Professional background weight for score calculation. From 0 to 1',
              }),
          ),
          dataset_taxes_and_finances: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({
                description:
                  'Taxes and financial background weight for score calculation. From 0 to 1',
              }),
          ),
          dataset_traffic_fines: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({ description: 'Traffic fines weight for score calculation. From 0 to 1' }),
          ),
          dataset_vehicle_information: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({
                description: 'Vehicle information weight for score calculation. From 0 to 1',
              }),
          ),
          dataset_vehicle_permits: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({
                description:
                  'Vehicle certificate background weight for score calculation. From 0 to 1',
              }),
          ),
          type: Schema.String.annotate({
            description: 'Score configuration name. It cannot be person, vehicle, or company',
          }),
        }).annotate({
          description: 'Represents paramaters required to create a score configuration',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/config',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.String,
          country: Schema.optionalKey(
            Schema.Literals(['BR', 'CL', 'CO', 'CR', 'EC', 'MX', 'PE', 'ALL']),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/continuous-checks', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/continuous-checks',
    sValidator('form', Schema.toStandardSchemaV1(CreateContinuousCheckInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/continuous-checks/:continuous_check_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          continuous_check_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/continuous-checks/:continuous_check_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          continuous_check_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator('form', Schema.toStandardSchemaV1(UpdateContinuousCheckInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/continuous-checks/:continuous_check_id/history',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ continuous_check_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/hooks', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/hooks',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          actions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({
              description:
                'Actions you want to be notified. Possible inputs are created, started, and finished or any combination of those three',
            }),
          ),
          event_type: Schema.Literals(['all', 'check', 'continuous_check']).annotate({
            description: 'The entity events the client wants to subscribe',
          }),
          status: Schema.optionalKey(
            Schema.Literals(['enabled', 'disabled']).annotate({
              description: 'indicates whether the hook is active or not. enabled by default',
            }),
          ),
          subscriber_address: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Email address where the notification is to be sent. Required if subscriber_type was set to email',
            }),
          ),
          subscriber_language: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({ description: 'Language for the notification to be sent' }),
          ),
          subscriber_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of the person to be notified' }),
          ),
          subscriber_type: Schema.Literals(['web', 'email']).annotate({
            description: 'A platform with an endpoint ready to process the information',
          }),
          subscriber_url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'URL where the notification is to be sent. Required only if subscriber_type is set to web',
            }),
          ),
        }).annotate({ description: 'Creates a hook related to previous created check.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/hooks/:hook_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ hook_id: Schema.String }))),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          actions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({
              description:
                'Actions you want to be notified. Possible inputs are created, started, and finished or any combination of those three',
            }),
          ),
          event_type: Schema.Literals(['all', 'check', 'continuous_check']).annotate({
            description: 'The entity events the client wants to subscribe',
          }),
          status: Schema.optionalKey(
            Schema.Literals(['enabled', 'disabled']).annotate({
              description: 'indicates whether the hook is active or not. enabled by default',
            }),
          ),
          subscriber_address: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Email address where the notification is to be sent. Required if subscriber_type was set to email',
            }),
          ),
          subscriber_language: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({ description: 'Language for the notification to be sent' }),
          ),
          subscriber_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of the person to be notified' }),
          ),
          subscriber_type: Schema.Literals(['web', 'email']).annotate({
            description: 'A platform with an endpoint ready to process the information',
          }),
          subscriber_url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'URL where the notification is to be sent. Required only if subscriber_type is set to web',
            }),
          ),
        }).annotate({ description: 'Creates a hook related to previous created check.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/hooks/:hook_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ hook_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reports',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_key: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/reports',
    sValidator('form', Schema.toStandardSchemaV1(CreateReportInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reports/:report_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ report_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/reports/:report_id/upload',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ report_id: Schema.String }))),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.instanceOf(File))),
          ).annotate({ description: 'Uploaded file name' }),
        }).annotate({
          description: 'Represents the parameters required to perform a batch upload',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
