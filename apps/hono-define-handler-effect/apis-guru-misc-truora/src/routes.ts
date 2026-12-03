import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const APIKeySchema = Schema.Struct({
  api_key_previous_version: Schema.optionalKey(
    Schema.String.annotate({ description: 'Previous version of the API key' }),
  ),
  api_key_version: Schema.optionalKey(Schema.String.annotate({ description: 'API key version' })),
  client_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Client ID of the API Key' }),
  ),
  creation_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'API key creation date' }),
  ),
  expiration_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Expiration date of the API key' }),
  ),
  key_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Key name, equals user_key_name normalized' }),
  ),
  update_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Date when the API key version was changed' }),
  ),
  user_key_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'User name of the API key' }),
  ),
}).annotate({ description: 'Represents the data contained in an API key' })

export type APIKey = Schema.Schema.Type<typeof APIKeySchema>

export const APIKeyVersionChangelogSchema = Schema.Struct({
  added: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'List of added features' }),
  ),
  changed: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'List of changed features' }),
  ),
  deprecated: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'List of deprecated features' }),
  ),
  fixed: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'List of fixed features' }),
  ),
  notes: Schema.optionalKey(Schema.String.annotate({ description: 'Additional notes' })),
  removed: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'List of removed features' }),
  ),
  security: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'List of security features added' }),
  ),
}).annotate({ description: 'Represents changes made to a API key version' })

export type APIKeyVersionChangelog = Schema.Schema.Type<typeof APIKeyVersionChangelogSchema>

export const APIKeyVersionSchema = Schema.Struct({
  changelog: Schema.optionalKey(
    APIKeyVersionChangelogSchema.annotate({ description: 'Changes made to the API key version' }),
  ),
  expiration_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Expiration date of the API key version' }),
  ),
  release_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Release date of the API key version' }),
  ),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'API key version' })),
}).annotate({ description: 'Represents an API key version' })

export type APIKeyVersion = Schema.Schema.Type<typeof APIKeyVersionSchema>

export const BatchUploadInputSchema = Schema.Struct({
  file: Schema.Array(Schema.instanceOf(File)).annotate({ description: 'Uploaded file name' }),
}).annotate({ description: 'Represents the parameters required to perform a batch upload' })

export type BatchUploadInput = Schema.Schema.Type<typeof BatchUploadInputSchema>

export const BehaviorSchema = Schema.Struct({
  birth_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ description: 'Birth date of reported person' }),
  country: Schema.Literals([
    'co',
    've',
    'cl',
    'mx',
    'pe',
    'do',
    'sv',
    'gt',
    'bo',
    'cr',
    'ec',
    'pa',
    'br',
  ]).annotate({ description: 'Document country' }),
  creation_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Feedback creation date' }),
  ),
  document_id: Schema.String.annotate({ description: 'Person document ID' }),
  document_type: Schema.Literals([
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
  ]).annotate({ description: 'Document type associated with the background check' }),
  email: Schema.String.annotate({ description: 'Reported person e-mail' }),
  feedback_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ description: 'Behavior report date' }),
  first_name: Schema.String.annotate({ description: 'Person first name' }),
  last_name: Schema.String.annotate({ description: 'Person last name' }),
  phone_number: Schema.optionalKey(
    Schema.String.annotate({ description: 'Phone number of the reported person' }),
  ),
  reason: Schema.String.annotate({ description: 'Report reason' }),
}).annotate({ description: 'Represents behaviour reports' })

export type Behavior = Schema.Schema.Type<typeof BehaviorSchema>

export const BehaviourOutputSchema = Schema.Struct({
  behavior: Schema.Array(BehaviorSchema).annotate({ description: 'Behavior list' }),
  self: Schema.String.annotate({ description: 'Path to this resource' }),
}).annotate({ description: 'Represents behaviour search results' })

export type BehaviourOutput = Schema.Schema.Type<typeof BehaviourOutputSchema>

type ChangeType = { dataset_score_changes?: number; score_changes?: readonly ChangeType[] }

export const ChangeSchema: Schema.Codec<ChangeType, unknown> = Schema.Struct({
  dataset_score_changes: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Old and new score map by dataset' }),
  ),
  score_changes: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => ChangeSchema)).annotate({
      description: 'Old and new score list',
    }),
  ),
}).annotate({ description: 'Represents changes in check scores between continuous checks' })

export type Change = Schema.Schema.Type<typeof ChangeSchema>

export const NameFoundSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Times this name was found during the background check process',
  }),
  first_name: Schema.String.annotate({ description: 'First name found in the background check' }),
  last_name: Schema.String.annotate({ description: 'Last name found in the background check' }),
}).annotate({ description: 'Represents names found during the process' })

export type NameFound = Schema.Schema.Type<typeof NameFoundSchema>

export const CompanySummarySchema = Schema.Struct({
  names_found: Schema.optionalKey(
    Schema.Array(NameFoundSchema).annotate({
      description: 'Names found during the background check process',
    }),
  ),
}).annotate({ description: 'Represents the summary of a company background check' })

export type CompanySummary = Schema.Schema.Type<typeof CompanySummarySchema>

export const ScoreDetailSchema = Schema.Struct({
  result: Schema.Literals([
    'pending',
    'found',
    'not_found',
    'error',
    'delayed',
    'ignored',
  ]).annotate({
    description:
      'Overall result of the data collected. If at least one collected data status is found, the result will be found, otherwise, it will be the most frecuent status',
  }),
  score: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Dataset score. Number between 0 and 1 where 1 is the best score.' }),
  severity: Schema.Literals([
    'unknown',
    'none',
    'very_low',
    'low',
    'medium',
    'high',
    'very_high',
  ]).annotate({
    description:
      'Risk asociated with each category for the search according to the information found. None is returned when the person, vehicle or company is in the clear. Unknown is returned when the score is none',
  }),
}).annotate({
  description: 'Represents score detail of a background check',
  jsonSchemaExamples: [{ result: 'not_found', score: 1, severity: 'none' }],
})

export type ScoreDetail = Schema.Schema.Type<typeof ScoreDetailSchema>

export const ScoreSchema = Schema.Struct({
  by_id: ScoreDetailSchema.annotate({
    description: 'Dataset score detail of the background check result by identity document',
  }),
  by_name: ScoreDetailSchema.annotate({
    description: 'Score detail of the background check results by name. Might include homonyms',
  }),
  data_set: Schema.Literals([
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
  ]).annotate({ description: 'Dataset summed up to create the score' }),
  result: Schema.optionalKey(
    Schema.Literals(['pending', 'found', 'not_found', 'error', 'delayed', 'ignored']).annotate({
      description:
        'Overall result of the data collected. If at least one collected data status is found, the result will be found, otherwise, it will be the most frecuent status',
    }),
  ),
  score: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(1),
  ).annotate({ description: 'Dataset score. Number between 0 and 1 where 1 is the best score.' }),
  severity: Schema.Literals([
    'unknown',
    'none',
    'very_low',
    'low',
    'medium',
    'high',
    'very_high',
  ]).annotate({
    description:
      'Risk asociated with each category for the search according to the information found. None is returned when the person, vehicle or company is in the clear. Unknown is returned when the score is none due to a problem with one of the searches',
  }),
}).annotate({
  description:
    'Represents dataset scores. A score is a number between 0 and 1 that indicates how trustworthy the person, vehicle, or company is accordig to the result of the background check. Severity represents the risk associated with each dataset according to the background check. Keep in mind that you should use either the score or the severity but not both',
})

export type Score = Schema.Schema.Type<typeof ScoreSchema>

