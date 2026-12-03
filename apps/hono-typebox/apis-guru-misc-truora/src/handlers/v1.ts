import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  BatchUploadInputSchema,
  CreateBehaviorInputSchema,
  CreateContinuousCheckInputSchema,
  CreateHookInputSchema,
  CreateReportInputSchema,
  UpdateContinuousCheckInputSchema,
} from '../components'

export const v1Handler = new Hono()
  .post('/v1/behavior', tbValidator('form', CreateBehaviorInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/checks',
    tbValidator(
      'query',
      Type.Object({
        start_key: Type.Optional(Type.String()),
        report_id: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/checks',
    tbValidator(
      'header',
      Type.Object({
        'truora-priority': Type.Optional(
          Type.Union([Type.Literal('low'), Type.Literal('medium'), Type.Literal('high')]),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object(
        {
          birth_certificate: Type.Optional(
            Type.String({ description: 'Person birth certificate' }),
          ),
          company_name: Type.Optional(
            Type.String({
              description:
                'Company name "Don\'t forget this required field to complete background checks in Brazil"',
            }),
          ),
          country: Type.Union(
            [
              Type.Literal('ALL'),
              Type.Literal('BR'),
              Type.Literal('CL'),
              Type.Literal('CO'),
              Type.Literal('CR'),
              Type.Literal('EC'),
              Type.Literal('MX'),
              Type.Literal('PE'),
              Type.Literal('AR'),
            ],
            { description: 'Document country' },
          ),
          date_of_birth: Type.Optional(
            Type.String({
              format: 'date',
              description:
                'Person birthdate. This date is used to get some additional information about a person and to filter homonyms in some cases. YYYY-MM-DD format, Required for complete background checks in Brazil',
            }),
          ),
          diplomatic_id: Type.Optional(Type.String({ description: 'Diplomatic ID' })),
          driver_license: Type.Optional(Type.String({ description: "Driver's license number" })),
          escrow: Type.Optional(Type.String({ description: 'Colombian escrow' })),
          first_name: Type.Optional(
            Type.String({
              description:
                'Person or entity first name. If the document type and number are not provided, the report might include homonyms. Required when searching by first name, Required in order to get complete background checks in Brazil',
            }),
          ),
          force_creation: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          foreign_id: Type.Optional(Type.String({ description: 'Person foreign ID' })),
          issue_date: Type.Optional(
            Type.String({
              format: 'date',
              description:
                'Person document issue date in "YYYY-mm-dd" format (e.g. 2008-12-31) . This date is used to get some additional information about a person in some cases',
            }),
          ),
          last_name: Type.Optional(
            Type.String({
              description:
                'Person or entity last name. If the document type and number are not provided, the report might include homonyms. Required when searching by last name. Required in order to get complete background checks in Brazil',
            }),
          ),
          license_plate: Type.Optional(Type.String({ description: 'Vehicle license plate' })),
          national_id: Type.Optional(Type.String({ description: 'National ID' })),
          native_country: Type.Optional(Type.String({ description: 'Country of birth' })),
          owner_document_id: Type.Optional(
            Type.String({ description: 'National ID of the vehicle owner' }),
          ),
          owner_document_type: Type.Optional(
            Type.String({ description: 'National ID, foreign ID, or tax ID' }),
          ),
          passport: Type.Optional(Type.String({ description: 'Person passport' })),
          payment_date: Type.Optional(
            Type.String({
              format: 'date',
              description: 'Payment day of a vehicle circulation permit (Chile only)',
            }),
          ),
          pep: Type.Optional(
            Type.String({ description: 'ID for Venezuelans working in Colombia' }),
          ),
          phone_number: Type.Optional(
            Type.String({
              description:
                'Person phone number. Required by law to notify the person their background is being checked',
            }),
          ),
          professional_card: Type.Optional(Type.String({ description: 'Professional ID card' })),
          ptp: Type.Optional(Type.String({ description: 'ID for Venezuelans working in Peru' })),
          region: Type.Optional(
            Type.Union(
              [
                Type.Literal('DF'),
                Type.Literal('AC'),
                Type.Literal('AL'),
                Type.Literal('AP'),
                Type.Literal('AM'),
                Type.Literal('BA'),
                Type.Literal('CE'),
                Type.Literal('ES'),
                Type.Literal('GO'),
                Type.Literal('MA'),
                Type.Literal('MT'),
                Type.Literal('MS'),
                Type.Literal('MG'),
                Type.Literal('PA'),
                Type.Literal('PB'),
                Type.Literal('PR'),
                Type.Literal('PE'),
                Type.Literal('PI'),
                Type.Literal('RJ'),
                Type.Literal('RN'),
                Type.Literal('RS'),
                Type.Literal('RO'),
                Type.Literal('RR'),
                Type.Literal('SC'),
                Type.Literal('SP'),
                Type.Literal('SE'),
                Type.Literal('TO'),
              ],
              {
                description:
                  'Region where the background is to be checked in addition to the region where the person is from. By default, background checks in Brazil are performed in the region where the person is from. Required for Brazil only. Allowed values are: DF: Distrito Federal, AC: Acre, AL: Alagoas, AP: Amapá, AM: Amazonas, BA: Bahía, CE: Ceará, ES: Espírito Santo, GO: Goiás, MA: Maranhão, MT: Mato Grosso, MS: Mato Grosso do Sul, MG: Minas Gerais, PA: Pará, PB: Paraíba, PR: Paraná, PE: Pernambuco, PI: Piauí, RJ: Río de Janeiro, RN: Río Grande do Norte, RS: Río Grande do Sul, RO: Rondônia, RR: Roraima, SC: Santa Catarina, SP: São Paulo, SE: Sergipe, TO : Tocantins.',
              },
            ),
          ),
          report_id: Type.Optional(
            Type.String({ description: 'Report ID the background check will be inserted into' }),
          ),
          state_id: Type.Optional(
            Type.String({
              description:
                ' Used for the RG (Registro Geral) identification in Brazil. This identification has different formats according to the state that issues the document. It can have numbers and letters but other characters (- * , . ) are omitted, Required in order to get complete background checks in Brazil',
            }),
          ),
          tax_id: Type.Optional(Type.String({ description: 'Company ID used for tax payments' })),
          type: Type.Union(
            [
              Type.Literal('person'),
              Type.Literal('vehicle'),
              Type.Literal('company'),
              Type.Literal('custom_type_name'),
            ],
            { description: 'Background check type' },
          ),
          user_authorized: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          vehicle_id: Type.Optional(Type.String({ description: 'Vehicle license plate' })),
          verification_code: Type.Optional(
            Type.String({
              description: 'Verification code registered for criminal records in Peru only',
            }),
          ),
          watch: Type.Optional(
            Type.String({
              description:
                'Indicates whether the check score is to be periodically revised and its frequency. It can be daily, weekly, monthly, yearly or have a custom frequency written as a number accompanied by d: day, w: week, m: month, y: year for instance: 3d: every three days, 2w: every two weeks. Ignore this field if the check is only to be performed once',
            }),
          ),
        },
        {
          description: 'Represents paramaters required to create a background check',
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/checks/health',
    tbValidator(
      'query',
      Type.Object({
        country: Type.Optional(Type.String()),
        unixTimestampSeconds: Type.Optional(Type.String()),
        unixtimezoneOffsetSeconds: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/checks/:check_id',
    tbValidator('param', Type.Object({ check_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/checks/:check_id/details',
    tbValidator('param', Type.Object({ check_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ start_key: Type.Optional(Type.String()), lang: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/checks/:check_id/pdf',
    tbValidator('param', Type.Object({ check_id: Type.String() })),
    tbValidator('query', Type.Object({ lang: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/checks/:check_id/pdf',
    tbValidator('param', Type.Object({ check_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/config',
    tbValidator('query', Type.Object({ start_key: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/config',
    tbValidator(
      'form',
      Type.Object(
        {
          country: Type.Union(
            [
              Type.Literal('ALL'),
              Type.Literal('BR'),
              Type.Literal('CL'),
              Type.Literal('CO'),
              Type.Literal('CR'),
              Type.Literal('EC'),
              Type.Literal('MX'),
              Type.Literal('PE'),
              Type.Literal('AR'),
            ],
            {
              description:
                'Country where this set of rules applies. Use "all" if the check type searches by name by relying on international databases',
            },
          ),
          dataset_affiliations_and_insurances: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          dataset_alert_in_media: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          dataset_business_background: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          dataset_criminal_record: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          dataset_driving_licenses: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          dataset_international_background: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          dataset_legal_background: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          dataset_personal_identity: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          dataset_professional_background: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          dataset_taxes_and_finances: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          dataset_traffic_fines: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          dataset_vehicle_information: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          dataset_vehicle_permits: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          type: Type.String({
            description: 'Score configuration name. It cannot be person, vehicle, or company',
          }),
        },
        { description: 'Represents paramaters required to create a score configuration' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/config',
    tbValidator(
      'form',
      Type.Object(
        {
          country: Type.Union(
            [
              Type.Literal('ALL'),
              Type.Literal('BR'),
              Type.Literal('CL'),
              Type.Literal('CO'),
              Type.Literal('CR'),
              Type.Literal('EC'),
              Type.Literal('MX'),
              Type.Literal('PE'),
              Type.Literal('AR'),
            ],
            {
              description:
                'Country where this set of rules applies. Use "all" if the check type searches by name by relying on international databases',
            },
          ),
          dataset_affiliations_and_insurances: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          dataset_alert_in_media: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          dataset_business_background: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          dataset_criminal_record: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          dataset_driving_licenses: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          dataset_international_background: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          dataset_legal_background: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          dataset_personal_identity: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          dataset_professional_background: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          dataset_taxes_and_finances: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          dataset_traffic_fines: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          dataset_vehicle_information: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          dataset_vehicle_permits: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          type: Type.String({
            description: 'Score configuration name. It cannot be person, vehicle, or company',
          }),
        },
        { description: 'Represents paramaters required to create a score configuration' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/config',
    tbValidator(
      'query',
      Type.Object({
        type: Type.String(),
        country: Type.Optional(
          Type.Union([
            Type.Literal('BR'),
            Type.Literal('CL'),
            Type.Literal('CO'),
            Type.Literal('CR'),
            Type.Literal('EC'),
            Type.Literal('MX'),
            Type.Literal('PE'),
            Type.Literal('ALL'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/continuous-checks', (c) => { throw new Error('Not implemented') })
  .post('/v1/continuous-checks', tbValidator('form', CreateContinuousCheckInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/continuous-checks/:continuous_check_id',
    tbValidator(
      'param',
      Type.Object({
        continuous_check_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/continuous-checks/:continuous_check_id',
    tbValidator(
      'param',
      Type.Object({
        continuous_check_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('form', UpdateContinuousCheckInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/continuous-checks/:continuous_check_id/history',
    tbValidator('param', Type.Object({ continuous_check_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/hooks', (c) => { throw new Error('Not implemented') })
  .post('/v1/hooks', tbValidator('form', CreateHookInputSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/hooks/:hook_id',
    tbValidator('param', Type.Object({ hook_id: Type.String() })),
    tbValidator('form', CreateHookInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/hooks/:hook_id',
    tbValidator('param', Type.Object({ hook_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reports',
    tbValidator(
      'query',
      Type.Object({
        start_key: Type.Optional(Type.String()),
        username: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/reports', tbValidator('form', CreateReportInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/reports/:report_id',
    tbValidator('param', Type.Object({ report_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/reports/:report_id/upload',
    tbValidator('param', Type.Object({ report_id: Type.String() })),
    tbValidator('form', BatchUploadInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
