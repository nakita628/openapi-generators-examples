import { Type, type Static } from 'typebox'

export const APIKeySchema = Type.Object(
  {
    api_key_previous_version: Type.Optional(
      Type.String({ description: 'Previous version of the API key' }),
    ),
    api_key_version: Type.Optional(Type.String({ description: 'API key version' })),
    client_id: Type.Optional(Type.String({ description: 'Client ID of the API Key' })),
    creation_date: Type.Optional(
      Type.String({ format: 'date', description: 'API key creation date' }),
    ),
    expiration_date: Type.Optional(
      Type.String({ format: 'date', description: 'Expiration date of the API key' }),
    ),
    key_name: Type.Optional(
      Type.String({ description: 'Key name, equals user_key_name normalized' }),
    ),
    update_date: Type.Optional(
      Type.String({ format: 'date', description: 'Date when the API key version was changed' }),
    ),
    user_key_name: Type.Optional(Type.String({ description: 'User name of the API key' })),
  },
  { ref: 'APIKey', description: 'Represents the data contained in an API key' },
)

export type APIKey = Static<typeof APIKeySchema>

export const APIKeyVersionChangelogSchema = Type.Object(
  {
    added: Type.Optional(Type.Array(Type.String(), { description: 'List of added features' })),
    changed: Type.Optional(Type.Array(Type.String(), { description: 'List of changed features' })),
    deprecated: Type.Optional(
      Type.Array(Type.String(), { description: 'List of deprecated features' }),
    ),
    fixed: Type.Optional(Type.Array(Type.String(), { description: 'List of fixed features' })),
    notes: Type.Optional(Type.String({ description: 'Additional notes' })),
    removed: Type.Optional(Type.Array(Type.String(), { description: 'List of removed features' })),
    security: Type.Optional(
      Type.Array(Type.String(), { description: 'List of security features added' }),
    ),
  },
  { ref: 'APIKeyVersionChangelog', description: 'Represents changes made to a API key version' },
)

export type APIKeyVersionChangelog = Static<typeof APIKeyVersionChangelogSchema>

export const APIKeyVersionSchema = Type.Object(
  {
    changelog: Type.Optional(APIKeyVersionChangelogSchema),
    expiration_date: Type.Optional(
      Type.String({ format: 'date', description: 'Expiration date of the API key version' }),
    ),
    release_date: Type.Optional(
      Type.String({ format: 'date', description: 'Release date of the API key version' }),
    ),
    version: Type.Optional(Type.String({ description: 'API key version' })),
  },
  { ref: 'APIKeyVersion', description: 'Represents an API key version' },
)

export type APIKeyVersion = Static<typeof APIKeyVersionSchema>

export const BatchUploadInputSchema = Type.Object(
  { file: Type.Array(Type.String(), { description: 'Uploaded file name' }) },
  {
    ref: 'BatchUploadInput',
    description: 'Represents the parameters required to perform a batch upload',
  },
)

export type BatchUploadInput = Static<typeof BatchUploadInputSchema>

export const BehaviorSchema = Type.Object(
  {
    birth_date: Type.String({ format: 'date', description: 'Birth date of reported person' }),
    country: Type.Union(
      [
        Type.Literal('co'),
        Type.Literal('ve'),
        Type.Literal('cl'),
        Type.Literal('mx'),
        Type.Literal('pe'),
        Type.Literal('do'),
        Type.Literal('sv'),
        Type.Literal('gt'),
        Type.Literal('bo'),
        Type.Literal('cr'),
        Type.Literal('ec'),
        Type.Literal('pa'),
        Type.Literal('br'),
      ],
      { description: 'Document country' },
    ),
    creation_date: Type.Optional(
      Type.String({ format: 'date-time', description: 'Feedback creation date' }),
    ),
    document_id: Type.String({ description: 'Person document ID' }),
    document_type: Type.Union(
      [
        Type.Literal('national-id'),
        Type.Literal('passport'),
        Type.Literal('foreign-id'),
        Type.Literal('nit'),
        Type.Literal('diplomatic-id'),
        Type.Literal('civil-registration'),
        Type.Literal('identity-card'),
        Type.Literal('foreigner-card'),
        Type.Literal('professional-card'),
        Type.Literal('military-card'),
        Type.Literal('pep'),
        Type.Literal('nis'),
        Type.Literal('dni'),
        Type.Literal('rui'),
        Type.Literal('license-plate'),
        Type.Literal('query'),
        Type.Literal('name'),
        Type.Literal('rut'),
        Type.Literal('nuip'),
        Type.Literal('foreign-societies'),
        Type.Literal('escrow'),
        Type.Literal('individual-registration'),
        Type.Literal('general-registration'),
        Type.Literal('curp'),
        Type.Literal('dui'),
        Type.Literal('driver-license'),
        Type.Literal('ruc'),
      ],
      { description: 'Document type associated with the background check' },
    ),
    email: Type.String({ description: 'Reported person e-mail' }),
    feedback_date: Type.String({ format: 'date', description: 'Behavior report date' }),
    first_name: Type.String({ description: 'Person first name' }),
    last_name: Type.String({ description: 'Person last name' }),
    phone_number: Type.Optional(
      Type.String({ description: 'Phone number of the reported person' }),
    ),
    reason: Type.String({ description: 'Report reason' }),
  },
  { ref: 'Behavior', description: 'Represents behaviour reports' },
)

export type Behavior = Static<typeof BehaviorSchema>

export const BehaviourOutputSchema = Type.Object(
  {
    behavior: Type.Array(BehaviorSchema, { description: 'Behavior list' }),
    self: Type.String({ description: 'Path to this resource' }),
  },
  { ref: 'BehaviourOutput', description: 'Represents behaviour search results' },
)

export type BehaviourOutput = Static<typeof BehaviourOutputSchema>

export const ChangeSchema = Type.Cyclic(
  {
    ChangeSchema: Type.Object(
      {
        dataset_score_changes: Type.Optional(
          Type.Number({ description: 'Old and new score map by dataset' }),
        ),
        score_changes: Type.Optional(
          Type.Array(Type.Ref('ChangeSchema'), { description: 'Old and new score list' }),
        ),
      },
      { description: 'Represents changes in check scores between continuous checks' },
    ),
  },
  'ChangeSchema',
  { ref: 'Change' },
)

export type Change = Static<typeof ChangeSchema>

export const NameFoundSchema = Type.Object(
  {
    count: Type.Integer({
      description: 'Times this name was found during the background check process',
    }),
    first_name: Type.String({ description: 'First name found in the background check' }),
    last_name: Type.String({ description: 'Last name found in the background check' }),
  },
  { ref: 'NameFound', description: 'Represents names found during the process' },
)

export type NameFound = Static<typeof NameFoundSchema>

export const CompanySummarySchema = Type.Object(
  {
    names_found: Type.Optional(
      Type.Array(NameFoundSchema, {
        description: 'Names found during the background check process',
      }),
    ),
  },
  { ref: 'CompanySummary', description: 'Represents the summary of a company background check' },
)

export type CompanySummary = Static<typeof CompanySummarySchema>

export const ScoreDetailSchema = Type.Object(
  {
    result: Type.Union(
      [
        Type.Literal('pending'),
        Type.Literal('found'),
        Type.Literal('not_found'),
        Type.Literal('error'),
        Type.Literal('delayed'),
        Type.Literal('ignored'),
      ],
      {
        description:
          'Overall result of the data collected. If at least one collected data status is found, the result will be found, otherwise, it will be the most frecuent status',
      },
    ),
    score: Type.Number({
      description: 'Dataset score. Number between 0 and 1 where 1 is the best score.',
    }),
    severity: Type.Union(
      [
        Type.Literal('unknown'),
        Type.Literal('none'),
        Type.Literal('very_low'),
        Type.Literal('low'),
        Type.Literal('medium'),
        Type.Literal('high'),
        Type.Literal('very_high'),
      ],
      {
        description:
          'Risk asociated with each category for the search according to the information found. None is returned when the person, vehicle or company is in the clear. Unknown is returned when the score is none',
      },
    ),
  },
  {
    ref: 'ScoreDetail',
    description: 'Represents score detail of a background check',
    examples: [{ result: 'not_found', score: 1, severity: 'none' }],
  },
)

export type ScoreDetail = Static<typeof ScoreDetailSchema>

