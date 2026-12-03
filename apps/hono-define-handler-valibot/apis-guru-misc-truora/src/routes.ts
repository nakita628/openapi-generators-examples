import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const APIKeySchema = v.pipe(
  v.partial(
    v.object({
      api_key_previous_version: v.pipe(
        v.string(),
        v.description('Previous version of the API key'),
      ),
      api_key_version: v.pipe(v.string(), v.description('API key version')),
      client_id: v.pipe(v.string(), v.description('Client ID of the API Key')),
      creation_date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('API key creation date'),
      ),
      expiration_date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('Expiration date of the API key'),
      ),
      key_name: v.pipe(v.string(), v.description('Key name, equals user_key_name normalized')),
      update_date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('Date when the API key version was changed'),
      ),
      user_key_name: v.pipe(v.string(), v.description('User name of the API key')),
    }),
  ),
  v.description('Represents the data contained in an API key'),
)

export type APIKey = v.InferOutput<typeof APIKeySchema>

export const APIKeyVersionChangelogSchema = v.pipe(
  v.partial(
    v.object({
      added: v.pipe(v.array(v.string()), v.description('List of added features')),
      changed: v.pipe(v.array(v.string()), v.description('List of changed features')),
      deprecated: v.pipe(v.array(v.string()), v.description('List of deprecated features')),
      fixed: v.pipe(v.array(v.string()), v.description('List of fixed features')),
      notes: v.pipe(v.string(), v.description('Additional notes')),
      removed: v.pipe(v.array(v.string()), v.description('List of removed features')),
      security: v.pipe(v.array(v.string()), v.description('List of security features added')),
    }),
  ),
  v.description('Represents changes made to a API key version'),
)

export type APIKeyVersionChangelog = v.InferOutput<typeof APIKeyVersionChangelogSchema>

export const APIKeyVersionSchema = v.pipe(
  v.partial(
    v.object({
      changelog: v.pipe(
        APIKeyVersionChangelogSchema,
        v.description('Changes made to the API key version'),
      ),
      expiration_date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('Expiration date of the API key version'),
      ),
      release_date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('Release date of the API key version'),
      ),
      version: v.pipe(v.string(), v.description('API key version')),
    }),
  ),
  v.description('Represents an API key version'),
)

export type APIKeyVersion = v.InferOutput<typeof APIKeyVersionSchema>

export const BatchUploadInputSchema = v.pipe(
  v.object({ file: v.pipe(v.array(v.file()), v.description('Uploaded file name')) }),
  v.description('Represents the parameters required to perform a batch upload'),
)

export type BatchUploadInput = v.InferOutput<typeof BatchUploadInputSchema>

export const BehaviorSchema = v.pipe(
  v.object({
    birth_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Birth date of reported person'),
    ),
    country: v.pipe(
      v.picklist(['co', 've', 'cl', 'mx', 'pe', 'do', 'sv', 'gt', 'bo', 'cr', 'ec', 'pa', 'br']),
      v.description('Document country'),
    ),
    creation_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Feedback creation date'),
      ),
    ),
    document_id: v.pipe(v.string(), v.description('Person document ID')),
    document_type: v.pipe(
      v.picklist([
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
      ]),
      v.description('Document type associated with the background check'),
    ),
    email: v.pipe(v.string(), v.description('Reported person e-mail')),
    feedback_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Behavior report date'),
    ),
    first_name: v.pipe(v.string(), v.description('Person first name')),
    last_name: v.pipe(v.string(), v.description('Person last name')),
    phone_number: v.optional(
      v.pipe(v.string(), v.description('Phone number of the reported person')),
    ),
    reason: v.pipe(v.string(), v.description('Report reason')),
  }),
  v.description('Represents behaviour reports'),
)

export type Behavior = v.InferOutput<typeof BehaviorSchema>

export const BehaviourOutputSchema = v.pipe(
  v.object({
    behavior: v.pipe(v.array(BehaviorSchema), v.description('Behavior list')),
    self: v.pipe(v.string(), v.description('Path to this resource')),
  }),
  v.description('Represents behaviour search results'),
)

export type BehaviourOutput = v.InferOutput<typeof BehaviourOutputSchema>

type ChangeType = {
  dataset_score_changes?: number | undefined
  score_changes?: ChangeType[] | undefined
}

export const ChangeSchema: v.GenericSchema<ChangeType> = v.pipe(
  v.partial(
    v.object({
      dataset_score_changes: v.pipe(v.number(), v.description('Old and new score map by dataset')),
      score_changes: v.pipe(
        v.array(v.lazy(() => ChangeSchema)),
        v.description('Old and new score list'),
      ),
    }),
  ),
  v.description('Represents changes in check scores between continuous checks'),
)

export type Change = v.InferOutput<typeof ChangeSchema>

export const NameFoundSchema = v.pipe(
  v.object({
    count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Times this name was found during the background check process'),
    ),
    first_name: v.pipe(v.string(), v.description('First name found in the background check')),
    last_name: v.pipe(v.string(), v.description('Last name found in the background check')),
  }),
  v.description('Represents names found during the process'),
)

export type NameFound = v.InferOutput<typeof NameFoundSchema>

export const CompanySummarySchema = v.pipe(
  v.partial(
    v.object({
      names_found: v.pipe(
        v.array(NameFoundSchema),
        v.description('Names found during the background check process'),
      ),
    }),
  ),
  v.description('Represents the summary of a company background check'),
)

export type CompanySummary = v.InferOutput<typeof CompanySummarySchema>

export const ScoreDetailSchema = v.pipe(
  v.object({
    result: v.pipe(
      v.picklist(['pending', 'found', 'not_found', 'error', 'delayed', 'ignored']),
      v.description(
        'Overall result of the data collected. If at least one collected data status is found, the result will be found, otherwise, it will be the most frecuent status',
      ),
    ),
    score: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Dataset score. Number between 0 and 1 where 1 is the best score.'),
    ),
    severity: v.pipe(
      v.picklist(['unknown', 'none', 'very_low', 'low', 'medium', 'high', 'very_high']),
      v.description(
        'Risk asociated with each category for the search according to the information found. None is returned when the person, vehicle or company is in the clear. Unknown is returned when the score is none',
      ),
    ),
  }),
  v.description('Represents score detail of a background check'),
  v.metadata({ examples: [{ result: 'not_found', score: 1, severity: 'none' }] }),
)

export type ScoreDetail = v.InferOutput<typeof ScoreDetailSchema>

export const ScoreSchema = v.pipe(
  v.object({
    by_id: v.pipe(
      ScoreDetailSchema,
      v.description('Dataset score detail of the background check result by identity document'),
    ),
    by_name: v.pipe(
      ScoreDetailSchema,
      v.description('Score detail of the background check results by name. Might include homonyms'),
    ),
    data_set: v.pipe(
      v.picklist([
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
      ]),
      v.description('Dataset summed up to create the score'),
    ),
    result: v.optional(
      v.pipe(
        v.picklist(['pending', 'found', 'not_found', 'error', 'delayed', 'ignored']),
        v.description(
          'Overall result of the data collected. If at least one collected data status is found, the result will be found, otherwise, it will be the most frecuent status',
        ),
      ),
    ),
    score: v.pipe(
      v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
        v.minValue(0),
        v.maxValue(1),
      ),
      v.description('Dataset score. Number between 0 and 1 where 1 is the best score.'),
    ),
    severity: v.pipe(
      v.picklist(['unknown', 'none', 'very_low', 'low', 'medium', 'high', 'very_high']),
      v.description(
        'Risk asociated with each category for the search according to the information found. None is returned when the person, vehicle or company is in the clear. Unknown is returned when the score is none due to a problem with one of the searches',
      ),
    ),
  }),
  v.description(
    'Represents dataset scores. A score is a number between 0 and 1 that indicates how trustworthy the person, vehicle, or company is accordig to the result of the background check. Severity represents the risk associated with each dataset according to the background check. Keep in mind that you should use either the score or the severity but not both',
  ),
)

