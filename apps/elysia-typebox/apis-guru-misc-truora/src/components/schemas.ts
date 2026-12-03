import { t } from 'elysia'

export const APIKeySchema = t.Object(
  {
    api_key_previous_version: t.Optional(
      t.String({ description: 'Previous version of the API key' }),
    ),
    api_key_version: t.Optional(t.String({ description: 'API key version' })),
    client_id: t.Optional(t.String({ description: 'Client ID of the API Key' })),
    creation_date: t.Optional(t.Date({ description: 'API key creation date' })),
    expiration_date: t.Optional(t.Date({ description: 'Expiration date of the API key' })),
    key_name: t.Optional(t.String({ description: 'Key name, equals user_key_name normalized' })),
    update_date: t.Optional(t.Date({ description: 'Date when the API key version was changed' })),
    user_key_name: t.Optional(t.String({ description: 'User name of the API key' })),
  },
  { description: 'Represents the data contained in an API key' },
)

export const APIKeyVersionChangelogSchema = t.Object(
  {
    added: t.Optional(t.Array(t.String(), { description: 'List of added features' })),
    changed: t.Optional(t.Array(t.String(), { description: 'List of changed features' })),
    deprecated: t.Optional(t.Array(t.String(), { description: 'List of deprecated features' })),
    fixed: t.Optional(t.Array(t.String(), { description: 'List of fixed features' })),
    notes: t.Optional(t.String({ description: 'Additional notes' })),
    removed: t.Optional(t.Array(t.String(), { description: 'List of removed features' })),
    security: t.Optional(t.Array(t.String(), { description: 'List of security features added' })),
  },
  { description: 'Represents changes made to a API key version' },
)

export const APIKeyVersionSchema = t.Object(
  {
    changelog: t.Optional(APIKeyVersionChangelogSchema),
    expiration_date: t.Optional(t.Date({ description: 'Expiration date of the API key version' })),
    release_date: t.Optional(t.Date({ description: 'Release date of the API key version' })),
    version: t.Optional(t.String({ description: 'API key version' })),
  },
  { description: 'Represents an API key version' },
)

export const BatchUploadInputSchema = t.Object(
  { file: t.Array(t.File(), { description: 'Uploaded file name' }) },
  { description: 'Represents the parameters required to perform a batch upload' },
)

export const BehaviorSchema = t.Object(
  {
    birth_date: t.Date({ description: 'Birth date of reported person' }),
    country: t.UnionEnum(
      ['co', 've', 'cl', 'mx', 'pe', 'do', 'sv', 'gt', 'bo', 'cr', 'ec', 'pa', 'br'],
      { description: 'Document country', default: undefined },
    ),
    creation_date: t.Optional(t.Date({ description: 'Feedback creation date' })),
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
    reason: t.String({ description: 'Report reason' }),
  },
  { description: 'Represents behaviour reports' },
)

export const BehaviourOutputSchema = t.Object(
  {
    behavior: t.Array(BehaviorSchema, { description: 'Behavior list' }),
    self: t.String({ description: 'Path to this resource' }),
  },
  { description: 'Represents behaviour search results' },
)

export const ChangeSchema = t.Recursive((Self) =>
  t.Object(
    {
      dataset_score_changes: t.Optional(
        t.Number({ description: 'Old and new score map by dataset' }),
      ),
      score_changes: t.Optional(t.Array(Self, { description: 'Old and new score list' })),
    },
    { description: 'Represents changes in check scores between continuous checks' },
  ),
)

export const NameFoundSchema = t.Object(
  {
    count: t.Integer({
      maximum: 9007199254740991,
      description: 'Times this name was found during the background check process',
    }),
    first_name: t.String({ description: 'First name found in the background check' }),
    last_name: t.String({ description: 'Last name found in the background check' }),
  },
  { description: 'Represents names found during the process' },
)

export const CompanySummarySchema = t.Object(
  {
    names_found: t.Optional(
      t.Array(NameFoundSchema, { description: 'Names found during the background check process' }),
    ),
  },
  { description: 'Represents the summary of a company background check' },
)

export const ScoreDetailSchema = t.Object(
  {
    result: t.UnionEnum(['pending', 'found', 'not_found', 'error', 'delayed', 'ignored'], {
      description:
        'Overall result of the data collected. If at least one collected data status is found, the result will be found, otherwise, it will be the most frecuent status',
      default: undefined,
    }),
    score: t.Number({
      format: 'float',
      description: 'Dataset score. Number between 0 and 1 where 1 is the best score.',
    }),
    severity: t.UnionEnum(['unknown', 'none', 'very_low', 'low', 'medium', 'high', 'very_high'], {
      description:
        'Risk asociated with each category for the search according to the information found. None is returned when the person, vehicle or company is in the clear. Unknown is returned when the score is none',
      default: undefined,
    }),
  },
  {
    example: { result: 'not_found', score: 1, severity: 'none' },
    description: 'Represents score detail of a background check',
  },
)

export const ScoreSchema = t.Object(
  {
    by_id: ScoreDetailSchema,
    by_name: ScoreDetailSchema,
    data_set: t.UnionEnum(
      [
        'affiliations_and_insurances',
        'alert_in_media',
        'behavior',
        'business_background',
        'criminal_record',
        'driving_licenses',
        'international_background',
        'legal_background',
        'personal_identity',
        'professional_background',
        'traffic_fines',
        'vehicle_information',
        'vehicle_permits',
        'taxes_and_finances',
      ],
      { description: 'Dataset summed up to create the score', default: undefined },
    ),
    result: t.Optional(
      t.UnionEnum(['pending', 'found', 'not_found', 'error', 'delayed', 'ignored'], {
        description:
          'Overall result of the data collected. If at least one collected data status is found, the result will be found, otherwise, it will be the most frecuent status',
        default: undefined,
      }),
    ),
    score: t.Number({
      format: 'float',
      minimum: 0,
      maximum: 1,
      description: 'Dataset score. Number between 0 and 1 where 1 is the best score.',
    }),
    severity: t.UnionEnum(['unknown', 'none', 'very_low', 'low', 'medium', 'high', 'very_high'], {
      description:
        'Risk asociated with each category for the search according to the information found. None is returned when the person, vehicle or company is in the clear. Unknown is returned when the score is none due to a problem with one of the searches',
      default: undefined,
    }),
  },
  {
    description:
      'Represents dataset scores. A score is a number between 0 and 1 that indicates how trustworthy the person, vehicle, or company is accordig to the result of the background check. Severity represents the risk associated with each dataset according to the background check. Keep in mind that you should use either the score or the severity but not both',
  },
)

export const StatusSchema = t.Object(
  {
    data_set: t.Optional(
      t.UnionEnum(
        [
          'affiliations_and_insurances',
          'alert_in_media',
          'behavior',
          'business_background',
          'criminal_record',
          'driving_licenses',
          'international_background',
          'legal_background',
          'personal_identity',
          'professional_background',
          'traffic_fines',
          'vehicle_information',
          'vehicle_permits',
          'taxes_and_finances',
        ],
        { description: 'Background check dataset', default: undefined },
      ),
    ),
    database_id: t.Optional(
      t.String({ description: 'Database ID. Can be used to verify the database status' }),
    ),
    database_name: t.Optional(
      t.String({
        description:
          'Background check database name. Do not use this field to identify the database as it may change during the check execution. Use database_id instead',
      }),
    ),
    invalid_inputs: t.Optional(
      t.Array(t.String(), { description: 'List of missing or invalid inputs' }),
    ),
    status: t.Optional(
      t.UnionEnum(['not_started', 'completed', 'expired', 'error', 'delayed', 'skipped'], {
        description:
          'Result status of the background check. **Not_started** means the background check is still in queue, since there is a limit of background checks that can be processed simultaneously, **completed** means the search finished successfully, **error** means the search failed, **expired** means the search took too long to finish and therefore failed, **skipped** means the search failed because a wrong number or type of parameters was provided, **delayed** means the search is waiting for an additional requirement to be met and can last up to 3 days',
        default: undefined,
      }),
    ),
  },
  {
    example: {
      data_set: 'criminal record',
      database_id: 'DBI1234',
      database_name: 'Police Records',
      invalid_inputs: ['first_name', 'last_name'],
      status: 'completed',
    },
    title: 'Root Type for Status',
    description: 'Represents the status of databases used to generate background checks',
  },
)