export const ScoreSchema = Type.Object(
  {
    by_id: ScoreDetailSchema,
    by_name: ScoreDetailSchema,
    data_set: Type.Union(
      [
        Type.Literal('affiliations_and_insurances'),
        Type.Literal('alert_in_media'),
        Type.Literal('behavior'),
        Type.Literal('business_background'),
        Type.Literal('criminal_record'),
        Type.Literal('driving_licenses'),
        Type.Literal('international_background'),
        Type.Literal('legal_background'),
        Type.Literal('personal_identity'),
        Type.Literal('professional_background'),
        Type.Literal('traffic_fines'),
        Type.Literal('vehicle_information'),
        Type.Literal('vehicle_permits'),
        Type.Literal('taxes_and_finances'),
      ],
      { description: 'Dataset summed up to create the score' },
    ),
    result: Type.Optional(
      Type.Union(
        [
          Type.Literal('pending'),
          Type.Literal('found'),
          Type.Literal('not_found'),
          Type.Literal('error'),
          Type.Literal('delayed'),
          Type.Literal('ignored'),
        ],
        {
          description:
            'Overall result of the data collected. If at least one collected data status is found, the result will be found, otherwise, it will be the most frecuent status',
        },
      ),
    ),
    score: Type.Number({
      minimum: 0,
      maximum: 1,
      description: 'Dataset score. Number between 0 and 1 where 1 is the best score.',
    }),
    severity: Type.Union(
      [
        Type.Literal('unknown'),
        Type.Literal('none'),
        Type.Literal('very_low'),
        Type.Literal('low'),
        Type.Literal('medium'),
        Type.Literal('high'),
        Type.Literal('very_high'),
      ],
      {
        description:
          'Risk asociated with each category for the search according to the information found. None is returned when the person, vehicle or company is in the clear. Unknown is returned when the score is none due to a problem with one of the searches',
      },
    ),
  },
  {
    ref: 'Score',
    description:
      'Represents dataset scores. A score is a number between 0 and 1 that indicates how trustworthy the person, vehicle, or company is accordig to the result of the background check. Severity represents the risk associated with each dataset according to the background check. Keep in mind that you should use either the score or the severity but not both',
  },
)

export type Score = Static<typeof ScoreSchema>

export const StatusSchema = Type.Object(
  {
    data_set: Type.Optional(
      Type.Union(
        [
          Type.Literal('affiliations_and_insurances'),
          Type.Literal('alert_in_media'),
          Type.Literal('behavior'),
          Type.Literal('business_background'),
          Type.Literal('criminal_record'),
          Type.Literal('driving_licenses'),
          Type.Literal('international_background'),
          Type.Literal('legal_background'),
          Type.Literal('personal_identity'),
          Type.Literal('professional_background'),
          Type.Literal('traffic_fines'),
          Type.Literal('vehicle_information'),
          Type.Literal('vehicle_permits'),
          Type.Literal('taxes_and_finances'),
        ],
        { description: 'Background check dataset' },
      ),
    ),
    database_id: Type.Optional(
      Type.String({ description: 'Database ID. Can be used to verify the database status' }),
    ),
    database_name: Type.Optional(
      Type.String({
        description:
          'Background check database name. Do not use this field to identify the database as it may change during the check execution. Use database_id instead',
      }),
    ),
    invalid_inputs: Type.Optional(
      Type.Array(Type.String(), { description: 'List of missing or invalid inputs' }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('not_started'),
          Type.Literal('completed'),
          Type.Literal('expired'),
          Type.Literal('error'),
          Type.Literal('delayed'),
          Type.Literal('skipped'),
        ],
        {
          description:
            'Result status of the background check. **Not_started** means the background check is still in queue, since there is a limit of background checks that can be processed simultaneously, **completed** means the search finished successfully, **error** means the search failed, **expired** means the search took too long to finish and therefore failed, **skipped** means the search failed because a wrong number or type of parameters was provided, **delayed** means the search is waiting for an additional requirement to be met and can last up to 3 days',
        },
      ),
    ),
  },
  {
    ref: 'Status',
    description: 'Represents the status of databases used to generate background checks',
    examples: [
      {
        data_set: 'criminal record',
        database_id: 'DBI1234',
        database_name: 'Police Records',
        invalid_inputs: ['first_name', 'last_name'],
        status: 'completed',
      },
    ],
  },
)

export type Status = Static<typeof StatusSchema>

export const SummarySchema = Type.Object(
  {
    date_of_birth: Type.Optional(
      Type.String({ format: 'date-time', description: 'Person date of birth in RFC3339 format' }),
    ),
    death_date: Type.Optional(
      Type.String({ format: 'date-time', description: 'Person date of death' }),
    ),
    drivers_license: Type.Optional(Type.String({ description: "Person driver's license" })),
    gender: Type.Optional(
      Type.Union([Type.Literal('male'), Type.Literal('female')], { description: 'Person gender' }),
    ),
    identity_status: Type.Optional(
      Type.Union([Type.Literal('found'), Type.Literal('not_found'), Type.Literal('dead')], {
        description: 'Indicates whether a person was found, found as dead or not found at all',
      }),
    ),
    names_found: Type.Array(NameFoundSchema, {
      description: 'Names found during the background check process',
    }),
    nss: Type.Optional(
      Type.String({ description: 'Social security number of the person (Mexico)' }),
    ),
    rfc: Type.Optional(
      Type.String({ description: 'Federal taxpayer registration number of the person' }),
    ),
  },
  { ref: 'Summary', description: 'Represents a background check summary' },
)

export type Summary = Static<typeof SummarySchema>

export const VehicleSummarySchema = Type.Object(
  {
    capacity: Type.Optional(
      Type.Integer({ description: 'Number of passengers allowed to travel in the vehicle' }),
    ),
    color: Type.Optional(Type.String({ description: 'Vehicle color' })),
    license_plate: Type.Optional(Type.String({ description: 'Vehicle license plate' })),
    manufacturer: Type.Optional(Type.String({ description: 'Vehicle manufacturer' })),
    model: Type.Optional(Type.String({ description: 'Vehicle model' })),
    number_of_doors: Type.Optional(Type.Integer({ description: 'Vehicle door count' })),
    obligatory_insurance_expiration_date: Type.Optional(
      Type.String({
        format: 'date',
        description: 'Expiration date of the vehicle compulsory insurance ',
      }),
    ),
    obligatory_insurance_status: Type.Optional(
      Type.String({ description: 'Status of the vehicle compulsory insurances' }),
    ),
    service_type: Type.Optional(Type.String({ description: 'Vehicle service type' })),
    vehicle_category: Type.Optional(Type.String({ description: 'Vehicle category' })),
    vehicle_id: Type.Optional(Type.String({ description: 'Vehicle ID' })),
    vehicle_type: Type.Optional(Type.String({ description: 'Vehicle type' })),
    year: Type.Optional(Type.Integer({ description: 'Vehicle model year' })),
  },
  { ref: 'VehicleSummary', description: 'Represents the summary of a vehicle background check' },
)

export type VehicleSummary = Static<typeof VehicleSummarySchema>

export const WrongInputSchema = Type.Object(
  {
    Input: Type.Optional(
      Type.Literal('document_expedition_date', {
        description: 'Parameter entered that differs from the information obtained',
      }),
    ),
  },
  {
    ref: 'WrongInput',
    description:
      'Represents a parameter entered during the background check creation that does not match the information obtained',
    examples: [{ input: 'document_expedition_date' }],
  },
)

export type WrongInput = Static<typeof WrongInputSchema>