export const StatusSchema = Schema.Struct({
  data_set: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Background check dataset' }),
  ),
  database_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Database ID. Can be used to verify the database status',
    }),
  ),
  database_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Background check database name. Do not use this field to identify the database as it may change during the check execution. Use database_id instead',
    }),
  ),
  invalid_inputs: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'List of missing or invalid inputs' }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
      'not_started',
      'completed',
      'expired',
      'error',
      'delayed',
      'skipped',
    ]).annotate({
      description:
        'Result status of the background check. **Not_started** means the background check is still in queue, since there is a limit of background checks that can be processed simultaneously, **completed** means the search finished successfully, **error** means the search failed, **expired** means the search took too long to finish and therefore failed, **skipped** means the search failed because a wrong number or type of parameters was provided, **delayed** means the search is waiting for an additional requirement to be met and can last up to 3 days',
    }),
  ),
}).annotate({
  description: 'Represents the status of databases used to generate background checks',
  jsonSchemaExamples: [
    {
      data_set: 'criminal record',
      database_id: 'DBI1234',
      database_name: 'Police Records',
      invalid_inputs: ['first_name', 'last_name'],
      status: 'completed',
    },
  ],
})

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const SummarySchema = Schema.Struct({
  date_of_birth: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Person date of birth in RFC3339 format' }),
  ),
  death_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Person date of death' }),
  ),
  drivers_license: Schema.optionalKey(
    Schema.String.annotate({ description: "Person driver's license" }),
  ),
  gender: Schema.optionalKey(
    Schema.Literals(['male', 'female']).annotate({ description: 'Person gender' }),
  ),
  identity_status: Schema.optionalKey(
    Schema.Literals(['found', 'not_found', 'dead']).annotate({
      description: 'Indicates whether a person was found, found as dead or not found at all',
    }),
  ),
  names_found: Schema.Array(NameFoundSchema).annotate({
    description: 'Names found during the background check process',
  }),
  nss: Schema.optionalKey(
    Schema.String.annotate({ description: 'Social security number of the person (Mexico)' }),
  ),
  rfc: Schema.optionalKey(
    Schema.String.annotate({ description: 'Federal taxpayer registration number of the person' }),
  ),
}).annotate({ description: 'Represents a background check summary' })

export type Summary = Schema.Schema.Type<typeof SummarySchema>

export const VehicleSummarySchema = Schema.Struct({
  capacity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of passengers allowed to travel in the vehicle',
    }),
  ),
  color: Schema.optionalKey(Schema.String.annotate({ description: 'Vehicle color' })),
  license_plate: Schema.optionalKey(
    Schema.String.annotate({ description: 'Vehicle license plate' }),
  ),
  manufacturer: Schema.optionalKey(Schema.String.annotate({ description: 'Vehicle manufacturer' })),
  model: Schema.optionalKey(Schema.String.annotate({ description: 'Vehicle model' })),
  number_of_doors: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Vehicle door count' }),
  ),
  obligatory_insurance_expiration_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Expiration date of the vehicle compulsory insurance ' }),
  ),
  obligatory_insurance_status: Schema.optionalKey(
    Schema.String.annotate({ description: 'Status of the vehicle compulsory insurances' }),
  ),
  service_type: Schema.optionalKey(Schema.String.annotate({ description: 'Vehicle service type' })),
  vehicle_category: Schema.optionalKey(Schema.String.annotate({ description: 'Vehicle category' })),
  vehicle_id: Schema.optionalKey(Schema.String.annotate({ description: 'Vehicle ID' })),
  vehicle_type: Schema.optionalKey(Schema.String.annotate({ description: 'Vehicle type' })),
  year: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Vehicle model year' }),
  ),
}).annotate({ description: 'Represents the summary of a vehicle background check' })

export type VehicleSummary = Schema.Schema.Type<typeof VehicleSummarySchema>

export const WrongInputSchema = Schema.Struct({
  Input: Schema.optionalKey(
    Schema.Literal('document_expedition_date').annotate({
      description: 'Parameter entered that differs from the information obtained',
    }),
  ),
}).annotate({
  description:
    'Represents a parameter entered during the background check creation that does not match the information obtained',
  jsonSchemaExamples: [{ input: 'document_expedition_date' }],
})

export type WrongInput = Schema.Schema.Type<typeof WrongInputSchema>

export const CheckSchema = Schema.Struct({
  birth_certificate: Schema.optionalKey(
    Schema.String.annotate({ description: 'Person birth certificate' }),
  ),
  check_id: Schema.String.annotate({ description: 'Background check ID' }),
  company_summary: Schema.optionalKey(
    CompanySummarySchema.annotate({
      description: 'Summary of the company background check process',
    }),
  ),
  country: Schema.Literals(['ALL', 'BR', 'CL', 'CO', 'CR', 'EC', 'MX', 'PE', 'AR']).annotate({
    description: 'ID Document country',
  }),
  creation_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Background check creation date' }),
  date_of_birth: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Person birthdate. Shown only if provided during check creation. YYYY-MM-DD format',
    }),
  ),
  diplomatic_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Person diplomatic id' }),
  ),
  driver_license: Schema.optionalKey(
    Schema.String.annotate({ description: "Person driver's license" }),
  ),
  first_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Person or entity first name. Shown only if provided during check creation',
    }),
  ),
  foreign_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Person foreign identification' }),
  ),
  homonym_probability: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        '[Experimental] Analyzes the probability that the results by name are attributed to a homonym. Number between 0 and 1 where 1 is the the greatest probability',
    }),
  ),
  homonym_score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1),
    ).annotate({
      description:
        'Background check score including results by name only. This might contain homonym information',
    }),
  ),
  homonym_scores: Schema.optionalKey(
    Schema.Array(ScoreSchema).annotate({
      description:
        'Background check scores by name for each profile group. [Deprecated for API key V1]',
    }),
  ),
  id_score: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({
    description:
      'Background check score regarding results by ID number only. It is a number between 0 and 1 where 1 is the best score. This result is a weighted average of the id_scores listed under scores.',
  }),
  issue_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Issue date of the person ID' }),
  ),
  last_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Person or entity last name. Shown only if provided during check creation',
    }),
  ),
  license_plate: Schema.optionalKey(
    Schema.String.annotate({ description: 'Vehicle license plate' }),
  ),
  national_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Person national identification' }),
  ),
  native_country: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Person origin country' }),
  ),
  owner_document_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Vehicle owner identification' }),
  ),
  owner_document_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Vehicle owner document type' }),
  ),
  passport: Schema.optionalKey(Schema.String.annotate({ description: 'Person passport' })),
  payment_date: Schema.optionalKey(
    Schema.String.annotate({ description: 'Vehicle license payment date' }),
  ),
  pep: Schema.optionalKey(
    Schema.String.annotate({ description: 'Colombian PEP idenfitication for Venezuelans' }),
  ),
  phone_number: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Person phone number. Required by law in order to notify the person their background is being checked',
    }),
  ),
  professional_card: Schema.optionalKey(
    Schema.String.annotate({ description: 'Person professional card number' }),
  ),
  ptp: Schema.optionalKey(
    Schema.String.annotate({ description: 'Temporary residence permit of the person' }),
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
        'Region where the background is to be checked. By default, background checks in Brazil are performed in region where the person is from. Applies for some Brazil collectors only. Allowed values are: DF: Distrito Federal, AC: Acre, AL: Alagoas, AP: Amapá, AM: Amazonas, BA: Bahía, CE: Ceará, ES: Espírito Santo, GO: Goiás, MA: Maranhão, MT: Mato Grosso, MS: Mato Grosso do Sul, MG: Minas Gerais, PA: Pará, PB: Paraíba, PR: Paraná, PE: Pernambuco, PI: Piauí, RJ: Río de Janeiro, RN: Río Grande do Norte, RS: Río Grande do Sul, RO: Rondônia, RR: Roraima, SC: Santa Catarina, SP: São Paulo, SE: Sergipe, TO : Tocantins.\r\n',
    }),
  ),
  report_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Report ID the background check is associated with' }),
  ),
  score: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(1),
  ).annotate({
    description: 'Background check score. Number between 0 and 1 where 1 is the best score',
  }),
  scores: Schema.optionalKey(
    Schema.Array(ScoreSchema).annotate({
      description: 'Background check score of each profile group and dataset',
    }),
  ),
  status: Schema.Literals(['not_started', 'in_progress', 'completed', 'error', 'delayed']).annotate(
    {
      description:
        'Result status of the background check. **Not_started** means the background check is still in queue, since there is a limit of background checks that can be processed simultaneously, **completed** means the check finished successfully, **error** means the check failed, **in_progress** means the check is currently being processed, **delayed** means the check is waiting for an additional requirement to be met, this can last up to 3 days. **Completed** and **error** are the two only final statuses',
    },
  ),
  statuses: Schema.Array(StatusSchema).annotate({ description: 'Database status list' }),
  summary: SummarySchema.annotate({ description: 'Background check process summary' }),
  tax_id: Schema.optionalKey(Schema.String.annotate({ description: 'Person or company tax id' })),
  type: Schema.Literals(['company', 'person', 'vehicle']).annotate({
    description: 'Background check type',
  }),
  update_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Background check update date' }),
  ),
  vehicle_id: Schema.optionalKey(Schema.String.annotate({ description: 'Vehicle identification' })),
  vehicle_summary: Schema.optionalKey(
    VehicleSummarySchema.annotate({
      description: 'Summary of the vehicle background check process',
    }),
  ),
  wrong_inputs: Schema.optionalKey(
    Schema.Array(WrongInputSchema).annotate({
      description:
        'List of parameters entered during background check creation that do not match the information obtained',
    }),
  ),
}).annotate({
  description: 'Represents a background check',
  jsonSchemaExamples: [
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
  ],
})

