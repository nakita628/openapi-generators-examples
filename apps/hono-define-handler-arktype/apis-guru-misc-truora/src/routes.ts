import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const APIKeySchema = type({
  'api_key_previous_version?': type('string').describe('Previous version of the API key'),
  'api_key_version?': type('string').describe('API key version'),
  'client_id?': type('string').describe('Client ID of the API Key'),
  'creation_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('API key creation date'),
  'expiration_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Expiration date of the API key'),
  'key_name?': type('string').describe('Key name, equals user_key_name normalized'),
  'update_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Date when the API key version was changed'),
  'user_key_name?': type('string').describe('User name of the API key'),
}).describe('Represents the data contained in an API key')

export type APIKey = typeof APIKeySchema.infer

export const APIKeyVersionChangelogSchema = type({
  'added?': type('string[]').describe('List of added features'),
  'changed?': type('string[]').describe('List of changed features'),
  'deprecated?': type('string[]').describe('List of deprecated features'),
  'fixed?': type('string[]').describe('List of fixed features'),
  'notes?': type('string').describe('Additional notes'),
  'removed?': type('string[]').describe('List of removed features'),
  'security?': type('string[]').describe('List of security features added'),
}).describe('Represents changes made to a API key version')

export type APIKeyVersionChangelog = typeof APIKeyVersionChangelogSchema.infer

export const APIKeyVersionSchema = type({
  'changelog?': APIKeyVersionChangelogSchema.describe('Changes made to the API key version'),
  'expiration_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Expiration date of the API key version'),
  'release_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Release date of the API key version'),
  'version?': type('string').describe('API key version'),
}).describe('Represents an API key version')

export type APIKeyVersion = typeof APIKeyVersionSchema.infer

export const BatchUploadInputSchema = type({
  file: type('File[]').describe('Uploaded file name'),
}).describe('Represents the parameters required to perform a batch upload')

export type BatchUploadInput = typeof BatchUploadInputSchema.infer

export const BehaviorSchema = type({
  birth_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Birth date of reported person'),
  country: type(
    "'co' | 've' | 'cl' | 'mx' | 'pe' | 'do' | 'sv' | 'gt' | 'bo' | 'cr' | 'ec' | 'pa' | 'br'",
  ).describe('Document country'),
  'creation_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Feedback creation date'),
  document_id: type('string').describe('Person document ID'),
  document_type: type
    .enumerated(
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
    )
    .describe('Document type associated with the background check'),
  email: type('string').describe('Reported person e-mail'),
  feedback_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Behavior report date'),
  first_name: type('string').describe('Person first name'),
  last_name: type('string').describe('Person last name'),
  'phone_number?': type('string').describe('Phone number of the reported person'),
  reason: type('string').describe('Report reason'),
}).describe('Represents behaviour reports')

export type Behavior = typeof BehaviorSchema.infer

export const BehaviourOutputSchema = type({
  behavior: type(BehaviorSchema).array().describe('Behavior list'),
  self: type('string').describe('Path to this resource'),
}).describe('Represents behaviour search results')

export type BehaviourOutput = typeof BehaviourOutputSchema.infer

export const ChangeSchema = scope({
  ChangeSchema: [
    {
      'dataset_score_changes?': ['number', '@', 'Old and new score map by dataset'],
      'score_changes?': ['ChangeSchema[]', '@', 'Old and new score list'],
    },
    '@',
    'Represents changes in check scores between continuous checks',
  ],
}).export().ChangeSchema

export type Change = typeof ChangeSchema.infer

export const NameFoundSchema = type({
  count: type('number.integer').describe(
    'Times this name was found during the background check process',
  ),
  first_name: type('string').describe('First name found in the background check'),
  last_name: type('string').describe('Last name found in the background check'),
}).describe('Represents names found during the process')

export type NameFound = typeof NameFoundSchema.infer

export const CompanySummarySchema = type({
  'names_found?': type(NameFoundSchema)
    .array()
    .describe('Names found during the background check process'),
}).describe('Represents the summary of a company background check')

export type CompanySummary = typeof CompanySummarySchema.infer

export const ScoreDetailSchema = type({
  result: type("'pending' | 'found' | 'not_found' | 'error' | 'delayed' | 'ignored'").describe(
    'Overall result of the data collected. If at least one collected data status is found, the result will be found, otherwise, it will be the most frecuent status',
  ),
  score: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Dataset score. Number between 0 and 1 where 1 is the best score.'),
  severity: type(
    "'unknown' | 'none' | 'very_low' | 'low' | 'medium' | 'high' | 'very_high'",
  ).describe(
    'Risk asociated with each category for the search according to the information found. None is returned when the person, vehicle or company is in the clear. Unknown is returned when the score is none',
  ),
}).describe('Represents score detail of a background check')

export type ScoreDetail = typeof ScoreDetailSchema.infer