export const SummarySchema = t.Object(
  {
    date_of_birth: t.Optional(t.Date({ description: 'Person date of birth in RFC3339 format' })),
    death_date: t.Optional(t.Date({ description: 'Person date of death' })),
    drivers_license: t.Optional(t.String({ description: "Person driver's license" })),
    gender: t.Optional(
      t.UnionEnum(['male', 'female'], { description: 'Person gender', default: undefined }),
    ),
    identity_status: t.Optional(
      t.UnionEnum(['found', 'not_found', 'dead'], {
        description: 'Indicates whether a person was found, found as dead or not found at all',
        default: undefined,
      }),
    ),
    names_found: t.Array(NameFoundSchema, {
      description: 'Names found during the background check process',
    }),
    nss: t.Optional(t.String({ description: 'Social security number of the person (Mexico)' })),
    rfc: t.Optional(
      t.String({ description: 'Federal taxpayer registration number of the person' }),
    ),
  },
  { description: 'Represents a background check summary' },
)

export const VehicleSummarySchema = t.Object(
  {
    capacity: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of passengers allowed to travel in the vehicle',
      }),
    ),
    color: t.Optional(t.String({ description: 'Vehicle color' })),
    license_plate: t.Optional(t.String({ description: 'Vehicle license plate' })),
    manufacturer: t.Optional(t.String({ description: 'Vehicle manufacturer' })),
    model: t.Optional(t.String({ description: 'Vehicle model' })),
    number_of_doors: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Vehicle door count' }),
    ),
    obligatory_insurance_expiration_date: t.Optional(
      t.Date({ description: 'Expiration date of the vehicle compulsory insurance ' }),
    ),
    obligatory_insurance_status: t.Optional(
      t.String({ description: 'Status of the vehicle compulsory insurances' }),
    ),
    service_type: t.Optional(t.String({ description: 'Vehicle service type' })),
    vehicle_category: t.Optional(t.String({ description: 'Vehicle category' })),
    vehicle_id: t.Optional(t.String({ description: 'Vehicle ID' })),
    vehicle_type: t.Optional(t.String({ description: 'Vehicle type' })),
    year: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Vehicle model year' })),
  },
  { description: 'Represents the summary of a vehicle background check' },
)

export const WrongInputSchema = t.Object(
  {
    Input: t.Optional(
      t.Literal('document_expedition_date', {
        description: 'Parameter entered that differs from the information obtained',
      }),
    ),
  },
  {
    example: { input: 'document_expedition_date' },
    title: 'Root Type for wrong_input',
    description:
      'Represents a parameter entered during the background check creation that does not match the information obtained',
  },
)