export type Check = Schema.Schema.Type<typeof CheckSchema>

export const TableCellSchema = Schema.Struct({
  label: Schema.String.annotate({ description: 'Cell label' }),
  value: Schema.String.annotate({ description: 'Cell value' }),
}).annotate({ description: 'Represents a table cell' })

export type TableCell = Schema.Schema.Type<typeof TableCellSchema>

export const TableRowSchema = Schema.Struct({
  cells: Schema.Array(TableCellSchema).annotate({ description: 'Row cells' }),
}).annotate({ description: 'A table row, containing one or more cells' })

export type TableRow = Schema.Schema.Type<typeof TableRowSchema>

export const TableSchema = Schema.Struct({
  rows: Schema.Array(TableRowSchema).annotate({ description: 'Table rows' }),
  title: Schema.String.annotate({ description: 'Table title' }),
}).annotate({ description: 'Represents a table to lay out search results' })

export type Table = Schema.Schema.Type<typeof TableSchema>

export const CheckDetailsSchema = Schema.Struct({
  check_id: Schema.String.annotate({ description: 'Associated background check ID' }),
  data_set: Schema.String.annotate({ description: 'Details dataset' }),
  database_name: Schema.String.annotate({
    description:
      'Database name. Do not use this field to identify the database as its value may vary as the check is completed',
  }),
  group: Schema.Literals([
    'profile',
    'legal',
    'affiliations',
    'vehicle',
    'global',
    'media',
    'unknown',
  ]).annotate({ description: 'table group type' }),
  id: Schema.String.annotate({ description: 'Detail ID' }),
  result: Schema.Literals(['pending', 'found', 'not_found', 'error']).annotate({
    description: 'Database result',
  }),
  score: Schema.Number.annotate({
    description: 'Partial detail score. Scores are aggregated later in the background check',
  }),
  tables: Schema.Array(TableSchema).annotate({ description: 'Query detailed information' }),
}).annotate({
  description: 'Represents background check details',
  jsonSchemaExamples: [
    '{\n    "details": [\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "",\n            "database_name": "Permiso Especial de Permanencia",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL01517c1c39ddc95c7aaa666f9169cd80",\n            "issued_at": "",\n            "result": "ignored",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.744534427Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "",\n            "database_name": "Reputational Score",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL04f41606f588357800040e3db341233f",\n            "issued_at": "",\n            "result": "ignored",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.714144016Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "international_background",\n            "database_name": "Fugitivos buscados por la DEA",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL070cb2b7c986717951396233242f6149",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.538430761Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "",\n            "database_name": "Policía: Sistema Registro Nacional de Medidas Correctivas",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL07516c1ce1e175a9a68b17eb7f97810d",\n            "issued_at": "",\n            "result": "ignored",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.724237843Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "",\n            "database_name": "Certificación del estado de Cédula de Extranjería",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL0847f6c3eaf8f37bbc33bcbca6ab8fe6",\n            "issued_at": "",\n            "result": "ignored",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.714552784Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "international_background",\n            "database_name": "Consolidated Screening Lists",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL0ac51d4fd9beba3dfe72da2e8ada9292",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.546955261Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "business_background",\n            "database_name": "Banco Interamericano de Desarrollo",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL0c554e290fd791243a6443ead757bc66",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.537528917Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "professional_background",\n            "database_name": "Certificados Digitales SENA",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL1a32fc0c11dc96c8af86e76d2e3a1b06",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person",\n            "severity": "unknown",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.794932848Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "personal_identity",\n            "database_name": "Policía Nacional de Colombia",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "DANIEL",\n            "found_last_name": "PERILLA OCAMPO",\n            "found_rfc": "",\n            "id": "DTL2506c29ee2f8afe3dfa1dae30fbddf52",\n            "issued_at": "",\n            "result": "found",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.81398584Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "professional_background",\n            "database_name": "Consulta antecedentes disciplinarios Colombia",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL2afe1d921806d2061ce13b84defa73fd",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.798192725Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "international_background",\n            "database_name": "World Bank Debarred Firms",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL2bc8aae0e1363d65956e4427555fcd31",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.541260667Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "international_background",\n            "database_name": "Federal Bureau Of Prisons",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL2c30c2f61b9ac3433dbff85e3a01d309",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.542345514Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "",\n            "database_name": "Registro Único de Afiliados",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL3e957dc203f7fe5f49469620da2ba796",\n            "issued_at": "",\n            "result": "ignored",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.715970317Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "personal_identity",\n            "database_name": "Lugar de votación",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL3f36182d388da0fa45bf004d75f2e1e5",\n            "issued_at": "",\n            "result": "found",\n            "route": "person",\n            "severity": "none",\n            "tables": [\n                {\n                    "title": "Información general",\n                    "rows": [\n                        {\n                            "cells": [\n                                {\n                                    "label": "NUIP",\n                                    "value": "1143861771"\n                                },\n                                {\n                                    "label": "DEPARTAMENTO",\n                                    "value": "BOGOTA D.C."\n                                },\n                                {\n                                    "label": "MUNICIPIO",\n                                    "value": "BOGOTA. D.C."\n                                },\n                                {\n                                    "label": "PUESTO",\n                                    "value": "HACIENDA SANTA BARBARA"\n                                },\n                                {\n                                    "label": "DIRECCIÓN",\n                                    "value": "CLL 114 CR 6 ENT. ZONA C-CRA 6 No 115-65 ENT. F"\n                                },\n                                {\n                                    "label": "MESA",\n                                    "value": "46"\n                                },\n                                {\n                                    "label": "FECHA INSCRIPCIÓN",\n                                    "value": "Oct 29 2017 12:00AM"\n                                }\n                            ]\n                        }\n                    ]\n                }\n            ],\n            "update_date": "2019-08-08T19:48:03.72155298Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "affiliations_and_insurances",\n            "database_name": "Fondo de Pensiones Públicas",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL583fefc7ff636631c7fb8a65731990e4",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person",\n            "severity": "unknown",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.711765389Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "alert_in_media",\n            "database_name": "Google",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL5bbf3f005f098fe9a78611e7ee1927ca",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.584036916Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "legal_background",\n            "database_name": "Procesos Judiciales",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL5ea28119815396422268ba6c47a2ac18",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.76521174Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "legal_background",\n            "database_name": "Sistema Electrónico de Contratación Pública Colombia",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL5f7fe3a476a9eb2ca5f03cd99db03495",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person",\n            "severity": "unknown",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.719849266Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "personal_identity",\n            "database_name": "Procuraduría",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "DANIEL",\n            "found_last_name": "PERILLA OCAMPO",\n            "found_rfc": "",\n            "id": "DTL657c426daaf23b25c5c0554412e46e0c",\n            "issued_at": "",\n            "result": "found",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.738352721Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "criminal_record",\n            "database_name": "Instituto Nacional Penitenciario y Carcelario",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL6cb0095baf857ed41988efbf00043c2a",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:19.963833191Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "legal_background",\n            "database_name": "Boletín de Deudores Morosos del Estado",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL7b8a285ffd13393fe1f52af8b175e563",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.720675312Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "criminal_record",\n            "database_name": "Policía Nacional de Colombia",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "DANIEL",\n            "found_last_name": "PERILLA OCAMPO",\n            "found_rfc": "",\n            "id": "DTL7c87b3fba1c3b12f4624d5818b84242c",\n            "issued_at": "",\n            "result": "found",\n            "route": "person",\n            "severity": "none",\n            "tables": [\n                {\n                    "title": "Reporte Policía",\n                    "rows": [\n                        {\n                            "cells": [\n                                {\n                                    "label": "Nombre Completo",\n                                    "value": "PERILLA OCAMPO DANIEL"\n                                },\n                                {\n                                    "label": "Resultado",\n                                    "value": "NO TIENE ASUNTOS PENDIENTES CON LAS AUTORIDADES JUDICIALES"\n                                }\n                            ]\n                        }\n                    ]\n                }\n            ],\n            "update_date": "2019-08-08T19:48:03.813979628Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "international_background",\n            "database_name": "Oficina de control de activos extranjeros",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL8045640030144c2fc8881325827cb4ec",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.790974816Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "international_background",\n            "database_name": "United Nations Security Council Consolidate List",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL8b68831f398a6cea0161c1933ae63637",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.541204049Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "international_background",\n            "database_name": "Offshore Leaks Database - Officers",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL8d5eb2af69dd2f18929d05080e519d91",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.556381167Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "affiliations_and_insurances",\n            "database_name": "Afiliados del régimen contributivo y subsidiado",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "DANIEL",\n            "found_last_name": "PERILLA OCAMPO",\n            "found_rfc": "",\n            "id": "DTL8f2dadba8e04240cfda6cbb93b4c21b8",\n            "issued_at": "",\n            "result": "found",\n            "route": "person",\n            "severity": "none",\n            "tables": [\n                {\n                    "title": "Información general",\n                    "rows": [\n                        {\n                            "cells": [\n                                {\n                                    "label": "Tipo de Identificación",\n                                    "value": "CC"\n                                },\n                                {\n                                    "label": "Número de Identificación",\n                                    "value": "1143861771"\n                                },\n                                {\n                                    "label": "Nombres",\n                                    "value": "DANIEL"\n                                },\n                                {\n                                    "label": "Apellidos",\n                                    "value": "PERILLA OCAMPO"\n                                },\n                                {\n                                    "label": "Departamento",\n                                    "value": "BOGOTA D.C."\n                                },\n                                {\n                                    "label": "Municipio",\n                                    "value": "BOGOTA D.C."\n                                }\n                            ]\n                        }\n                    ]\n                },\n                {\n                    "title": "Información afiliación",\n                    "rows": [\n                        {\n                            "cells": [\n                                {\n                                    "label": "Estado",\n                                    "value": "RETIRADO"\n                                },\n                                {\n                                    "label": "Entidad",\n                                    "value": "COMPENSAR E.P.S."\n                                },\n                                {\n                                    "label": "Régimen",\n                                    "value": "CONTRIBUTIVO"\n                                },\n                                {\n                                    "label": "Fecha afiliación efectiva",\n                                    "value": "01/10/2016"\n                                },\n                                {\n                                    "label": "Fecha finalización afiliación",\n                                    "value": "30/04/2018"\n                                },\n                                {\n                                    "label": "Tipo de afiliado",\n                                    "value": "COTIZANTE"\n                                }\n                            ]\n                        }\n                    ]\n                }\n            ],\n            "update_date": "2019-08-08T19:48:03.738153169Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "criminal_record",\n            "database_name": "Sistema Penal Oral Acusatorio Colombiano - Sentencias crímenes contra sindicalistas",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL91324cc91090e4398021e6e025566707",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.5420584Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "international_background",\n            "database_name": "Offshore Leaks Database - Intermediares",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTLa16d8446a8227752aa2ae58b3fc43e5f",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.602335361Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "legal_background",\n            "database_name": "Procesos Judiciales",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTLbdc2f8b9cbbc8fd087c6b6673538219f",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.591445055Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "international_background",\n            "database_name": "Reportados en el sistema financiero de la unión europea",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTLc5fa9dab4b5c374cc2f8bbf9c733c64a",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.538825052Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "criminal_record",\n            "database_name": "Juzgados De Ejecución De Penas Y Medidas De Seguridad",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTLc7071b89f577331c89c0f5104ca43a47",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.813472509Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "legal_background",\n            "database_name": "Sistema Penal Oral Acusatorio Colombiano - Notificación a deudores",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTLc72a9aa99663ab7df2f4f331ad29c964",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.719786828Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "affiliations_and_insurances",\n            "database_name": "Sistema de Selección de Beneficiarios Para Programas Sociales -SISBEN",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTLcbf55abed9129c60243ac47c52ed7767",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person",\n            "severity": "unknown",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.785395167Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "international_background",\n            "database_name": "FBI",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTLd06d79f4d07ef759b43ab15fa9faeda7",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.600501951Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "criminal_record",\n            "database_name": "Procuraduría",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "DANIEL",\n            "found_last_name": "PERILLA OCAMPO",\n            "found_rfc": "",\n            "id": "DTLdf21036f47303e6af8c7f3c91d8e02b5",\n            "issued_at": "",\n            "result": "found",\n            "route": "person",\n            "severity": "none",\n            "tables": [\n                {\n                    "title": "Información general",\n                    "rows": [\n                        {\n                            "cells": [\n                                {\n                                    "label": "Nombre Completo",\n                                    "value": "DANIEL PERILLA OCAMPO"\n                                },\n                                {\n                                    "label": "Descripción",\n                                    "value": "EL CIUDADANO NO PRESENTA ANTECEDENTES"\n                                },\n                                {\n                                    "label": "Resumen",\n                                    "value": ""\n                                }\n                            ]\n                        }\n                    ]\n                }\n            ],\n            "update_date": "2019-08-08T19:48:04.807292878Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "personal_identity",\n            "database_name": "Situación Militar",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "DANIEL",\n            "found_last_name": "PERILLA OCAMPO",\n            "found_rfc": "",\n            "id": "DTLecf4b2fb7632ed4909cd2fa1e3bc8a11",\n            "issued_at": "",\n            "result": "found",\n            "route": "person",\n            "severity": "none",\n            "tables": [\n                {\n                    "title": "Información general",\n                    "rows": [\n                        {\n                            "cells": [\n                                {\n                                    "label": "Nombre",\n                                    "value": "DANIEL PERILLA OCAMPO"\n                                },\n                                {\n                                    "label": "Estado",\n                                    "value": "Citado - Junta para Remisos"\n                                },\n                                {\n                                    "label": "Lugar",\n                                    "value": ""\n                                },\n                                {\n                                    "label": "Dirección",\n                                    "value": ""\n                                },\n                                {\n                                    "label": "Fecha",\n                                    "value": "04/12/2017 6:00 a. m."\n                                },\n                                {\n                                    "label": "Sexo",\n                                    "value": "hombre"\n                                }\n                            ]\n                        }\n                    ]\n                }\n            ],\n            "update_date": "2019-08-08T19:48:03.773359876Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "international_background",\n            "database_name": "Lista de los buscados por Interpol",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTLf22fde71f18770029c48622e28537ad4",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.555362779Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "professional_background",\n            "database_name": "Sistema de Información y Gestión del Empleo Público",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTLf307b6a1cf42013077ceff4db01a99a5",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.524434594Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "international_background",\n            "database_name": "Lista de los mas buscados de la Union Europea",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTLf4331692ddc3f4ab6447461dd73093e8",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.541203842Z"\n        }\n    ],\n    "self": "/v1/checks/CHKb6e4db0cf044d5849a46ffe8a53c4ebe/details",\n    "next": ""\n}',
  ],
})