export const CheckSchema = Type.Object(
  {
    birth_certificate: Type.Optional(Type.String({ description: 'Person birth certificate' })),
    check_id: Type.String({ description: 'Background check ID' }),
    company_summary: Type.Optional(CompanySummarySchema),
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
      { description: 'ID Document country' },
    ),
    creation_date: Type.String({
      format: 'date-time',
      description: 'Background check creation date',
    }),
    date_of_birth: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Person birthdate. Shown only if provided during check creation. YYYY-MM-DD format',
      }),
    ),
    diplomatic_id: Type.Optional(Type.String({ description: 'Person diplomatic id' })),
    driver_license: Type.Optional(Type.String({ description: "Person driver's license" })),
    first_name: Type.Optional(
      Type.String({
        description: 'Person or entity first name. Shown only if provided during check creation',
      }),
    ),
    foreign_id: Type.Optional(Type.String({ description: 'Person foreign identification' })),
    homonym_probability: Type.Optional(
      Type.Number({
        description:
          '[Experimental] Analyzes the probability that the results by name are attributed to a homonym. Number between 0 and 1 where 1 is the the greatest probability',
      }),
    ),
    homonym_score: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 1,
        description:
          'Background check score including results by name only. This might contain homonym information',
      }),
    ),
    homonym_scores: Type.Optional(
      Type.Array(ScoreSchema, {
        description:
          'Background check scores by name for each profile group. [Deprecated for API key V1]',
      }),
    ),
    id_score: Type.Number({
      description:
        'Background check score regarding results by ID number only. It is a number between 0 and 1 where 1 is the best score. This result is a weighted average of the id_scores listed under scores.',
    }),
    issue_date: Type.Optional(
      Type.String({ format: 'date-time', description: 'Issue date of the person ID' }),
    ),
    last_name: Type.Optional(
      Type.String({
        description: 'Person or entity last name. Shown only if provided during check creation',
      }),
    ),
    license_plate: Type.Optional(Type.String({ description: 'Vehicle license plate' })),
    national_id: Type.Optional(Type.String({ description: 'Person national identification' })),
    native_country: Type.Optional(
      Type.Union(
        [
          Type.Literal('ad'),
          Type.Literal('ae'),
          Type.Literal('af'),
          Type.Literal('ag'),
          Type.Literal('ai'),
          Type.Literal('al'),
          Type.Literal('am'),
          Type.Literal('an'),
          Type.Literal('ao'),
          Type.Literal('aq'),
          Type.Literal('ar'),
          Type.Literal('as'),
          Type.Literal('at'),
          Type.Literal('au'),
          Type.Literal('aw'),
          Type.Literal('ax'),
          Type.Literal('az'),
          Type.Literal('ba'),
          Type.Literal('bb'),
          Type.Literal('bd'),
          Type.Literal('be'),
          Type.Literal('bf'),
          Type.Literal('bg'),
          Type.Literal('bh'),
          Type.Literal('bi'),
          Type.Literal('bj'),
          Type.Literal('bm'),
          Type.Literal('bn'),
          Type.Literal('bo'),
          Type.Literal('br'),
          Type.Literal('bs'),
          Type.Literal('bt'),
          Type.Literal('bv'),
          Type.Literal('bw'),
          Type.Literal('by'),
          Type.Literal('bz'),
          Type.Literal('ca'),
          Type.Literal('cc'),
          Type.Literal('cd'),
          Type.Literal('cf'),
          Type.Literal('cg'),
          Type.Literal('ch'),
          Type.Literal('ci'),
          Type.Literal('ck'),
          Type.Literal('cl'),
          Type.Literal('cm'),
          Type.Literal('cn'),
          Type.Literal('co'),
          Type.Literal('cr'),
          Type.Literal('cu'),
          Type.Literal('cv'),
          Type.Literal('cx'),
          Type.Literal('cy'),
          Type.Literal('cz'),
          Type.Literal('de'),
          Type.Literal('dj'),
          Type.Literal('dk'),
          Type.Literal('dm'),
          Type.Literal('do'),
          Type.Literal('dz'),
          Type.Literal('ea'),
          Type.Literal('ec'),
          Type.Literal('ee'),
          Type.Literal('eg'),
          Type.Literal('eh'),
          Type.Literal('er'),
          Type.Literal('es'),
          Type.Literal('et'),
          Type.Literal('fi'),
          Type.Literal('fj'),
          Type.Literal('fk'),
          Type.Literal('fm'),
          Type.Literal('fo'),
          Type.Literal('fr'),
          Type.Literal('ga'),
          Type.Literal('gb'),
          Type.Literal('gd'),
          Type.Literal('ge'),
          Type.Literal('gf'),
          Type.Literal('gg'),
          Type.Literal('gh'),
          Type.Literal('gi'),
          Type.Literal('gl'),
          Type.Literal('gm'),
          Type.Literal('gn'),
          Type.Literal('gp'),
          Type.Literal('gq'),
          Type.Literal('gr'),
          Type.Literal('gs'),
          Type.Literal('gt'),
          Type.Literal('gu'),
          Type.Literal('gw'),
          Type.Literal('gy'),
          Type.Literal('hk'),
          Type.Literal('hm'),
          Type.Literal('hn'),
          Type.Literal('hr'),
          Type.Literal('ht'),
          Type.Literal('hu'),
          Type.Literal('id'),
          Type.Literal('ie'),
          Type.Literal('il'),
          Type.Literal('im'),
          Type.Literal('in'),
          Type.Literal('io'),
          Type.Literal('iq'),
          Type.Literal('ir'),
          Type.Literal('is'),
          Type.Literal('it'),
          Type.Literal('je'),
          Type.Literal('jm'),
          Type.Literal('jo'),
          Type.Literal('jp'),
          Type.Literal('ke'),
          Type.Literal('kg'),
          Type.Literal('kh'),
          Type.Literal('ki'),
          Type.Literal('km'),
          Type.Literal('kn'),
          Type.Literal('kp'),
          Type.Literal('kr'),
          Type.Literal('kw'),
          Type.Literal('ky'),
          Type.Literal('kz'),
          Type.Literal('la'),
          Type.Literal('lb'),
          Type.Literal('lc'),
          Type.Literal('li'),
          Type.Literal('lk'),
          Type.Literal('lr'),
          Type.Literal('ls'),
          Type.Literal('lt'),
          Type.Literal('lu'),
          Type.Literal('lv'),
          Type.Literal('ly'),
          Type.Literal('ma'),
          Type.Literal('mc'),
          Type.Literal('md'),
          Type.Literal('me'),
          Type.Literal('mg'),
          Type.Literal('mh'),
          Type.Literal('mk'),
          Type.Literal('ml'),
          Type.Literal('mm'),
          Type.Literal('mn'),
          Type.Literal('mo'),
          Type.Literal('mp'),
          Type.Literal('mq'),
          Type.Literal('mr'),
          Type.Literal('ms'),
          Type.Literal('mt'),
          Type.Literal('mu'),
          Type.Literal('mv'),
          Type.Literal('mw'),
          Type.Literal('mx'),
          Type.Literal('my'),
          Type.Literal('mz'),
          Type.Literal('na'),
          Type.Literal('nc'),
          Type.Literal('ne'),
          Type.Literal('nf'),
          Type.Literal('ng'),
          Type.Literal('ni'),
          Type.Literal('nl'),
          Type.Literal('no'),
          Type.Literal('np'),
          Type.Literal('nr'),
          Type.Literal('nu'),
          Type.Literal('nz'),
          Type.Literal('om'),
          Type.Literal('pa'),
          Type.Literal('pe'),
          Type.Literal('pf'),
          Type.Literal('pg'),
          Type.Literal('ph'),
          Type.Literal('pk'),
          Type.Literal('pl'),
          Type.Literal('pm'),
          Type.Literal('pn'),
          Type.Literal('pr'),
          Type.Literal('ps'),
          Type.Literal('pt'),
          Type.Literal('pw'),
          Type.Literal('py'),
          Type.Literal('qa'),
          Type.Literal('re'),
          Type.Literal('ro'),
          Type.Literal('rs'),
          Type.Literal('ru'),
          Type.Literal('rw'),
          Type.Literal('sa'),
          Type.Literal('sb'),
          Type.Literal('sc'),
          Type.Literal('sd'),
          Type.Literal('se'),
          Type.Literal('sg'),
          Type.Literal('sh'),
          Type.Literal('si'),
          Type.Literal('sj'),
          Type.Literal('sk'),
          Type.Literal('sl'),
          Type.Literal('sm'),
          Type.Literal('sn'),
          Type.Literal('so'),
          Type.Literal('sr'),
          Type.Literal('st'),
          Type.Literal('sv'),
          Type.Literal('sy'),
          Type.Literal('sz'),
          Type.Literal('tc'),
          Type.Literal('td'),
          Type.Literal('tf'),
          Type.Literal('tg'),
          Type.Literal('th'),
          Type.Literal('tj'),
          Type.Literal('tk'),
          Type.Literal('tl'),
          Type.Literal('tm'),
          Type.Literal('tn'),
          Type.Literal('to'),
          Type.Literal('tr'),
          Type.Literal('tt'),
          Type.Literal('tv'),
          Type.Literal('tw'),
          Type.Literal('tz'),
          Type.Literal('ua'),
          Type.Literal('ug'),
          Type.Literal('um'),
          Type.Literal('us'),
          Type.Literal('uy'),
          Type.Literal('uz'),
          Type.Literal('va'),
          Type.Literal('vc'),
          Type.Literal('ve'),
          Type.Literal('vg'),
          Type.Literal('vi'),
          Type.Literal('vn'),
          Type.Literal('vu'),
          Type.Literal('wf'),
          Type.Literal('ws'),
          Type.Literal('ye'),
          Type.Literal('yt'),
          Type.Literal('za'),
          Type.Literal('zm'),
          Type.Literal('zw'),
        ],
        { description: 'Person origin country' },
      ),
    ),
    owner_document_id: Type.Optional(Type.String({ description: 'Vehicle owner identification' })),
    owner_document_type: Type.Optional(Type.String({ description: 'Vehicle owner document type' })),
    passport: Type.Optional(Type.String({ description: 'Person passport' })),
    payment_date: Type.Optional(Type.String({ description: 'Vehicle license payment date' })),
    pep: Type.Optional(
      Type.String({ description: 'Colombian PEP idenfitication for Venezuelans' }),
    ),
    phone_number: Type.Optional(
      Type.String({
        description:
          'Person phone number. Required by law in order to notify the person their background is being checked',
      }),
    ),
    professional_card: Type.Optional(
      Type.String({ description: 'Person professional card number' }),
    ),
    ptp: Type.Optional(Type.String({ description: 'Temporary residence permit of the person' })),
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
            'Region where the background is to be checked. By default, background checks in Brazil are performed in region where the person is from. Applies for some Brazil collectors only. Allowed values are: DF: Distrito Federal, AC: Acre, AL: Alagoas, AP: Amapá, AM: Amazonas, BA: Bahía, CE: Ceará, ES: Espírito Santo, GO: Goiás, MA: Maranhão, MT: Mato Grosso, MS: Mato Grosso do Sul, MG: Minas Gerais, PA: Pará, PB: Paraíba, PR: Paraná, PE: Pernambuco, PI: Piauí, RJ: Río de Janeiro, RN: Río Grande do Norte, RS: Río Grande do Sul, RO: Rondônia, RR: Roraima, SC: Santa Catarina, SP: São Paulo, SE: Sergipe, TO : Tocantins.\r\n',
        },
      ),
    ),
    report_id: Type.Optional(
      Type.String({ description: 'Report ID the background check is associated with' }),
    ),
    score: Type.Number({
      minimum: 0,
      maximum: 1,
      description: 'Background check score. Number between 0 and 1 where 1 is the best score',
    }),
    scores: Type.Optional(
      Type.Array(ScoreSchema, {
        description: 'Background check score of each profile group and dataset',
      }),
    ),
    status: Type.Union(
      [
        Type.Literal('not_started'),
        Type.Literal('in_progress'),
        Type.Literal('completed'),
        Type.Literal('error'),
        Type.Literal('delayed'),
      ],
      {
        description:
          'Result status of the background check. **Not_started** means the background check is still in queue, since there is a limit of background checks that can be processed simultaneously, **completed** means the check finished successfully, **error** means the check failed, **in_progress** means the check is currently being processed, **delayed** means the check is waiting for an additional requirement to be met, this can last up to 3 days. **Completed** and **error** are the two only final statuses',
      },
    ),
    statuses: Type.Array(StatusSchema, { description: 'Database status list' }),
    summary: SummarySchema,
    tax_id: Type.Optional(Type.String({ description: 'Person or company tax id' })),
    type: Type.Union([Type.Literal('company'), Type.Literal('person'), Type.Literal('vehicle')], {
      description: 'Background check type',
    }),
    update_date: Type.Optional(
      Type.String({ format: 'date-time', description: 'Background check update date' }),
    ),
    vehicle_id: Type.Optional(Type.String({ description: 'Vehicle identification' })),
    vehicle_summary: Type.Optional(VehicleSummarySchema),
    wrong_inputs: Type.Optional(
      Type.Array(WrongInputSchema, {
        description:
          'List of parameters entered during background check creation that do not match the information obtained',
      }),
    ),
  },
  {
    ref: 'Check',
    description: 'Represents a background check',
    examples: [
      {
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
          {
            data_set: 'vehicle_information',
            result: 'not_found',
            score: 0.09,
            severity: 'very_low',
          },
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
            database_name:
              'Servicio de Registro Civil e Identificación - Certificado de Nacimiento',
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
    ],
  },
)