export const ScoreSchema = type({
  by_id: ScoreDetailSchema.describe(
    'Dataset score detail of the background check result by identity document',
  ),
  by_name: ScoreDetailSchema.describe(
    'Score detail of the background check results by name. Might include homonyms',
  ),
  data_set: type(
    "'affiliations_and_insurances' | 'alert_in_media' | 'behavior' | 'business_background' | 'criminal_record' | 'driving_licenses' | 'international_background' | 'legal_background' | 'personal_identity' | 'professional_background' | 'traffic_fines' | 'vehicle_information' | 'vehicle_permits' | 'taxes_and_finances'",
  ).describe('Dataset summed up to create the score'),
  'result?': type("'pending' | 'found' | 'not_found' | 'error' | 'delayed' | 'ignored'").describe(
    'Overall result of the data collected. If at least one collected data status is found, the result will be found, otherwise, it will be the most frecuent status',
  ),
  score: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .atLeast(0)
    .atMost(1)
    .describe('Dataset score. Number between 0 and 1 where 1 is the best score.'),
  severity: type(
    "'unknown' | 'none' | 'very_low' | 'low' | 'medium' | 'high' | 'very_high'",
  ).describe(
    'Risk asociated with each category for the search according to the information found. None is returned when the person, vehicle or company is in the clear. Unknown is returned when the score is none due to a problem with one of the searches',
  ),
}).describe(
  'Represents dataset scores. A score is a number between 0 and 1 that indicates how trustworthy the person, vehicle, or company is accordig to the result of the background check. Severity represents the risk associated with each dataset according to the background check. Keep in mind that you should use either the score or the severity but not both',
)

export type Score = typeof ScoreSchema.infer

export const StatusSchema = type({
  'data_set?': type(
    "'affiliations_and_insurances' | 'alert_in_media' | 'behavior' | 'business_background' | 'criminal_record' | 'driving_licenses' | 'international_background' | 'legal_background' | 'personal_identity' | 'professional_background' | 'traffic_fines' | 'vehicle_information' | 'vehicle_permits' | 'taxes_and_finances'",
  ).describe('Background check dataset'),
  'database_id?': type('string').describe('Database ID. Can be used to verify the database status'),
  'database_name?': type('string').describe(
    'Background check database name. Do not use this field to identify the database as it may change during the check execution. Use database_id instead',
  ),
  'invalid_inputs?': type('string[]').describe('List of missing or invalid inputs'),
  'status?': type(
    "'not_started' | 'completed' | 'expired' | 'error' | 'delayed' | 'skipped'",
  ).describe(
    'Result status of the background check. **Not_started** means the background check is still in queue, since there is a limit of background checks that can be processed simultaneously, **completed** means the search finished successfully, **error** means the search failed, **expired** means the search took too long to finish and therefore failed, **skipped** means the search failed because a wrong number or type of parameters was provided, **delayed** means the search is waiting for an additional requirement to be met and can last up to 3 days',
  ),
}).describe('Represents the status of databases used to generate background checks')

export type Status = typeof StatusSchema.infer

export const SummarySchema = type({
  'date_of_birth?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Person date of birth in RFC3339 format'),
  'death_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Person date of death'),
  'drivers_license?': type('string').describe("Person driver's license"),
  'gender?': type("'male' | 'female'").describe('Person gender'),
  'identity_status?': type("'found' | 'not_found' | 'dead'").describe(
    'Indicates whether a person was found, found as dead or not found at all',
  ),
  names_found: type(NameFoundSchema)
    .array()
    .describe('Names found during the background check process'),
  'nss?': type('string').describe('Social security number of the person (Mexico)'),
  'rfc?': type('string').describe('Federal taxpayer registration number of the person'),
}).describe('Represents a background check summary')

export type Summary = typeof SummarySchema.infer

export const VehicleSummarySchema = type({
  'capacity?': type('number.integer').describe(
    'Number of passengers allowed to travel in the vehicle',
  ),
  'color?': type('string').describe('Vehicle color'),
  'license_plate?': type('string').describe('Vehicle license plate'),
  'manufacturer?': type('string').describe('Vehicle manufacturer'),
  'model?': type('string').describe('Vehicle model'),
  'number_of_doors?': type('number.integer').describe('Vehicle door count'),
  'obligatory_insurance_expiration_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Expiration date of the vehicle compulsory insurance '),
  'obligatory_insurance_status?': type('string').describe(
    'Status of the vehicle compulsory insurances',
  ),
  'service_type?': type('string').describe('Vehicle service type'),
  'vehicle_category?': type('string').describe('Vehicle category'),
  'vehicle_id?': type('string').describe('Vehicle ID'),
  'vehicle_type?': type('string').describe('Vehicle type'),
  'year?': type('number.integer').describe('Vehicle model year'),
}).describe('Represents the summary of a vehicle background check')

export type VehicleSummary = typeof VehicleSummarySchema.infer

export const WrongInputSchema = type({
  'Input?': type("'document_expedition_date'").describe(
    'Parameter entered that differs from the information obtained',
  ),
}).describe(
  'Represents a parameter entered during the background check creation that does not match the information obtained',
)

export type WrongInput = typeof WrongInputSchema.infer