export type Score = v.InferOutput<typeof ScoreSchema>

export const StatusSchema = v.pipe(
  v.partial(
    v.object({
      data_set: v.pipe(
        v.picklist([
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
        ]),
        v.description('Background check dataset'),
      ),
      database_id: v.pipe(
        v.string(),
        v.description('Database ID. Can be used to verify the database status'),
      ),
      database_name: v.pipe(
        v.string(),
        v.description(
          'Background check database name. Do not use this field to identify the database as it may change during the check execution. Use database_id instead',
        ),
      ),
      invalid_inputs: v.pipe(
        v.array(v.string()),
        v.description('List of missing or invalid inputs'),
      ),
      status: v.pipe(
        v.picklist(['not_started', 'completed', 'expired', 'error', 'delayed', 'skipped']),
        v.description(
          'Result status of the background check. **Not_started** means the background check is still in queue, since there is a limit of background checks that can be processed simultaneously, **completed** means the search finished successfully, **error** means the search failed, **expired** means the search took too long to finish and therefore failed, **skipped** means the search failed because a wrong number or type of parameters was provided, **delayed** means the search is waiting for an additional requirement to be met and can last up to 3 days',
        ),
      ),
    }),
  ),
  v.description('Represents the status of databases used to generate background checks'),
  v.metadata({
    examples: [
      {
        data_set: 'criminal record',
        database_id: 'DBI1234',
        database_name: 'Police Records',
        invalid_inputs: ['first_name', 'last_name'],
        status: 'completed',
      },
    ],
  }),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const SummarySchema = v.pipe(
  v.object({
    date_of_birth: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Person date of birth in RFC3339 format'),
      ),
    ),
    death_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Person date of death'),
      ),
    ),
    drivers_license: v.optional(v.pipe(v.string(), v.description("Person driver's license"))),
    gender: v.optional(v.pipe(v.picklist(['male', 'female']), v.description('Person gender'))),
    identity_status: v.optional(
      v.pipe(
        v.picklist(['found', 'not_found', 'dead']),
        v.description('Indicates whether a person was found, found as dead or not found at all'),
      ),
    ),
    names_found: v.pipe(
      v.array(NameFoundSchema),
      v.description('Names found during the background check process'),
    ),
    nss: v.optional(
      v.pipe(v.string(), v.description('Social security number of the person (Mexico)')),
    ),
    rfc: v.optional(
      v.pipe(v.string(), v.description('Federal taxpayer registration number of the person')),
    ),
  }),
  v.description('Represents a background check summary'),
)

export type Summary = v.InferOutput<typeof SummarySchema>

export const VehicleSummarySchema = v.pipe(
  v.partial(
    v.object({
      capacity: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of passengers allowed to travel in the vehicle'),
      ),
      color: v.pipe(v.string(), v.description('Vehicle color')),
      license_plate: v.pipe(v.string(), v.description('Vehicle license plate')),
      manufacturer: v.pipe(v.string(), v.description('Vehicle manufacturer')),
      model: v.pipe(v.string(), v.description('Vehicle model')),
      number_of_doors: v.pipe(v.pipe(v.number(), v.integer()), v.description('Vehicle door count')),
      obligatory_insurance_expiration_date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('Expiration date of the vehicle compulsory insurance '),
      ),
      obligatory_insurance_status: v.pipe(
        v.string(),
        v.description('Status of the vehicle compulsory insurances'),
      ),
      service_type: v.pipe(v.string(), v.description('Vehicle service type')),
      vehicle_category: v.pipe(v.string(), v.description('Vehicle category')),
      vehicle_id: v.pipe(v.string(), v.description('Vehicle ID')),
      vehicle_type: v.pipe(v.string(), v.description('Vehicle type')),
      year: v.pipe(v.pipe(v.number(), v.integer()), v.description('Vehicle model year')),
    }),
  ),
  v.description('Represents the summary of a vehicle background check'),
)

export type VehicleSummary = v.InferOutput<typeof VehicleSummarySchema>

export const WrongInputSchema = v.pipe(
  v.partial(
    v.object({
      Input: v.pipe(
        v.literal('document_expedition_date'),
        v.description('Parameter entered that differs from the information obtained'),
      ),
    }),
  ),
  v.description(
    'Represents a parameter entered during the background check creation that does not match the information obtained',
  ),
  v.metadata({ examples: [{ input: 'document_expedition_date' }] }),
)

export type WrongInput = v.InferOutput<typeof WrongInputSchema>

export const CheckSchema = v.pipe(
  v.object({
    birth_certificate: v.optional(v.pipe(v.string(), v.description('Person birth certificate'))),
    check_id: v.pipe(v.string(), v.description('Background check ID')),
    company_summary: v.optional(
      v.pipe(
        CompanySummarySchema,
        v.description('Summary of the company background check process'),
      ),
    ),
    country: v.pipe(
      v.picklist(['ALL', 'BR', 'CL', 'CO', 'CR', 'EC', 'MX', 'PE', 'AR']),
      v.description('ID Document country'),
    ),
    creation_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Background check creation date'),
    ),
    date_of_birth: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Person birthdate. Shown only if provided during check creation. YYYY-MM-DD format',
        ),
      ),
    ),
    diplomatic_id: v.optional(v.pipe(v.string(), v.description('Person diplomatic id'))),
    driver_license: v.optional(v.pipe(v.string(), v.description("Person driver's license"))),
    first_name: v.optional(
      v.pipe(
        v.string(),
        v.description('Person or entity first name. Shown only if provided during check creation'),
      ),
    ),
    foreign_id: v.optional(v.pipe(v.string(), v.description('Person foreign identification'))),
    homonym_probability: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          '[Experimental] Analyzes the probability that the results by name are attributed to a homonym. Number between 0 and 1 where 1 is the the greatest probability',
        ),
      ),
    ),
    homonym_score: v.optional(
      v.pipe(
        v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
          v.minValue(0),
          v.maxValue(1),
        ),
        v.description(
          'Background check score including results by name only. This might contain homonym information',
        ),
      ),
    ),
    homonym_scores: v.optional(
      v.pipe(
        v.array(ScoreSchema),
        v.description(
          'Background check scores by name for each profile group. [Deprecated for API key V1]',
        ),
      ),
    ),
    id_score: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description(
        'Background check score regarding results by ID number only. It is a number between 0 and 1 where 1 is the best score. This result is a weighted average of the id_scores listed under scores.',
      ),
    ),
    issue_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Issue date of the person ID'),
      ),
    ),
    last_name: v.optional(
      v.pipe(
        v.string(),
        v.description('Person or entity last name. Shown only if provided during check creation'),
      ),
    ),
    license_plate: v.optional(v.pipe(v.string(), v.description('Vehicle license plate'))),
    national_id: v.optional(v.pipe(v.string(), v.description('Person national identification'))),
    native_country: v.optional(
      v.pipe(
        v.picklist([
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
        ]),
        v.description('Person origin country'),
      ),
    ),
    owner_document_id: v.optional(
      v.pipe(v.string(), v.description('Vehicle owner identification')),
    ),
    owner_document_type: v.optional(
      v.pipe(v.string(), v.description('Vehicle owner document type')),
    ),
    passport: v.optional(v.pipe(v.string(), v.description('Person passport'))),
    payment_date: v.optional(v.pipe(v.string(), v.description('Vehicle license payment date'))),
    pep: v.optional(
      v.pipe(v.string(), v.description('Colombian PEP idenfitication for Venezuelans')),
    ),
    phone_number: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Person phone number. Required by law in order to notify the person their background is being checked',
        ),
      ),
    ),
    professional_card: v.optional(
      v.pipe(v.string(), v.description('Person professional card number')),
    ),
    ptp: v.optional(v.pipe(v.string(), v.description('Temporary residence permit of the person'))),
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
          'Region where the background is to be checked. By default, background checks in Brazil are performed in region where the person is from. Applies for some Brazil collectors only. Allowed values are: DF: Distrito Federal, AC: Acre, AL: Alagoas, AP: Amapá, AM: Amazonas, BA: Bahía, CE: Ceará, ES: Espírito Santo, GO: Goiás, MA: Maranhão, MT: Mato Grosso, MS: Mato Grosso do Sul, MG: Minas Gerais, PA: Pará, PB: Paraíba, PR: Paraná, PE: Pernambuco, PI: Piauí, RJ: Río de Janeiro, RN: Río Grande do Norte, RS: Río Grande do Sul, RO: Rondônia, RR: Roraima, SC: Santa Catarina, SP: São Paulo, SE: Sergipe, TO : Tocantins.\r\n',
        ),
      ),
    ),
    report_id: v.optional(
      v.pipe(v.string(), v.description('Report ID the background check is associated with')),
    ),
    score: v.pipe(
      v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
        v.minValue(0),
        v.maxValue(1),
      ),
      v.description('Background check score. Number between 0 and 1 where 1 is the best score'),
    ),
    scores: v.optional(
      v.pipe(
        v.array(ScoreSchema),
        v.description('Background check score of each profile group and dataset'),
      ),
    ),
    status: v.pipe(
      v.picklist(['not_started', 'in_progress', 'completed', 'error', 'delayed']),
      v.description(
        'Result status of the background check. **Not_started** means the background check is still in queue, since there is a limit of background checks that can be processed simultaneously, **completed** means the check finished successfully, **error** means the check failed, **in_progress** means the check is currently being processed, **delayed** means the check is waiting for an additional requirement to be met, this can last up to 3 days. **Completed** and **error** are the two only final statuses',
      ),
    ),
    statuses: v.pipe(v.array(StatusSchema), v.description('Database status list')),
    summary: v.pipe(SummarySchema, v.description('Background check process summary')),
    tax_id: v.optional(v.pipe(v.string(), v.description('Person or company tax id'))),
    type: v.pipe(
      v.picklist(['company', 'person', 'vehicle']),
      v.description('Background check type'),
    ),
    update_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Background check update date'),
      ),
    ),
    vehicle_id: v.optional(v.pipe(v.string(), v.description('Vehicle identification'))),
    vehicle_summary: v.optional(
      v.pipe(
        VehicleSummarySchema,
        v.description('Summary of the vehicle background check process'),
      ),
    ),
    wrong_inputs: v.optional(
      v.pipe(
        v.array(WrongInputSchema),
        v.description(
          'List of parameters entered during background check creation that do not match the information obtained',
        ),
      ),
    ),
  }),
  v.description('Represents a background check'),
  v.metadata({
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
  }),
)