export type Check = Static<typeof CheckSchema>

export const TableCellSchema = Type.Object(
  {
    label: Type.String({ description: 'Cell label' }),
    value: Type.String({ description: 'Cell value' }),
  },
  { ref: 'TableCell', description: 'Represents a table cell' },
)

export type TableCell = Static<typeof TableCellSchema>

export const TableRowSchema = Type.Object(
  { cells: Type.Array(TableCellSchema, { description: 'Row cells' }) },
  { ref: 'TableRow', description: 'A table row, containing one or more cells' },
)

export type TableRow = Static<typeof TableRowSchema>

export const TableSchema = Type.Object(
  {
    rows: Type.Array(TableRowSchema, { description: 'Table rows' }),
    title: Type.String({ description: 'Table title' }),
  },
  { ref: 'Table', description: 'Represents a table to lay out search results' },
)

export type Table = Static<typeof TableSchema>

export const CheckDetailsSchema = Type.Object(
  {
    check_id: Type.String({ description: 'Associated background check ID' }),
    data_set: Type.String({ description: 'Details dataset' }),
    database_name: Type.String({
      description:
        'Database name. Do not use this field to identify the database as its value may vary as the check is completed',
    }),
    group: Type.Union(
      [
        Type.Literal('profile'),
        Type.Literal('legal'),
        Type.Literal('affiliations'),
        Type.Literal('vehicle'),
        Type.Literal('global'),
        Type.Literal('media'),
        Type.Literal('unknown'),
      ],
      { description: 'table group type' },
    ),
    id: Type.String({ description: 'Detail ID' }),
    result: Type.Union(
      [
        Type.Literal('pending'),
        Type.Literal('found'),
        Type.Literal('not_found'),
        Type.Literal('error'),
      ],
      { description: 'Database result' },
    ),
    score: Type.Number({
      description: 'Partial detail score. Scores are aggregated later in the background check',
    }),
    tables: Type.Array(TableSchema, { description: 'Query detailed information' }),
  },
  {
    ref: 'CheckDetails',
    description: 'Represents background check details',
    examples: [
      '{\n    "details": [\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "",\n            "database_name": "Permiso Especial de Permanencia",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL01517c1c39ddc95c7aaa666f9169cd80",\n            "issued_at": "",\n            "result": "ignored",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.744534427Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "",\n            "database_name": "Reputational Score",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL04f41606f588357800040e3db341233f",\n            "issued_at": "",\n            "result": "ignored",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.714144016Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "international_background",\n            "database_name": "Fugitivos buscados por la DEA",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL070cb2b7c986717951396233242f6149",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.538430761Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "",\n            "database_name": "Policía: Sistema Registro Nacional de Medidas Correctivas",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL07516c1ce1e175a9a68b17eb7f97810d",\n            "issued_at": "",\n            "result": "ignored",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.724237843Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "",\n            "database_name": "Certificación del estado de Cédula de Extranjería",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL0847f6c3eaf8f37bbc33bcbca6ab8fe6",\n            "issued_at": "",\n            "result": "ignored",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.714552784Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "international_background",\n            "database_name": "Consolidated Screening Lists",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL0ac51d4fd9beba3dfe72da2e8ada9292",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.546955261Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "business_background",\n            "database_name": "Banco Interamericano de Desarrollo",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL0c554e290fd791243a6443ead757bc66",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.537528917Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "professional_background",\n            "database_name": "Certificados Digitales SENA",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL1a32fc0c11dc96c8af86e76d2e3a1b06",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person",\n            "severity": "unknown",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.794932848Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "personal_identity",\n            "database_name": "Policía Nacional de Colombia",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "DANIEL",\n            "found_last_name": "PERILLA OCAMPO",\n            "found_rfc": "",\n            "id": "DTL2506c29ee2f8afe3dfa1dae30fbddf52",\n            "issued_at": "",\n            "result": "found",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.81398584Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "professional_background",\n            "database_name": "Consulta antecedentes disciplinarios Colombia",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL2afe1d921806d2061ce13b84defa73fd",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.798192725Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "international_background",\n            "database_name": "World Bank Debarred Firms",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL2bc8aae0e1363d65956e4427555fcd31",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.541260667Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "international_background",\n            "database_name": "Federal Bureau Of Prisons",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL2c30c2f61b9ac3433dbff85e3a01d309",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.542345514Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "",\n            "database_name": "Registro Único de Afiliados",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL3e957dc203f7fe5f49469620da2ba796",\n            "issued_at": "",\n            "result": "ignored",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.715970317Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "personal_identity",\n            "database_name": "Lugar de votación",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL3f36182d388da0fa45bf004d75f2e1e5",\n            "issued_at": "",\n            "result": "found",\n            "route": "person",\n            "severity": "none",\n            "tables": [\n                {\n                    "title": "Información general",\n                    "rows": [\n                        {\n                            "cells": [\n                                {\n                                    "label": "NUIP",\n                                    "value": "1143861771"\n                                },\n                                {\n                                    "label": "DEPARTAMENTO",\n                                    "value": "BOGOTA D.C."\n                                },\n                                {\n                                    "label": "MUNICIPIO",\n                                    "value": "BOGOTA. D.C."\n                                },\n                                {\n                                    "label": "PUESTO",\n                                    "value": "HACIENDA SANTA BARBARA"\n                                },\n                                {\n                                    "label": "DIRECCIÓN",\n                                    "value": "CLL 114 CR 6 ENT. ZONA C-CRA 6 No 115-65 ENT. F"\n                                },\n                                {\n                                    "label": "MESA",\n                                    "value": "46"\n                                },\n                                {\n                                    "label": "FECHA INSCRIPCIÓN",\n                                    "value": "Oct 29 2017 12:00AM"\n                                }\n                            ]\n                        }\n                    ]\n                }\n            ],\n            "update_date": "2019-08-08T19:48:03.72155298Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "affiliations_and_insurances",\n            "database_name": "Fondo de Pensiones Públicas",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL583fefc7ff636631c7fb8a65731990e4",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person",\n            "severity": "unknown",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.711765389Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "alert_in_media",\n            "database_name": "Google",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL5bbf3f005f098fe9a78611e7ee1927ca",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.584036916Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "legal_background",\n            "database_name": "Procesos Judiciales",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL5ea28119815396422268ba6c47a2ac18",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.76521174Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "legal_background",\n            "database_name": "Sistema Electrónico de Contratación Pública Colombia",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL5f7fe3a476a9eb2ca5f03cd99db03495",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person",\n            "severity": "unknown",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.719849266Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "personal_identity",\n            "database_name": "Procuraduría",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "DANIEL",\n            "found_last_name": "PERILLA OCAMPO",\n            "found_rfc": "",\n            "id": "DTL657c426daaf23b25c5c0554412e46e0c",\n            "issued_at": "",\n            "result": "found",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.738352721Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "criminal_record",\n            "database_name": "Instituto Nacional Penitenciario y Carcelario",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL6cb0095baf857ed41988efbf00043c2a",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:19.963833191Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "legal_background",\n            "database_name": "Boletín de Deudores Morosos del Estado",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL7b8a285ffd13393fe1f52af8b175e563",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.720675312Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "criminal_record",\n            "database_name": "Policía Nacional de Colombia",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "DANIEL",\n            "found_last_name": "PERILLA OCAMPO",\n            "found_rfc": "",\n            "id": "DTL7c87b3fba1c3b12f4624d5818b84242c",\n            "issued_at": "",\n            "result": "found",\n            "route": "person",\n            "severity": "none",\n            "tables": [\n                {\n                    "title": "Reporte Policía",\n                    "rows": [\n                        {\n                            "cells": [\n                                {\n                                    "label": "Nombre Completo",\n                                    "value": "PERILLA OCAMPO DANIEL"\n                                },\n                                {\n                                    "label": "Resultado",\n                                    "value": "NO TIENE ASUNTOS PENDIENTES CON LAS AUTORIDADES JUDICIALES"\n                                }\n                            ]\n                        }\n                    ]\n                }\n            ],\n            "update_date": "2019-08-08T19:48:03.813979628Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "international_background",\n            "database_name": "Oficina de control de activos extranjeros",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL8045640030144c2fc8881325827cb4ec",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.790974816Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "international_background",\n            "database_name": "United Nations Security Council Consolidate List",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL8b68831f398a6cea0161c1933ae63637",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.541204049Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "international_background",\n            "database_name": "Offshore Leaks Database - Officers",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL8d5eb2af69dd2f18929d05080e519d91",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.556381167Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "affiliations_and_insurances",\n            "database_name": "Afiliados del régimen contributivo y subsidiado",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "DANIEL",\n            "found_last_name": "PERILLA OCAMPO",\n            "found_rfc": "",\n            "id": "DTL8f2dadba8e04240cfda6cbb93b4c21b8",\n            "issued_at": "",\n            "result": "found",\n            "route": "person",\n            "severity": "none",\n            "tables": [\n                {\n                    "title": "Información general",\n                    "rows": [\n                        {\n                            "cells": [\n                                {\n                                    "label": "Tipo de Identificación",\n                                    "value": "CC"\n                                },\n                                {\n                                    "label": "Número de Identificación",\n                                    "value": "1143861771"\n                                },\n                                {\n                                    "label": "Nombres",\n                                    "value": "DANIEL"\n                                },\n                                {\n                                    "label": "Apellidos",\n                                    "value": "PERILLA OCAMPO"\n                                },\n                                {\n                                    "label": "Departamento",\n                                    "value": "BOGOTA D.C."\n                                },\n                                {\n                                    "label": "Municipio",\n                                    "value": "BOGOTA D.C."\n                                }\n                            ]\n                        }\n                    ]\n                },\n                {\n                    "title": "Información afiliación",\n                    "rows": [\n                        {\n                            "cells": [\n                                {\n                                    "label": "Estado",\n                                    "value": "RETIRADO"\n                                },\n                                {\n                                    "label": "Entidad",\n                                    "value": "COMPENSAR E.P.S."\n                                },\n                                {\n                                    "label": "Régimen",\n                                    "value": "CONTRIBUTIVO"\n                                },\n                                {\n                                    "label": "Fecha afiliación efectiva",\n                                    "value": "01/10/2016"\n                                },\n                                {\n                                    "label": "Fecha finalización afiliación",\n                                    "value": "30/04/2018"\n                                },\n                                {\n                                    "label": "Tipo de afiliado",\n                                    "value": "COTIZANTE"\n                                }\n                            ]\n                        }\n                    ]\n                }\n            ],\n            "update_date": "2019-08-08T19:48:03.738153169Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "criminal_record",\n            "database_name": "Sistema Penal Oral Acusatorio Colombiano - Sentencias crímenes contra sindicalistas",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL91324cc91090e4398021e6e025566707",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.5420584Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "international_background",\n            "database_name": "Offshore Leaks Database - Intermediares",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTLa16d8446a8227752aa2ae58b3fc43e5f",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.602335361Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "legal_background",\n            "database_name": "Procesos Judiciales",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTLbdc2f8b9cbbc8fd087c6b6673538219f",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.591445055Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "international_background",\n            "database_name": "Reportados en el sistema financiero de la unión europea",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTLc5fa9dab4b5c374cc2f8bbf9c733c64a",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.538825052Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "criminal_record",\n            "database_name": "Juzgados De Ejecución De Penas Y Medidas De Seguridad",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTLc7071b89f577331c89c0f5104ca43a47",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.813472509Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "legal_background",\n            "database_name": "Sistema Penal Oral Acusatorio Colombiano - Notificación a deudores",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTLc72a9aa99663ab7df2f4f331ad29c964",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.719786828Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "affiliations_and_insurances",\n            "database_name": "Sistema de Selección de Beneficiarios Para Programas Sociales -SISBEN",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTLcbf55abed9129c60243ac47c52ed7767",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person",\n            "severity": "unknown",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.785395167Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "international_background",\n            "database_name": "FBI",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTLd06d79f4d07ef759b43ab15fa9faeda7",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.600501951Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "criminal_record",\n            "database_name": "Procuraduría",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "DANIEL",\n            "found_last_name": "PERILLA OCAMPO",\n            "found_rfc": "",\n            "id": "DTLdf21036f47303e6af8c7f3c91d8e02b5",\n            "issued_at": "",\n            "result": "found",\n            "route": "person",\n            "severity": "none",\n            "tables": [\n                {\n                    "title": "Información general",\n                    "rows": [\n                        {\n                            "cells": [\n                                {\n                                    "label": "Nombre Completo",\n                                    "value": "DANIEL PERILLA OCAMPO"\n                                },\n                                {\n                                    "label": "Descripción",\n                                    "value": "EL CIUDADANO NO PRESENTA ANTECEDENTES"\n                                },\n                                {\n                                    "label": "Resumen",\n                                    "value": ""\n                                }\n                            ]\n                        }\n                    ]\n                }\n            ],\n            "update_date": "2019-08-08T19:48:04.807292878Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "personal_identity",\n            "database_name": "Situación Militar",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "DANIEL",\n            "found_last_name": "PERILLA OCAMPO",\n            "found_rfc": "",\n            "id": "DTLecf4b2fb7632ed4909cd2fa1e3bc8a11",\n            "issued_at": "",\n            "result": "found",\n            "route": "person",\n            "severity": "none",\n            "tables": [\n                {\n                    "title": "Información general",\n                    "rows": [\n                        {\n                            "cells": [\n                                {\n                                    "label": "Nombre",\n                                    "value": "DANIEL PERILLA OCAMPO"\n                                },\n                                {\n                                    "label": "Estado",\n                                    "value": "Citado - Junta para Remisos"\n                                },\n                                {\n                                    "label": "Lugar",\n                                    "value": ""\n                                },\n                                {\n                                    "label": "Dirección",\n                                    "value": ""\n                                },\n                                {\n                                    "label": "Fecha",\n                                    "value": "04/12/2017 6:00 a. m."\n                                },\n                                {\n                                    "label": "Sexo",\n                                    "value": "hombre"\n                                }\n                            ]\n                        }\n                    ]\n                }\n            ],\n            "update_date": "2019-08-08T19:48:03.773359876Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "international_background",\n            "database_name": "Lista de los buscados por Interpol",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTLf22fde71f18770029c48622e28537ad4",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.555362779Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "professional_background",\n            "database_name": "Sistema de Información y Gestión del Empleo Público",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTLf307b6a1cf42013077ceff4db01a99a5",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.524434594Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "international_background",\n            "database_name": "Lista de los mas buscados de la Union Europea",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTLf4331692ddc3f4ab6447461dd73093e8",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.541203842Z"\n        }\n    ],\n    "self": "/v1/checks/CHKb6e4db0cf044d5849a46ffe8a53c4ebe/details",\n    "next": ""\n}',
    ],
  },
)