export const CheckSchema = type({
  'birth_certificate?': type('string').describe('Person birth certificate'),
  check_id: type('string').describe('Background check ID'),
  'company_summary?': CompanySummarySchema.describe(
    'Summary of the company background check process',
  ),
  country: type("'ALL' | 'BR' | 'CL' | 'CO' | 'CR' | 'EC' | 'MX' | 'PE' | 'AR'").describe(
    'ID Document country',
  ),
  creation_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Background check creation date'),
  'date_of_birth?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Person birthdate. Shown only if provided during check creation. YYYY-MM-DD format'),
  'diplomatic_id?': type('string').describe('Person diplomatic id'),
  'driver_license?': type('string').describe("Person driver's license"),
  'first_name?': type('string').describe(
    'Person or entity first name. Shown only if provided during check creation',
  ),
  'foreign_id?': type('string').describe('Person foreign identification'),
  'homonym_probability?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      '[Experimental] Analyzes the probability that the results by name are attributed to a homonym. Number between 0 and 1 where 1 is the the greatest probability',
    ),
  'homonym_score?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .atLeast(0)
    .atMost(1)
    .describe(
      'Background check score including results by name only. This might contain homonym information',
    ),
  'homonym_scores?': type(ScoreSchema)
    .array()
    .describe(
      'Background check scores by name for each profile group. [Deprecated for API key V1]',
    ),
  id_score: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Background check score regarding results by ID number only. It is a number between 0 and 1 where 1 is the best score. This result is a weighted average of the id_scores listed under scores.',
    ),
  'issue_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Issue date of the person ID'),
  'last_name?': type('string').describe(
    'Person or entity last name. Shown only if provided during check creation',
  ),
  'license_plate?': type('string').describe('Vehicle license plate'),
  'national_id?': type('string').describe('Person national identification'),
  'native_country?': type
    .enumerated(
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
    )
    .describe('Person origin country'),
  'owner_document_id?': type('string').describe('Vehicle owner identification'),
  'owner_document_type?': type('string').describe('Vehicle owner document type'),
  'passport?': type('string').describe('Person passport'),
  'payment_date?': type('string').describe('Vehicle license payment date'),
  'pep?': type('string').describe('Colombian PEP idenfitication for Venezuelans'),
  'phone_number?': type('string').describe(
    'Person phone number. Required by law in order to notify the person their background is being checked',
  ),
  'professional_card?': type('string').describe('Person professional card number'),
  'ptp?': type('string').describe('Temporary residence permit of the person'),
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
      'Region where the background is to be checked. By default, background checks in Brazil are performed in region where the person is from. Applies for some Brazil collectors only. Allowed values are: DF: Distrito Federal, AC: Acre, AL: Alagoas, AP: Amapá, AM: Amazonas, BA: Bahía, CE: Ceará, ES: Espírito Santo, GO: Goiás, MA: Maranhão, MT: Mato Grosso, MS: Mato Grosso do Sul, MG: Minas Gerais, PA: Pará, PB: Paraíba, PR: Paraná, PE: Pernambuco, PI: Piauí, RJ: Río de Janeiro, RN: Río Grande do Norte, RS: Río Grande do Sul, RO: Rondônia, RR: Roraima, SC: Santa Catarina, SP: São Paulo, SE: Sergipe, TO : Tocantins.\r\n',
    ),
  'report_id?': type('string').describe('Report ID the background check is associated with'),
  score: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .atLeast(0)
    .atMost(1)
    .describe('Background check score. Number between 0 and 1 where 1 is the best score'),
  'scores?': type(ScoreSchema)
    .array()
    .describe('Background check score of each profile group and dataset'),
  status: type("'not_started' | 'in_progress' | 'completed' | 'error' | 'delayed'").describe(
    'Result status of the background check. **Not_started** means the background check is still in queue, since there is a limit of background checks that can be processed simultaneously, **completed** means the check finished successfully, **error** means the check failed, **in_progress** means the check is currently being processed, **delayed** means the check is waiting for an additional requirement to be met, this can last up to 3 days. **Completed** and **error** are the two only final statuses',
  ),
  statuses: type(StatusSchema).array().describe('Database status list'),
  summary: SummarySchema.describe('Background check process summary'),
  'tax_id?': type('string').describe('Person or company tax id'),
  type: type("'company' | 'person' | 'vehicle'").describe('Background check type'),
  'update_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Background check update date'),
  'vehicle_id?': type('string').describe('Vehicle identification'),
  'vehicle_summary?': VehicleSummarySchema.describe(
    'Summary of the vehicle background check process',
  ),
  'wrong_inputs?': type(WrongInputSchema)
    .array()
    .describe(
      'List of parameters entered during background check creation that do not match the information obtained',
    ),
}).describe('Represents a background check')

export type Check = typeof CheckSchema.infer

export const TableCellSchema = type({
  label: type('string').describe('Cell label'),
  value: type('string').describe('Cell value'),
}).describe('Represents a table cell')

export type TableCell = typeof TableCellSchema.infer

export const TableRowSchema = type({
  cells: type(TableCellSchema).array().describe('Row cells'),
}).describe('A table row, containing one or more cells')

export type TableRow = typeof TableRowSchema.infer

export const TableSchema = type({
  rows: type(TableRowSchema).array().describe('Table rows'),
  title: type('string').describe('Table title'),
}).describe('Represents a table to lay out search results')

export type Table = typeof TableSchema.infer

export const CheckDetailsSchema = type({
  check_id: type('string').describe('Associated background check ID'),
  data_set: type('string').describe('Details dataset'),
  database_name: type('string').describe(
    'Database name. Do not use this field to identify the database as its value may vary as the check is completed',
  ),
  group: type(
    "'profile' | 'legal' | 'affiliations' | 'vehicle' | 'global' | 'media' | 'unknown'",
  ).describe('table group type'),
  id: type('string').describe('Detail ID'),
  result: type("'pending' | 'found' | 'not_found' | 'error'").describe('Database result'),
  score: type('number').describe(
    'Partial detail score. Scores are aggregated later in the background check',
  ),
  tables: type(TableSchema).array().describe('Query detailed information'),
}).describe('Represents background check details')