export type Check = v.InferOutput<typeof CheckSchema>

export const TableCellSchema = v.pipe(
  v.object({
    label: v.pipe(v.string(), v.description('Cell label')),
    value: v.pipe(v.string(), v.description('Cell value')),
  }),
  v.description('Represents a table cell'),
)

export type TableCell = v.InferOutput<typeof TableCellSchema>

export const TableRowSchema = v.pipe(
  v.object({ cells: v.pipe(v.array(TableCellSchema), v.description('Row cells')) }),
  v.description('A table row, containing one or more cells'),
)

export type TableRow = v.InferOutput<typeof TableRowSchema>

export const TableSchema = v.pipe(
  v.object({
    rows: v.pipe(v.array(TableRowSchema), v.description('Table rows')),
    title: v.pipe(v.string(), v.description('Table title')),
  }),
  v.description('Represents a table to lay out search results'),
)

export type Table = v.InferOutput<typeof TableSchema>

export const CheckDetailsSchema = v.pipe(
  v.object({
    check_id: v.pipe(v.string(), v.description('Associated background check ID')),
    data_set: v.pipe(v.string(), v.description('Details dataset')),
    database_name: v.pipe(
      v.string(),
      v.description(
        'Database name. Do not use this field to identify the database as its value may vary as the check is completed',
      ),
    ),
    group: v.pipe(
      v.picklist(['profile', 'legal', 'affiliations', 'vehicle', 'global', 'media', 'unknown']),
      v.description('table group type'),
    ),
    id: v.pipe(v.string(), v.description('Detail ID')),
    result: v.pipe(
      v.picklist(['pending', 'found', 'not_found', 'error']),
      v.description('Database result'),
    ),
    score: v.pipe(
      v.number(),
      v.description('Partial detail score. Scores are aggregated later in the background check'),
    ),
    tables: v.pipe(v.array(TableSchema), v.description('Query detailed information')),
  }),
  v.description('Represents background check details'),
  v.metadata({
    examples: [
      '{\n    "details": [\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "",\n            "database_name": "Permiso Especial de Permanencia",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL01517c1c39ddc95c7aaa666f9169cd80",\n            "issued_at": "",\n            "result": "ignored",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.744534427Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "",\n            "database_name": "Reputational Score",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL04f41606f588357800040e3db341233f",\n            "issued_at": "",\n            "result": "ignored",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.714144016Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "international_background",\n            "database_name": "Fugitivos buscados por la DEA",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL070cb2b7c986717951396233242f6149",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.538430761Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "",\n            "database_name": "Policía: Sistema Registro Nacional de Medidas Correctivas",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL07516c1ce1e175a9a68b17eb7f97810d",\n            "issued_at": "",\n            "result": "ignored",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.724237843Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "",\n            "database_name": "Certificación del estado de Cédula de Extranjería",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL0847f6c3eaf8f37bbc33bcbca6ab8fe6",\n            "issued_at": "",\n            "result": "ignored",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.714552784Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "international_background",\n            "database_name": "Consolidated Screening Lists",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL0ac51d4fd9beba3dfe72da2e8ada9292",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.546955261Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "business_background",\n            "database_name": "Banco Interamericano de Desarrollo",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL0c554e290fd791243a6443ead757bc66",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.537528917Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "professional_background",\n            "database_name": "Certificados Digitales SENA",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL1a32fc0c11dc96c8af86e76d2e3a1b06",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person",\n            "severity": "unknown",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.794932848Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "personal_identity",\n            "database_name": "Policía Nacional de Colombia",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "DANIEL",\n            "found_last_name": "PERILLA OCAMPO",\n            "found_rfc": "",\n            "id": "DTL2506c29ee2f8afe3dfa1dae30fbddf52",\n            "issued_at": "",\n            "result": "found",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.81398584Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "professional_background",\n            "database_name": "Consulta antecedentes disciplinarios Colombia",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL2afe1d921806d2061ce13b84defa73fd",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.798192725Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "international_background",\n            "database_name": "World Bank Debarred Firms",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL2bc8aae0e1363d65956e4427555fcd31",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.541260667Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "international_background",\n            "database_name": "Federal Bureau Of Prisons",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL2c30c2f61b9ac3433dbff85e3a01d309",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.542345514Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "",\n            "database_name": "Registro Único de Afiliados",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL3e957dc203f7fe5f49469620da2ba796",\n            "issued_at": "",\n            "result": "ignored",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.715970317Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "personal_identity",\n            "database_name": "Lugar de votación",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL3f36182d388da0fa45bf004d75f2e1e5",\n            "issued_at": "",\n            "result": "found",\n            "route": "person",\n            "severity": "none",\n            "tables": [\n                {\n                    "title": "Información general",\n                    "rows": [\n                        {\n                            "cells": [\n                                {\n                                    "label": "NUIP",\n                                    "value": "1143861771"\n                                },\n                                {\n                                    "label": "DEPARTAMENTO",\n                                    "value": "BOGOTA D.C."\n                                },\n                                {\n                                    "label": "MUNICIPIO",\n                                    "value": "BOGOTA. D.C."\n                                },\n                                {\n                                    "label": "PUESTO",\n                                    "value": "HACIENDA SANTA BARBARA"\n                                },\n                                {\n                                    "label": "DIRECCIÓN",\n                                    "value": "CLL 114 CR 6 ENT. ZONA C-CRA 6 No 115-65 ENT. F"\n                                },\n                                {\n                                    "label": "MESA",\n                                    "value": "46"\n                                },\n                                {\n                                    "label": "FECHA INSCRIPCIÓN",\n                                    "value": "Oct 29 2017 12:00AM"\n                                }\n                            ]\n                        }\n                    ]\n                }\n            ],\n            "update_date": "2019-08-08T19:48:03.72155298Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "affiliations_and_insurances",\n            "database_name": "Fondo de Pensiones Públicas",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL583fefc7ff636631c7fb8a65731990e4",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person",\n            "severity": "unknown",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.711765389Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "alert_in_media",\n            "database_name": "Google",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL5bbf3f005f098fe9a78611e7ee1927ca",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.584036916Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "legal_background",\n            "database_name": "Procesos Judiciales",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL5ea28119815396422268ba6c47a2ac18",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.76521174Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "legal_background",\n            "database_name": "Sistema Electrónico de Contratación Pública Colombia",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL5f7fe3a476a9eb2ca5f03cd99db03495",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person",\n            "severity": "unknown",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.719849266Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "personal_identity",\n            "database_name": "Procuraduría",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "DANIEL",\n            "found_last_name": "PERILLA OCAMPO",\n            "found_rfc": "",\n            "id": "DTL657c426daaf23b25c5c0554412e46e0c",\n            "issued_at": "",\n            "result": "found",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.738352721Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "criminal_record",\n            "database_name": "Instituto Nacional Penitenciario y Carcelario",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL6cb0095baf857ed41988efbf00043c2a",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:19.963833191Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "legal_background",\n            "database_name": "Boletín de Deudores Morosos del Estado",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL7b8a285ffd13393fe1f52af8b175e563",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.720675312Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "criminal_record",\n            "database_name": "Policía Nacional de Colombia",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "DANIEL",\n            "found_last_name": "PERILLA OCAMPO",\n            "found_rfc": "",\n            "id": "DTL7c87b3fba1c3b12f4624d5818b84242c",\n            "issued_at": "",\n            "result": "found",\n            "route": "person",\n            "severity": "none",\n            "tables": [\n                {\n                    "title": "Reporte Policía",\n                    "rows": [\n                        {\n                            "cells": [\n                                {\n                                    "label": "Nombre Completo",\n                                    "value": "PERILLA OCAMPO DANIEL"\n                                },\n                                {\n                                    "label": "Resultado",\n                                    "value": "NO TIENE ASUNTOS PENDIENTES CON LAS AUTORIDADES JUDICIALES"\n                                }\n                            ]\n                        }\n                    ]\n                }\n            ],\n            "update_date": "2019-08-08T19:48:03.813979628Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "international_background",\n            "database_name": "Oficina de control de activos extranjeros",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL8045640030144c2fc8881325827cb4ec",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.790974816Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "international_background",\n            "database_name": "United Nations Security Council Consolidate List",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL8b68831f398a6cea0161c1933ae63637",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.541204049Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "international_background",\n            "database_name": "Offshore Leaks Database - Officers",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL8d5eb2af69dd2f18929d05080e519d91",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.556381167Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "affiliations_and_insurances",\n            "database_name": "Afiliados del régimen contributivo y subsidiado",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "DANIEL",\n            "found_last_name": "PERILLA OCAMPO",\n            "found_rfc": "",\n            "id": "DTL8f2dadba8e04240cfda6cbb93b4c21b8",\n            "issued_at": "",\n            "result": "found",\n            "route": "person",\n            "severity": "none",\n            "tables": [\n                {\n                    "title": "Información general",\n                    "rows": [\n                        {\n                            "cells": [\n                                {\n                                    "label": "Tipo de Identificación",\n                                    "value": "CC"\n                                },\n                                {\n                                    "label": "Número de Identificación",\n                                    "value": "1143861771"\n                                },\n                                {\n                                    "label": "Nombres",\n                                    "value": "DANIEL"\n                                },\n                                {\n                                    "label": "Apellidos",\n                                    "value": "PERILLA OCAMPO"\n                                },\n                                {\n                                    "label": "Departamento",\n                                    "value": "BOGOTA D.C."\n                                },\n                                {\n                                    "label": "Municipio",\n                                    "value": "BOGOTA D.C."\n                                }\n                            ]\n                        }\n                    ]\n                },\n                {\n                    "title": "Información afiliación",\n                    "rows": [\n                        {\n                            "cells": [\n                                {\n                                    "label": "Estado",\n                                    "value": "RETIRADO"\n                                },\n                                {\n                                    "label": "Entidad",\n                                    "value": "COMPENSAR E.P.S."\n                                },\n                                {\n                                    "label": "Régimen",\n                                    "value": "CONTRIBUTIVO"\n                                },\n                                {\n                                    "label": "Fecha afiliación efectiva",\n                                    "value": "01/10/2016"\n                                },\n                                {\n                                    "label": "Fecha finalización afiliación",\n                                    "value": "30/04/2018"\n                                },\n                                {\n                                    "label": "Tipo de afiliado",\n                                    "value": "COTIZANTE"\n                                }\n                            ]\n                        }\n                    ]\n                }\n            ],\n            "update_date": "2019-08-08T19:48:03.738153169Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "criminal_record",\n            "database_name": "Sistema Penal Oral Acusatorio Colombiano - Sentencias crímenes contra sindicalistas",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL91324cc91090e4398021e6e025566707",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.5420584Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "international_background",\n            "database_name": "Offshore Leaks Database - Intermediares",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTLa16d8446a8227752aa2ae58b3fc43e5f",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.602335361Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "legal_background",\n            "database_name": "Procesos Judiciales",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTLbdc2f8b9cbbc8fd087c6b6673538219f",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.591445055Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "international_background",\n            "database_name": "Reportados en el sistema financiero de la unión europea",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTLc5fa9dab4b5c374cc2f8bbf9c733c64a",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.538825052Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "criminal_record",\n            "database_name": "Juzgados De Ejecución De Penas Y Medidas De Seguridad",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTLc7071b89f577331c89c0f5104ca43a47",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.813472509Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "legal_background",\n            "database_name": "Sistema Penal Oral Acusatorio Colombiano - Notificación a deudores",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTLc72a9aa99663ab7df2f4f331ad29c964",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.719786828Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "affiliations_and_insurances",\n            "database_name": "Sistema de Selección de Beneficiarios Para Programas Sociales -SISBEN",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTLcbf55abed9129c60243ac47c52ed7767",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person",\n            "severity": "unknown",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.785395167Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "international_background",\n            "database_name": "FBI",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTLd06d79f4d07ef759b43ab15fa9faeda7",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.600501951Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "criminal_record",\n            "database_name": "Procuraduría",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "DANIEL",\n            "found_last_name": "PERILLA OCAMPO",\n            "found_rfc": "",\n            "id": "DTLdf21036f47303e6af8c7f3c91d8e02b5",\n            "issued_at": "",\n            "result": "found",\n            "route": "person",\n            "severity": "none",\n            "tables": [\n                {\n                    "title": "Información general",\n                    "rows": [\n                        {\n                            "cells": [\n                                {\n                                    "label": "Nombre Completo",\n                                    "value": "DANIEL PERILLA OCAMPO"\n                                },\n                                {\n                                    "label": "Descripción",\n                                    "value": "EL CIUDADANO NO PRESENTA ANTECEDENTES"\n                                },\n                                {\n                                    "label": "Resumen",\n                                    "value": ""\n                                }\n                            ]\n                        }\n                    ]\n                }\n            ],\n            "update_date": "2019-08-08T19:48:04.807292878Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "personal_identity",\n            "database_name": "Situación Militar",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "DANIEL",\n            "found_last_name": "PERILLA OCAMPO",\n            "found_rfc": "",\n            "id": "DTLecf4b2fb7632ed4909cd2fa1e3bc8a11",\n            "issued_at": "",\n            "result": "found",\n            "route": "person",\n            "severity": "none",\n            "tables": [\n                {\n                    "title": "Información general",\n                    "rows": [\n                        {\n                            "cells": [\n                                {\n                                    "label": "Nombre",\n                                    "value": "DANIEL PERILLA OCAMPO"\n                                },\n                                {\n                                    "label": "Estado",\n                                    "value": "Citado - Junta para Remisos"\n                                },\n                                {\n                                    "label": "Lugar",\n                                    "value": ""\n                                },\n                                {\n                                    "label": "Dirección",\n                                    "value": ""\n                                },\n                                {\n                                    "label": "Fecha",\n                                    "value": "04/12/2017 6:00 a. m."\n                                },\n                                {\n                                    "label": "Sexo",\n                                    "value": "hombre"\n                                }\n                            ]\n                        }\n                    ]\n                }\n            ],\n            "update_date": "2019-08-08T19:48:03.773359876Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "international_background",\n            "database_name": "Lista de los buscados por Interpol",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTLf22fde71f18770029c48622e28537ad4",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.555362779Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "professional_background",\n            "database_name": "Sistema de Información y Gestión del Empleo Público",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTLf307b6a1cf42013077ceff4db01a99a5",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.524434594Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "international_background",\n            "database_name": "Lista de los mas buscados de la Union Europea",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTLf4331692ddc3f4ab6447461dd73093e8",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.541203842Z"\n        }\n    ],\n    "self": "/v1/checks/CHKb6e4db0cf044d5849a46ffe8a53c4ebe/details",\n    "next": ""\n}',
    ],
  }),
)