export type CheckDetails = Static<typeof CheckDetailsSchema>

export const CheckDetailsOutputSchema = Type.Object(
  {
    details: Type.Array(CheckDetailsSchema, { description: 'Detail list' }),
    next: Type.Optional(Type.String({ description: 'Next page path' })),
    self: Type.String({ description: 'Current page path' }),
  },
  { ref: 'CheckDetailsOutput', description: 'Represents a list of background check details' },
)

export type CheckDetailsOutput = Static<typeof CheckDetailsOutputSchema>

export const CheckOutputSchema = Type.Object(
  {
    check: CheckSchema,
    details: Type.String({ description: 'Detail path' }),
    self: Type.String({ description: 'Background check URL' }),
  },
  {
    ref: 'CheckOutput',
    description: 'Represents the result of a background check search',
    examples: [
      {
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
          {
            data_set: 'vehicle_information',
            result: 'not_found',
            score: 0.09,
            severity: 'very_low',
          },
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
            database_name:
              'Servicio de Registro Civil e Identificación - Certificado de Nacimiento',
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
    ],
  },
)

export type CheckOutput = Static<typeof CheckOutputSchema>

export const ChecksOutputSchema = Type.Object(
  {
    checks: Type.Array(CheckSchema, { description: 'Background check list in the page' }),
    next: Type.Optional(Type.String({ description: 'Next page path' })),
    self: Type.String({ description: 'Current page path' }),
  },
  { ref: 'ChecksOutput', description: 'Represents the results of a background check search' },
)

export type ChecksOutput = Static<typeof ChecksOutputSchema>

export const CommentSchema = Type.Object(
  {
    check_id: Type.String({ description: 'Background check ID' }),
    content: Type.String({ description: 'Comment content' }),
    creation_date: Type.String({ description: 'Comment creation date' }),
    id: Type.String({ description: 'Comment ID' }),
    parent_id: Type.Optional(Type.String({ description: 'Comment parent ID' })),
    update_date: Type.String({ description: 'Comment update date' }),
    username: Type.String({ description: 'Comment creator username' }),
  },
  { ref: 'Comment' },
)

export type Comment = Static<typeof CommentSchema>

export const CommentOutputSchema = Type.Object(
  { comment: CommentSchema, self: Type.String({ description: 'Current comment path' }) },
  { ref: 'CommentOutput', description: 'Represents a comment search result' },
)

export type CommentOutput = Static<typeof CommentOutputSchema>

export const CommentsOutputSchema = Type.Object(
  {
    comments: Type.Array(CommentSchema, { description: 'Comment list' }),
    next: Type.String({ description: 'Next page path' }),
    previous: Type.String({ description: 'Previous page path' }),
  },
  { ref: 'CommentsOutput', description: 'Represents comment search results' },
)

export type CommentsOutput = Static<typeof CommentsOutputSchema>

export const ScoreConfigSchema = Type.Object(
  {
    data_set: Type.String({ description: 'Background check dataset' }),
    weight: Type.String({ description: 'Dataset weight for score calculation' }),
  },
  {
    ref: 'ScoreConfig',
    description: 'Represents a set of configurations to determine the background check score',
  },
)

export type ScoreConfig = Static<typeof ScoreConfigSchema>

export const ConfigSchema = Type.Object(
  {
    client_id: Type.String({ description: 'Client ID' }),
    config_id: Type.String({ description: 'Configuration ID' }),
    score_config: ScoreConfigSchema,
  },
  { ref: 'Config' },
)

export type Config = Static<typeof ConfigSchema>

export const ContinuousCheckEntrySchema = Type.Object(
  {
    changes: Type.Optional(
      Type.Array(ChangeSchema, { description: 'Change list of background check scores' }),
    ),
    check_id: Type.Optional(Type.String({ description: 'Check ID' })),
    continuous_check_id: Type.Optional(Type.String({ description: 'Continuous check ID' })),
    creation_date: Type.Optional(
      Type.String({
        format: 'date',
        description: 'Continuous check creation date in RFC3339 format\r\n',
      }),
    ),
    previous_check_id: Type.Optional(Type.String({ description: 'Previous check ID' })),
  },
  {
    ref: 'ContinuousCheckEntry',
    description: 'Represents to changelog entry of a continuous check',
  },
)

export type ContinuousCheckEntry = Static<typeof ContinuousCheckEntrySchema>

export const ContinuousCheckSchema = Type.Object(
  {
    ContinuousCheckID: Type.Optional(
      Type.String({ description: 'Continuous check ID [partition key and sort key]' }),
    ),
    ContinuousCheckStatus: Type.Union(
      [Type.Literal('new'), Type.Literal('up'), Type.Literal('down'), Type.Literal('same')],
      {
        description:
          'Shows whether the background check score rose, fell, stood the same or was just created',
      },
    ),
    CreationDate: Type.Optional(
      Type.String({
        format: 'date',
        description: 'Continuous check creation date in RFC3339 format',
      }),
    ),
    Enabled: Type.Optional(
      Type.Boolean({ description: 'Indicates whether continuous check is enabled' }),
    ),
    Frequency: Type.String({
      description:
        'Time between background checks. It can be daily, weekly, monthly, yearly or have a custom frequency written as a number accompanied by d: day, w: week, m: month, y: year for instance: 3d: every three days, 2w: every two weeks',
    }),
    History: Type.Optional(ContinuousCheckEntrySchema),
    LastCheckID: Type.String({ description: 'Last check ID' }),
    NextRunDate: Type.Optional(
      Type.String({
        format: 'date',
        description: 'Next background check date, in RFC3339 format (without time)',
      }),
    ),
    OriginalCheck: Type.Optional(CheckSchema),
    UpdateDate: Type.Optional(
      Type.String({
        format: 'date',
        description: 'Continuous check update date in RFC3339 format',
      }),
    ),
  },
  {
    ref: 'ContinuousCheck',
    description:
      'Continuous check allows for background checks to be performed on the same people or vehicles periodically and notifies if new information is found. Allowing companies to keep an eye on their workforce or vehicle fleet for any recent wrongdoing they might be involved in.',
  },
)

export type ContinuousCheck = Static<typeof ContinuousCheckSchema>

export const CreateAPIKeyInputSchema = Type.Object(
  {
    days_exp: Type.Integer({
      description: 'Time in days the API key will be valid for. 365 by default',
    }),
    key_name: Type.String({ description: 'API key name' }),
    tenant: Type.String({ description: 'API key owner name' }),
    version: Type.String({ description: 'API key version. 0 by default' }),
  },
  { ref: 'CreateAPIKeyInput', description: 'Represents information required to create an API key' },
)

export type CreateAPIKeyInput = Static<typeof CreateAPIKeyInputSchema>

export const CreateBehaviorInputSchema = Type.Object(
  {
    birth_date: Type.String({ format: 'date-time', description: 'Birth date of reported person' }),
    country: Type.Union(
      [
        Type.Literal('co'),
        Type.Literal('ve'),
        Type.Literal('cl'),
        Type.Literal('mx'),
        Type.Literal('pe'),
        Type.Literal('do'),
        Type.Literal('sv'),
        Type.Literal('gt'),
        Type.Literal('bo'),
        Type.Literal('cr'),
        Type.Literal('ec'),
        Type.Literal('pa'),
        Type.Literal('br'),
      ],
      { description: 'Document country' },
    ),
    document_id: Type.String({ description: 'Person document ID' }),
    document_type: Type.Union(
      [
        Type.Literal('national-id'),
        Type.Literal('passport'),
        Type.Literal('foreign-id'),
        Type.Literal('nit'),
        Type.Literal('diplomatic-id'),
        Type.Literal('civil-registration'),
        Type.Literal('identity-card'),
        Type.Literal('foreigner-card'),
        Type.Literal('professional-card'),
        Type.Literal('military-card'),
        Type.Literal('pep'),
        Type.Literal('nis'),
        Type.Literal('dni'),
        Type.Literal('rui'),
        Type.Literal('license-plate'),
        Type.Literal('query'),
        Type.Literal('name'),
        Type.Literal('rut'),
        Type.Literal('nuip'),
        Type.Literal('foreign-societies'),
        Type.Literal('escrow'),
        Type.Literal('individual-registration'),
        Type.Literal('general-registration'),
        Type.Literal('curp'),
        Type.Literal('dui'),
        Type.Literal('driver-license'),
        Type.Literal('ruc'),
      ],
      { description: 'Document type associated with the background check' },
    ),
    email: Type.String({ description: 'Reported person e-mail' }),
    feedback_date: Type.String({ format: 'date-time', description: 'Behavior report date' }),
    first_name: Type.String({ description: 'Person first name' }),
    last_name: Type.String({ description: 'Person last name' }),
    phone_number: Type.Optional(
      Type.String({ description: 'Phone number of the reported person' }),
    ),
    reason: Type.Union(
      [
        Type.Literal('rape'),
        Type.Literal('drug-dealer'),
        Type.Literal('sexual-harassment'),
        Type.Literal('theft'),
        Type.Literal('fights'),
        Type.Literal('aggressive-behaviour'),
        Type.Literal('identity-fraud'),
        Type.Literal('drunk'),
        Type.Literal('drug-possession'),
        Type.Literal('absences'),
        Type.Literal('tardiness'),
        Type.Literal('confidentiality-breach'),
        Type.Literal('good-reputation'),
      ],
      { description: 'Report reason' },
    ),
  },
  {
    ref: 'CreateBehaviorInput',
    description: 'Represents paramaters required to give behavior feedback',
  },
)

export type CreateBehaviorInput = Static<typeof CreateBehaviorInputSchema>

export const CreateCheckInputSchema = Type.Object(
  {
    birth_certificate: Type.Optional(Type.String({ description: 'Person birth certificate' })),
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
      Type.Boolean({
        description:
          'Forces a new background check creation when true. Reuses recently created background checks otherwise',
      }),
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
    pep: Type.Optional(Type.String({ description: 'ID for Venezuelans working in Colombia' })),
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
      Type.Boolean({
        description:
          'Indicates whether the person subject to the validation authorized the validation. Must be true in order to proceed [Required for API key V1 or later]',
      }),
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
    ref: 'CreateCheckInput',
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
)

export type CreateCheckInput = Static<typeof CreateCheckInputSchema>

export const CreateCommentInputSchema = Type.Object(
  { content: Type.Optional(Type.Any({ description: 'Comment content' })) },
  { ref: 'CreateCommentInput', description: 'Represents paramaters required to create a comment' },
)

export type CreateCommentInput = Static<typeof CreateCommentInputSchema>

export const CreateConfigInputSchema = Type.Object(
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
      Type.Number({
        description: 'Affiliation and insurance weight for score calculation. From 0 to 1',
      }),
    ),
    dataset_alert_in_media: Type.Optional(
      Type.Number({ description: 'Alert in media weight for score calculation. From 0 to 1' }),
    ),
    dataset_business_background: Type.Optional(
      Type.Number({ description: 'Business background weight for score calculation. From 0 to 1' }),
    ),
    dataset_criminal_record: Type.Optional(
      Type.Number({ description: 'Criminal record weight for score calculation. From 0 to 1' }),
    ),
    dataset_driving_licenses: Type.Optional(
      Type.Number({ description: 'Driving license weight for score calculation. From 0 to 1' }),
    ),
    dataset_international_background: Type.Optional(
      Type.Number({
        description: 'International background weight for score calculation. From 0 to 1',
      }),
    ),
    dataset_legal_background: Type.Optional(
      Type.Number({ description: 'Legal background weight for score calculation. From 0 to 1' }),
    ),
    dataset_personal_identity: Type.Optional(
      Type.Number({ description: 'Personal identity weight for score calculation. From 0 to 1' }),
    ),
    dataset_professional_background: Type.Optional(
      Type.Number({
        description: 'Professional background weight for score calculation. From 0 to 1',
      }),
    ),
    dataset_taxes_and_finances: Type.Optional(
      Type.Number({
        description: 'Taxes and financial background weight for score calculation. From 0 to 1',
      }),
    ),
    dataset_traffic_fines: Type.Optional(
      Type.Number({ description: 'Traffic fines weight for score calculation. From 0 to 1' }),
    ),
    dataset_vehicle_information: Type.Optional(
      Type.Number({ description: 'Vehicle information weight for score calculation. From 0 to 1' }),
    ),
    dataset_vehicle_permits: Type.Optional(
      Type.Number({
        description: 'Vehicle certificate background weight for score calculation. From 0 to 1',
      }),
    ),
    type: Type.String({
      description: 'Score configuration name. It cannot be person, vehicle, or company',
    }),
  },
  {
    ref: 'CreateConfigInput',
    description: 'Represents paramaters required to create a score configuration',
  },
)