export const CheckSchema = t.Object(
  {
    birth_certificate: t.Optional(t.String({ description: 'Person birth certificate' })),
    check_id: t.String({ description: 'Background check ID' }),
    company_summary: t.Optional(CompanySummarySchema),
    country: t.UnionEnum(['ALL', 'BR', 'CL', 'CO', 'CR', 'EC', 'MX', 'PE', 'AR'], {
      description: 'ID Document country',
      default: undefined,
    }),
    creation_date: t.Date({ description: 'Background check creation date' }),
    date_of_birth: t.Optional(
      t.Date({
        description:
          'Person birthdate. Shown only if provided during check creation. YYYY-MM-DD format',
      }),
    ),
    diplomatic_id: t.Optional(t.String({ description: 'Person diplomatic id' })),
    driver_license: t.Optional(t.String({ description: "Person driver's license" })),
    first_name: t.Optional(
      t.String({
        description: 'Person or entity first name. Shown only if provided during check creation',
      }),
    ),
    foreign_id: t.Optional(t.String({ description: 'Person foreign identification' })),
    homonym_probability: t.Optional(
      t.Number({
        format: 'float',
        description:
          '[Experimental] Analyzes the probability that the results by name are attributed to a homonym. Number between 0 and 1 where 1 is the the greatest probability',
      }),
    ),
    homonym_score: t.Optional(
      t.Number({
        format: 'float',
        minimum: 0,
        maximum: 1,
        description:
          'Background check score including results by name only. This might contain homonym information',
      }),
    ),
    homonym_scores: t.Optional(
      t.Array(ScoreSchema, {
        description:
          'Background check scores by name for each profile group. [Deprecated for API key V1]',
      }),
    ),
    id_score: t.Number({
      format: 'float',
      description:
        'Background check score regarding results by ID number only. It is a number between 0 and 1 where 1 is the best score. This result is a weighted average of the id_scores listed under scores.',
    }),
    issue_date: t.Optional(t.Date({ description: 'Issue date of the person ID' })),
    last_name: t.Optional(
      t.String({
        description: 'Person or entity last name. Shown only if provided during check creation',
      }),
    ),
    license_plate: t.Optional(t.String({ description: 'Vehicle license plate' })),
    national_id: t.Optional(t.String({ description: 'Person national identification' })),
    native_country: t.Optional(
      t.UnionEnum(
        [
          'ad',
          'ae',
          'af',
          'ag',
          'ai',
          'al',
          'am',
          'an',
          'ao',
          'aq',
          'ar',
          'as',
          'at',
          'au',
          'aw',
          'ax',
          'az',
          'ba',
          'bb',
          'bd',
          'be',
          'bf',
          'bg',
          'bh',
          'bi',
          'bj',
          'bm',
          'bn',
          'bo',
          'br',
          'bs',
          'bt',
          'bv',
          'bw',
          'by',
          'bz',
          'ca',
          'cc',
          'cd',
          'cf',
          'cg',
          'ch',
          'ci',
          'ck',
          'cl',
          'cm',
          'cn',
          'co',
          'cr',
          'cu',
          'cv',
          'cx',
          'cy',
          'cz',
          'de',
          'dj',
          'dk',
          'dm',
          'do',
          'dz',
          'ea',
          'ec',
          'ee',
          'eg',
          'eh',
          'er',
          'es',
          'et',
          'fi',
          'fj',
          'fk',
          'fm',
          'fo',
          'fr',
          'ga',
          'gb',
          'gd',
          'ge',
          'gf',
          'gg',
          'gh',
          'gi',
          'gl',
          'gm',
          'gn',
          'gp',
          'gq',
          'gr',
          'gs',
          'gt',
          'gu',
          'gw',
          'gy',
          'hk',
          'hm',
          'hn',
          'hr',
          'ht',
          'hu',
          'id',
          'ie',
          'il',
          'im',
          'in',
          'io',
          'iq',
          'ir',
          'is',
          'it',
          'je',
          'jm',
          'jo',
          'jp',
          'ke',
          'kg',
          'kh',
          'ki',
          'km',
          'kn',
          'kp',
          'kr',
          'kw',
          'ky',
          'kz',
          'la',
          'lb',
          'lc',
          'li',
          'lk',
          'lr',
          'ls',
          'lt',
          'lu',
          'lv',
          'ly',
          'ma',
          'mc',
          'md',
          'me',
          'mg',
          'mh',
          'mk',
          'ml',
          'mm',
          'mn',
          'mo',
          'mp',
          'mq',
          'mr',
          'ms',
          'mt',
          'mu',
          'mv',
          'mw',
          'mx',
          'my',
          'mz',
          'na',
          'nc',
          'ne',
          'nf',
          'ng',
          'ni',
          'nl',
          'no',
          'np',
          'nr',
          'nu',
          'nz',
          'om',
          'pa',
          'pe',
          'pf',
          'pg',
          'ph',
          'pk',
          'pl',
          'pm',
          'pn',
          'pr',
          'ps',
          'pt',
          'pw',
          'py',
          'qa',
          're',
          'ro',
          'rs',
          'ru',
          'rw',
          'sa',
          'sb',
          'sc',
          'sd',
          'se',
          'sg',
          'sh',
          'si',
          'sj',
          'sk',
          'sl',
          'sm',
          'sn',
          'so',
          'sr',
          'st',
          'sv',
          'sy',
          'sz',
          'tc',
          'td',
          'tf',
          'tg',
          'th',
          'tj',
          'tk',
          'tl',
          'tm',
          'tn',
          'to',
          'tr',
          'tt',
          'tv',
          'tw',
          'tz',
          'ua',
          'ug',
          'um',
          'us',
          'uy',
          'uz',
          'va',
          'vc',
          've',
          'vg',
          'vi',
          'vn',
          'vu',
          'wf',
          'ws',
          'ye',
          'yt',
          'za',
          'zm',
          'zw',
        ],
        { description: 'Person origin country', default: undefined },
      ),
    ),
    owner_document_id: t.Optional(t.String({ description: 'Vehicle owner identification' })),
    owner_document_type: t.Optional(t.String({ description: 'Vehicle owner document type' })),
    passport: t.Optional(t.String({ description: 'Person passport' })),
    payment_date: t.Optional(t.String({ description: 'Vehicle license payment date' })),
    pep: t.Optional(t.String({ description: 'Colombian PEP idenfitication for Venezuelans' })),
    phone_number: t.Optional(
      t.String({
        description:
          'Person phone number. Required by law in order to notify the person their background is being checked',
      }),
    ),
    professional_card: t.Optional(t.String({ description: 'Person professional card number' })),
    ptp: t.Optional(t.String({ description: 'Temporary residence permit of the person' })),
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
            'Region where the background is to be checked. By default, background checks in Brazil are performed in region where the person is from. Applies for some Brazil collectors only. Allowed values are: DF: Distrito Federal, AC: Acre, AL: Alagoas, AP: Amapá, AM: Amazonas, BA: Bahía, CE: Ceará, ES: Espírito Santo, GO: Goiás, MA: Maranhão, MT: Mato Grosso, MS: Mato Grosso do Sul, MG: Minas Gerais, PA: Pará, PB: Paraíba, PR: Paraná, PE: Pernambuco, PI: Piauí, RJ: Río de Janeiro, RN: Río Grande do Norte, RS: Río Grande do Sul, RO: Rondônia, RR: Roraima, SC: Santa Catarina, SP: São Paulo, SE: Sergipe, TO : Tocantins.\r\n',
          default: undefined,
        },
      ),
    ),
    report_id: t.Optional(
      t.String({ description: 'Report ID the background check is associated with' }),
    ),
    score: t.Number({
      format: 'float',
      minimum: 0,
      maximum: 1,
      description: 'Background check score. Number between 0 and 1 where 1 is the best score',
    }),
    scores: t.Optional(
      t.Array(ScoreSchema, {
        description: 'Background check score of each profile group and dataset',
      }),
    ),
    status: t.UnionEnum(['not_started', 'in_progress', 'completed', 'error', 'delayed'], {
      description:
        'Result status of the background check. **Not_started** means the background check is still in queue, since there is a limit of background checks that can be processed simultaneously, **completed** means the check finished successfully, **error** means the check failed, **in_progress** means the check is currently being processed, **delayed** means the check is waiting for an additional requirement to be met, this can last up to 3 days. **Completed** and **error** are the two only final statuses',
      default: undefined,
    }),
    statuses: t.Array(StatusSchema, { description: 'Database status list' }),
    summary: SummarySchema,
    tax_id: t.Optional(t.String({ description: 'Person or company tax id' })),
    type: t.UnionEnum(['company', 'person', 'vehicle'], {
      description: 'Background check type',
      default: undefined,
    }),
    update_date: t.Optional(t.Date({ description: 'Background check update date' })),
    vehicle_id: t.Optional(t.String({ description: 'Vehicle identification' })),
    vehicle_summary: t.Optional(VehicleSummarySchema),
    wrong_inputs: t.Optional(
      t.Array(WrongInputSchema, {
        description:
          'List of parameters entered during background check creation that do not match the information obtained',
      }),
    ),
  },
  {
    example: {
      birth_certificate: 'sometext',
      check_id: 'CHK555c991f53dc70831faf5f6fd853a2c2',
      company_summary: {
        names_found: [
          { count: 3, first_name: 'Truora', last_name: '' },
          { count: 1, first_name: 'Other company', last_name: '' },
        ],
      },
      country: 'bo',
      creation_date: '2018-02-10T09:30Z',
      date_of_birth: '2018-02-10T09:30Z',
      diplomatic_id: 'sometext',
      driver_license: 'sometext',
      first_name: 'Cesar Augusto',
      foreign_id: 'sometext',
      homonym_probability: 0.6,
      homonym_score: 0.84,
      homonym_scores: [
        { data_set: 'vehicle_information', result: 'not_found', score: 0.09, severity: 'very_low' },
        {
          data_set: 'international_background',
          result: 'not_found',
          score: 0.36,
          severity: 'unknown',
        },
      ],
      id_score: 0.34,
      issue_date: '2018-02-10T09:30Z',
      last_name: 'Pino Sandoval',
      license_plate: 'sometext',
      national_id: 'sometext',
      native_country: 'co',
      owner_document_id: 'sometext',
      owner_document_type: 'sometext',
      passport: 'sometext',
      payment_date: 'sometext',
      pep: 'sometext',
      professional_card: 'sometext',
      ptp: 'sometext',
      report_id: 'RPT6ebb04c8896bb300c4358ed0240435e4',
      score: 0.34,
      scores: [
        {
          by_id: { result: 'not_found', score: 1, severity: 'none' },
          by_name: { result: 'found', score: 0.78, severity: 'low' },
          data_set: 'alert_in_media',
          result: 'found',
          score: 0.96,
          severity: 'very_low',
        },
        {
          by_id: { result: 'found', score: 0.79, severity: 'high' },
          by_name: { result: 'ignored', score: 1, severity: 'unknown' },
          data_set: 'business_background',
          result: 'delayed',
          score: 0.79,
          severity: 'high',
        },
      ],
      status: 'completed',
      statuses: [
        {
          database_id: 'DBI9c0fcc5f8ad7bf80cdda9595ae83e479b9b8db4c',
          database_name: 'Licencias de Conducción Santiago de Chile',
          invalid_inputs: ['driver_license'],
          status: 'skipped',
        },
        {
          database_id: 'DBIdf5a486fa11494b2571898540051b4868485684f',
          database_name: 'Servicio de Registro Civil e Identificación - Certificado de Nacimiento',
          status: 'completed',
        },
      ],
      summary: {
        date_of_birth: '2018-02-10T09:30Z',
        death_date: '2018-02-10T09:30Z',
        drivers_license: '1144025634',
        gender: 'female',
        identity_status: 'dead',
        imss: 'sometext',
        names_found: [
          { count: 7, first_name: 'César Augusto', last_name: 'Pino Sandoval' },
          { count: 1, first_name: 'Pepito', last_name: 'Perez' },
        ],
        rfc: 'MUTT920802FP2',
      },
      tax_id: '901189979-5',
      type: 'vehicle',
      update_date: '2018-02-10T09:30Z',
      vehicle_id: 'sometext',
      vehicle_summary: {
        capacity: 1000,
        color: 'red',
        license_plate: 'IIR350',
        manufacturer: 'Ford',
        model: 'ESCAPE',
        number_of_doors: 5,
        obligatory_insurance_expiration_date: '2018-01-17T00:00:00.000Z',
        obligatory_insurance_status: 'VIGENTE',
        service_type: 'privado',
        vehicle_category: 'particular',
        vehicle_id: '51d5cc2a-42ed-4a7d-8610-ff48c2f711c0',
        vehicle_type: 'Camioneta',
        year: 2018,
      },
    },
    description: 'Represents a background check',
  },
)