export type CheckDetails = typeof CheckDetailsSchema.infer

export const CheckDetailsOutputSchema = type({
  details: type(CheckDetailsSchema).array().describe('Detail list'),
  'next?': type('string').describe('Next page path'),
  self: type('string').describe('Current page path'),
}).describe('Represents a list of background check details')

export type CheckDetailsOutput = typeof CheckDetailsOutputSchema.infer

export const CheckOutputSchema = type({
  check: CheckSchema.describe('Background check data found'),
  details: type('string').describe('Detail path'),
  self: type('string').describe('Background check URL'),
}).describe('Represents the result of a background check search')

export type CheckOutput = typeof CheckOutputSchema.infer

export const ChecksOutputSchema = type({
  checks: type(CheckSchema).array().describe('Background check list in the page'),
  'next?': type('string').describe('Next page path'),
  self: type('string').describe('Current page path'),
}).describe('Represents the results of a background check search')

export type ChecksOutput = typeof ChecksOutputSchema.infer

export const CommentSchema = type({
  check_id: type('string').describe('Background check ID'),
  content: type('string').describe('Comment content'),
  creation_date: type('string').describe('Comment creation date'),
  id: type('string').describe('Comment ID'),
  'parent_id?': type('string').describe('Comment parent ID'),
  update_date: type('string').describe('Comment update date'),
  username: type('string').describe('Comment creator username'),
})

export type Comment = typeof CommentSchema.infer

export const CommentOutputSchema = type({
  comment: CommentSchema.describe('Comment object'),
  self: type('string').describe('Current comment path'),
}).describe('Represents a comment search result')

export type CommentOutput = typeof CommentOutputSchema.infer

export const CommentsOutputSchema = type({
  comments: type(CommentSchema).array().describe('Comment list'),
  next: type('string').describe('Next page path'),
  previous: type('string').describe('Previous page path'),
}).describe('Represents comment search results')

export type CommentsOutput = typeof CommentsOutputSchema.infer

export const ScoreConfigSchema = type({
  data_set: type('string').describe('Background check dataset'),
  weight: type('string').describe('Dataset weight for score calculation'),
}).describe('Represents a set of configurations to determine the background check score')

export type ScoreConfig = typeof ScoreConfigSchema.infer

export const ConfigSchema = type({
  client_id: type('string').describe('Client ID'),
  config_id: type('string').describe('Configuration ID'),
  score_config: ScoreConfigSchema.describe('Score ID'),
})

export type Config = typeof ConfigSchema.infer

export const ContinuousCheckEntrySchema = type({
  'changes?': type(ChangeSchema).array().describe('Change list of background check scores'),
  'check_id?': type('string').describe('Check ID'),
  'continuous_check_id?': type('string').describe('Continuous check ID'),
  'creation_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Continuous check creation date in RFC3339 format\r\n'),
  'previous_check_id?': type('string').describe('Previous check ID'),
}).describe('Represents to changelog entry of a continuous check')

export type ContinuousCheckEntry = typeof ContinuousCheckEntrySchema.infer

export const ContinuousCheckSchema = type({
  'ContinuousCheckID?': type('string').describe('Continuous check ID [partition key and sort key]'),
  ContinuousCheckStatus: type("'new' | 'up' | 'down' | 'same'").describe(
    'Shows whether the background check score rose, fell, stood the same or was just created',
  ),
  'CreationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Continuous check creation date in RFC3339 format'),
  'Enabled?': type('boolean').describe('Indicates whether continuous check is enabled'),
  Frequency: type('string').describe(
    'Time between background checks. It can be daily, weekly, monthly, yearly or have a custom frequency written as a number accompanied by d: day, w: week, m: month, y: year for instance: 3d: every three days, 2w: every two weeks',
  ),
  'History?': ContinuousCheckEntrySchema.describe('Background check changelog'),
  LastCheckID: type('string').describe('Last check ID'),
  'NextRunDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Next background check date, in RFC3339 format (without time)'),
  'OriginalCheck?': CheckSchema.describe('First check'),
  'UpdateDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Continuous check update date in RFC3339 format'),
}).describe(
  'Continuous check allows for background checks to be performed on the same people or vehicles periodically and notifies if new information is found. Allowing companies to keep an eye on their workforce or vehicle fleet for any recent wrongdoing they might be involved in.',
)

export type ContinuousCheck = typeof ContinuousCheckSchema.infer

export const CreateAPIKeyInputSchema = type({
  days_exp: type('number.integer').describe(
    'Time in days the API key will be valid for. 365 by default',
  ),
  key_name: type('string').describe('API key name'),
  tenant: type('string').describe('API key owner name'),
  version: type('string').describe('API key version. 0 by default'),
}).describe('Represents information required to create an API key')

export type CreateAPIKeyInput = typeof CreateAPIKeyInputSchema.infer