export type CreateConfigInput = Static<typeof CreateConfigInputSchema>

export const CreateContinuousCheckInputSchema = Type.Object(
  {
    check_id: Type.Optional(
      Type.String({ description: 'Background checks to be processed recurrently' }),
    ),
    frequency: Type.Optional(
      Type.String({
        description:
          'Time between background checks. It can be daily, weekly, monthly, yearly or have a custom frequency written as a number accompanied by d: day, w: week, m: month, y: year for instance: 3d: every three days, 2w: every two weeks',
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'Indicates whether the background checks must be processed recurrently (enabled | disabled)',
      }),
    ),
  },
  { ref: 'CreateContinuousCheckInput', description: ' Represents to CreateContinuousCheckInput' },
)

export type CreateContinuousCheckInput = Static<typeof CreateContinuousCheckInputSchema>

export const CreateHookInputSchema = Type.Object(
  {
    actions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Actions you want to be notified. Possible inputs are created, started, and finished or any combination of those three',
      }),
    ),
    event_type: Type.Union(
      [Type.Literal('all'), Type.Literal('check'), Type.Literal('continuous_check')],
      { description: 'The entity events the client wants to subscribe' },
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'indicates whether the hook is active or not. enabled by default',
      }),
    ),
    subscriber_address: Type.Optional(
      Type.String({
        description:
          'Email address where the notification is to be sent. Required if subscriber_type was set to email',
      }),
    ),
    subscriber_language: Type.Optional(
      Type.Union(
        [
          Type.Literal('af'),
          Type.Literal('ar'),
          Type.Literal('ca'),
          Type.Literal('cs'),
          Type.Literal('da'),
          Type.Literal('de'),
          Type.Literal('el'),
          Type.Literal('en'),
          Type.Literal('es'),
          Type.Literal('fi'),
          Type.Literal('fr'),
          Type.Literal('he'),
          Type.Literal('hi'),
          Type.Literal('hr'),
          Type.Literal('hu'),
          Type.Literal('id'),
          Type.Literal('it'),
          Type.Literal('ja'),
          Type.Literal('ko'),
          Type.Literal('ms'),
          Type.Literal('nb'),
          Type.Literal('nl'),
          Type.Literal('pl'),
          Type.Literal('pt'),
          Type.Literal('pr-BR'),
          Type.Literal('ro'),
          Type.Literal('ru'),
          Type.Literal('sv'),
          Type.Literal('th'),
          Type.Literal('tl'),
          Type.Literal('tr'),
          Type.Literal('vi'),
          Type.Literal('zh'),
          Type.Literal('zh-CN'),
          Type.Literal('zh-HK'),
        ],
        { description: 'Language for the notification to be sent' },
      ),
    ),
    subscriber_name: Type.Optional(
      Type.String({ description: 'Name of the person to be notified' }),
    ),
    subscriber_type: Type.Union([Type.Literal('web'), Type.Literal('email')], {
      description: 'A platform with an endpoint ready to process the information',
    }),
    subscriber_url: Type.Optional(
      Type.String({
        description:
          'URL where the notification is to be sent. Required only if subscriber_type is set to web',
      }),
    ),
  },
  { ref: 'CreateHookInput', description: 'Creates a hook related to previous created check.' },
)