export const TableCellSchema = t.Object(
  {
    label: t.String({ description: 'Cell label' }),
    value: t.String({ description: 'Cell value' }),
  },
  { description: 'Represents a table cell' },
)

export const TableRowSchema = t.Object(
  { cells: t.Array(TableCellSchema, { description: 'Row cells' }) },
  { description: 'A table row, containing one or more cells' },
)

export const TableSchema = t.Object(
  {
    rows: t.Array(TableRowSchema, { description: 'Table rows' }),
    title: t.String({ description: 'Table title' }),
  },
  { description: 'Represents a table to lay out search results' },
)

export const CheckDetailsSchema = t.Object(
  {
    check_id: t.String({ description: 'Associated background check ID' }),
    data_set: t.String({ description: 'Details dataset' }),
    database_name: t.String({
      description:
        'Database name. Do not use this field to identify the database as its value may vary as the check is completed',
    }),
    group: t.UnionEnum(
      ['profile', 'legal', 'affiliations', 'vehicle', 'global', 'media', 'unknown'],
      { description: 'table group type', default: undefined },
    ),
    id: t.String({ description: 'Detail ID' }),
    result: t.UnionEnum(['pending', 'found', 'not_found', 'error'], {
      description: 'Database result',
      default: undefined,
    }),
    score: t.Number({
      description: 'Partial detail score. Scores are aggregated later in the background check',
    }),
    tables: t.Array(TableSchema, { description: 'Query detailed information' }),
  },
  {
    example:
      '{\n    "details": [\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "",\n            "database_name": "Permiso Especial de Permanencia",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL01517c1c39ddc95c7aaa666f9169cd80",\n            "issued_at": "",\n            "result": "ignored",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.744534427Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "",\n            "database_name": "Reputational Score",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL04f41606f588357800040e3db341233f",\n            "issued_at": "",\n            "result": "ignored",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.714144016Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "international_background",\n            "database_name": "Fugitivos buscados por la DEA",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL070cb2b7c986717951396233242f6149",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.538430761Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "",\n            "database_name": "Policía: Sistema Registro Nacional de Medidas Correctivas",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL07516c1ce1e175a9a68b17eb7f97810d",\n            "issued_at": "",\n            "result": "ignored",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.724237843Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "",\n            "database_name": "Certificación del estado de Cédula de Extranjería",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL0847f6c3eaf8f37bbc33bcbca6ab8fe6",\n            "issued_at": "",\n            "result": "ignored",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.714552784Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "international_background",\n            "database_name": "Consolidated Screening Lists",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL0ac51d4fd9beba3dfe72da2e8ada9292",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.546955261Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "business_background",\n            "database_name": "Banco Interamericano de Desarrollo",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL0c554e290fd791243a6443ead757bc66",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.537528917Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "professional_background",\n            "database_name": "Certificados Digitales SENA",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL1a32fc0c11dc96c8af86e76d2e3a1b06",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person",\n            "severity": "unknown",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.794932848Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "personal_identity",\n            "database_name": "Policía Nacional de Colombia",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "DANIEL",\n            "found_last_name": "PERILLA OCAMPO",\n            "found_rfc": "",\n            "id": "DTL2506c29ee2f8afe3dfa1dae30fbddf52",\n            "issued_at": "",\n            "result": "found",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.81398584Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "professional_background",\n            "database_name": "Consulta antecedentes disciplinarios Colombia",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL2afe1d921806d2061ce13b84defa73fd",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.798192725Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "international_background",\n            "database_name": "World Bank Debarred Firms",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL2bc8aae0e1363d65956e4427555fcd31",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.541260667Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "international_background",\n            "database_name": "Federal Bureau Of Prisons",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL2c30c2f61b9ac3433dbff85e3a01d309",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.542345514Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "",\n            "database_name": "Registro Único de Afiliados",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL3e957dc203f7fe5f49469620da2ba796",\n            "issued_at": "",\n            "result": "ignored",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.715970317Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "personal_identity",\n            "database_name": "Lugar de votación",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL3f36182d388da0fa45bf004d75f2e1e5",\n            "issued_at": "",\n            "result": "found",\n            "route": "person",\n            "severity": "none",\n            "tables": [\n                {\n                    "title": "Información general",\n                    "rows": [\n                        {\n                            "cells": [\n                                {\n                                    "label": "NUIP",\n                                    "value": "1143861771"\n                                },\n                                {\n                                    "label": "DEPARTAMENTO",\n                                    "value": "BOGOTA D.C."\n                                },\n                                {\n                                    "label": "MUNICIPIO",\n                                    "value": "BOGOTA. D.C."\n                                },\n                                {\n                                    "label": "PUESTO",\n                                    "value": "HACIENDA SANTA BARBARA"\n                                },\n                                {\n                                    "label": "DIRECCIÓN",\n                                    "value": "CLL 114 CR 6 ENT. ZONA C-CRA 6 No 115-65 ENT. F"\n                                },\n                                {\n                                    "label": "MESA",\n                                    "value": "46"\n                                },\n                                {\n                                    "label": "FECHA INSCRIPCIÓN",\n                                    "value": "Oct 29 2017 12:00AM"\n                                }\n                            ]\n                        }\n                    ]\n                }\n            ],\n            "update_date": "2019-08-08T19:48:03.72155298Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "affiliations_and_insurances",\n            "database_name": "Fondo de Pensiones Públicas",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL583fefc7ff636631c7fb8a65731990e4",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person",\n            "severity": "unknown",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.711765389Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "alert_in_media",\n            "database_name": "Google",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL5bbf3f005f098fe9a78611e7ee1927ca",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.584036916Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "legal_background",\n            "database_name": "Procesos Judiciales",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL5ea28119815396422268ba6c47a2ac18",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.76521174Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "legal_background",\n            "database_name": "Sistema Electrónico de Contratación Pública Colombia",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL5f7fe3a476a9eb2ca5f03cd99db03495",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person",\n            "severity": "unknown",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.719849266Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "personal_identity",\n            "database_name": "Procuraduría",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "DANIEL",\n            "found_last_name": "PERILLA OCAMPO",\n            "found_rfc": "",\n            "id": "DTL657c426daaf23b25c5c0554412e46e0c",\n            "issued_at": "",\n            "result": "found",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.738352721Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "criminal_record",\n            "database_name": "Instituto Nacional Penitenciario y Carcelario",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL6cb0095baf857ed41988efbf00043c2a",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:19.963833191Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "legal_background",\n            "database_name": "Boletín de Deudores Morosos del Estado",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL7b8a285ffd13393fe1f52af8b175e563",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.720675312Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "criminal_record",\n            "database_name": "Policía Nacional de Colombia",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "DANIEL",\n            "found_last_name": "PERILLA OCAMPO",\n            "found_rfc": "",\n            "id": "DTL7c87b3fba1c3b12f4624d5818b84242c",\n            "issued_at": "",\n            "result": "found",\n            "route": "person",\n            "severity": "none",\n            "tables": [\n                {\n                    "title": "Reporte Policía",\n                    "rows": [\n                        {\n                            "cells": [\n                                {\n                                    "label": "Nombre Completo",\n                                    "value": "PERILLA OCAMPO DANIEL"\n                                },\n                                {\n                                    "label": "Resultado",\n                                    "value": "NO TIENE ASUNTOS PENDIENTES CON LAS AUTORIDADES JUDICIALES"\n                                }\n                            ]\n                        }\n                    ]\n                }\n            ],\n            "update_date": "2019-08-08T19:48:03.813979628Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "international_background",\n            "database_name": "Oficina de control de activos extranjeros",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL8045640030144c2fc8881325827cb4ec",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.790974816Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "international_background",\n            "database_name": "United Nations Security Council Consolidate List",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL8b68831f398a6cea0161c1933ae63637",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.541204049Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "international_background",\n            "database_name": "Offshore Leaks Database - Officers",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL8d5eb2af69dd2f18929d05080e519d91",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.556381167Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "affiliations_and_insurances",\n            "database_name": "Afiliados del régimen contributivo y subsidiado",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "DANIEL",\n            "found_last_name": "PERILLA OCAMPO",\n            "found_rfc": "",\n            "id": "DTL8f2dadba8e04240cfda6cbb93b4c21b8",\n            "issued_at": "",\n            "result": "found",\n            "route": "person",\n            "severity": "none",\n            "tables": [\n                {\n                    "title": "Información general",\n                    "rows": [\n                        {\n                            "cells": [\n                                {\n                                    "label": "Tipo de Identificación",\n                                    "value": "CC"\n                                },\n                                {\n                                    "label": "Número de Identificación",\n                                    "value": "1143861771"\n                                },\n                                {\n                                    "label": "Nombres",\n                                    "value": "DANIEL"\n                                },\n                                {\n                                    "label": "Apellidos",\n                                    "value": "PERILLA OCAMPO"\n                                },\n                                {\n                                    "label": "Departamento",\n                                    "value": "BOGOTA D.C."\n                                },\n                                {\n                                    "label": "Municipio",\n                                    "value": "BOGOTA D.C."\n                                }\n                            ]\n                        }\n                    ]\n                },\n                {\n                    "title": "Información afiliación",\n                    "rows": [\n                        {\n                            "cells": [\n                                {\n                                    "label": "Estado",\n                                    "value": "RETIRADO"\n                                },\n                                {\n                                    "label": "Entidad",\n                                    "value": "COMPENSAR E.P.S."\n                                },\n                                {\n                                    "label": "Régimen",\n                                    "value": "CONTRIBUTIVO"\n                                },\n                                {\n                                    "label": "Fecha afiliación efectiva",\n                                    "value": "01/10/2016"\n                                },\n                                {\n                                    "label": "Fecha finalización afiliación",\n                                    "value": "30/04/2018"\n                                },\n                                {\n                                    "label": "Tipo de afiliado",\n                                    "value": "COTIZANTE"\n                                }\n                            ]\n                        }\n                    ]\n                }\n            ],\n            "update_date": "2019-08-08T19:48:03.738153169Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "criminal_record",\n            "database_name": "Sistema Penal Oral Acusatorio Colombiano - Sentencias crímenes contra sindicalistas",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL91324cc91090e4398021e6e025566707",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.5420584Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "international_background",\n            "database_name": "Offshore Leaks Database - Intermediares",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTLa16d8446a8227752aa2ae58b3fc43e5f",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.602335361Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "legal_background",\n            "database_name": "Procesos Judiciales",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTLbdc2f8b9cbbc8fd087c6b6673538219f",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.591445055Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "international_background",\n            "database_name": "Reportados en el sistema financiero de la unión europea",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTLc5fa9dab4b5c374cc2f8bbf9c733c64a",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.538825052Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "criminal_record",\n            "database_name": "Juzgados De Ejecución De Penas Y Medidas De Seguridad",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTLc7071b89f577331c89c0f5104ca43a47",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.813472509Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "legal_background",\n            "database_name": "Sistema Penal Oral Acusatorio Colombiano - Notificación a deudores",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTLc72a9aa99663ab7df2f4f331ad29c964",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.719786828Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "affiliations_and_insurances",\n            "database_name": "Sistema de Selección de Beneficiarios Para Programas Sociales -SISBEN",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTLcbf55abed9129c60243ac47c52ed7767",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person",\n            "severity": "unknown",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.785395167Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "international_background",\n            "database_name": "FBI",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTLd06d79f4d07ef759b43ab15fa9faeda7",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.600501951Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "criminal_record",\n            "database_name": "Procuraduría",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "DANIEL",\n            "found_last_name": "PERILLA OCAMPO",\n            "found_rfc": "",\n            "id": "DTLdf21036f47303e6af8c7f3c91d8e02b5",\n            "issued_at": "",\n            "result": "found",\n            "route": "person",\n            "severity": "none",\n            "tables": [\n                {\n                    "title": "Información general",\n                    "rows": [\n                        {\n                            "cells": [\n                                {\n                                    "label": "Nombre Completo",\n                                    "value": "DANIEL PERILLA OCAMPO"\n                                },\n                                {\n                                    "label": "Descripción",\n                                    "value": "EL CIUDADANO NO PRESENTA ANTECEDENTES"\n                                },\n                                {\n                                    "label": "Resumen",\n                                    "value": ""\n                                }\n                            ]\n                        }\n                    ]\n                }\n            ],\n            "update_date": "2019-08-08T19:48:04.807292878Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "personal_identity",\n            "database_name": "Situación Militar",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "DANIEL",\n            "found_last_name": "PERILLA OCAMPO",\n            "found_rfc": "",\n            "id": "DTLecf4b2fb7632ed4909cd2fa1e3bc8a11",\n            "issued_at": "",\n            "result": "found",\n            "route": "person",\n            "severity": "none",\n            "tables": [\n                {\n                    "title": "Información general",\n                    "rows": [\n                        {\n                            "cells": [\n                                {\n                                    "label": "Nombre",\n                                    "value": "DANIEL PERILLA OCAMPO"\n                                },\n                                {\n                                    "label": "Estado",\n                                    "value": "Citado - Junta para Remisos"\n                                },\n                                {\n                                    "label": "Lugar",\n                                    "value": ""\n                                },\n                                {\n                                    "label": "Dirección",\n                                    "value": ""\n                                },\n                                {\n                                    "label": "Fecha",\n                                    "value": "04/12/2017 6:00 a. m."\n                                },\n                                {\n                                    "label": "Sexo",\n                                    "value": "hombre"\n                                }\n                            ]\n                        }\n                    ]\n                }\n            ],\n            "update_date": "2019-08-08T19:48:03.773359876Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "international_background",\n            "database_name": "Lista de los buscados por Interpol",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTLf22fde71f18770029c48622e28537ad4",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.555362779Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "professional_background",\n            "database_name": "Sistema de Información y Gestión del Empleo Público",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTLf307b6a1cf42013077ceff4db01a99a5",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.524434594Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "international_background",\n            "database_name": "Lista de los mas buscados de la Union Europea",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTLf4331692ddc3f4ab6447461dd73093e8",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.541203842Z"\n        }\n    ],\n    "self": "/v1/checks/CHKb6e4db0cf044d5849a46ffe8a53c4ebe/details",\n    "next": ""\n}',
    description: 'Represents background check details',
  },
)