export type CheckDetails = v.InferOutput<typeof CheckDetailsSchema>

export const CheckDetailsOutputSchema = v.pipe(
  v.object({
    details: v.pipe(v.array(CheckDetailsSchema), v.description('Detail list')),
    next: v.optional(v.pipe(v.string(), v.description('Next page path'))),
    self: v.pipe(v.string(), v.description('Current page path')),
  }),
  v.description('Represents a list of background check details'),
)

export type CheckDetailsOutput = v.InferOutput<typeof CheckDetailsOutputSchema>

export const CheckOutputSchema = v.pipe(
  v.object({
    check: v.pipe(CheckSchema, v.description('Background check data found')),
    details: v.pipe(v.string(), v.description('Detail path')),
    self: v.pipe(v.string(), v.description('Background check URL')),
  }),
  v.description('Represents the result of a background check search'),
  v.metadata({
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
  }),
)

export type CheckOutput = v.InferOutput<typeof CheckOutputSchema>

export const ChecksOutputSchema = v.pipe(
  v.object({
    checks: v.pipe(v.array(CheckSchema), v.description('Background check list in the page')),
    next: v.optional(v.pipe(v.string(), v.description('Next page path'))),
    self: v.pipe(v.string(), v.description('Current page path')),
  }),
  v.description('Represents the results of a background check search'),
)