export const CreateBehaviorInputSchema = type({
  birth_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Birth date of reported person'),
  country: type(
    "'co' | 've' | 'cl' | 'mx' | 'pe' | 'do' | 'sv' | 'gt' | 'bo' | 'cr' | 'ec' | 'pa' | 'br'",
  ).describe('Document country'),
  document_id: type('string').describe('Person document ID'),
  document_type: type
    .enumerated(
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
    )
    .describe('Document type associated with the background check'),
  email: type('string').describe('Reported person e-mail'),
  feedback_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Behavior report date'),
  first_name: type('string').describe('Person first name'),
  last_name: type('string').describe('Person last name'),
  'phone_number?': type('string').describe('Phone number of the reported person'),
  reason: type(
    "'rape' | 'drug-dealer' | 'sexual-harassment' | 'theft' | 'fights' | 'aggressive-behaviour' | 'identity-fraud' | 'drunk' | 'drug-possession' | 'absences' | 'tardiness' | 'confidentiality-breach' | 'good-reputation'",
  ).describe('Report reason'),
}).describe('Represents paramaters required to give behavior feedback')

export type CreateBehaviorInput = typeof CreateBehaviorInputSchema.infer

export const CreateCheckInputSchema = type({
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
  'force_creation?': type('boolean').describe(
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
  'report_id?': type('string').describe('Report ID the background check will be inserted into'),
  'state_id?': type('string').describe(
    ' Used for the RG (Registro Geral) identification in Brazil. This identification has different formats according to the state that issues the document. It can have numbers and letters but other characters (- * , . ) are omitted, Required in order to get complete background checks in Brazil',
  ),
  'tax_id?': type('string').describe('Company ID used for tax payments'),
  type: type("'person' | 'vehicle' | 'company' | 'custom_type_name'").describe(
    'Background check type',
  ),
  'user_authorized?': type('boolean').describe(
    'Indicates whether the person subject to the validation authorized the validation. Must be true in order to proceed [Required for API key V1 or later]',
  ),
  'vehicle_id?': type('string').describe('Vehicle license plate'),
  'verification_code?': type('string').describe(
    'Verification code registered for criminal records in Peru only',
  ),
  'watch?': type('string').describe(
    'Indicates whether the check score is to be periodically revised and its frequency. It can be daily, weekly, monthly, yearly or have a custom frequency written as a number accompanied by d: day, w: week, m: month, y: year for instance: 3d: every three days, 2w: every two weeks. Ignore this field if the check is only to be performed once',
  ),
}).describe('Represents paramaters required to create a background check')

export type CreateCheckInput = typeof CreateCheckInputSchema.infer

export const CreateCommentInputSchema = type({
  'content?': type('unknown').describe('Comment content'),
}).describe('Represents paramaters required to create a comment')

export type CreateCommentInput = typeof CreateCommentInputSchema.infer

export const CreateConfigInputSchema = type({
  country: type("'ALL' | 'BR' | 'CL' | 'CO' | 'CR' | 'EC' | 'MX' | 'PE' | 'AR'").describe(
    'Country where this set of rules applies. Use "all" if the check type searches by name by relying on international databases',
  ),
  'dataset_affiliations_and_insurances?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Affiliation and insurance weight for score calculation. From 0 to 1'),
  'dataset_alert_in_media?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Alert in media weight for score calculation. From 0 to 1'),
  'dataset_business_background?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Business background weight for score calculation. From 0 to 1'),
  'dataset_criminal_record?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Criminal record weight for score calculation. From 0 to 1'),
  'dataset_driving_licenses?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Driving license weight for score calculation. From 0 to 1'),
  'dataset_international_background?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('International background weight for score calculation. From 0 to 1'),
  'dataset_legal_background?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Legal background weight for score calculation. From 0 to 1'),
  'dataset_personal_identity?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Personal identity weight for score calculation. From 0 to 1'),
  'dataset_professional_background?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Professional background weight for score calculation. From 0 to 1'),
  'dataset_taxes_and_finances?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Taxes and financial background weight for score calculation. From 0 to 1'),
  'dataset_traffic_fines?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Traffic fines weight for score calculation. From 0 to 1'),
  'dataset_vehicle_information?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Vehicle information weight for score calculation. From 0 to 1'),
  'dataset_vehicle_permits?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Vehicle certificate background weight for score calculation. From 0 to 1'),
  type: type('string').describe(
    'Score configuration name. It cannot be person, vehicle, or company',
  ),
}).describe('Represents paramaters required to create a score configuration')

export type CreateConfigInput = typeof CreateConfigInputSchema.infer

export const CreateContinuousCheckInputSchema = type({
  'check_id?': type('string').describe('Background checks to be processed recurrently'),
  'frequency?': type('string').describe(
    'Time between background checks. It can be daily, weekly, monthly, yearly or have a custom frequency written as a number accompanied by d: day, w: week, m: month, y: year for instance: 3d: every three days, 2w: every two weeks',
  ),
  'status?': type('string').describe(
    'Indicates whether the background checks must be processed recurrently (enabled | disabled)',
  ),
}).describe(' Represents to CreateContinuousCheckInput')

export type CreateContinuousCheckInput = typeof CreateContinuousCheckInputSchema.infer