export type CreateHookInput = Static<typeof CreateHookInputSchema>

export const CreateReportInputSchema = Type.Object(
  { name: Type.String({ description: 'Report name' }) },
  { ref: 'CreateReportInput', description: 'Represents paramaters required to create a report' },
)

export type CreateReportInput = Static<typeof CreateReportInputSchema>

export const CreateRuleInputSchema = Type.Object(
  {
    label: Type.String({ description: 'Used on the scores that fulfil this rule' }),
    level: Type.Union(
      [
        Type.Literal('danger'),
        Type.Literal('warning'),
        Type.Literal('success'),
        Type.Literal('info'),
      ],
      { description: 'Rule nature' },
    ),
    operation: Type.Union(
      [
        Type.Literal('=='),
        Type.Literal('>='),
        Type.Literal('>'),
        Type.Literal('<'),
        Type.Literal('<='),
      ],
      { description: 'Comparison between the rule and score values' },
    ),
    value: Type.Number({ description: 'Rule value' }),
  },
  { ref: 'CreateRuleInput', description: 'Represents paramaters required to create a rule' },
)

export type CreateRuleInput = Static<typeof CreateRuleInputSchema>

export const CreateUserInputSchema = Type.Object(
  {
    country: Type.String({ description: 'User country' }),
    email: Type.String({ description: 'User account email' }),
    phone_number: Type.String({ description: 'User phone number (including country code)' }),
    tenant: Type.String({ description: 'Account name' }),
  },
  {
    ref: 'CreateUserInput',
    description: 'Represents the inputs required to create a user for an API-key version',
  },
)

export type CreateUserInput = Static<typeof CreateUserInputSchema>

export const DatabaseSchema = Type.Object(
  {
    data_sets: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of data sets fed by the database. It can contain ``affiliations_and_insurances``, ``alert_in:media``, ``business_background``, ``criminal_record``, ``driving_licenses``, ``international_background``, ``legal_background``, ``personal_identity``, ``permiso_de_circulación_covid-19``, ``professional_background``, ``traffic_fines``, ``vehicle_information``, ``vehicle_permits``, ``behaviour_and_reputation``, or ``taxes_and_finances``',
      }),
    ),
    database_id: Type.Optional(Type.String({ description: 'Database identifier' })),
    database_name: Type.Optional(
      Type.String({
        description:
          'Database name. Do not use this field to identify the database as it might change, use database_id instead',
      }),
    ),
    hourly_status: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'An hourly list of the database statuses. The ``operational`` status means the database executions were at least 90% successful, ``degraded_performance`` means the database executions were from 50 to 90% successful, ``partial_outage`` means the database executions were from 10 to 50% sucessful, ``major_outage`` means the database executions were under 10% successful. ``under_maintenance`` means the database is temporarily out of service for maintenance, ``deprecated`` means the database is permanently out of service, ``undetermined`` means there was no enough data to assess the database status',
      }),
    ),
  },
  { ref: 'Database', description: 'Represents a database as well as an hourly status' },
)

export type Database = Static<typeof DatabaseSchema>

export const DeleteAPIKeyInputSchema = Type.Object(
  { key_name: Type.String({ description: 'Key name' }) },
  { ref: 'DeleteAPIKeyInput', description: 'Represents the input required to delete an API Key' },
)

export type DeleteAPIKeyInput = Static<typeof DeleteAPIKeyInputSchema>

export const DeleteConfigInputSchema = Type.Object(
  {},
  {
    ref: 'DeleteConfigInput',
    description: 'Represents the inputs required to delete a Custom Type',
  },
)

export type DeleteConfigInput = Static<typeof DeleteConfigInputSchema>

export const DeleteUserInputSchema = Type.Object(
  { email: Type.String({ description: 'email of the API key user' }) },
  {
    ref: 'DeleteUserInput',
    description: 'Repersents the input required to delete an API key user',
  },
)

export type DeleteUserInput = Static<typeof DeleteUserInputSchema>

export const ErrorSchema = Type.Object(
  {
    code: Type.String({ description: 'Error code' }),
    message: Type.String({ description: 'Message describing the error' }),
  },
  {
    ref: 'Error',
    description:
      'The error type is returned when an error occurred in the platform.\n\nError codes include:\n\n- 10404: resource was not found',
  },
)

export type Error = Static<typeof ErrorSchema>

export const GetContiuousCheckHistoryOutputSchema = Type.Object(
  {
    history: Type.Array(ChangeSchema, { description: 'List of background check changelogs' }),
    next: Type.Optional(Type.String({ description: 'Next page URL' })),
    self: Type.Optional(Type.String({ description: 'Current page URL' })),
  },
  { ref: 'GetContiuousCheckHistoryOutput', description: 'GetContiuousCheckHistoryOutput' },
)