export type ChecksOutput = v.InferOutput<typeof ChecksOutputSchema>

export const CommentSchema = v.object({
  check_id: v.pipe(v.string(), v.description('Background check ID')),
  content: v.pipe(v.string(), v.description('Comment content')),
  creation_date: v.pipe(v.string(), v.description('Comment creation date')),
  id: v.pipe(v.string(), v.description('Comment ID')),
  parent_id: v.optional(v.pipe(v.string(), v.description('Comment parent ID'))),
  update_date: v.pipe(v.string(), v.description('Comment update date')),
  username: v.pipe(v.string(), v.description('Comment creator username')),
})

export type Comment = v.InferOutput<typeof CommentSchema>

export const CommentOutputSchema = v.pipe(
  v.object({
    comment: v.pipe(CommentSchema, v.description('Comment object')),
    self: v.pipe(v.string(), v.description('Current comment path')),
  }),
  v.description('Represents a comment search result'),
)

export type CommentOutput = v.InferOutput<typeof CommentOutputSchema>

export const CommentsOutputSchema = v.pipe(
  v.object({
    comments: v.pipe(v.array(CommentSchema), v.description('Comment list')),
    next: v.pipe(v.string(), v.description('Next page path')),
    previous: v.pipe(v.string(), v.description('Previous page path')),
  }),
  v.description('Represents comment search results'),
)

export type CommentsOutput = v.InferOutput<typeof CommentsOutputSchema>

export const ScoreConfigSchema = v.pipe(
  v.object({
    data_set: v.pipe(v.string(), v.description('Background check dataset')),
    weight: v.pipe(v.string(), v.description('Dataset weight for score calculation')),
  }),
  v.description('Represents a set of configurations to determine the background check score'),
)

export type ScoreConfig = v.InferOutput<typeof ScoreConfigSchema>

export const ConfigSchema = v.object({
  client_id: v.pipe(v.string(), v.description('Client ID')),
  config_id: v.pipe(v.string(), v.description('Configuration ID')),
  score_config: v.pipe(ScoreConfigSchema, v.description('Score ID')),
})

export type Config = v.InferOutput<typeof ConfigSchema>

export const ContinuousCheckEntrySchema = v.pipe(
  v.partial(
    v.object({
      changes: v.pipe(
        v.array(ChangeSchema),
        v.description('Change list of background check scores'),
      ),
      check_id: v.pipe(v.string(), v.description('Check ID')),
      continuous_check_id: v.pipe(v.string(), v.description('Continuous check ID')),
      creation_date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('Continuous check creation date in RFC3339 format\r\n'),
      ),
      previous_check_id: v.pipe(v.string(), v.description('Previous check ID')),
    }),
  ),
  v.description('Represents to changelog entry of a continuous check'),
)

export type ContinuousCheckEntry = v.InferOutput<typeof ContinuousCheckEntrySchema>

export const ContinuousCheckSchema = v.pipe(
  v.object({
    ContinuousCheckID: v.optional(
      v.pipe(v.string(), v.description('Continuous check ID [partition key and sort key]')),
    ),
    ContinuousCheckStatus: v.pipe(
      v.picklist(['new', 'up', 'down', 'same']),
      v.description(
        'Shows whether the background check score rose, fell, stood the same or was just created',
      ),
    ),
    CreationDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('Continuous check creation date in RFC3339 format'),
      ),
    ),
    Enabled: v.optional(
      v.pipe(v.boolean(), v.description('Indicates whether continuous check is enabled')),
    ),
    Frequency: v.pipe(
      v.string(),
      v.description(
        'Time between background checks. It can be daily, weekly, monthly, yearly or have a custom frequency written as a number accompanied by d: day, w: week, m: month, y: year for instance: 3d: every three days, 2w: every two weeks',
      ),
    ),
    History: v.optional(
      v.pipe(ContinuousCheckEntrySchema, v.description('Background check changelog')),
    ),
    LastCheckID: v.pipe(v.string(), v.description('Last check ID')),
    NextRunDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('Next background check date, in RFC3339 format (without time)'),
      ),
    ),
    OriginalCheck: v.optional(v.pipe(CheckSchema, v.description('First check'))),
    UpdateDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('Continuous check update date in RFC3339 format'),
      ),
    ),
  }),
  v.description(
    'Continuous check allows for background checks to be performed on the same people or vehicles periodically and notifies if new information is found. Allowing companies to keep an eye on their workforce or vehicle fleet for any recent wrongdoing they might be involved in.',
  ),
)

export type ContinuousCheck = v.InferOutput<typeof ContinuousCheckSchema>

export const CreateAPIKeyInputSchema = v.pipe(
  v.object({
    days_exp: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Time in days the API key will be valid for. 365 by default'),
    ),
    key_name: v.pipe(v.string(), v.description('API key name')),
    tenant: v.pipe(v.string(), v.description('API key owner name')),
    version: v.pipe(v.string(), v.description('API key version. 0 by default')),
  }),
  v.description('Represents information required to create an API key'),
)

export type CreateAPIKeyInput = v.InferOutput<typeof CreateAPIKeyInputSchema>