export const CheckDetailsOutputSchema = t.Object(
  {
    details: t.Array(CheckDetailsSchema, { description: 'Detail list' }),
    next: t.Optional(t.String({ description: 'Next page path' })),
    self: t.String({ description: 'Current page path' }),
  },
  { description: 'Represents a list of background check details' },
)

export const CheckOutputSchema = t.Object(
  {
    check: CheckSchema,
    details: t.String({ description: 'Detail path' }),
    self: t.String({ description: 'Background check URL' }),
  },
  {
    example: {
      birth_certificate: 'sometext',
      birthday: '2018-02-10T09:30Z',
      check_id: 'CHK555c991f53dc70831faf5f6fd853a2c2',
      company_summary: {
        names_found: [
          { count: 3, first_name: 'Truora', last_name: '' },
          { count: 1, first_name: 'Other company', last_name: '' },
        ],
      },
      country: 'bo',
      creation_date: '2018-02-10T09:30Z',
      diplomatic_id: 'sometext',
      driver_license: 'sometext',
      expedition_date: '2018-02-10T09:30Z',
      first_name: 'Cesar Augusto',
      foreign_id: 'sometext',
      homonym_probability: 0.6,
      homonym_score: 0.84,
      homonym_scores: [
        { data_set: 'vehicle_information', result: 'not_found', score: 0.09, severity: 'very_low' },
        {
          data_set: 'international_background',
          result: 'not_found',
          score: 0.36,
          severity: 'unknown',
        },
      ],
      id_score: 0.34,
      last_name: 'Pino Sandoval',
      license_plate: 'sometext',
      national_id: 'sometext',
      native_country: 'co',
      owner_document_id: 'sometext',
      owner_document_type: 'sometext',
      passport: 'sometext',
      payment_date: 'sometext',
      pep: 'sometext',
      professional_card: 'sometext',
      ptp: 'sometext',
      report_id: 'RPT6ebb04c8896bb300c4358ed0240435e4',
      score: 0.34,
      scores: [
        {
          by_id: { result: 'not_found', score: 1, severity: 'none' },
          by_name: { result: 'found', score: 0.78, severity: 'low' },
          data_set: 'alert_in_media',
          result: 'not_found',
          score: 0.96,
          severity: 'very_low',
        },
        {
          by_id: { result: 'found', score: 0.79, severity: 'high' },
          by_name: { result: 'ignored', score: 1, severity: 'unknown' },
          data_set: 'business_background',
          result: 'delayed',
          score: 0.79,
          severity: 'high',
        },
      ],
      status: 'completed',
      statuses: [
        {
          database_id: 'DBI9c0fcc5f8ad7bf80cdda9595ae83e479b9b8db4c',
          database_name: 'Licencias de Conducción Santiago de Chile',
          invalid_inputs: ['driver_license'],
          status: 'skipped',
        },
        {
          database_id: 'DBIdf5a486fa11494b2571898540051b4868485684f',
          database_name: 'Servicio de Registro Civil e Identificación - Certificado de Nacimiento',
          status: 'completed',
        },
      ],
      summary: {
        birthday: '2018-02-10T09:30Z',
        death_date: '2018-02-10T09:30Z',
        drivers_license: '1144025634',
        gender: 'female',
        identity_status: 'dead',
        imss: 'sometext',
        names_found: [
          { count: 7, first_name: 'César Augusto', last_name: 'Pino Sandoval' },
          { count: 1, first_name: 'Pepito', last_name: 'Perez' },
        ],
        rfc: 'MUTT920802FP2',
      },
      tax_id: '901189979-5',
      type: 'vehicle',
      update_date: '2018-02-10T09:30Z',
      vehicle_id: 'sometext',
      vehicle_summary: {
        capacity: 1000,
        color: 'red',
        license_plate: 'IIR350',
        manufacturer: 'Ford',
        model: 'ESCAPE',
        number_of_doors: 5,
        obligatory_insurance_expiration_date: '2018-01-17T00:00:00.000Z',
        obligatory_insurance_status: 'VIGENTE',
        service_type: 'privado',
        vehicle_category: 'particular',
        vehicle_id: '51d5cc2a-42ed-4a7d-8610-ff48c2f711c0',
        vehicle_type: 'Camioneta',
        year: 2018,
      },
    },
    description: 'Represents the result of a background check search',
  },
)