export type CheckDetails = Schema.Schema.Type<typeof CheckDetailsSchema>

export const CheckDetailsOutputSchema = Schema.Struct({
  details: Schema.Array(CheckDetailsSchema).annotate({ description: 'Detail list' }),
  next: Schema.optionalKey(Schema.String.annotate({ description: 'Next page path' })),
  self: Schema.String.annotate({ description: 'Current page path' }),
}).annotate({ description: 'Represents a list of background check details' })

export type CheckDetailsOutput = Schema.Schema.Type<typeof CheckDetailsOutputSchema>

export const CheckOutputSchema = Schema.Struct({
  check: CheckSchema.annotate({ description: 'Background check data found' }),
  details: Schema.String.annotate({ description: 'Detail path' }),
  self: Schema.String.annotate({ description: 'Background check URL' }),
}).annotate({
  description: 'Represents the result of a background check search',
  jsonSchemaExamples: [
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
  ],
})

export type CheckOutput = Schema.Schema.Type<typeof CheckOutputSchema>

export const ChecksOutputSchema = Schema.Struct({
  checks: Schema.Array(CheckSchema).annotate({ description: 'Background check list in the page' }),
  next: Schema.optionalKey(Schema.String.annotate({ description: 'Next page path' })),
  self: Schema.String.annotate({ description: 'Current page path' }),
}).annotate({ description: 'Represents the results of a background check search' })