export const CreateBehaviorInputSchema = v.pipe(
  v.object({
    birth_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Birth date of reported person'),
    ),
    country: v.pipe(
      v.picklist(['co', 've', 'cl', 'mx', 'pe', 'do', 'sv', 'gt', 'bo', 'cr', 'ec', 'pa', 'br']),
      v.description('Document country'),
    ),
    document_id: v.pipe(v.string(), v.description('Person document ID')),
    document_type: v.pipe(
      v.picklist([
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
      ]),
      v.description('Document type associated with the background check'),
    ),
    email: v.pipe(v.string(), v.description('Reported person e-mail')),
    feedback_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Behavior report date'),
    ),
    first_name: v.pipe(v.string(), v.description('Person first name')),
    last_name: v.pipe(v.string(), v.description('Person last name')),
    phone_number: v.optional(
      v.pipe(v.string(), v.description('Phone number of the reported person')),
    ),
    reason: v.pipe(
      v.picklist([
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
      ]),
      v.description('Report reason'),
    ),
  }),
  v.description('Represents paramaters required to give behavior feedback'),
)

export type CreateBehaviorInput = v.InferOutput<typeof CreateBehaviorInputSchema>

export const CreateCheckInputSchema = v.pipe(
  v.object({
    birth_certificate: v.optional(v.pipe(v.string(), v.description('Person birth certificate'))),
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
        v.boolean(),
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
    pep: v.optional(v.pipe(v.string(), v.description('ID for Venezuelans working in Colombia'))),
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
      v.pipe(v.string(), v.description('Report ID the background check will be inserted into')),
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
        v.boolean(),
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
)

export type CreateCheckInput = v.InferOutput<typeof CreateCheckInputSchema>

export const CreateCommentInputSchema = v.pipe(
  v.partial(v.object({ content: v.pipe(v.any(), v.description('Comment content')) })),
  v.description('Represents paramaters required to create a comment'),
)

export type CreateCommentInput = v.InferOutput<typeof CreateCommentInputSchema>

export const CreateConfigInputSchema = v.pipe(
  v.object({
    country: v.pipe(
      v.picklist(['ALL', 'BR', 'CL', 'CO', 'CR', 'EC', 'MX', 'PE', 'AR']),
      v.description(
        'Country where this set of rules applies. Use "all" if the check type searches by name by relying on international databases',
      ),
    ),
    dataset_affiliations_and_insurances: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Affiliation and insurance weight for score calculation. From 0 to 1'),
      ),
    ),
    dataset_alert_in_media: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Alert in media weight for score calculation. From 0 to 1'),
      ),
    ),
    dataset_business_background: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Business background weight for score calculation. From 0 to 1'),
      ),
    ),
    dataset_criminal_record: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Criminal record weight for score calculation. From 0 to 1'),
      ),
    ),
    dataset_driving_licenses: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Driving license weight for score calculation. From 0 to 1'),
      ),
    ),
    dataset_international_background: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('International background weight for score calculation. From 0 to 1'),
      ),
    ),
    dataset_legal_background: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Legal background weight for score calculation. From 0 to 1'),
      ),
    ),
    dataset_personal_identity: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Personal identity weight for score calculation. From 0 to 1'),
      ),
    ),
    dataset_professional_background: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Professional background weight for score calculation. From 0 to 1'),
      ),
    ),
    dataset_taxes_and_finances: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Taxes and financial background weight for score calculation. From 0 to 1'),
      ),
    ),
    dataset_traffic_fines: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Traffic fines weight for score calculation. From 0 to 1'),
      ),
    ),
    dataset_vehicle_information: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Vehicle information weight for score calculation. From 0 to 1'),
      ),
    ),
    dataset_vehicle_permits: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Vehicle certificate background weight for score calculation. From 0 to 1'),
      ),
    ),
    type: v.pipe(
      v.string(),
      v.description('Score configuration name. It cannot be person, vehicle, or company'),
    ),
  }),
  v.description('Represents paramaters required to create a score configuration'),
)

export type CreateConfigInput = v.InferOutput<typeof CreateConfigInputSchema>

export const CreateContinuousCheckInputSchema = v.pipe(
  v.partial(
    v.object({
      check_id: v.pipe(v.string(), v.description('Background checks to be processed recurrently')),
      frequency: v.pipe(
        v.string(),
        v.description(
          'Time between background checks. It can be daily, weekly, monthly, yearly or have a custom frequency written as a number accompanied by d: day, w: week, m: month, y: year for instance: 3d: every three days, 2w: every two weeks',
        ),
      ),
      status: v.pipe(
        v.string(),
        v.description(
          'Indicates whether the background checks must be processed recurrently (enabled | disabled)',
        ),
      ),
    }),
  ),
  v.description(' Represents to CreateContinuousCheckInput'),
)

export type CreateContinuousCheckInput = v.InferOutput<typeof CreateContinuousCheckInputSchema>