export const ChecksOutputSchema = t.Object(
  {
    checks: t.Array(CheckSchema, { description: 'Background check list in the page' }),
    next: t.Optional(t.String({ description: 'Next page path' })),
    self: t.String({ description: 'Current page path' }),
  },
  { description: 'Represents the results of a background check search' },
)

export const CommentSchema = t.Object({
  check_id: t.String({ description: 'Background check ID' }),
  content: t.String({ description: 'Comment content' }),
  creation_date: t.String({ description: 'Comment creation date' }),
  id: t.String({ description: 'Comment ID' }),
  parent_id: t.Optional(t.String({ description: 'Comment parent ID' })),
  update_date: t.String({ description: 'Comment update date' }),
  username: t.String({ description: 'Comment creator username' }),
})

export const CommentOutputSchema = t.Object(
  { comment: CommentSchema, self: t.String({ description: 'Current comment path' }) },
  { description: 'Represents a comment search result' },
)

export const CommentsOutputSchema = t.Object(
  {
    comments: t.Array(CommentSchema, { description: 'Comment list' }),
    next: t.String({ description: 'Next page path' }),
    previous: t.String({ description: 'Previous page path' }),
  },
  { description: 'Represents comment search results' },
)

export const ScoreConfigSchema = t.Object(
  {
    data_set: t.String({ description: 'Background check dataset' }),
    weight: t.String({ description: 'Dataset weight for score calculation' }),
  },
  { description: 'Represents a set of configurations to determine the background check score' },
)

export const ConfigSchema = t.Object({
  client_id: t.String({ description: 'Client ID' }),
  config_id: t.String({ description: 'Configuration ID' }),
  score_config: ScoreConfigSchema,
})

export const ContinuousCheckEntrySchema = t.Object(
  {
    changes: t.Optional(
      t.Array(ChangeSchema, { description: 'Change list of background check scores' }),
    ),
    check_id: t.Optional(t.String({ description: 'Check ID' })),
    continuous_check_id: t.Optional(t.String({ description: 'Continuous check ID' })),
    creation_date: t.Optional(
      t.Date({ description: 'Continuous check creation date in RFC3339 format\r\n' }),
    ),
    previous_check_id: t.Optional(t.String({ description: 'Previous check ID' })),
  },
  { description: 'Represents to changelog entry of a continuous check' },
)