export type ChecksOutput = Schema.Schema.Type<typeof ChecksOutputSchema>

export const CommentSchema = Schema.Struct({
  check_id: Schema.String.annotate({ description: 'Background check ID' }),
  content: Schema.String.annotate({ description: 'Comment content' }),
  creation_date: Schema.String.annotate({ description: 'Comment creation date' }),
  id: Schema.String.annotate({ description: 'Comment ID' }),
  parent_id: Schema.optionalKey(Schema.String.annotate({ description: 'Comment parent ID' })),
  update_date: Schema.String.annotate({ description: 'Comment update date' }),
  username: Schema.String.annotate({ description: 'Comment creator username' }),
})

export type Comment = Schema.Schema.Type<typeof CommentSchema>

export const CommentOutputSchema = Schema.Struct({
  comment: CommentSchema.annotate({ description: 'Comment object' }),
  self: Schema.String.annotate({ description: 'Current comment path' }),
}).annotate({ description: 'Represents a comment search result' })

export type CommentOutput = Schema.Schema.Type<typeof CommentOutputSchema>

export const CommentsOutputSchema = Schema.Struct({
  comments: Schema.Array(CommentSchema).annotate({ description: 'Comment list' }),
  next: Schema.String.annotate({ description: 'Next page path' }),
  previous: Schema.String.annotate({ description: 'Previous page path' }),
}).annotate({ description: 'Represents comment search results' })

export type CommentsOutput = Schema.Schema.Type<typeof CommentsOutputSchema>

export const ScoreConfigSchema = Schema.Struct({
  data_set: Schema.String.annotate({ description: 'Background check dataset' }),
  weight: Schema.String.annotate({ description: 'Dataset weight for score calculation' }),
}).annotate({
  description: 'Represents a set of configurations to determine the background check score',
})

export type ScoreConfig = Schema.Schema.Type<typeof ScoreConfigSchema>

export const ConfigSchema = Schema.Struct({
  client_id: Schema.String.annotate({ description: 'Client ID' }),
  config_id: Schema.String.annotate({ description: 'Configuration ID' }),
  score_config: ScoreConfigSchema.annotate({ description: 'Score ID' }),
})

export type Config = Schema.Schema.Type<typeof ConfigSchema>

export const ContinuousCheckEntrySchema = Schema.Struct({
  changes: Schema.optionalKey(
    Schema.Array(ChangeSchema).annotate({ description: 'Change list of background check scores' }),
  ),
  check_id: Schema.optionalKey(Schema.String.annotate({ description: 'Check ID' })),
  continuous_check_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Continuous check ID' }),
  ),
  creation_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Continuous check creation date in RFC3339 format\r\n' }),
  ),
  previous_check_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Previous check ID' }),
  ),
}).annotate({ description: 'Represents to changelog entry of a continuous check' })

export type ContinuousCheckEntry = Schema.Schema.Type<typeof ContinuousCheckEntrySchema>

export const ContinuousCheckSchema = Schema.Struct({
  ContinuousCheckID: Schema.optionalKey(
    Schema.String.annotate({ description: 'Continuous check ID [partition key and sort key]' }),
  ),
  ContinuousCheckStatus: Schema.Literals(['new', 'up', 'down', 'same']).annotate({
    description:
      'Shows whether the background check score rose, fell, stood the same or was just created',
  }),
  CreationDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Continuous check creation date in RFC3339 format' }),
  ),
  Enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates whether continuous check is enabled' }),
  ),
  Frequency: Schema.String.annotate({
    description:
      'Time between background checks. It can be daily, weekly, monthly, yearly or have a custom frequency written as a number accompanied by d: day, w: week, m: month, y: year for instance: 3d: every three days, 2w: every two weeks',
  }),
  History: Schema.optionalKey(
    ContinuousCheckEntrySchema.annotate({ description: 'Background check changelog' }),
  ),
  LastCheckID: Schema.String.annotate({ description: 'Last check ID' }),
  NextRunDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Next background check date, in RFC3339 format (without time)' }),
  ),
  OriginalCheck: Schema.optionalKey(CheckSchema.annotate({ description: 'First check' })),
  UpdateDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Continuous check update date in RFC3339 format' }),
  ),
}).annotate({
  description:
    'Continuous check allows for background checks to be performed on the same people or vehicles periodically and notifies if new information is found. Allowing companies to keep an eye on their workforce or vehicle fleet for any recent wrongdoing they might be involved in.',
})

export type ContinuousCheck = Schema.Schema.Type<typeof ContinuousCheckSchema>

export const CreateAPIKeyInputSchema = Schema.Struct({
  days_exp: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Time in days the API key will be valid for. 365 by default',
  }),
  key_name: Schema.String.annotate({ description: 'API key name' }),
  tenant: Schema.String.annotate({ description: 'API key owner name' }),
  version: Schema.String.annotate({ description: 'API key version. 0 by default' }),
}).annotate({ description: 'Represents information required to create an API key' })

export type CreateAPIKeyInput = Schema.Schema.Type<typeof CreateAPIKeyInputSchema>

export const CreateBehaviorInputSchema = Schema.Struct({
  birth_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Birth date of reported person' }),
  country: Schema.Literals([
    'co',
    've',
    'cl',
    'mx',
    'pe',
    'do',
    'sv',
    'gt',
    'bo',
    'cr',
    'ec',
    'pa',
    'br',
  ]).annotate({ description: 'Document country' }),
  document_id: Schema.String.annotate({ description: 'Person document ID' }),
  document_type: Schema.Literals([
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
  ]).annotate({ description: 'Document type associated with the background check' }),
  email: Schema.String.annotate({ description: 'Reported person e-mail' }),
  feedback_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Behavior report date' }),
  first_name: Schema.String.annotate({ description: 'Person first name' }),
  last_name: Schema.String.annotate({ description: 'Person last name' }),
  phone_number: Schema.optionalKey(
    Schema.String.annotate({ description: 'Phone number of the reported person' }),
  ),
  reason: Schema.Literals([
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
  ]).annotate({ description: 'Report reason' }),
}).annotate({ description: 'Represents paramaters required to give behavior feedback' })

export type CreateBehaviorInput = Schema.Schema.Type<typeof CreateBehaviorInputSchema>