export const CreateHookInputSchema = type({
  'actions?': type('string[]').describe(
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
}).describe('Creates a hook related to previous created check.')

export type CreateHookInput = typeof CreateHookInputSchema.infer

export const CreateReportInputSchema = type({
  name: type('string').describe('Report name'),
}).describe('Represents paramaters required to create a report')

export type CreateReportInput = typeof CreateReportInputSchema.infer

export const CreateRuleInputSchema = type({
  label: type('string').describe('Used on the scores that fulfil this rule'),
  level: type("'danger' | 'warning' | 'success' | 'info'").describe('Rule nature'),
  operation: type("'==' | '>=' | '>' | '<' | '<='").describe(
    'Comparison between the rule and score values',
  ),
  value: type('number').describe('Rule value'),
}).describe('Represents paramaters required to create a rule')

export type CreateRuleInput = typeof CreateRuleInputSchema.infer

export const CreateUserInputSchema = type({
  country: type('string').describe('User country'),
  email: type('string').describe('User account email'),
  phone_number: type('string').describe('User phone number (including country code)'),
  tenant: type('string').describe('Account name'),
}).describe('Represents the inputs required to create a user for an API-key version')

export type CreateUserInput = typeof CreateUserInputSchema.infer

export const DatabaseSchema = type({
  'data_sets?': type('string[]').describe(
    'List of data sets fed by the database. It can contain ``affiliations_and_insurances``, ``alert_in:media``, ``business_background``, ``criminal_record``, ``driving_licenses``, ``international_background``, ``legal_background``, ``personal_identity``, ``permiso_de_circulación_covid-19``, ``professional_background``, ``traffic_fines``, ``vehicle_information``, ``vehicle_permits``, ``behaviour_and_reputation``, or ``taxes_and_finances``',
  ),
  'database_id?': type('string').describe('Database identifier'),
  'database_name?': type('string').describe(
    'Database name. Do not use this field to identify the database as it might change, use database_id instead',
  ),
  'hourly_status?': type('string[]').describe(
    'An hourly list of the database statuses. The ``operational`` status means the database executions were at least 90% successful, ``degraded_performance`` means the database executions were from 50 to 90% successful, ``partial_outage`` means the database executions were from 10 to 50% sucessful, ``major_outage`` means the database executions were under 10% successful. ``under_maintenance`` means the database is temporarily out of service for maintenance, ``deprecated`` means the database is permanently out of service, ``undetermined`` means there was no enough data to assess the database status',
  ),
}).describe('Represents a database as well as an hourly status')

export type Database = typeof DatabaseSchema.infer

export const DeleteAPIKeyInputSchema = type({
  key_name: type('string').describe('Key name'),
}).describe('Represents the input required to delete an API Key')

export type DeleteAPIKeyInput = typeof DeleteAPIKeyInputSchema.infer

export const DeleteConfigInputSchema = type({}).describe(
  'Represents the inputs required to delete a Custom Type',
)

export type DeleteConfigInput = typeof DeleteConfigInputSchema.infer

export const DeleteUserInputSchema = type({
  email: type('string').describe('email of the API key user'),
}).describe('Repersents the input required to delete an API key user')

export type DeleteUserInput = typeof DeleteUserInputSchema.infer

export const ErrorSchema = type({
  code: type('string').describe('Error code'),
  message: type('string').describe('Message describing the error'),
}).describe(
  'The error type is returned when an error occurred in the platform.\n\nError codes include:\n\n- 10404: resource was not found',
)

export type Error = typeof ErrorSchema.infer

export const GetContiuousCheckHistoryOutputSchema = type({
  history: type(ChangeSchema).array().describe('List of background check changelogs'),
  'next?': type('string').describe('Next page URL'),
  'self?': type('string').describe('Current page URL'),
}).describe('GetContiuousCheckHistoryOutput')

export type GetContiuousCheckHistoryOutput = typeof GetContiuousCheckHistoryOutputSchema.infer

export const GetHealthDashboardInputSchema = type({
  country: type('string').describe('Database country in ISO 3166 code. Must be in all caps.'),
  unixTimestampSeconds: type('string').describe(
    'Unix timestamp. Send the current time to know the status',
  ),
  unixtimezoneOffsetSeconds: type('string').describe(
    'Offset between the local time and the UTC time in seconds. (e.g., Colombia is located at UTC -18000 seconds)',
  ),
}).describe('Represents the input required for health dashboard searches')

export type GetHealthDashboardInput = typeof GetHealthDashboardInputSchema.infer

export const HookSchema = type({
  'actions?': type('string[]').describe(
    'Actions you want to be notified. Possible inputs are created, started, and finished or any combination of those three',
  ),
  'event_type?': type("'all' | 'check'").describe(
    'Entity events you want to be notified. If all is selected, there is no need to enter actions',
  ),
  'signing_key?': type('string').describe(
    'Secret random hexadecimal key used to sign the event and confirm its legitimacy. Signing keys are used to decode the JWT you get as payload from events',
  ),
  'status?': type("'enabled' | 'disabled'").describe(
    'indicates whether the hook is active or not. enabled by default',
  ),
  'subscriber_type?': type('string').describe(
    'Platform with an endpoint ready to process the information. Only web is supported currently',
  ),
  'subscriber_url?': type('string').describe(
    'Link where notification requests will be sent, required when subscriber_type is web',
  ),
}).describe('Represents a hook configuration')

export type Hook = typeof HookSchema.infer

export const HookOutputSchema = type({
  'hooks?': type(HookSchema).array().describe('List of hooks in current page.'),
  'next?': type('string').describe('Next page URL'),
  'self?': type('string').describe('Current page URL'),
  'signing_key?': type('string').describe(
    'HMAC key needed to decode the JWTs you will receive. All events are sent in JWT format, this key is needed in order to ensure that only authorized users can decode the information.',
  ),
}).describe('Represents the output of lists hooks request.')

export type HookOutput = typeof HookOutputSchema.infer

export const ListContinuousChecksOutputSchema = type({
  'continuous_checks?': type(CheckSchema)
    .array()
    .describe('List of continuous checks in current page\r\n\r\nDefault: all'),
  'next?': type('string').describe('Next page URL'),
  'self?': type('string').describe('Current page URL'),
}).describe('Represents to ListContinuousChecksOutput')

export type ListContinuousChecksOutput = typeof ListContinuousChecksOutputSchema.infer

export const ReportSchema = type({
  'created_by?': type('string').describe('name of the user who created the report'),
  'created_checks_count?': type('number.integer').describe(
    'Amount of created checks. Returned only when a file is uploaded',
  ),
  creation_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Report creation date'),
  'has_data?': type('boolean').describe('Indicates whether the report has an associated file'),
  id: type('string').describe('Report ID'),
  'invalid_checks_count?': type('number.integer').describe(
    'number of invalid rows in the uploaded file. Returned only when a file is uploaded',
  ),
  name: type('string').describe('Report name'),
  'size?': type('number.integer').describe(
    'Uploaded file row count. Returned only when a file is uploaded',
  ),
  update_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Latest modification date of the report'),
}).describe('Represents reports')

export type Report = typeof ReportSchema.infer

export const ReportOutputSchema = type({
  checks: type('string').describe('Path to background check list'),
  report: ReportSchema.describe('Report searched'),
  'self?': type('string').describe('Path to this resource'),
}).describe('Reprents the report creation result')

export type ReportOutput = typeof ReportOutputSchema.infer

export const ReportsOutputSchema = type({
  'next?': type('string').describe('Next page path'),
  reports: type(ReportSchema).array().describe('Report list'),
  self: type('string').describe('Current page path'),
}).describe('Represents the result of report searches')

export type ReportsOutput = typeof ReportsOutputSchema.infer

export const RuleSchema = type({
  level: type("'danger' | 'warning' | 'success' | 'info'").describe('Rule nature'),
  operation: type("'==' | '>=' | '>' | '<' | '<='").describe(
    'Comparison between the rule and score values',
  ),
  'outcome_label?': type('string').describe('Used on the scores that fulfil this rule'),
  value: type('number').describe('Rule value'),
}).describe('Represents a rule')

export type Rule = typeof RuleSchema.infer

export const RuleOutputSchema = type({
  rule: RuleSchema.describe('Rule object'),
  self: type('string').describe('Path to this rule'),
}).describe('Represents the result of a rule search')

export type RuleOutput = typeof RuleOutputSchema.infer

export const ScoreConfigOutputSchema = type({
  'ScoreConfigByCountry?': type(ScoreConfigSchema)
    .array()
    .describe('List of score configs that apply for the country'),
}).describe('Represents a list of score configurations that apply in the country')

export type ScoreConfigOutput = typeof ScoreConfigOutputSchema.infer

export const ScoreConfigsOutputSchema = type({
  score_configs: type(ScoreConfigOutputSchema).array().describe('The list of score configs'),
}).describe('The result of an operation that returns multiple score configs')

export type ScoreConfigsOutput = typeof ScoreConfigsOutputSchema.infer

export const SubscriberSchema = type({
  url: type('string').describe(
    'Link where notification requests will be sent in case subscriber_type is web',
  ),
}).describe('Subscriber attribute that depends on the subscriber_type.')

export type Subscriber = typeof SubscriberSchema.infer

export const UpdateAPIKeyInputSchema = type({
  api_key_version: type('string').describe('API key Version'),
  key_name: type('string').describe('API key name'),
}).describe('Represents the input required to update an API key')

export type UpdateAPIKeyInput = typeof UpdateAPIKeyInputSchema.infer

export const UpdateContinuousCheckInputSchema = type({
  frequency: type('string').describe('Time between background checks'),
  status: type("'enabled' | 'disabled'").describe(
    'Indicates whether the background checks must be processed recurrently',
  ),
}).describe(' Represents to UpdateContinuousCheckInput')

export type UpdateContinuousCheckInput = typeof UpdateContinuousCheckInputSchema.infer

export const UserSchema = type({
  'email?': type('string').describe('User email'),
  'enabled?': type('boolean').describe('Indicates whether the user is allowed to access or not'),
  'user_creation_date?': type('string').describe('Date on which the user was created'),
  'user_status?': type("'FORCE_CHANGE_PASSWORD' | 'CONFIRMED'").describe(
    'Indicates whether the user is confirmed or needs to change their password',
  ),
  'username?': type('string').describe('Username'),
}).describe('Represents a user of API-key access control')

export type User = typeof UserSchema.infer

export const ApiKeySecurityScheme = {
  description:
    'To authenticate a request, the `Truora-API-Key` header must be provided along with the user API key.\n\nAn API key is a unique [**JWT**](https://en.wikipedia.org/wiki/JSON_Web_Token) linked to a user account.\n',
  in: 'header',
  name: 'Truora-API-Key',
  type: 'apiKey',
}

export const postV1BehaviorHandler = defineHandler({
  form: { '~standard': CreateBehaviorInputSchema['~standard'] },
  response: { '~standard': BehaviourOutputSchema['~standard'] },
})

export const getV1ChecksHandler = defineHandler({
  query: { '~standard': type({ 'start_key?': 'string', 'report_id?': 'string' })['~standard'] },
  response: { '~standard': ChecksOutputSchema['~standard'] },
})

export const postV1ChecksHandler = defineHandler({
  header: { '~standard': type({ 'truora-priority?': "'low' | 'medium' | 'high'" })['~standard'] },
  form: {
    '~standard': type({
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
      'report_id?': type('string').describe('Report ID the background check will be inserted into'),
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
    }).describe('Represents paramaters required to create a background check')['~standard'],
  },
  response: { '~standard': CheckOutputSchema['~standard'] },
})

export const getV1ChecksHealthHandler = defineHandler({
  query: {
    '~standard': type({
      'country?': 'string',
      'unixTimestampSeconds?': 'string',
      'unixtimezoneOffsetSeconds?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(DatabaseSchema).array()['~standard'] },
})

export const getV1ChecksCheckIdHandler = defineHandler({
  param: { '~standard': type({ check_id: 'string' })['~standard'] },
  response: { '~standard': CheckOutputSchema['~standard'] },
})

export const getV1ChecksCheckIdDetailsHandler = defineHandler({
  param: { '~standard': type({ check_id: 'string' })['~standard'] },
  query: { '~standard': type({ 'start_key?': 'string', 'lang?': 'string' })['~standard'] },
  response: { '~standard': CheckDetailsOutputSchema['~standard'] },
})

export const getV1ChecksCheckIdPdfHandler = defineHandler({
  param: { '~standard': type({ check_id: 'string' })['~standard'] },
  query: { '~standard': type({ 'lang?': 'string' })['~standard'] },
})

export const postV1ChecksCheckIdPdfHandler = defineHandler({
  param: { '~standard': type({ check_id: 'string' })['~standard'] },
})

export const getV1ConfigHandler = defineHandler({
  query: { '~standard': type({ 'start_key?': 'string' })['~standard'] },
  response: { '~standard': ScoreConfigsOutputSchema['~standard'] },
})

export const putV1ConfigHandler = defineHandler({
  form: {
    '~standard': type({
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
    }).describe('Represents paramaters required to create a score configuration')['~standard'],
  },
})

export const postV1ConfigHandler = defineHandler({
  form: {
    '~standard': type({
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
    }).describe('Represents paramaters required to create a score configuration')['~standard'],
  },
  response: { '~standard': ScoreConfigOutputSchema['~standard'] },
})

export const deleteV1ConfigHandler = defineHandler({
  query: {
    '~standard': type({
      type: 'string',
      'country?': "'BR' | 'CL' | 'CO' | 'CR' | 'EC' | 'MX' | 'PE' | 'ALL'",
    })['~standard'],
  },
})

export const getV1ContinuousChecksHandler = defineHandler({
  response: { '~standard': ListContinuousChecksOutputSchema['~standard'] },
})

export const postV1ContinuousChecksHandler = defineHandler({
  form: { '~standard': CreateContinuousCheckInputSchema['~standard'] },
  response: { '~standard': ContinuousCheckSchema['~standard'] },
})

export const getV1ContinuousChecksContinuousCheckIdHandler = defineHandler({
  param: {
    '~standard': type({
      continuous_check_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': ContinuousCheckSchema['~standard'] },
})

export const putV1ContinuousChecksContinuousCheckIdHandler = defineHandler({
  param: {
    '~standard': type({
      continuous_check_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  form: { '~standard': UpdateContinuousCheckInputSchema['~standard'] },
  response: { '~standard': ContinuousCheckSchema['~standard'] },
})

export const getV1ContinuousChecksContinuousCheckIdHistoryHandler = defineHandler({
  param: { '~standard': type({ continuous_check_id: 'string' })['~standard'] },
  response: { '~standard': GetContiuousCheckHistoryOutputSchema['~standard'] },
})

export const getV1HooksHandler = defineHandler({
  response: { '~standard': HookOutputSchema['~standard'] },
})

export const postV1HooksHandler = defineHandler({
  form: {
    '~standard': type({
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
    }).describe('Creates a hook related to previous created check.')['~standard'],
  },
  response: { '~standard': HookSchema['~standard'] },
})

export const putV1HooksHookIdHandler = defineHandler({
  param: { '~standard': type({ hook_id: 'string' })['~standard'] },
  form: {
    '~standard': type({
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
    }).describe('Creates a hook related to previous created check.')['~standard'],
  },
})

export const deleteV1HooksHookIdHandler = defineHandler({
  param: { '~standard': type({ hook_id: 'string' })['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const getV1ReportsHandler = defineHandler({
  query: { '~standard': type({ 'start_key?': 'string', 'username?': 'string' })['~standard'] },
  response: { '~standard': ReportsOutputSchema['~standard'] },
})

export const postV1ReportsHandler = defineHandler({
  form: { '~standard': CreateReportInputSchema['~standard'] },
  response: { '~standard': ReportOutputSchema['~standard'] },
})

export const getV1ReportsReportIdHandler = defineHandler({
  param: { '~standard': type({ report_id: 'string' })['~standard'] },
  response: { '~standard': ReportOutputSchema['~standard'] },
})

export const postV1ReportsReportIdUploadHandler = defineHandler({
  param: { '~standard': type({ report_id: 'string' })['~standard'] },
  form: {
    '~standard': type({
      file: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('File[]')
        .describe('Uploaded file name'),
    }).describe('Represents the parameters required to perform a batch upload')['~standard'],
  },
  response: { '~standard': ReportOutputSchema['~standard'] },
})