export const ContinuousCheckSchema = t.Object(
  {
    ContinuousCheckID: t.Optional(
      t.String({ description: 'Continuous check ID [partition key and sort key]' }),
    ),
    ContinuousCheckStatus: t.UnionEnum(['new', 'up', 'down', 'same'], {
      description:
        'Shows whether the background check score rose, fell, stood the same or was just created',
      default: undefined,
    }),
    CreationDate: t.Optional(
      t.Date({ description: 'Continuous check creation date in RFC3339 format' }),
    ),
    Enabled: t.Optional(
      t.Boolean({ description: 'Indicates whether continuous check is enabled' }),
    ),
    Frequency: t.String({
      description:
        'Time between background checks. It can be daily, weekly, monthly, yearly or have a custom frequency written as a number accompanied by d: day, w: week, m: month, y: year for instance: 3d: every three days, 2w: every two weeks',
    }),
    History: t.Optional(ContinuousCheckEntrySchema),
    LastCheckID: t.String({ description: 'Last check ID' }),
    NextRunDate: t.Optional(
      t.Date({ description: 'Next background check date, in RFC3339 format (without time)' }),
    ),
    OriginalCheck: t.Optional(CheckSchema),
    UpdateDate: t.Optional(
      t.Date({ description: 'Continuous check update date in RFC3339 format' }),
    ),
  },
  {
    description:
      'Continuous check allows for background checks to be performed on the same people or vehicles periodically and notifies if new information is found. Allowing companies to keep an eye on their workforce or vehicle fleet for any recent wrongdoing they might be involved in.',
  },
)

export const CreateAPIKeyInputSchema = t.Object(
  {
    days_exp: t.Integer({
      maximum: 9007199254740991,
      description: 'Time in days the API key will be valid for. 365 by default',
    }),
    key_name: t.String({ description: 'API key name' }),
    tenant: t.String({ description: 'API key owner name' }),
    version: t.String({ description: 'API key version. 0 by default' }),
  },
  { description: 'Represents information required to create an API key' },
)

export const CreateBehaviorInputSchema = t.Object(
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
)

export const CreateCheckInputSchema = t.Object(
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
      t.Boolean({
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
      t.Boolean({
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
)

export const CreateCommentInputSchema = t.Object(
  { content: t.Optional(t.Unknown()) },
  { description: 'Represents paramaters required to create a comment' },
)

export const CreateConfigInputSchema = t.Object(
  {
    country: t.UnionEnum(['ALL', 'BR', 'CL', 'CO', 'CR', 'EC', 'MX', 'PE', 'AR'], {
      description:
        'Country where this set of rules applies. Use "all" if the check type searches by name by relying on international databases',
      default: undefined,
    }),
    dataset_affiliations_and_insurances: t.Optional(
      t.Number({
        format: 'float',
        description: 'Affiliation and insurance weight for score calculation. From 0 to 1',
      }),
    ),
    dataset_alert_in_media: t.Optional(
      t.Number({
        format: 'float',
        description: 'Alert in media weight for score calculation. From 0 to 1',
      }),
    ),
    dataset_business_background: t.Optional(
      t.Number({
        format: 'float',
        description: 'Business background weight for score calculation. From 0 to 1',
      }),
    ),
    dataset_criminal_record: t.Optional(
      t.Number({
        format: 'float',
        description: 'Criminal record weight for score calculation. From 0 to 1',
      }),
    ),
    dataset_driving_licenses: t.Optional(
      t.Number({
        format: 'float',
        description: 'Driving license weight for score calculation. From 0 to 1',
      }),
    ),
    dataset_international_background: t.Optional(
      t.Number({
        format: 'float',
        description: 'International background weight for score calculation. From 0 to 1',
      }),
    ),
    dataset_legal_background: t.Optional(
      t.Number({
        format: 'float',
        description: 'Legal background weight for score calculation. From 0 to 1',
      }),
    ),
    dataset_personal_identity: t.Optional(
      t.Number({
        format: 'float',
        description: 'Personal identity weight for score calculation. From 0 to 1',
      }),
    ),
    dataset_professional_background: t.Optional(
      t.Number({
        format: 'float',
        description: 'Professional background weight for score calculation. From 0 to 1',
      }),
    ),
    dataset_taxes_and_finances: t.Optional(
      t.Number({
        format: 'float',
        description: 'Taxes and financial background weight for score calculation. From 0 to 1',
      }),
    ),
    dataset_traffic_fines: t.Optional(
      t.Number({
        format: 'float',
        description: 'Traffic fines weight for score calculation. From 0 to 1',
      }),
    ),
    dataset_vehicle_information: t.Optional(
      t.Number({
        format: 'float',
        description: 'Vehicle information weight for score calculation. From 0 to 1',
      }),
    ),
    dataset_vehicle_permits: t.Optional(
      t.Number({
        format: 'float',
        description: 'Vehicle certificate background weight for score calculation. From 0 to 1',
      }),
    ),
    type: t.String({
      description: 'Score configuration name. It cannot be person, vehicle, or company',
    }),
  },
  { description: 'Represents paramaters required to create a score configuration' },
)

export const CreateContinuousCheckInputSchema = t.Object(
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
)

export const CreateHookInputSchema = t.Object(
  {
    actions: t.Optional(
      t.Array(t.String(), {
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
)

export const CreateReportInputSchema = t.Object(
  { name: t.String({ description: 'Report name' }) },
  { description: 'Represents paramaters required to create a report' },
)

export const CreateRuleInputSchema = t.Object(
  {
    label: t.String({ description: 'Used on the scores that fulfil this rule' }),
    level: t.UnionEnum(['danger', 'warning', 'success', 'info'], {
      description: 'Rule nature',
      default: undefined,
    }),
    operation: t.UnionEnum(['==', '>=', '>', '<', '<='], {
      description: 'Comparison between the rule and score values',
      default: undefined,
    }),
    value: t.Number({ description: 'Rule value' }),
  },
  { description: 'Represents paramaters required to create a rule' },
)

export const CreateUserInputSchema = t.Object(
  {
    country: t.String({ description: 'User country' }),
    email: t.String({ description: 'User account email' }),
    phone_number: t.String({ description: 'User phone number (including country code)' }),
    tenant: t.String({ description: 'Account name' }),
  },
  { description: 'Represents the inputs required to create a user for an API-key version' },
)

export const DatabaseSchema = t.Object(
  {
    data_sets: t.Optional(
      t.Array(t.String(), {
        description:
          'List of data sets fed by the database. It can contain ``affiliations_and_insurances``, ``alert_in:media``, ``business_background``, ``criminal_record``, ``driving_licenses``, ``international_background``, ``legal_background``, ``personal_identity``, ``permiso_de_circulación_covid-19``, ``professional_background``, ``traffic_fines``, ``vehicle_information``, ``vehicle_permits``, ``behaviour_and_reputation``, or ``taxes_and_finances``',
      }),
    ),
    database_id: t.Optional(t.String({ description: 'Database identifier' })),
    database_name: t.Optional(
      t.String({
        description:
          'Database name. Do not use this field to identify the database as it might change, use database_id instead',
      }),
    ),
    hourly_status: t.Optional(
      t.Array(t.String(), {
        description:
          'An hourly list of the database statuses. The ``operational`` status means the database executions were at least 90% successful, ``degraded_performance`` means the database executions were from 50 to 90% successful, ``partial_outage`` means the database executions were from 10 to 50% sucessful, ``major_outage`` means the database executions were under 10% successful. ``under_maintenance`` means the database is temporarily out of service for maintenance, ``deprecated`` means the database is permanently out of service, ``undetermined`` means there was no enough data to assess the database status',
      }),
    ),
  },
  { description: 'Represents a database as well as an hourly status' },
)

export const DeleteAPIKeyInputSchema = t.Object(
  { key_name: t.String({ description: 'Key name' }) },
  { description: 'Represents the input required to delete an API Key' },
)

export const DeleteConfigInputSchema = t.Object(
  {},
  { description: 'Represents the inputs required to delete a Custom Type' },
)

export const DeleteUserInputSchema = t.Object(
  { email: t.String({ description: 'email of the API key user' }) },
  { description: 'Repersents the input required to delete an API key user' },
)

export const ErrorSchema = t.Object(
  {
    code: t.String({ description: 'Error code' }),
    message: t.String({ description: 'Message describing the error' }),
  },
  {
    description:
      'The error type is returned when an error occurred in the platform.\n\nError codes include:\n\n- 10404: resource was not found',
  },
)

export const GetContiuousCheckHistoryOutputSchema = t.Object(
  {
    history: t.Array(ChangeSchema, { description: 'List of background check changelogs' }),
    next: t.Optional(t.String({ description: 'Next page URL' })),
    self: t.Optional(t.String({ description: 'Current page URL' })),
  },
  { description: 'GetContiuousCheckHistoryOutput' },
)

export const GetHealthDashboardInputSchema = t.Object(
  {
    country: t.String({ description: 'Database country in ISO 3166 code. Must be in all caps.' }),
    unixTimestampSeconds: t.String({
      description: 'Unix timestamp. Send the current time to know the status',
    }),
    unixtimezoneOffsetSeconds: t.String({
      description:
        'Offset between the local time and the UTC time in seconds. (e.g., Colombia is located at UTC -18000 seconds)',
    }),
  },
  { description: 'Represents the input required for health dashboard searches' },
)

export const HookSchema = t.Object(
  {
    actions: t.Optional(
      t.Array(t.String(), {
        description:
          'Actions you want to be notified. Possible inputs are created, started, and finished or any combination of those three',
      }),
    ),
    event_type: t.Optional(
      t.UnionEnum(['all', 'check'], {
        description:
          'Entity events you want to be notified. If all is selected, there is no need to enter actions',
        default: undefined,
      }),
    ),
    signing_key: t.Optional(
      t.String({
        description:
          'Secret random hexadecimal key used to sign the event and confirm its legitimacy. Signing keys are used to decode the JWT you get as payload from events',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], {
        description: 'indicates whether the hook is active or not. enabled by default',
        default: undefined,
      }),
    ),
    subscriber_type: t.Optional(
      t.String({
        description:
          'Platform with an endpoint ready to process the information. Only web is supported currently',
      }),
    ),
    subscriber_url: t.Optional(
      t.String({
        description:
          'Link where notification requests will be sent, required when subscriber_type is web',
      }),
    ),
  },
  { description: 'Represents a hook configuration' },
)

export const HookOutputSchema = t.Object(
  {
    hooks: t.Optional(t.Array(HookSchema, { description: 'List of hooks in current page.' })),
    next: t.Optional(t.String({ description: 'Next page URL' })),
    self: t.Optional(t.String({ description: 'Current page URL' })),
    signing_key: t.Optional(
      t.String({
        description:
          'HMAC key needed to decode the JWTs you will receive. All events are sent in JWT format, this key is needed in order to ensure that only authorized users can decode the information.',
      }),
    ),
  },
  { description: 'Represents the output of lists hooks request.' },
)

export const ListContinuousChecksOutputSchema = t.Object(
  {
    continuous_checks: t.Optional(
      t.Array(CheckSchema, {
        description: 'List of continuous checks in current page\r\n\r\nDefault: all',
      }),
    ),
    next: t.Optional(t.String({ description: 'Next page URL' })),
    self: t.Optional(t.String({ description: 'Current page URL' })),
  },
  { description: 'Represents to ListContinuousChecksOutput' },
)

export const ReportSchema = t.Object(
  {
    created_by: t.Optional(t.String({ description: 'name of the user who created the report' })),
    created_checks_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Amount of created checks. Returned only when a file is uploaded',
      }),
    ),
    creation_date: t.Date({ description: 'Report creation date' }),
    has_data: t.Optional(
      t.Boolean({ description: 'Indicates whether the report has an associated file' }),
    ),
    id: t.String({ description: 'Report ID' }),
    invalid_checks_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'number of invalid rows in the uploaded file. Returned only when a file is uploaded',
      }),
    ),
    name: t.String({ description: 'Report name' }),
    size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Uploaded file row count. Returned only when a file is uploaded',
      }),
    ),
    update_date: t.Date({ description: 'Latest modification date of the report' }),
  },
  { description: 'Represents reports' },
)