export const CreateCheckInputSchema = Schema.Struct({
  birth_certificate: Schema.optionalKey(
    Schema.String.annotate({ description: 'Person birth certificate' }),
  ),
  company_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Company name "Don\'t forget this required field to complete background checks in Brazil"',
    }),
  ),
  country: Schema.Literals(['ALL', 'BR', 'CL', 'CO', 'CR', 'EC', 'MX', 'PE', 'AR']).annotate({
    description: 'Document country',
  }),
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
  diplomatic_id: Schema.optionalKey(Schema.String.annotate({ description: 'Diplomatic ID' })),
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
    Schema.Boolean.annotate({
      description:
        'Forces a new background check creation when true. Reuses recently created background checks otherwise',
    }),
  ),
  foreign_id: Schema.optionalKey(Schema.String.annotate({ description: 'Person foreign ID' })),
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
  native_country: Schema.optionalKey(Schema.String.annotate({ description: 'Country of birth' })),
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
    Schema.String.annotate({ description: 'Report ID the background check will be inserted into' }),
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
    Schema.Boolean.annotate({
      description:
        'Indicates whether the person subject to the validation authorized the validation. Must be true in order to proceed [Required for API key V1 or later]',
    }),
  ),
  vehicle_id: Schema.optionalKey(Schema.String.annotate({ description: 'Vehicle license plate' })),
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
})

export type CreateCheckInput = Schema.Schema.Type<typeof CreateCheckInputSchema>

export const CreateCommentInputSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.Unknown.annotate({ description: 'Comment content' })),
}).annotate({ description: 'Represents paramaters required to create a comment' })

export type CreateCommentInput = Schema.Schema.Type<typeof CreateCommentInputSchema>

export const CreateConfigInputSchema = Schema.Struct({
  country: Schema.Literals(['ALL', 'BR', 'CL', 'CO', 'CR', 'EC', 'MX', 'PE', 'AR']).annotate({
    description:
      'Country where this set of rules applies. Use "all" if the check type searches by name by relying on international databases',
  }),
  dataset_affiliations_and_insurances: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'Affiliation and insurance weight for score calculation. From 0 to 1',
    }),
  ),
  dataset_alert_in_media: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Alert in media weight for score calculation. From 0 to 1' }),
  ),
  dataset_business_background: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Business background weight for score calculation. From 0 to 1' }),
  ),
  dataset_criminal_record: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Criminal record weight for score calculation. From 0 to 1' }),
  ),
  dataset_driving_licenses: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Driving license weight for score calculation. From 0 to 1' }),
  ),
  dataset_international_background: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'International background weight for score calculation. From 0 to 1',
    }),
  ),
  dataset_legal_background: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Legal background weight for score calculation. From 0 to 1' }),
  ),
  dataset_personal_identity: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Personal identity weight for score calculation. From 0 to 1' }),
  ),
  dataset_professional_background: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'Professional background weight for score calculation. From 0 to 1',
    }),
  ),
  dataset_taxes_and_finances: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'Taxes and financial background weight for score calculation. From 0 to 1',
    }),
  ),
  dataset_traffic_fines: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Traffic fines weight for score calculation. From 0 to 1' }),
  ),
  dataset_vehicle_information: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Vehicle information weight for score calculation. From 0 to 1' }),
  ),
  dataset_vehicle_permits: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'Vehicle certificate background weight for score calculation. From 0 to 1',
    }),
  ),
  type: Schema.String.annotate({
    description: 'Score configuration name. It cannot be person, vehicle, or company',
  }),
}).annotate({ description: 'Represents paramaters required to create a score configuration' })

export type CreateConfigInput = Schema.Schema.Type<typeof CreateConfigInputSchema>

export const CreateContinuousCheckInputSchema = Schema.Struct({
  check_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Background checks to be processed recurrently' }),
  ),
  frequency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time between background checks. It can be daily, weekly, monthly, yearly or have a custom frequency written as a number accompanied by d: day, w: week, m: month, y: year for instance: 3d: every three days, 2w: every two weeks',
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates whether the background checks must be processed recurrently (enabled | disabled)',
    }),
  ),
}).annotate({ description: ' Represents to CreateContinuousCheckInput' })

export type CreateContinuousCheckInput = Schema.Schema.Type<typeof CreateContinuousCheckInputSchema>

export const CreateHookInputSchema = Schema.Struct({
  actions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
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
}).annotate({ description: 'Creates a hook related to previous created check.' })

export type CreateHookInput = Schema.Schema.Type<typeof CreateHookInputSchema>

export const CreateReportInputSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Report name' }),
}).annotate({ description: 'Represents paramaters required to create a report' })

export type CreateReportInput = Schema.Schema.Type<typeof CreateReportInputSchema>

export const CreateRuleInputSchema = Schema.Struct({
  label: Schema.String.annotate({ description: 'Used on the scores that fulfil this rule' }),
  level: Schema.Literals(['danger', 'warning', 'success', 'info']).annotate({
    description: 'Rule nature',
  }),
  operation: Schema.Literals(['==', '>=', '>', '<', '<=']).annotate({
    description: 'Comparison between the rule and score values',
  }),
  value: Schema.Number.annotate({ description: 'Rule value' }),
}).annotate({ description: 'Represents paramaters required to create a rule' })

export type CreateRuleInput = Schema.Schema.Type<typeof CreateRuleInputSchema>

export const CreateUserInputSchema = Schema.Struct({
  country: Schema.String.annotate({ description: 'User country' }),
  email: Schema.String.annotate({ description: 'User account email' }),
  phone_number: Schema.String.annotate({
    description: 'User phone number (including country code)',
  }),
  tenant: Schema.String.annotate({ description: 'Account name' }),
}).annotate({
  description: 'Represents the inputs required to create a user for an API-key version',
})

export type CreateUserInput = Schema.Schema.Type<typeof CreateUserInputSchema>

export const DatabaseSchema = Schema.Struct({
  data_sets: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of data sets fed by the database. It can contain ``affiliations_and_insurances``, ``alert_in:media``, ``business_background``, ``criminal_record``, ``driving_licenses``, ``international_background``, ``legal_background``, ``personal_identity``, ``permiso_de_circulación_covid-19``, ``professional_background``, ``traffic_fines``, ``vehicle_information``, ``vehicle_permits``, ``behaviour_and_reputation``, or ``taxes_and_finances``',
    }),
  ),
  database_id: Schema.optionalKey(Schema.String.annotate({ description: 'Database identifier' })),
  database_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Database name. Do not use this field to identify the database as it might change, use database_id instead',
    }),
  ),
  hourly_status: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'An hourly list of the database statuses. The ``operational`` status means the database executions were at least 90% successful, ``degraded_performance`` means the database executions were from 50 to 90% successful, ``partial_outage`` means the database executions were from 10 to 50% sucessful, ``major_outage`` means the database executions were under 10% successful. ``under_maintenance`` means the database is temporarily out of service for maintenance, ``deprecated`` means the database is permanently out of service, ``undetermined`` means there was no enough data to assess the database status',
    }),
  ),
}).annotate({ description: 'Represents a database as well as an hourly status' })

export type Database = Schema.Schema.Type<typeof DatabaseSchema>

export const DeleteAPIKeyInputSchema = Schema.Struct({
  key_name: Schema.String.annotate({ description: 'Key name' }),
}).annotate({ description: 'Represents the input required to delete an API Key' })

export type DeleteAPIKeyInput = Schema.Schema.Type<typeof DeleteAPIKeyInputSchema>

export const DeleteConfigInputSchema = Schema.Struct({}).annotate({
  description: 'Represents the inputs required to delete a Custom Type',
})

export type DeleteConfigInput = Schema.Schema.Type<typeof DeleteConfigInputSchema>

export const DeleteUserInputSchema = Schema.Struct({
  email: Schema.String.annotate({ description: 'email of the API key user' }),
}).annotate({ description: 'Repersents the input required to delete an API key user' })