export const CreateHookInputSchema = v.pipe(
  v.object({
    actions: v.optional(
      v.pipe(
        v.array(v.string()),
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
)

export type CreateHookInput = v.InferOutput<typeof CreateHookInputSchema>

export const CreateReportInputSchema = v.pipe(
  v.object({ name: v.pipe(v.string(), v.description('Report name')) }),
  v.description('Represents paramaters required to create a report'),
)

export type CreateReportInput = v.InferOutput<typeof CreateReportInputSchema>

export const CreateRuleInputSchema = v.pipe(
  v.object({
    label: v.pipe(v.string(), v.description('Used on the scores that fulfil this rule')),
    level: v.pipe(
      v.picklist(['danger', 'warning', 'success', 'info']),
      v.description('Rule nature'),
    ),
    operation: v.pipe(
      v.picklist(['==', '>=', '>', '<', '<=']),
      v.description('Comparison between the rule and score values'),
    ),
    value: v.pipe(v.number(), v.description('Rule value')),
  }),
  v.description('Represents paramaters required to create a rule'),
)

export type CreateRuleInput = v.InferOutput<typeof CreateRuleInputSchema>

export const CreateUserInputSchema = v.pipe(
  v.object({
    country: v.pipe(v.string(), v.description('User country')),
    email: v.pipe(v.string(), v.description('User account email')),
    phone_number: v.pipe(v.string(), v.description('User phone number (including country code)')),
    tenant: v.pipe(v.string(), v.description('Account name')),
  }),
  v.description('Represents the inputs required to create a user for an API-key version'),
)

export type CreateUserInput = v.InferOutput<typeof CreateUserInputSchema>

export const DatabaseSchema = v.pipe(
  v.partial(
    v.object({
      data_sets: v.pipe(
        v.array(v.string()),
        v.description(
          'List of data sets fed by the database. It can contain ``affiliations_and_insurances``, ``alert_in:media``, ``business_background``, ``criminal_record``, ``driving_licenses``, ``international_background``, ``legal_background``, ``personal_identity``, ``permiso_de_circulación_covid-19``, ``professional_background``, ``traffic_fines``, ``vehicle_information``, ``vehicle_permits``, ``behaviour_and_reputation``, or ``taxes_and_finances``',
        ),
      ),
      database_id: v.pipe(v.string(), v.description('Database identifier')),
      database_name: v.pipe(
        v.string(),
        v.description(
          'Database name. Do not use this field to identify the database as it might change, use database_id instead',
        ),
      ),
      hourly_status: v.pipe(
        v.array(v.string()),
        v.description(
          'An hourly list of the database statuses. The ``operational`` status means the database executions were at least 90% successful, ``degraded_performance`` means the database executions were from 50 to 90% successful, ``partial_outage`` means the database executions were from 10 to 50% sucessful, ``major_outage`` means the database executions were under 10% successful. ``under_maintenance`` means the database is temporarily out of service for maintenance, ``deprecated`` means the database is permanently out of service, ``undetermined`` means there was no enough data to assess the database status',
        ),
      ),
    }),
  ),
  v.description('Represents a database as well as an hourly status'),
)

export type Database = v.InferOutput<typeof DatabaseSchema>

export const DeleteAPIKeyInputSchema = v.pipe(
  v.object({ key_name: v.pipe(v.string(), v.description('Key name')) }),
  v.description('Represents the input required to delete an API Key'),
)

export type DeleteAPIKeyInput = v.InferOutput<typeof DeleteAPIKeyInputSchema>

export const DeleteConfigInputSchema = v.pipe(
  v.object({}),
  v.description('Represents the inputs required to delete a Custom Type'),
)

export type DeleteConfigInput = v.InferOutput<typeof DeleteConfigInputSchema>

export const DeleteUserInputSchema = v.pipe(
  v.object({ email: v.pipe(v.string(), v.description('email of the API key user')) }),
  v.description('Repersents the input required to delete an API key user'),
)

export type DeleteUserInput = v.InferOutput<typeof DeleteUserInputSchema>

export const ErrorSchema = v.pipe(
  v.object({
    code: v.pipe(v.string(), v.description('Error code')),
    message: v.pipe(v.string(), v.description('Message describing the error')),
  }),
  v.description(
    'The error type is returned when an error occurred in the platform.\n\nError codes include:\n\n- 10404: resource was not found',
  ),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const GetContiuousCheckHistoryOutputSchema = v.pipe(
  v.object({
    history: v.pipe(v.array(ChangeSchema), v.description('List of background check changelogs')),
    next: v.optional(v.pipe(v.string(), v.description('Next page URL'))),
    self: v.optional(v.pipe(v.string(), v.description('Current page URL'))),
  }),
  v.description('GetContiuousCheckHistoryOutput'),
)

export type GetContiuousCheckHistoryOutput = v.InferOutput<
  typeof GetContiuousCheckHistoryOutputSchema
>

export const GetHealthDashboardInputSchema = v.pipe(
  v.object({
    country: v.pipe(
      v.string(),
      v.description('Database country in ISO 3166 code. Must be in all caps.'),
    ),
    unixTimestampSeconds: v.pipe(
      v.string(),
      v.description('Unix timestamp. Send the current time to know the status'),
    ),
    unixtimezoneOffsetSeconds: v.pipe(
      v.string(),
      v.description(
        'Offset between the local time and the UTC time in seconds. (e.g., Colombia is located at UTC -18000 seconds)',
      ),
    ),
  }),
  v.description('Represents the input required for health dashboard searches'),
)

export type GetHealthDashboardInput = v.InferOutput<typeof GetHealthDashboardInputSchema>

export const HookSchema = v.pipe(
  v.partial(
    v.object({
      actions: v.pipe(
        v.array(v.string()),
        v.description(
          'Actions you want to be notified. Possible inputs are created, started, and finished or any combination of those three',
        ),
      ),
      event_type: v.pipe(
        v.picklist(['all', 'check']),
        v.description(
          'Entity events you want to be notified. If all is selected, there is no need to enter actions',
        ),
      ),
      signing_key: v.pipe(
        v.string(),
        v.description(
          'Secret random hexadecimal key used to sign the event and confirm its legitimacy. Signing keys are used to decode the JWT you get as payload from events',
        ),
      ),
      status: v.pipe(
        v.picklist(['enabled', 'disabled']),
        v.description('indicates whether the hook is active or not. enabled by default'),
      ),
      subscriber_type: v.pipe(
        v.string(),
        v.description(
          'Platform with an endpoint ready to process the information. Only web is supported currently',
        ),
      ),
      subscriber_url: v.pipe(
        v.string(),
        v.description(
          'Link where notification requests will be sent, required when subscriber_type is web',
        ),
      ),
    }),
  ),
  v.description('Represents a hook configuration'),
)

export type Hook = v.InferOutput<typeof HookSchema>

export const HookOutputSchema = v.pipe(
  v.partial(
    v.object({
      hooks: v.pipe(v.array(HookSchema), v.description('List of hooks in current page.')),
      next: v.pipe(v.string(), v.description('Next page URL')),
      self: v.pipe(v.string(), v.description('Current page URL')),
      signing_key: v.pipe(
        v.string(),
        v.description(
          'HMAC key needed to decode the JWTs you will receive. All events are sent in JWT format, this key is needed in order to ensure that only authorized users can decode the information.',
        ),
      ),
    }),
  ),
  v.description('Represents the output of lists hooks request.'),
)

export type HookOutput = v.InferOutput<typeof HookOutputSchema>

export const ListContinuousChecksOutputSchema = v.pipe(
  v.partial(
    v.object({
      continuous_checks: v.pipe(
        v.array(CheckSchema),
        v.description('List of continuous checks in current page\r\n\r\nDefault: all'),
      ),
      next: v.pipe(v.string(), v.description('Next page URL')),
      self: v.pipe(v.string(), v.description('Current page URL')),
    }),
  ),
  v.description('Represents to ListContinuousChecksOutput'),
)

export type ListContinuousChecksOutput = v.InferOutput<typeof ListContinuousChecksOutputSchema>

export const ReportSchema = v.pipe(
  v.object({
    created_by: v.optional(
      v.pipe(v.string(), v.description('name of the user who created the report')),
    ),
    created_checks_count: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Amount of created checks. Returned only when a file is uploaded'),
      ),
    ),
    creation_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Report creation date'),
    ),
    has_data: v.optional(
      v.pipe(v.boolean(), v.description('Indicates whether the report has an associated file')),
    ),
    id: v.pipe(v.string(), v.description('Report ID')),
    invalid_checks_count: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'number of invalid rows in the uploaded file. Returned only when a file is uploaded',
        ),
      ),
    ),
    name: v.pipe(v.string(), v.description('Report name')),
    size: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Uploaded file row count. Returned only when a file is uploaded'),
      ),
    ),
    update_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Latest modification date of the report'),
    ),
  }),
  v.description('Represents reports'),
)

export type Report = v.InferOutput<typeof ReportSchema>

export const ReportOutputSchema = v.pipe(
  v.object({
    checks: v.pipe(v.string(), v.description('Path to background check list')),
    report: v.pipe(ReportSchema, v.description('Report searched')),
    self: v.optional(v.pipe(v.string(), v.description('Path to this resource'))),
  }),
  v.description('Reprents the report creation result'),
)

export type ReportOutput = v.InferOutput<typeof ReportOutputSchema>

export const ReportsOutputSchema = v.pipe(
  v.object({
    next: v.optional(v.pipe(v.string(), v.description('Next page path'))),
    reports: v.pipe(v.array(ReportSchema), v.description('Report list')),
    self: v.pipe(v.string(), v.description('Current page path')),
  }),
  v.description('Represents the result of report searches'),
)

export type ReportsOutput = v.InferOutput<typeof ReportsOutputSchema>

export const RuleSchema = v.pipe(
  v.object({
    level: v.pipe(
      v.picklist(['danger', 'warning', 'success', 'info']),
      v.description('Rule nature'),
    ),
    operation: v.pipe(
      v.picklist(['==', '>=', '>', '<', '<=']),
      v.description('Comparison between the rule and score values'),
    ),
    outcome_label: v.optional(
      v.pipe(v.string(), v.description('Used on the scores that fulfil this rule')),
    ),
    value: v.pipe(v.number(), v.description('Rule value')),
  }),
  v.description('Represents a rule'),
)

export type Rule = v.InferOutput<typeof RuleSchema>

export const RuleOutputSchema = v.pipe(
  v.object({
    rule: v.pipe(RuleSchema, v.description('Rule object')),
    self: v.pipe(v.string(), v.description('Path to this rule')),
  }),
  v.description('Represents the result of a rule search'),
)

export type RuleOutput = v.InferOutput<typeof RuleOutputSchema>

export const ScoreConfigOutputSchema = v.pipe(
  v.partial(
    v.object({
      ScoreConfigByCountry: v.pipe(
        v.array(ScoreConfigSchema),
        v.description('List of score configs that apply for the country'),
      ),
    }),
  ),
  v.description('Represents a list of score configurations that apply in the country'),
)

export type ScoreConfigOutput = v.InferOutput<typeof ScoreConfigOutputSchema>