export const ReportOutputSchema = t.Object(
  {
    checks: t.String({ description: 'Path to background check list' }),
    report: ReportSchema,
    self: t.Optional(t.String({ description: 'Path to this resource' })),
  },
  { description: 'Reprents the report creation result' },
)

export const ReportsOutputSchema = t.Object(
  {
    next: t.Optional(t.String({ description: 'Next page path' })),
    reports: t.Array(ReportSchema, { description: 'Report list' }),
    self: t.String({ description: 'Current page path' }),
  },
  { description: 'Represents the result of report searches' },
)

export const RuleSchema = t.Object(
  {
    level: t.UnionEnum(['danger', 'warning', 'success', 'info'], {
      description: 'Rule nature',
      default: undefined,
    }),
    operation: t.UnionEnum(['==', '>=', '>', '<', '<='], {
      description: 'Comparison between the rule and score values',
      default: undefined,
    }),
    outcome_label: t.Optional(
      t.String({ description: 'Used on the scores that fulfil this rule' }),
    ),
    value: t.Number({ description: 'Rule value' }),
  },
  { description: 'Represents a rule' },
)

export const RuleOutputSchema = t.Object(
  { rule: RuleSchema, self: t.String({ description: 'Path to this rule' }) },
  { description: 'Represents the result of a rule search' },
)

export const ScoreConfigOutputSchema = t.Object(
  {
    ScoreConfigByCountry: t.Optional(
      t.Array(ScoreConfigSchema, {
        description: 'List of score configs that apply for the country',
      }),
    ),
  },
  { description: 'Represents a list of score configurations that apply in the country' },
)

export const ScoreConfigsOutputSchema = t.Object(
  { score_configs: t.Array(ScoreConfigOutputSchema, { description: 'The list of score configs' }) },
  { description: 'The result of an operation that returns multiple score configs' },
)

export const SubscriberSchema = t.Object(
  {
    url: t.String({
      description: 'Link where notification requests will be sent in case subscriber_type is web',
    }),
  },
  { description: 'Subscriber attribute that depends on the subscriber_type.' },
)

export const UpdateAPIKeyInputSchema = t.Object(
  {
    api_key_version: t.String({ description: 'API key Version' }),
    key_name: t.String({ description: 'API key name' }),
  },
  { description: 'Represents the input required to update an API key' },
)

export const UpdateContinuousCheckInputSchema = t.Object(
  {
    frequency: t.String({ description: 'Time between background checks' }),
    status: t.UnionEnum(['enabled', 'disabled'], {
      description: 'Indicates whether the background checks must be processed recurrently',
      default: undefined,
    }),
  },
  { description: ' Represents to UpdateContinuousCheckInput' },
)

export const UserSchema = t.Object(
  {
    email: t.Optional(t.String({ description: 'User email' })),
    enabled: t.Optional(
      t.Boolean({ description: 'Indicates whether the user is allowed to access or not' }),
    ),
    user_creation_date: t.Optional(t.String({ description: 'Date on which the user was created' })),
    user_status: t.Optional(
      t.UnionEnum(['FORCE_CHANGE_PASSWORD', 'CONFIRMED'], {
        description: 'Indicates whether the user is confirmed or needs to change their password',
        default: undefined,
      }),
    ),
    username: t.Optional(t.String({ description: 'Username' })),
  },
  { description: 'Represents a user of API-key access control' },
)