export type DeleteUserInput = Schema.Schema.Type<typeof DeleteUserInputSchema>

export const ErrorSchema = Schema.Struct({
  code: Schema.String.annotate({ description: 'Error code' }),
  message: Schema.String.annotate({ description: 'Message describing the error' }),
}).annotate({
  description:
    'The error type is returned when an error occurred in the platform.\n\nError codes include:\n\n- 10404: resource was not found',
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const GetContiuousCheckHistoryOutputSchema = Schema.Struct({
  history: Schema.Array(ChangeSchema).annotate({
    description: 'List of background check changelogs',
  }),
  next: Schema.optionalKey(Schema.String.annotate({ description: 'Next page URL' })),
  self: Schema.optionalKey(Schema.String.annotate({ description: 'Current page URL' })),
}).annotate({ description: 'GetContiuousCheckHistoryOutput' })

export type GetContiuousCheckHistoryOutput = Schema.Schema.Type<
  typeof GetContiuousCheckHistoryOutputSchema
>

export const GetHealthDashboardInputSchema = Schema.Struct({
  country: Schema.String.annotate({
    description: 'Database country in ISO 3166 code. Must be in all caps.',
  }),
  unixTimestampSeconds: Schema.String.annotate({
    description: 'Unix timestamp. Send the current time to know the status',
  }),
  unixtimezoneOffsetSeconds: Schema.String.annotate({
    description:
      'Offset between the local time and the UTC time in seconds. (e.g., Colombia is located at UTC -18000 seconds)',
  }),
}).annotate({ description: 'Represents the input required for health dashboard searches' })

export type GetHealthDashboardInput = Schema.Schema.Type<typeof GetHealthDashboardInputSchema>

export const HookSchema = Schema.Struct({
  actions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Actions you want to be notified. Possible inputs are created, started, and finished or any combination of those three',
    }),
  ),
  event_type: Schema.optionalKey(
    Schema.Literals(['all', 'check']).annotate({
      description:
        'Entity events you want to be notified. If all is selected, there is no need to enter actions',
    }),
  ),
  signing_key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Secret random hexadecimal key used to sign the event and confirm its legitimacy. Signing keys are used to decode the JWT you get as payload from events',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['enabled', 'disabled']).annotate({
      description: 'indicates whether the hook is active or not. enabled by default',
    }),
  ),
  subscriber_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Platform with an endpoint ready to process the information. Only web is supported currently',
    }),
  ),
  subscriber_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Link where notification requests will be sent, required when subscriber_type is web',
    }),
  ),
}).annotate({ description: 'Represents a hook configuration' })

export type Hook = Schema.Schema.Type<typeof HookSchema>

export const HookOutputSchema = Schema.Struct({
  hooks: Schema.optionalKey(
    Schema.Array(HookSchema).annotate({ description: 'List of hooks in current page.' }),
  ),
  next: Schema.optionalKey(Schema.String.annotate({ description: 'Next page URL' })),
  self: Schema.optionalKey(Schema.String.annotate({ description: 'Current page URL' })),
  signing_key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'HMAC key needed to decode the JWTs you will receive. All events are sent in JWT format, this key is needed in order to ensure that only authorized users can decode the information.',
    }),
  ),
}).annotate({ description: 'Represents the output of lists hooks request.' })

export type HookOutput = Schema.Schema.Type<typeof HookOutputSchema>

export const ListContinuousChecksOutputSchema = Schema.Struct({
  continuous_checks: Schema.optionalKey(
    Schema.Array(CheckSchema).annotate({
      description: 'List of continuous checks in current page\r\n\r\nDefault: all',
    }),
  ),
  next: Schema.optionalKey(Schema.String.annotate({ description: 'Next page URL' })),
  self: Schema.optionalKey(Schema.String.annotate({ description: 'Current page URL' })),
}).annotate({ description: 'Represents to ListContinuousChecksOutput' })

export type ListContinuousChecksOutput = Schema.Schema.Type<typeof ListContinuousChecksOutputSchema>

export const ReportSchema = Schema.Struct({
  created_by: Schema.optionalKey(
    Schema.String.annotate({ description: 'name of the user who created the report' }),
  ),
  created_checks_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Amount of created checks. Returned only when a file is uploaded',
    }),
  ),
  creation_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Report creation date' }),
  has_data: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates whether the report has an associated file' }),
  ),
  id: Schema.String.annotate({ description: 'Report ID' }),
  invalid_checks_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'number of invalid rows in the uploaded file. Returned only when a file is uploaded',
    }),
  ),
  name: Schema.String.annotate({ description: 'Report name' }),
  size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Uploaded file row count. Returned only when a file is uploaded',
    }),
  ),
  update_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Latest modification date of the report' }),
}).annotate({ description: 'Represents reports' })

export type Report = Schema.Schema.Type<typeof ReportSchema>

export const ReportOutputSchema = Schema.Struct({
  checks: Schema.String.annotate({ description: 'Path to background check list' }),
  report: ReportSchema.annotate({ description: 'Report searched' }),
  self: Schema.optionalKey(Schema.String.annotate({ description: 'Path to this resource' })),
}).annotate({ description: 'Reprents the report creation result' })

export type ReportOutput = Schema.Schema.Type<typeof ReportOutputSchema>

export const ReportsOutputSchema = Schema.Struct({
  next: Schema.optionalKey(Schema.String.annotate({ description: 'Next page path' })),
  reports: Schema.Array(ReportSchema).annotate({ description: 'Report list' }),
  self: Schema.String.annotate({ description: 'Current page path' }),
}).annotate({ description: 'Represents the result of report searches' })

export type ReportsOutput = Schema.Schema.Type<typeof ReportsOutputSchema>

export const RuleSchema = Schema.Struct({
  level: Schema.Literals(['danger', 'warning', 'success', 'info']).annotate({
    description: 'Rule nature',
  }),
  operation: Schema.Literals(['==', '>=', '>', '<', '<=']).annotate({
    description: 'Comparison between the rule and score values',
  }),
  outcome_label: Schema.optionalKey(
    Schema.String.annotate({ description: 'Used on the scores that fulfil this rule' }),
  ),
  value: Schema.Number.annotate({ description: 'Rule value' }),
}).annotate({ description: 'Represents a rule' })

export type Rule = Schema.Schema.Type<typeof RuleSchema>

export const RuleOutputSchema = Schema.Struct({
  rule: RuleSchema.annotate({ description: 'Rule object' }),
  self: Schema.String.annotate({ description: 'Path to this rule' }),
}).annotate({ description: 'Represents the result of a rule search' })

export type RuleOutput = Schema.Schema.Type<typeof RuleOutputSchema>

export const ScoreConfigOutputSchema = Schema.Struct({
  ScoreConfigByCountry: Schema.optionalKey(
    Schema.Array(ScoreConfigSchema).annotate({
      description: 'List of score configs that apply for the country',
    }),
  ),
}).annotate({ description: 'Represents a list of score configurations that apply in the country' })

export type ScoreConfigOutput = Schema.Schema.Type<typeof ScoreConfigOutputSchema>

export const ScoreConfigsOutputSchema = Schema.Struct({
  score_configs: Schema.Array(ScoreConfigOutputSchema).annotate({
    description: 'The list of score configs',
  }),
}).annotate({ description: 'The result of an operation that returns multiple score configs' })

export type ScoreConfigsOutput = Schema.Schema.Type<typeof ScoreConfigsOutputSchema>

export const SubscriberSchema = Schema.Struct({
  url: Schema.String.annotate({
    description: 'Link where notification requests will be sent in case subscriber_type is web',
  }),
}).annotate({ description: 'Subscriber attribute that depends on the subscriber_type.' })

export type Subscriber = Schema.Schema.Type<typeof SubscriberSchema>

export const UpdateAPIKeyInputSchema = Schema.Struct({
  api_key_version: Schema.String.annotate({ description: 'API key Version' }),
  key_name: Schema.String.annotate({ description: 'API key name' }),
}).annotate({ description: 'Represents the input required to update an API key' })

