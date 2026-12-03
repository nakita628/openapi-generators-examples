import { t, type UnwrapSchema } from 'elysia'
import { DatabaseSchema, ErrorSchema } from '../../components/schemas'

export const V1Model = {
  reportBehaviorBody: t.Object(
    {
      birth_date: t.Date({ description: 'Birth date of reported person' }),
      country: t.UnionEnum(
        ['co', 've', 'cl', 'mx', 'pe', 'do', 'sv', 'gt', 'bo', 'cr', 'ec', 'pa', 'br'],
        { description: 'Document country', default: undefined },
      ),
      document_id: t.String({ description: 'Person document ID' }),
      document_type: t.UnionEnum(
        [
          'national-id',
          'passport',
          'foreign-id',
          'nit',
          'diplomatic-id',
          'civil-registration',
          'identity-card',
          'foreigner-card',
          'professional-card',
          'military-card',
          'pep',
          'nis',
          'dni',
          'rui',
          'license-plate',
          'query',
          'name',
          'rut',
          'nuip',
          'foreign-societies',
          'escrow',
          'individual-registration',
          'general-registration',
          'curp',
          'dui',
          'driver-license',
          'ruc',
        ],
        { description: 'Document type associated with the background check', default: undefined },
      ),
      email: t.String({ description: 'Reported person e-mail' }),
      feedback_date: t.Date({ description: 'Behavior report date' }),
      first_name: t.String({ description: 'Person first name' }),
      last_name: t.String({ description: 'Person last name' }),
      phone_number: t.Optional(t.String({ description: 'Phone number of the reported person' })),
      reason: t.UnionEnum(
        [
          'rape',
          'drug-dealer',
          'sexual-harassment',
          'theft',
          'fights',
          'aggressive-behaviour',
          'identity-fraud',
          'drunk',
          'drug-possession',
          'absences',
          'tardiness',
          'confidentiality-breach',
          'good-reputation',
        ],
        { description: 'Report reason', default: undefined },
      ),
    },
    { description: 'Represents paramaters required to give behavior feedback' },
  ),
  reportBehaviorResponse400: t.Array(ErrorSchema),
  listChecksQuery: t.Object({
    start_key: t.Optional(t.String()),
    report_id: t.Optional(t.String()),
  }),
  createCheckHeaders: t.Object({
    'truora-priority': t.Optional(t.UnionEnum(['low', 'medium', 'high'], { default: undefined })),
  }),
  createCheckBody: t.Object(
    {
      birth_certificate: t.Optional(t.String({ description: 'Person birth certificate' })),
      company_name: t.Optional(
        t.String({
          description:
            'Company name "Don\'t forget this required field to complete background checks in Brazil"',
        }),
      ),
      country: t.UnionEnum(['ALL', 'BR', 'CL', 'CO', 'CR', 'EC', 'MX', 'PE', 'AR'], {
        description: 'Document country',
        default: undefined,
      }),
      date_of_birth: t.Optional(
        t.Date({
          description:
            'Person birthdate. This date is used to get some additional information about a person and to filter homonyms in some cases. YYYY-MM-DD format, Required for complete background checks in Brazil',
        }),
      ),
      diplomatic_id: t.Optional(t.String({ description: 'Diplomatic ID' })),
      driver_license: t.Optional(t.String({ description: "Driver's license number" })),
      escrow: t.Optional(t.String({ description: 'Colombian escrow' })),
      first_name: t.Optional(
        t.String({
          description:
            'Person or entity first name. If the document type and number are not provided, the report might include homonyms. Required when searching by first name, Required in order to get complete background checks in Brazil',
        }),
      ),
      force_creation: t.Optional(
        t.BooleanString({
          description:
            'Forces a new background check creation when true. Reuses recently created background checks otherwise',
        }),
      ),
      foreign_id: t.Optional(t.String({ description: 'Person foreign ID' })),
      issue_date: t.Optional(
        t.Date({
          description:
            'Person document issue date in "YYYY-mm-dd" format (e.g. 2008-12-31) . This date is used to get some additional information about a person in some cases',
        }),
      ),
      last_name: t.Optional(
        t.String({
          description:
            'Person or entity last name. If the document type and number are not provided, the report might include homonyms. Required when searching by last name. Required in order to get complete background checks in Brazil',
        }),
      ),
      license_plate: t.Optional(t.String({ description: 'Vehicle license plate' })),
      national_id: t.Optional(t.String({ description: 'National ID' })),
      native_country: t.Optional(t.String({ description: 'Country of birth' })),
      owner_document_id: t.Optional(t.String({ description: 'National ID of the vehicle owner' })),
      owner_document_type: t.Optional(
        t.String({ description: 'National ID, foreign ID, or tax ID' }),
      ),
      passport: t.Optional(t.String({ description: 'Person passport' })),
      payment_date: t.Optional(
        t.Date({ description: 'Payment day of a vehicle circulation permit (Chile only)' }),
      ),
      pep: t.Optional(t.String({ description: 'ID for Venezuelans working in Colombia' })),
      phone_number: t.Optional(
        t.String({
          description:
            'Person phone number. Required by law to notify the person their background is being checked',
        }),
      ),
      professional_card: t.Optional(t.String({ description: 'Professional ID card' })),
      ptp: t.Optional(t.String({ description: 'ID for Venezuelans working in Peru' })),
      region: t.Optional(
        t.UnionEnum(
          [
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
          ],
          {
            description:
              'Region where the background is to be checked in addition to the region where the person is from. By default, background checks in Brazil are performed in the region where the person is from. Required for Brazil only. Allowed values are: DF: Distrito Federal, AC: Acre, AL: Alagoas, AP: Amapá, AM: Amazonas, BA: Bahía, CE: Ceará, ES: Espírito Santo, GO: Goiás, MA: Maranhão, MT: Mato Grosso, MS: Mato Grosso do Sul, MG: Minas Gerais, PA: Pará, PB: Paraíba, PR: Paraná, PE: Pernambuco, PI: Piauí, RJ: Río de Janeiro, RN: Río Grande do Norte, RS: Río Grande do Sul, RO: Rondônia, RR: Roraima, SC: Santa Catarina, SP: São Paulo, SE: Sergipe, TO : Tocantins.',
            default: undefined,
          },
        ),
      ),
      report_id: t.Optional(
        t.String({ description: 'Report ID the background check will be inserted into' }),
      ),
      state_id: t.Optional(
        t.String({
          description:
            ' Used for the RG (Registro Geral) identification in Brazil. This identification has different formats according to the state that issues the document. It can have numbers and letters but other characters (- * , . ) are omitted, Required in order to get complete background checks in Brazil',
        }),
      ),
      tax_id: t.Optional(t.String({ description: 'Company ID used for tax payments' })),
      type: t.UnionEnum(['person', 'vehicle', 'company', 'custom_type_name'], {
        description: 'Background check type',
        default: undefined,
      }),
      user_authorized: t.Optional(
        t.BooleanString({
          description:
            'Indicates whether the person subject to the validation authorized the validation. Must be true in order to proceed [Required for API key V1 or later]',
        }),
      ),
      vehicle_id: t.Optional(t.String({ description: 'Vehicle license plate' })),
      verification_code: t.Optional(
        t.String({ description: 'Verification code registered for criminal records in Peru only' }),
      ),
      watch: t.Optional(
        t.String({
          description:
            'Indicates whether the check score is to be periodically revised and its frequency. It can be daily, weekly, monthly, yearly or have a custom frequency written as a number accompanied by d: day, w: week, m: month, y: year for instance: 3d: every three days, 2w: every two weeks. Ignore this field if the check is only to be performed once',
        }),
      ),
    },
    {
      example: {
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
      description: 'Represents paramaters required to create a background check',
    },
  ),
  GetHealthDashboardQuery: t.Object({
    country: t.Optional(t.String()),
    unixTimestampSeconds: t.Optional(t.String()),
    unixtimezoneOffsetSeconds: t.Optional(t.String()),
  }),
  GetHealthDashboardResponse200: t.Array(DatabaseSchema),
  getCheckParams: t.Object({ check_id: t.String() }),
  listCheckDetailsParams: t.Object({ check_id: t.String() }),
  listCheckDetailsQuery: t.Object({
    start_key: t.Optional(t.String()),
    lang: t.Optional(t.String()),
  }),
  getPDFParams: t.Object({ check_id: t.String() }),
  getPDFQuery: t.Object({ lang: t.Optional(t.String()) }),
  CreatePDFParams: t.Object({ check_id: t.String() }),
  listScoreConfigsQuery: t.Object({ start_key: t.Optional(t.String()) }),
  UpdateCustomTypeBody: t.Object(
    {
      country: t.UnionEnum(['ALL', 'BR', 'CL', 'CO', 'CR', 'EC', 'MX', 'PE', 'AR'], {
        description:
          'Country where this set of rules applies. Use "all" if the check type searches by name by relying on international databases',
        default: undefined,
      }),
      dataset_affiliations_and_insurances: t.Optional(
        t.Numeric({
          format: 'float',
          description: 'Affiliation and insurance weight for score calculation. From 0 to 1',
        }),
      ),
      dataset_alert_in_media: t.Optional(
        t.Numeric({
          format: 'float',
          description: 'Alert in media weight for score calculation. From 0 to 1',
        }),
      ),
      dataset_business_background: t.Optional(
        t.Numeric({
          format: 'float',
          description: 'Business background weight for score calculation. From 0 to 1',
        }),
      ),
      dataset_criminal_record: t.Optional(
        t.Numeric({
          format: 'float',
          description: 'Criminal record weight for score calculation. From 0 to 1',
        }),
      ),
      dataset_driving_licenses: t.Optional(
        t.Numeric({
          format: 'float',
          description: 'Driving license weight for score calculation. From 0 to 1',
        }),
      ),
      dataset_international_background: t.Optional(
        t.Numeric({
          format: 'float',
          description: 'International background weight for score calculation. From 0 to 1',
        }),
      ),
      dataset_legal_background: t.Optional(
        t.Numeric({
          format: 'float',
          description: 'Legal background weight for score calculation. From 0 to 1',
        }),
      ),
      dataset_personal_identity: t.Optional(
        t.Numeric({
          format: 'float',
          description: 'Personal identity weight for score calculation. From 0 to 1',
        }),
      ),
      dataset_professional_background: t.Optional(
        t.Numeric({
          format: 'float',
          description: 'Professional background weight for score calculation. From 0 to 1',
        }),
      ),
      dataset_taxes_and_finances: t.Optional(
        t.Numeric({
          format: 'float',
          description: 'Taxes and financial background weight for score calculation. From 0 to 1',
        }),
      ),
      dataset_traffic_fines: t.Optional(
        t.Numeric({
          format: 'float',
          description: 'Traffic fines weight for score calculation. From 0 to 1',
        }),
      ),
      dataset_vehicle_information: t.Optional(
        t.Numeric({
          format: 'float',
          description: 'Vehicle information weight for score calculation. From 0 to 1',
        }),
      ),
      dataset_vehicle_permits: t.Optional(
        t.Numeric({
          format: 'float',
          description: 'Vehicle certificate background weight for score calculation. From 0 to 1',
        }),
      ),
      type: t.String({
        description: 'Score configuration name. It cannot be person, vehicle, or company',
      }),
    },
    { description: 'Represents paramaters required to create a score configuration' },
  ),
  createScoreConfigBody: t.Object(
    {
      country: t.UnionEnum(['ALL', 'BR', 'CL', 'CO', 'CR', 'EC', 'MX', 'PE', 'AR'], {
        description:
          'Country where this set of rules applies. Use "all" if the check type searches by name by relying on international databases',
        default: undefined,
      }),
      dataset_affiliations_and_insurances: t.Optional(
        t.Numeric({
          format: 'float',
          description: 'Affiliation and insurance weight for score calculation. From 0 to 1',
        }),
      ),
      dataset_alert_in_media: t.Optional(
        t.Numeric({
          format: 'float',
          description: 'Alert in media weight for score calculation. From 0 to 1',
        }),
      ),
      dataset_business_background: t.Optional(
        t.Numeric({
          format: 'float',
          description: 'Business background weight for score calculation. From 0 to 1',
        }),
      ),
      dataset_criminal_record: t.Optional(
        t.Numeric({
          format: 'float',
          description: 'Criminal record weight for score calculation. From 0 to 1',
        }),
      ),
      dataset_driving_licenses: t.Optional(
        t.Numeric({
          format: 'float',
          description: 'Driving license weight for score calculation. From 0 to 1',
        }),
      ),
      dataset_international_background: t.Optional(
        t.Numeric({
          format: 'float',
          description: 'International background weight for score calculation. From 0 to 1',
        }),
      ),
      dataset_legal_background: t.Optional(
        t.Numeric({
          format: 'float',
          description: 'Legal background weight for score calculation. From 0 to 1',
        }),
      ),
      dataset_personal_identity: t.Optional(
        t.Numeric({
          format: 'float',
          description: 'Personal identity weight for score calculation. From 0 to 1',
        }),
      ),
      dataset_professional_background: t.Optional(
        t.Numeric({
          format: 'float',
          description: 'Professional background weight for score calculation. From 0 to 1',
        }),
      ),
      dataset_taxes_and_finances: t.Optional(
        t.Numeric({
          format: 'float',
          description: 'Taxes and financial background weight for score calculation. From 0 to 1',
        }),
      ),
      dataset_traffic_fines: t.Optional(
        t.Numeric({
          format: 'float',
          description: 'Traffic fines weight for score calculation. From 0 to 1',
        }),
      ),
      dataset_vehicle_information: t.Optional(
        t.Numeric({
          format: 'float',
          description: 'Vehicle information weight for score calculation. From 0 to 1',
        }),
      ),
      dataset_vehicle_permits: t.Optional(
        t.Numeric({
          format: 'float',
          description: 'Vehicle certificate background weight for score calculation. From 0 to 1',
        }),
      ),
      type: t.String({
        description: 'Score configuration name. It cannot be person, vehicle, or company',
      }),
    },
    { description: 'Represents paramaters required to create a score configuration' },
  ),
  DeleteCustomTypeQuery: t.Object({
    type: t.String(),
    country: t.Optional(
      t.UnionEnum(['BR', 'CL', 'CO', 'CR', 'EC', 'MX', 'PE', 'ALL'], { default: undefined }),
    ),
  }),
  createContinuousCheckBody: t.Object(
    {
      check_id: t.Optional(
        t.String({ description: 'Background checks to be processed recurrently' }),
      ),
      frequency: t.Optional(
        t.String({
          description:
            'Time between background checks. It can be daily, weekly, monthly, yearly or have a custom frequency written as a number accompanied by d: day, w: week, m: month, y: year for instance: 3d: every three days, 2w: every two weeks',
        }),
      ),
      status: t.Optional(
        t.String({
          description:
            'Indicates whether the background checks must be processed recurrently (enabled | disabled)',
        }),
      ),
    },
    { description: ' Represents to CreateContinuousCheckInput' },
  ),
  GetContinuousCheckParams: t.Object({ continuous_check_id: t.Number() }),
  UpdateContinuousCheckParams: t.Object({ continuous_check_id: t.Number() }),
  UpdateContinuousCheckBody: t.Object(
    {
      frequency: t.String({ description: 'Time between background checks' }),
      status: t.UnionEnum(['enabled', 'disabled'], {
        description: 'Indicates whether the background checks must be processed recurrently',
        default: undefined,
      }),
    },
    { description: ' Represents to UpdateContinuousCheckInput' },
  ),
  getV1ContinuousChecksByContinuous_check_idHistoryParams: t.Object({
    continuous_check_id: t.String(),
  }),
  createHookBody: t.Object(
    {
      actions: t.Optional(
        t.ArrayQuery(t.String(), {
          description:
            'Actions you want to be notified. Possible inputs are created, started, and finished or any combination of those three',
        }),
      ),
      event_type: t.UnionEnum(['all', 'check', 'continuous_check'], {
        description: 'The entity events the client wants to subscribe',
        default: undefined,
      }),
      status: t.Optional(
        t.UnionEnum(['enabled', 'disabled'], {
          description: 'indicates whether the hook is active or not. enabled by default',
          default: undefined,
        }),
      ),
      subscriber_address: t.Optional(
        t.String({
          description:
            'Email address where the notification is to be sent. Required if subscriber_type was set to email',
        }),
      ),
      subscriber_language: t.Optional(
        t.UnionEnum(
          [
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
          ],
          { description: 'Language for the notification to be sent', default: undefined },
        ),
      ),
      subscriber_name: t.Optional(t.String({ description: 'Name of the person to be notified' })),
      subscriber_type: t.UnionEnum(['web', 'email'], {
        description: 'A platform with an endpoint ready to process the information',
        default: undefined,
      }),
      subscriber_url: t.Optional(
        t.String({
          description:
            'URL where the notification is to be sent. Required only if subscriber_type is set to web',
        }),
      ),
    },
    { description: 'Creates a hook related to previous created check.' },
  ),
  updateHookParams: t.Object({ hook_id: t.String() }),
  updateHookBody: t.Object(
    {
      actions: t.Optional(
        t.ArrayQuery(t.String(), {
          description:
            'Actions you want to be notified. Possible inputs are created, started, and finished or any combination of those three',
        }),
      ),
      event_type: t.UnionEnum(['all', 'check', 'continuous_check'], {
        description: 'The entity events the client wants to subscribe',
        default: undefined,
      }),
      status: t.Optional(
        t.UnionEnum(['enabled', 'disabled'], {
          description: 'indicates whether the hook is active or not. enabled by default',
          default: undefined,
        }),
      ),
      subscriber_address: t.Optional(
        t.String({
          description:
            'Email address where the notification is to be sent. Required if subscriber_type was set to email',
        }),
      ),
      subscriber_language: t.Optional(
        t.UnionEnum(
          [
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
          ],
          { description: 'Language for the notification to be sent', default: undefined },
        ),
      ),
      subscriber_name: t.Optional(t.String({ description: 'Name of the person to be notified' })),
      subscriber_type: t.UnionEnum(['web', 'email'], {
        description: 'A platform with an endpoint ready to process the information',
        default: undefined,
      }),
      subscriber_url: t.Optional(
        t.String({
          description:
            'URL where the notification is to be sent. Required only if subscriber_type is set to web',
        }),
      ),
    },
    { description: 'Creates a hook related to previous created check.' },
  ),
  deletHookParams: t.Object({ hook_id: t.String() }),
  deletHookResponse200: t.String(),
  listReportsQuery: t.Object({
    start_key: t.Optional(t.String()),
    username: t.Optional(t.String()),
  }),
  createReportBody: t.Object(
    { name: t.String({ description: 'Report name' }) },
    { description: 'Represents paramaters required to create a report' },
  ),
  getReportParams: t.Object({ report_id: t.String() }),
  batchUploadParams: t.Object({ report_id: t.String() }),
  batchUploadBody: t.Form(
    { file: t.Files({ description: 'Uploaded file name' }) },
    { description: 'Represents the parameters required to perform a batch upload' },
  ),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