export type GetContiuousCheckHistoryOutput = Static<typeof GetContiuousCheckHistoryOutputSchema>

export const GetHealthDashboardInputSchema = Type.Object(
  {
    country: Type.String({
      description: 'Database country in ISO 3166 code. Must be in all caps.',
    }),
    unixTimestampSeconds: Type.String({
      description: 'Unix timestamp. Send the current time to know the status',
    }),
    unixtimezoneOffsetSeconds: Type.String({
      description:
        'Offset between the local time and the UTC time in seconds. (e.g., Colombia is located at UTC -18000 seconds)',
    }),
  },
  {
    ref: 'GetHealthDashboardInput',
    description: 'Represents the input required for health dashboard searches',
  },
)

export type GetHealthDashboardInput = Static<typeof GetHealthDashboardInputSchema>

export const HookSchema = Type.Object(
  {
    actions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Actions you want to be notified. Possible inputs are created, started, and finished or any combination of those three',
      }),
    ),
    event_type: Type.Optional(
      Type.Union([Type.Literal('all'), Type.Literal('check')], {
        description:
          'Entity events you want to be notified. If all is selected, there is no need to enter actions',
      }),
    ),
    signing_key: Type.Optional(
      Type.String({
        description:
          'Secret random hexadecimal key used to sign the event and confirm its legitimacy. Signing keys are used to decode the JWT you get as payload from events',
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'indicates whether the hook is active or not. enabled by default',
      }),
    ),
    subscriber_type: Type.Optional(
      Type.String({
        description:
          'Platform with an endpoint ready to process the information. Only web is supported currently',
      }),
    ),
    subscriber_url: Type.Optional(
      Type.String({
        description:
          'Link where notification requests will be sent, required when subscriber_type is web',
      }),
    ),
  },
  { ref: 'Hook', description: 'Represents a hook configuration' },
)

export type Hook = Static<typeof HookSchema>

export const HookOutputSchema = Type.Object(
  {
    hooks: Type.Optional(Type.Array(HookSchema, { description: 'List of hooks in current page.' })),
    next: Type.Optional(Type.String({ description: 'Next page URL' })),
    self: Type.Optional(Type.String({ description: 'Current page URL' })),
    signing_key: Type.Optional(
      Type.String({
        description:
          'HMAC key needed to decode the JWTs you will receive. All events are sent in JWT format, this key is needed in order to ensure that only authorized users can decode the information.',
      }),
    ),
  },
  { ref: 'HookOutput', description: 'Represents the output of lists hooks request.' },
)

export type HookOutput = Static<typeof HookOutputSchema>

export const ListContinuousChecksOutputSchema = Type.Object(
  {
    continuous_checks: Type.Optional(
      Type.Array(CheckSchema, {
        description: 'List of continuous checks in current page\r\n\r\nDefault: all',
      }),
    ),
    next: Type.Optional(Type.String({ description: 'Next page URL' })),
    self: Type.Optional(Type.String({ description: 'Current page URL' })),
  },
  { ref: 'ListContinuousChecksOutput', description: 'Represents to ListContinuousChecksOutput' },
)

export type ListContinuousChecksOutput = Static<typeof ListContinuousChecksOutputSchema>

export const ReportSchema = Type.Object(
  {
    created_by: Type.Optional(
      Type.String({ description: 'name of the user who created the report' }),
    ),
    created_checks_count: Type.Optional(
      Type.Integer({
        description: 'Amount of created checks. Returned only when a file is uploaded',
      }),
    ),
    creation_date: Type.String({ format: 'date-time', description: 'Report creation date' }),
    has_data: Type.Optional(
      Type.Boolean({ description: 'Indicates whether the report has an associated file' }),
    ),
    id: Type.String({ description: 'Report ID' }),
    invalid_checks_count: Type.Optional(
      Type.Integer({
        description:
          'number of invalid rows in the uploaded file. Returned only when a file is uploaded',
      }),
    ),
    name: Type.String({ description: 'Report name' }),
    size: Type.Optional(
      Type.Integer({
        description: 'Uploaded file row count. Returned only when a file is uploaded',
      }),
    ),
    update_date: Type.String({
      format: 'date-time',
      description: 'Latest modification date of the report',
    }),
  },
  { ref: 'Report', description: 'Represents reports' },
)

export type Report = Static<typeof ReportSchema>

export const ReportOutputSchema = Type.Object(
  {
    checks: Type.String({ description: 'Path to background check list' }),
    report: ReportSchema,
    self: Type.Optional(Type.String({ description: 'Path to this resource' })),
  },
  { ref: 'ReportOutput', description: 'Reprents the report creation result' },
)

export type ReportOutput = Static<typeof ReportOutputSchema>

export const ReportsOutputSchema = Type.Object(
  {
    next: Type.Optional(Type.String({ description: 'Next page path' })),
    reports: Type.Array(ReportSchema, { description: 'Report list' }),
    self: Type.String({ description: 'Current page path' }),
  },
  { ref: 'ReportsOutput', description: 'Represents the result of report searches' },
)

export type ReportsOutput = Static<typeof ReportsOutputSchema>

export const RuleSchema = Type.Object(
  {
    level: Type.Union(
      [
        Type.Literal('danger'),
        Type.Literal('warning'),
        Type.Literal('success'),
        Type.Literal('info'),
      ],
      { description: 'Rule nature' },
    ),
    operation: Type.Union(
      [
        Type.Literal('=='),
        Type.Literal('>='),
        Type.Literal('>'),
        Type.Literal('<'),
        Type.Literal('<='),
      ],
      { description: 'Comparison between the rule and score values' },
    ),
    outcome_label: Type.Optional(
      Type.String({ description: 'Used on the scores that fulfil this rule' }),
    ),
    value: Type.Number({ description: 'Rule value' }),
  },
  { ref: 'Rule', description: 'Represents a rule' },
)

export type Rule = Static<typeof RuleSchema>

export const RuleOutputSchema = Type.Object(
  { rule: RuleSchema, self: Type.String({ description: 'Path to this rule' }) },
  { ref: 'RuleOutput', description: 'Represents the result of a rule search' },
)

export type RuleOutput = Static<typeof RuleOutputSchema>

export const ScoreConfigOutputSchema = Type.Object(
  {
    ScoreConfigByCountry: Type.Optional(
      Type.Array(ScoreConfigSchema, {
        description: 'List of score configs that apply for the country',
      }),
    ),
  },
  {
    ref: 'ScoreConfigOutput',
    description: 'Represents a list of score configurations that apply in the country',
  },
)

export type ScoreConfigOutput = Static<typeof ScoreConfigOutputSchema>

export const ScoreConfigsOutputSchema = Type.Object(
  {
    score_configs: Type.Array(ScoreConfigOutputSchema, {
      description: 'The list of score configs',
    }),
  },
  {
    ref: 'ScoreConfigsOutput',
    description: 'The result of an operation that returns multiple score configs',
  },
)

export type ScoreConfigsOutput = Static<typeof ScoreConfigsOutputSchema>

export const SubscriberSchema = Type.Object(
  {
    url: Type.String({
      description: 'Link where notification requests will be sent in case subscriber_type is web',
    }),
  },
  { ref: 'Subscriber', description: 'Subscriber attribute that depends on the subscriber_type.' },
)

export type Subscriber = Static<typeof SubscriberSchema>

export const UpdateAPIKeyInputSchema = Type.Object(
  {
    api_key_version: Type.String({ description: 'API key Version' }),
    key_name: Type.String({ description: 'API key name' }),
  },
  { ref: 'UpdateAPIKeyInput', description: 'Represents the input required to update an API key' },
)

export type UpdateAPIKeyInput = Static<typeof UpdateAPIKeyInputSchema>

export const UpdateContinuousCheckInputSchema = Type.Object(
  {
    frequency: Type.String({ description: 'Time between background checks' }),
    status: Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
      description: 'Indicates whether the background checks must be processed recurrently',
    }),
  },
  { ref: 'UpdateContinuousCheckInput', description: ' Represents to UpdateContinuousCheckInput' },
)

export type UpdateContinuousCheckInput = Static<typeof UpdateContinuousCheckInputSchema>

export const UserSchema = Type.Object(
  {
    email: Type.Optional(Type.String({ description: 'User email' })),
    enabled: Type.Optional(
      Type.Boolean({ description: 'Indicates whether the user is allowed to access or not' }),
    ),
    user_creation_date: Type.Optional(
      Type.String({ description: 'Date on which the user was created' }),
    ),
    user_status: Type.Optional(
      Type.Union([Type.Literal('FORCE_CHANGE_PASSWORD'), Type.Literal('CONFIRMED')], {
        description: 'Indicates whether the user is confirmed or needs to change their password',
      }),
    ),
    username: Type.Optional(Type.String({ description: 'Username' })),
  },
  { ref: 'User', description: 'Represents a user of API-key access control' },
)

export type User = Static<typeof UserSchema>

export const ApiKeySecurityScheme = {
  description:
    'To authenticate a request, the `Truora-API-Key` header must be provided along with the user API key.\n\nAn API key is a unique [**JWT**](https://en.wikipedia.org/wiki/JSON_Web_Token) linked to a user account.\n',
  in: 'header',
  name: 'Truora-API-Key',
  type: 'apiKey',
}