export type UpdateAPIKeyInput = Schema.Schema.Type<typeof UpdateAPIKeyInputSchema>

export const UpdateContinuousCheckInputSchema = Schema.Struct({
  frequency: Schema.String.annotate({ description: 'Time between background checks' }),
  status: Schema.Literals(['enabled', 'disabled']).annotate({
    description: 'Indicates whether the background checks must be processed recurrently',
  }),
}).annotate({ description: ' Represents to UpdateContinuousCheckInput' })

export type UpdateContinuousCheckInput = Schema.Schema.Type<typeof UpdateContinuousCheckInputSchema>

export const UserSchema = Schema.Struct({
  email: Schema.optionalKey(Schema.String.annotate({ description: 'User email' })),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the user is allowed to access or not',
    }),
  ),
  user_creation_date: Schema.optionalKey(
    Schema.String.annotate({ description: 'Date on which the user was created' }),
  ),
  user_status: Schema.optionalKey(
    Schema.Literals(['FORCE_CHANGE_PASSWORD', 'CONFIRMED']).annotate({
      description: 'Indicates whether the user is confirmed or needs to change their password',
    }),
  ),
  username: Schema.optionalKey(Schema.String.annotate({ description: 'Username' })),
}).annotate({ description: 'Represents a user of API-key access control' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const ApiKeySecurityScheme = {
  description:
    'To authenticate a request, the `Truora-API-Key` header must be provided along with the user API key.\n\nAn API key is a unique [**JWT**](https://en.wikipedia.org/wiki/JSON_Web_Token) linked to a user account.\n',
  in: 'header',
  name: 'Truora-API-Key',
  type: 'apiKey',
}

export const postV1BehaviorHandler = defineHandler({
  form: Schema.toStandardSchemaV1(CreateBehaviorInputSchema),
  response: Schema.toStandardSchemaV1(BehaviourOutputSchema),
})

export const getV1ChecksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start_key: Schema.optionalKey(Schema.String),
      report_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ChecksOutputSchema),
})

export const postV1ChecksHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'truora-priority': Schema.optionalKey(Schema.Literals(['low', 'medium', 'high'])),
    }),
  ),
  form: Schema.toStandardSchemaV1(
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
      country: Schema.Literals(['ALL', 'BR', 'CL', 'CO', 'CR', 'EC', 'MX', 'PE', 'AR']).annotate({
        description: 'Document country',
      }),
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
      diplomatic_id: Schema.optionalKey(Schema.String.annotate({ description: 'Diplomatic ID' })),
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
      foreign_id: Schema.optionalKey(Schema.String.annotate({ description: 'Person foreign ID' })),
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
  response: Schema.toStandardSchemaV1(CheckOutputSchema),
})

export const getV1ChecksHealthHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      country: Schema.optionalKey(Schema.String),
      unixTimestampSeconds: Schema.optionalKey(Schema.String),
      unixtimezoneOffsetSeconds: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(DatabaseSchema)),
})

export const getV1ChecksCheckIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ check_id: Schema.String })),
  response: Schema.toStandardSchemaV1(CheckOutputSchema),
})

export const getV1ChecksCheckIdDetailsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ check_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start_key: Schema.optionalKey(Schema.String),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CheckDetailsOutputSchema),
})

export const getV1ChecksCheckIdPdfHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ check_id: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
})

export const postV1ChecksCheckIdPdfHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ check_id: Schema.String })),
})

export const getV1ConfigHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ start_key: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(ScoreConfigsOutputSchema),
})

export const putV1ConfigHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      country: Schema.Literals(['ALL', 'BR', 'CL', 'CO', 'CR', 'EC', 'MX', 'PE', 'AR']).annotate({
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          )
          .annotate({ description: 'Alert in media weight for score calculation. From 0 to 1' }),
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          )
          .annotate({ description: 'Criminal record weight for score calculation. From 0 to 1' }),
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          )
          .annotate({ description: 'Driving license weight for score calculation. From 0 to 1' }),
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          )
          .annotate({ description: 'Legal background weight for score calculation. From 0 to 1' }),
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          )
          .annotate({ description: 'Personal identity weight for score calculation. From 0 to 1' }),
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          )
          .annotate({
            description: 'Taxes and financial background weight for score calculation. From 0 to 1',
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          )
          .annotate({
            description: 'Vehicle certificate background weight for score calculation. From 0 to 1',
          }),
      ),
      type: Schema.String.annotate({
        description: 'Score configuration name. It cannot be person, vehicle, or company',
      }),
    }).annotate({ description: 'Represents paramaters required to create a score configuration' }),
  ),
})

export const postV1ConfigHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      country: Schema.Literals(['ALL', 'BR', 'CL', 'CO', 'CR', 'EC', 'MX', 'PE', 'AR']).annotate({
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          )
          .annotate({ description: 'Alert in media weight for score calculation. From 0 to 1' }),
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          )
          .annotate({ description: 'Criminal record weight for score calculation. From 0 to 1' }),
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          )
          .annotate({ description: 'Driving license weight for score calculation. From 0 to 1' }),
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          )
          .annotate({ description: 'Legal background weight for score calculation. From 0 to 1' }),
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          )
          .annotate({ description: 'Personal identity weight for score calculation. From 0 to 1' }),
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          )
          .annotate({
            description: 'Taxes and financial background weight for score calculation. From 0 to 1',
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          )
          .annotate({
            description: 'Vehicle certificate background weight for score calculation. From 0 to 1',
          }),
      ),
      type: Schema.String.annotate({
        description: 'Score configuration name. It cannot be person, vehicle, or company',
      }),
    }).annotate({ description: 'Represents paramaters required to create a score configuration' }),
  ),
  response: Schema.toStandardSchemaV1(ScoreConfigOutputSchema),
})

export const deleteV1ConfigHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.String,
      country: Schema.optionalKey(
        Schema.Literals(['BR', 'CL', 'CO', 'CR', 'EC', 'MX', 'PE', 'ALL']),
      ),
    }),
  ),
})

export const getV1ContinuousChecksHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ListContinuousChecksOutputSchema),
})

export const postV1ContinuousChecksHandler = defineHandler({
  form: Schema.toStandardSchemaV1(CreateContinuousCheckInputSchema),
  response: Schema.toStandardSchemaV1(ContinuousCheckSchema),
})

export const getV1ContinuousChecksContinuousCheckIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(ContinuousCheckSchema),
})

export const putV1ContinuousChecksContinuousCheckIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  form: Schema.toStandardSchemaV1(UpdateContinuousCheckInputSchema),
  response: Schema.toStandardSchemaV1(ContinuousCheckSchema),
})

export const getV1ContinuousChecksContinuousCheckIdHistoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ continuous_check_id: Schema.String })),
  response: Schema.toStandardSchemaV1(GetContiuousCheckHistoryOutputSchema),
})

export const getV1HooksHandler = defineHandler({
  response: Schema.toStandardSchemaV1(HookOutputSchema),
})

export const postV1HooksHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      actions: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
  response: Schema.toStandardSchemaV1(HookSchema),
})

export const putV1HooksHookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ hook_id: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      actions: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
})

export const deleteV1HooksHookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ hook_id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getV1ReportsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start_key: Schema.optionalKey(Schema.String),
      username: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ReportsOutputSchema),
})

export const postV1ReportsHandler = defineHandler({
  form: Schema.toStandardSchemaV1(CreateReportInputSchema),
  response: Schema.toStandardSchemaV1(ReportOutputSchema),
})

export const getV1ReportsReportIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ report_id: Schema.String })),
  response: Schema.toStandardSchemaV1(ReportOutputSchema),
})

export const postV1ReportsReportIdUploadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ report_id: Schema.String })),
  form: Schema.toStandardSchemaV1(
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
    }).annotate({ description: 'Represents the parameters required to perform a batch upload' }),
  ),
  response: Schema.toStandardSchemaV1(ReportOutputSchema),
})
