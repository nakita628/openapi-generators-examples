import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator(
      'query',
      z.object({ start_key: z.string().exactOptional(), report_id: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/checks',
    sValidator(
      'header',
      z.object({ 'truora-priority': z.enum(['low', 'medium', 'high']).exactOptional() }),
    ),
    sValidator(
      'form',
      z
        .object({
          birth_certificate: z
            .string()
            .meta({ description: 'Person birth certificate' })
            .exactOptional(),
          company_name: z
            .string()
            .meta({
              description:
                'Company name "Don\'t forget this required field to complete background checks in Brazil"',
            })
            .exactOptional(),
          country: z
            .enum(['ALL', 'BR', 'CL', 'CO', 'CR', 'EC', 'MX', 'PE', 'AR'])
            .meta({ description: 'Document country' }),
          date_of_birth: z.iso
            .date()
            .meta({
              description:
                'Person birthdate. This date is used to get some additional information about a person and to filter homonyms in some cases. YYYY-MM-DD format, Required for complete background checks in Brazil',
            })
            .exactOptional(),
          diplomatic_id: z.string().meta({ description: 'Diplomatic ID' }).exactOptional(),
          driver_license: z
            .string()
            .meta({ description: "Driver's license number" })
            .exactOptional(),
          escrow: z.string().meta({ description: 'Colombian escrow' }).exactOptional(),
          first_name: z
            .string()
            .meta({
              description:
                'Person or entity first name. If the document type and number are not provided, the report might include homonyms. Required when searching by first name, Required in order to get complete background checks in Brazil',
            })
            .exactOptional(),
          force_creation: z
            .stringbool()
            .meta({
              description:
                'Forces a new background check creation when true. Reuses recently created background checks otherwise',
            })
            .exactOptional(),
          foreign_id: z.string().meta({ description: 'Person foreign ID' }).exactOptional(),
          issue_date: z.iso
            .date()
            .meta({
              description:
                'Person document issue date in "YYYY-mm-dd" format (e.g. 2008-12-31) . This date is used to get some additional information about a person in some cases',
            })
            .exactOptional(),
          last_name: z
            .string()
            .meta({
              description:
                'Person or entity last name. If the document type and number are not provided, the report might include homonyms. Required when searching by last name. Required in order to get complete background checks in Brazil',
            })
            .exactOptional(),
          license_plate: z.string().meta({ description: 'Vehicle license plate' }).exactOptional(),
          national_id: z.string().meta({ description: 'National ID' }).exactOptional(),
          native_country: z.string().meta({ description: 'Country of birth' }).exactOptional(),
          owner_document_id: z
            .string()
            .meta({ description: 'National ID of the vehicle owner' })
            .exactOptional(),
          owner_document_type: z
            .string()
            .meta({ description: 'National ID, foreign ID, or tax ID' })
            .exactOptional(),
          passport: z.string().meta({ description: 'Person passport' }).exactOptional(),
          payment_date: z.iso
            .date()
            .meta({ description: 'Payment day of a vehicle circulation permit (Chile only)' })
            .exactOptional(),
          pep: z
            .string()
            .meta({ description: 'ID for Venezuelans working in Colombia' })
            .exactOptional(),
          phone_number: z
            .string()
            .meta({
              description:
                'Person phone number. Required by law to notify the person their background is being checked',
            })
            .exactOptional(),
          professional_card: z
            .string()
            .meta({ description: 'Professional ID card' })
            .exactOptional(),
          ptp: z
            .string()
            .meta({ description: 'ID for Venezuelans working in Peru' })
            .exactOptional(),
          region: z
            .enum([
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
            ])
            .meta({
              description:
                'Region where the background is to be checked in addition to the region where the person is from. By default, background checks in Brazil are performed in the region where the person is from. Required for Brazil only. Allowed values are: DF: Distrito Federal, AC: Acre, AL: Alagoas, AP: Amapá, AM: Amazonas, BA: Bahía, CE: Ceará, ES: Espírito Santo, GO: Goiás, MA: Maranhão, MT: Mato Grosso, MS: Mato Grosso do Sul, MG: Minas Gerais, PA: Pará, PB: Paraíba, PR: Paraná, PE: Pernambuco, PI: Piauí, RJ: Río de Janeiro, RN: Río Grande do Norte, RS: Río Grande do Sul, RO: Rondônia, RR: Roraima, SC: Santa Catarina, SP: São Paulo, SE: Sergipe, TO : Tocantins.',
            })
            .exactOptional(),
          report_id: z
            .string()
            .meta({ description: 'Report ID the background check will be inserted into' })
            .exactOptional(),
          state_id: z
            .string()
            .meta({
              description:
                ' Used for the RG (Registro Geral) identification in Brazil. This identification has different formats according to the state that issues the document. It can have numbers and letters but other characters (- * , . ) are omitted, Required in order to get complete background checks in Brazil',
            })
            .exactOptional(),
          tax_id: z
            .string()
            .meta({ description: 'Company ID used for tax payments' })
            .exactOptional(),
          type: z
            .enum(['person', 'vehicle', 'company', 'custom_type_name'])
            .meta({ description: 'Background check type' }),
          user_authorized: z
            .stringbool()
            .meta({
              description:
                'Indicates whether the person subject to the validation authorized the validation. Must be true in order to proceed [Required for API key V1 or later]',
            })
            .exactOptional(),
          vehicle_id: z.string().meta({ description: 'Vehicle license plate' }).exactOptional(),
          verification_code: z
            .string()
            .meta({ description: 'Verification code registered for criminal records in Peru only' })
            .exactOptional(),
          watch: z
            .string()
            .meta({
              description:
                'Indicates whether the check score is to be periodically revised and its frequency. It can be daily, weekly, monthly, yearly or have a custom frequency written as a number accompanied by d: day, w: week, m: month, y: year for instance: 3d: every three days, 2w: every two weeks. Ignore this field if the check is only to be performed once',
            })
            .exactOptional(),
        })
        .meta({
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
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/checks/health',
    sValidator(
      'query',
      z.object({
        country: z.string().exactOptional(),
        unixTimestampSeconds: z.string().exactOptional(),
        unixtimezoneOffsetSeconds: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/checks/:check_id', sValidator('param', z.object({ check_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/checks/:check_id/details',
    sValidator('param', z.object({ check_id: z.string() })),
    sValidator(
      'query',
      z.object({ start_key: z.string().exactOptional(), lang: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/checks/:check_id/pdf',
    sValidator('param', z.object({ check_id: z.string() })),
    sValidator('query', z.object({ lang: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/checks/:check_id/pdf',
    sValidator('param', z.object({ check_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/config',
    sValidator('query', z.object({ start_key: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/config',
    sValidator(
      'form',
      z
        .object({
          country: z
            .enum(['ALL', 'BR', 'CL', 'CO', 'CR', 'EC', 'MX', 'PE', 'AR'])
            .meta({
              description:
                'Country where this set of rules applies. Use "all" if the check type searches by name by relying on international databases',
            }),
          dataset_affiliations_and_insurances: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.float32(),
            )
            .meta({
              description: 'Affiliation and insurance weight for score calculation. From 0 to 1',
            })
            .exactOptional(),
          dataset_alert_in_media: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.float32(),
            )
            .meta({ description: 'Alert in media weight for score calculation. From 0 to 1' })
            .exactOptional(),
          dataset_business_background: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.float32(),
            )
            .meta({ description: 'Business background weight for score calculation. From 0 to 1' })
            .exactOptional(),
          dataset_criminal_record: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.float32(),
            )
            .meta({ description: 'Criminal record weight for score calculation. From 0 to 1' })
            .exactOptional(),
          dataset_driving_licenses: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.float32(),
            )
            .meta({ description: 'Driving license weight for score calculation. From 0 to 1' })
            .exactOptional(),
          dataset_international_background: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.float32(),
            )
            .meta({
              description: 'International background weight for score calculation. From 0 to 1',
            })
            .exactOptional(),
          dataset_legal_background: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.float32(),
            )
            .meta({ description: 'Legal background weight for score calculation. From 0 to 1' })
            .exactOptional(),
          dataset_personal_identity: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.float32(),
            )
            .meta({ description: 'Personal identity weight for score calculation. From 0 to 1' })
            .exactOptional(),
          dataset_professional_background: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.float32(),
            )
            .meta({
              description: 'Professional background weight for score calculation. From 0 to 1',
            })
            .exactOptional(),
          dataset_taxes_and_finances: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.float32(),
            )
            .meta({
              description:
                'Taxes and financial background weight for score calculation. From 0 to 1',
            })
            .exactOptional(),
          dataset_traffic_fines: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.float32(),
            )
            .meta({ description: 'Traffic fines weight for score calculation. From 0 to 1' })
            .exactOptional(),
          dataset_vehicle_information: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.float32(),
            )
            .meta({ description: 'Vehicle information weight for score calculation. From 0 to 1' })
            .exactOptional(),
          dataset_vehicle_permits: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.float32(),
            )
            .meta({
              description:
                'Vehicle certificate background weight for score calculation. From 0 to 1',
            })
            .exactOptional(),
          type: z
            .string()
            .meta({
              description: 'Score configuration name. It cannot be person, vehicle, or company',
            }),
        })
        .meta({ description: 'Represents paramaters required to create a score configuration' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/config',
    sValidator(
      'form',
      z
        .object({
          country: z
            .enum(['ALL', 'BR', 'CL', 'CO', 'CR', 'EC', 'MX', 'PE', 'AR'])
            .meta({
              description:
                'Country where this set of rules applies. Use "all" if the check type searches by name by relying on international databases',
            }),
          dataset_affiliations_and_insurances: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.float32(),
            )
            .meta({
              description: 'Affiliation and insurance weight for score calculation. From 0 to 1',
            })
            .exactOptional(),
          dataset_alert_in_media: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.float32(),
            )
            .meta({ description: 'Alert in media weight for score calculation. From 0 to 1' })
            .exactOptional(),
          dataset_business_background: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.float32(),
            )
            .meta({ description: 'Business background weight for score calculation. From 0 to 1' })
            .exactOptional(),
          dataset_criminal_record: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.float32(),
            )
            .meta({ description: 'Criminal record weight for score calculation. From 0 to 1' })
            .exactOptional(),
          dataset_driving_licenses: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.float32(),
            )
            .meta({ description: 'Driving license weight for score calculation. From 0 to 1' })
            .exactOptional(),
          dataset_international_background: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.float32(),
            )
            .meta({
              description: 'International background weight for score calculation. From 0 to 1',
            })
            .exactOptional(),
          dataset_legal_background: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.float32(),
            )
            .meta({ description: 'Legal background weight for score calculation. From 0 to 1' })
            .exactOptional(),
          dataset_personal_identity: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.float32(),
            )
            .meta({ description: 'Personal identity weight for score calculation. From 0 to 1' })
            .exactOptional(),
          dataset_professional_background: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.float32(),
            )
            .meta({
              description: 'Professional background weight for score calculation. From 0 to 1',
            })
            .exactOptional(),
          dataset_taxes_and_finances: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.float32(),
            )
            .meta({
              description:
                'Taxes and financial background weight for score calculation. From 0 to 1',
            })
            .exactOptional(),
          dataset_traffic_fines: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.float32(),
            )
            .meta({ description: 'Traffic fines weight for score calculation. From 0 to 1' })
            .exactOptional(),
          dataset_vehicle_information: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.float32(),
            )
            .meta({ description: 'Vehicle information weight for score calculation. From 0 to 1' })
            .exactOptional(),
          dataset_vehicle_permits: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.float32(),
            )
            .meta({
              description:
                'Vehicle certificate background weight for score calculation. From 0 to 1',
            })
            .exactOptional(),
          type: z
            .string()
            .meta({
              description: 'Score configuration name. It cannot be person, vehicle, or company',
            }),
        })
        .meta({ description: 'Represents paramaters required to create a score configuration' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/config',
    sValidator(
      'query',
      z.object({
        type: z.string(),
        country: z.enum(['BR', 'CL', 'CO', 'CR', 'EC', 'MX', 'PE', 'ALL']).exactOptional(),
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
      z.object({
        continuous_check_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/continuous-checks/:continuous_check_id',
    sValidator(
      'param',
      z.object({
        continuous_check_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    sValidator('form', UpdateContinuousCheckInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/continuous-checks/:continuous_check_id/history',
    sValidator('param', z.object({ continuous_check_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/hooks', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/hooks',
    sValidator(
      'form',
      z
        .object({
          actions: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .meta({
              description:
                'Actions you want to be notified. Possible inputs are created, started, and finished or any combination of those three',
            })
            .exactOptional(),
          event_type: z
            .enum(['all', 'check', 'continuous_check'])
            .meta({ description: 'The entity events the client wants to subscribe' }),
          status: z
            .enum(['enabled', 'disabled'])
            .meta({
              description: 'indicates whether the hook is active or not. enabled by default',
            })
            .exactOptional(),
          subscriber_address: z
            .string()
            .meta({
              description:
                'Email address where the notification is to be sent. Required if subscriber_type was set to email',
            })
            .exactOptional(),
          subscriber_language: z
            .enum([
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
            ])
            .meta({ description: 'Language for the notification to be sent' })
            .exactOptional(),
          subscriber_name: z
            .string()
            .meta({ description: 'Name of the person to be notified' })
            .exactOptional(),
          subscriber_type: z
            .enum(['web', 'email'])
            .meta({ description: 'A platform with an endpoint ready to process the information' }),
          subscriber_url: z
            .string()
            .meta({
              description:
                'URL where the notification is to be sent. Required only if subscriber_type is set to web',
            })
            .exactOptional(),
        })
        .meta({ description: 'Creates a hook related to previous created check.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/hooks/:hook_id',
    sValidator('param', z.object({ hook_id: z.string() })),
    sValidator(
      'form',
      z
        .object({
          actions: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .meta({
              description:
                'Actions you want to be notified. Possible inputs are created, started, and finished or any combination of those three',
            })
            .exactOptional(),
          event_type: z
            .enum(['all', 'check', 'continuous_check'])
            .meta({ description: 'The entity events the client wants to subscribe' }),
          status: z
            .enum(['enabled', 'disabled'])
            .meta({
              description: 'indicates whether the hook is active or not. enabled by default',
            })
            .exactOptional(),
          subscriber_address: z
            .string()
            .meta({
              description:
                'Email address where the notification is to be sent. Required if subscriber_type was set to email',
            })
            .exactOptional(),
          subscriber_language: z
            .enum([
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
            ])
            .meta({ description: 'Language for the notification to be sent' })
            .exactOptional(),
          subscriber_name: z
            .string()
            .meta({ description: 'Name of the person to be notified' })
            .exactOptional(),
          subscriber_type: z
            .enum(['web', 'email'])
            .meta({ description: 'A platform with an endpoint ready to process the information' }),
          subscriber_url: z
            .string()
            .meta({
              description:
                'URL where the notification is to be sent. Required only if subscriber_type is set to web',
            })
            .exactOptional(),
        })
        .meta({ description: 'Creates a hook related to previous created check.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/hooks/:hook_id', sValidator('param', z.object({ hook_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/reports',
    sValidator(
      'query',
      z.object({ start_key: z.string().exactOptional(), username: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/reports', sValidator('form', CreateReportInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/reports/:report_id',
    sValidator('param', z.object({ report_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/reports/:report_id/upload',
    sValidator('param', z.object({ report_id: z.string() })),
    sValidator(
      'form',
      z
        .object({
          file: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.file()),
            )
            .meta({ description: 'Uploaded file name' }),
        })
        .meta({ description: 'Represents the parameters required to perform a batch upload' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