export const ScoreConfigsOutputSchema = v.pipe(
  v.object({
    score_configs: v.pipe(
      v.array(ScoreConfigOutputSchema),
      v.description('The list of score configs'),
    ),
  }),
  v.description('The result of an operation that returns multiple score configs'),
)

export type ScoreConfigsOutput = v.InferOutput<typeof ScoreConfigsOutputSchema>

export const SubscriberSchema = v.pipe(
  v.object({
    url: v.pipe(
      v.string(),
      v.description('Link where notification requests will be sent in case subscriber_type is web'),
    ),
  }),
  v.description('Subscriber attribute that depends on the subscriber_type.'),
)

export type Subscriber = v.InferOutput<typeof SubscriberSchema>

export const UpdateAPIKeyInputSchema = v.pipe(
  v.object({
    api_key_version: v.pipe(v.string(), v.description('API key Version')),
    key_name: v.pipe(v.string(), v.description('API key name')),
  }),
  v.description('Represents the input required to update an API key'),
)

export type UpdateAPIKeyInput = v.InferOutput<typeof UpdateAPIKeyInputSchema>

export const UpdateContinuousCheckInputSchema = v.pipe(
  v.object({
    frequency: v.pipe(v.string(), v.description('Time between background checks')),
    status: v.pipe(
      v.picklist(['enabled', 'disabled']),
      v.description('Indicates whether the background checks must be processed recurrently'),
    ),
  }),
  v.description(' Represents to UpdateContinuousCheckInput'),
)

export type UpdateContinuousCheckInput = v.InferOutput<typeof UpdateContinuousCheckInputSchema>

export const UserSchema = v.pipe(
  v.partial(
    v.object({
      email: v.pipe(v.string(), v.description('User email')),
      enabled: v.pipe(
        v.boolean(),
        v.description('Indicates whether the user is allowed to access or not'),
      ),
      user_creation_date: v.pipe(v.string(), v.description('Date on which the user was created')),
      user_status: v.pipe(
        v.picklist(['FORCE_CHANGE_PASSWORD', 'CONFIRMED']),
        v.description('Indicates whether the user is confirmed or needs to change their password'),
      ),
      username: v.pipe(v.string(), v.description('Username')),
    }),
  ),
  v.description('Represents a user of API-key access control'),
)

export type User = v.InferOutput<typeof UserSchema>

export const ApiKeySecurityScheme = {
  description:
    'To authenticate a request, the `Truora-API-Key` header must be provided along with the user API key.\n\nAn API key is a unique [**JWT**](https://en.wikipedia.org/wiki/JSON_Web_Token) linked to a user account.\n',
  in: 'header',
  name: 'Truora-API-Key',
  type: 'apiKey',
}

export const postV1BehaviorHandler = defineHandler({
  form: CreateBehaviorInputSchema,
  response: BehaviourOutputSchema,
})

export const getV1ChecksHandler = defineHandler({
  query: v.partial(v.object({ start_key: v.string(), report_id: v.string() })),
  response: ChecksOutputSchema,
})

export const postV1ChecksHandler = defineHandler({
  header: v.partial(v.object({ 'truora-priority': v.picklist(['low', 'medium', 'high']) })),
  form: v.pipe(
    v.object({
      birth_certificate: v.optional(v.pipe(v.string(), v.description('Person birth certificate'))),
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
      pep: v.optional(v.pipe(v.string(), v.description('ID for Venezuelans working in Colombia'))),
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
        v.pipe(v.string(), v.description('Report ID the background check will be inserted into')),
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
  response: CheckOutputSchema,
})

export const getV1ChecksHealthHandler = defineHandler({
  query: v.partial(
    v.object({
      country: v.string(),
      unixTimestampSeconds: v.string(),
      unixtimezoneOffsetSeconds: v.string(),
    }),
  ),
  response: v.array(DatabaseSchema),
})

export const getV1ChecksCheckIdHandler = defineHandler({
  param: v.object({ check_id: v.string() }),
  response: CheckOutputSchema,
})

export const getV1ChecksCheckIdDetailsHandler = defineHandler({
  param: v.object({ check_id: v.string() }),
  query: v.partial(v.object({ start_key: v.string(), lang: v.string() })),
  response: CheckDetailsOutputSchema,
})

export const getV1ChecksCheckIdPdfHandler = defineHandler({
  param: v.object({ check_id: v.string() }),
  query: v.partial(v.object({ lang: v.string() })),
})

export const postV1ChecksCheckIdPdfHandler = defineHandler({
  param: v.object({ check_id: v.string() }),
})

export const getV1ConfigHandler = defineHandler({
  query: v.partial(v.object({ start_key: v.string() })),
  response: ScoreConfigsOutputSchema,
})

export const putV1ConfigHandler = defineHandler({
  form: v.pipe(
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
          v.description('Taxes and financial background weight for score calculation. From 0 to 1'),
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
          v.description('Vehicle certificate background weight for score calculation. From 0 to 1'),
        ),
      ),
      type: v.pipe(
        v.string(),
        v.description('Score configuration name. It cannot be person, vehicle, or company'),
      ),
    }),
    v.description('Represents paramaters required to create a score configuration'),
  ),
})

export const postV1ConfigHandler = defineHandler({
  form: v.pipe(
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
          v.description('Taxes and financial background weight for score calculation. From 0 to 1'),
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
          v.description('Vehicle certificate background weight for score calculation. From 0 to 1'),
        ),
      ),
      type: v.pipe(
        v.string(),
        v.description('Score configuration name. It cannot be person, vehicle, or company'),
      ),
    }),
    v.description('Represents paramaters required to create a score configuration'),
  ),
  response: ScoreConfigOutputSchema,
})

export const deleteV1ConfigHandler = defineHandler({
  query: v.object({
    type: v.string(),
    country: v.optional(v.picklist(['BR', 'CL', 'CO', 'CR', 'EC', 'MX', 'PE', 'ALL'])),
  }),
})

export const getV1ContinuousChecksHandler = defineHandler({
  response: ListContinuousChecksOutputSchema,
})

export const postV1ContinuousChecksHandler = defineHandler({
  form: CreateContinuousCheckInputSchema,
  response: ContinuousCheckSchema,
})

export const getV1ContinuousChecksContinuousCheckIdHandler = defineHandler({
  param: v.object({
    continuous_check_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  response: ContinuousCheckSchema,
})

export const putV1ContinuousChecksContinuousCheckIdHandler = defineHandler({
  param: v.object({
    continuous_check_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  form: UpdateContinuousCheckInputSchema,
  response: ContinuousCheckSchema,
})

export const getV1ContinuousChecksContinuousCheckIdHistoryHandler = defineHandler({
  param: v.object({ continuous_check_id: v.string() }),
  response: GetContiuousCheckHistoryOutputSchema,
})

export const getV1HooksHandler = defineHandler({ response: HookOutputSchema })

export const postV1HooksHandler = defineHandler({
  form: v.pipe(
    v.object({
      actions: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  response: HookSchema,
})

export const putV1HooksHookIdHandler = defineHandler({
  param: v.object({ hook_id: v.string() }),
  form: v.pipe(
    v.object({
      actions: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
})

export const deleteV1HooksHookIdHandler = defineHandler({
  param: v.object({ hook_id: v.string() }),
  response: v.string(),
})

export const getV1ReportsHandler = defineHandler({
  query: v.partial(v.object({ start_key: v.string(), username: v.string() })),
  response: ReportsOutputSchema,
})

export const postV1ReportsHandler = defineHandler({
  form: CreateReportInputSchema,
  response: ReportOutputSchema,
})

export const getV1ReportsReportIdHandler = defineHandler({
  param: v.object({ report_id: v.string() }),
  response: ReportOutputSchema,
})

export const postV1ReportsReportIdUploadHandler = defineHandler({
  param: v.object({ report_id: v.string() }),
  form: v.pipe(
    v.object({
      file: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.file()),
        ),
        v.description('Uploaded file name'),
      ),
    }),
    v.description('Represents the parameters required to perform a batch upload'),
  ),
  response: ReportOutputSchema,
})
