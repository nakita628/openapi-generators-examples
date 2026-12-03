import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const APIKeySchema = z
  .object({
    api_key_previous_version: z
      .string()
      .meta({ description: 'Previous version of the API key' })
      .exactOptional(),
    api_key_version: z.string().meta({ description: 'API key version' }).exactOptional(),
    client_id: z.string().meta({ description: 'Client ID of the API Key' }).exactOptional(),
    creation_date: z.iso.date().meta({ description: 'API key creation date' }).exactOptional(),
    expiration_date: z.iso
      .date()
      .meta({ description: 'Expiration date of the API key' })
      .exactOptional(),
    key_name: z
      .string()
      .meta({ description: 'Key name, equals user_key_name normalized' })
      .exactOptional(),
    update_date: z.iso
      .date()
      .meta({ description: 'Date when the API key version was changed' })
      .exactOptional(),
    user_key_name: z.string().meta({ description: 'User name of the API key' }).exactOptional(),
  })
  .meta({ description: 'Represents the data contained in an API key' })

export type APIKey = z.infer<typeof APIKeySchema>

export const APIKeyVersionChangelogSchema = z
  .object({
    added: z.array(z.string()).meta({ description: 'List of added features' }).exactOptional(),
    changed: z.array(z.string()).meta({ description: 'List of changed features' }).exactOptional(),
    deprecated: z
      .array(z.string())
      .meta({ description: 'List of deprecated features' })
      .exactOptional(),
    fixed: z.array(z.string()).meta({ description: 'List of fixed features' }).exactOptional(),
    notes: z.string().meta({ description: 'Additional notes' }).exactOptional(),
    removed: z.array(z.string()).meta({ description: 'List of removed features' }).exactOptional(),
    security: z
      .array(z.string())
      .meta({ description: 'List of security features added' })
      .exactOptional(),
  })
  .meta({ description: 'Represents changes made to a API key version' })

export type APIKeyVersionChangelog = z.infer<typeof APIKeyVersionChangelogSchema>

export const APIKeyVersionSchema = z
  .object({
    changelog: APIKeyVersionChangelogSchema.meta({
      description: 'Changes made to the API key version',
    }).exactOptional(),
    expiration_date: z.iso
      .date()
      .meta({ description: 'Expiration date of the API key version' })
      .exactOptional(),
    release_date: z.iso
      .date()
      .meta({ description: 'Release date of the API key version' })
      .exactOptional(),
    version: z.string().meta({ description: 'API key version' }).exactOptional(),
  })
  .meta({ description: 'Represents an API key version' })

export type APIKeyVersion = z.infer<typeof APIKeyVersionSchema>

export const BatchUploadInputSchema = z
  .object({ file: z.array(z.file()).meta({ description: 'Uploaded file name' }) })
  .meta({ description: 'Represents the parameters required to perform a batch upload' })

export type BatchUploadInput = z.infer<typeof BatchUploadInputSchema>

export const BehaviorSchema = z
  .object({
    birth_date: z.iso.date().meta({ description: 'Birth date of reported person' }),
    country: z
      .enum(['co', 've', 'cl', 'mx', 'pe', 'do', 'sv', 'gt', 'bo', 'cr', 'ec', 'pa', 'br'])
      .meta({ description: 'Document country' }),
    creation_date: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Feedback creation date' })
      .exactOptional(),
    document_id: z.string().meta({ description: 'Person document ID' }),
    document_type: z
      .enum([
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
      ])
      .meta({ description: 'Document type associated with the background check' }),
    email: z.string().meta({ description: 'Reported person e-mail' }),
    feedback_date: z.iso.date().meta({ description: 'Behavior report date' }),
    first_name: z.string().meta({ description: 'Person first name' }),
    last_name: z.string().meta({ description: 'Person last name' }),
    phone_number: z
      .string()
      .meta({ description: 'Phone number of the reported person' })
      .exactOptional(),
    reason: z.string().meta({ description: 'Report reason' }),
  })
  .meta({ description: 'Represents behaviour reports' })

export type Behavior = z.infer<typeof BehaviorSchema>

export const BehaviourOutputSchema = z
  .object({
    behavior: z.array(BehaviorSchema).meta({ description: 'Behavior list' }),
    self: z.string().meta({ description: 'Path to this resource' }),
  })
  .meta({ description: 'Represents behaviour search results' })

export type BehaviourOutput = z.infer<typeof BehaviourOutputSchema>

type ChangeType = { dataset_score_changes?: number; score_changes?: ChangeType[] }

export const ChangeSchema: z.ZodType<ChangeType> = z
  .object({
    dataset_score_changes: z
      .number()
      .meta({ description: 'Old and new score map by dataset' })
      .exactOptional(),
    score_changes: z
      .array(z.lazy(() => ChangeSchema))
      .meta({ description: 'Old and new score list' })
      .exactOptional(),
  })
  .meta({ description: 'Represents changes in check scores between continuous checks' })

export type Change = z.infer<typeof ChangeSchema>

export const NameFoundSchema = z
  .object({
    count: z
      .int()
      .meta({ description: 'Times this name was found during the background check process' }),
    first_name: z.string().meta({ description: 'First name found in the background check' }),
    last_name: z.string().meta({ description: 'Last name found in the background check' }),
  })
  .meta({ description: 'Represents names found during the process' })

export type NameFound = z.infer<typeof NameFoundSchema>

export const CompanySummarySchema = z
  .object({
    names_found: z
      .array(NameFoundSchema)
      .meta({ description: 'Names found during the background check process' })
      .exactOptional(),
  })
  .meta({ description: 'Represents the summary of a company background check' })

export type CompanySummary = z.infer<typeof CompanySummarySchema>

export const ScoreDetailSchema = z
  .object({
    result: z
      .enum(['pending', 'found', 'not_found', 'error', 'delayed', 'ignored'])
      .meta({
        description:
          'Overall result of the data collected. If at least one collected data status is found, the result will be found, otherwise, it will be the most frecuent status',
      }),
    score: z
      .float32()
      .meta({ description: 'Dataset score. Number between 0 and 1 where 1 is the best score.' }),
    severity: z
      .enum(['unknown', 'none', 'very_low', 'low', 'medium', 'high', 'very_high'])
      .meta({
        description:
          'Risk asociated with each category for the search according to the information found. None is returned when the person, vehicle or company is in the clear. Unknown is returned when the score is none',
      }),
  })
  .meta({
    description: 'Represents score detail of a background check',
    examples: [{ result: 'not_found', score: 1, severity: 'none' }],
  })

export type ScoreDetail = z.infer<typeof ScoreDetailSchema>

export const ScoreSchema = z
  .object({
    by_id: ScoreDetailSchema.meta({
      description: 'Dataset score detail of the background check result by identity document',
    }),
    by_name: ScoreDetailSchema.meta({
      description: 'Score detail of the background check results by name. Might include homonyms',
    }),
    data_set: z
      .enum([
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
      ])
      .meta({ description: 'Dataset summed up to create the score' }),
    result: z
      .enum(['pending', 'found', 'not_found', 'error', 'delayed', 'ignored'])
      .meta({
        description:
          'Overall result of the data collected. If at least one collected data status is found, the result will be found, otherwise, it will be the most frecuent status',
      })
      .exactOptional(),
    score: z
      .float32()
      .min(0)
      .max(1)
      .meta({ description: 'Dataset score. Number between 0 and 1 where 1 is the best score.' }),
    severity: z
      .enum(['unknown', 'none', 'very_low', 'low', 'medium', 'high', 'very_high'])
      .meta({
        description:
          'Risk asociated with each category for the search according to the information found. None is returned when the person, vehicle or company is in the clear. Unknown is returned when the score is none due to a problem with one of the searches',
      }),
  })
  .meta({
    description:
      'Represents dataset scores. A score is a number between 0 and 1 that indicates how trustworthy the person, vehicle, or company is accordig to the result of the background check. Severity represents the risk associated with each dataset according to the background check. Keep in mind that you should use either the score or the severity but not both',
  })

export type Score = z.infer<typeof ScoreSchema>

export const StatusSchema = z
  .object({
    data_set: z
      .enum([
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
      ])
      .meta({ description: 'Background check dataset' })
      .exactOptional(),
    database_id: z
      .string()
      .meta({ description: 'Database ID. Can be used to verify the database status' })
      .exactOptional(),
    database_name: z
      .string()
      .meta({
        description:
          'Background check database name. Do not use this field to identify the database as it may change during the check execution. Use database_id instead',
      })
      .exactOptional(),
    invalid_inputs: z
      .array(z.string())
      .meta({ description: 'List of missing or invalid inputs' })
      .exactOptional(),
    status: z
      .enum(['not_started', 'completed', 'expired', 'error', 'delayed', 'skipped'])
      .meta({
        description:
          'Result status of the background check. **Not_started** means the background check is still in queue, since there is a limit of background checks that can be processed simultaneously, **completed** means the search finished successfully, **error** means the search failed, **expired** means the search took too long to finish and therefore failed, **skipped** means the search failed because a wrong number or type of parameters was provided, **delayed** means the search is waiting for an additional requirement to be met and can last up to 3 days',
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type Status = z.infer<typeof StatusSchema>

export const SummarySchema = z
  .object({
    date_of_birth: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Person date of birth in RFC3339 format' })
      .exactOptional(),
    death_date: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Person date of death' })
      .exactOptional(),
    drivers_license: z.string().meta({ description: "Person driver's license" }).exactOptional(),
    gender: z.enum(['male', 'female']).meta({ description: 'Person gender' }).exactOptional(),
    identity_status: z
      .enum(['found', 'not_found', 'dead'])
      .meta({
        description: 'Indicates whether a person was found, found as dead or not found at all',
      })
      .exactOptional(),
    names_found: z
      .array(NameFoundSchema)
      .meta({ description: 'Names found during the background check process' }),
    nss: z
      .string()
      .meta({ description: 'Social security number of the person (Mexico)' })
      .exactOptional(),
    rfc: z
      .string()
      .meta({ description: 'Federal taxpayer registration number of the person' })
      .exactOptional(),
  })
  .meta({ description: 'Represents a background check summary' })

export type Summary = z.infer<typeof SummarySchema>

export const VehicleSummarySchema = z
  .object({
    capacity: z
      .int()
      .meta({ description: 'Number of passengers allowed to travel in the vehicle' })
      .exactOptional(),
    color: z.string().meta({ description: 'Vehicle color' }).exactOptional(),
    license_plate: z.string().meta({ description: 'Vehicle license plate' }).exactOptional(),
    manufacturer: z.string().meta({ description: 'Vehicle manufacturer' }).exactOptional(),
    model: z.string().meta({ description: 'Vehicle model' }).exactOptional(),
    number_of_doors: z.int().meta({ description: 'Vehicle door count' }).exactOptional(),
    obligatory_insurance_expiration_date: z.iso
      .date()
      .meta({ description: 'Expiration date of the vehicle compulsory insurance ' })
      .exactOptional(),
    obligatory_insurance_status: z
      .string()
      .meta({ description: 'Status of the vehicle compulsory insurances' })
      .exactOptional(),
    service_type: z.string().meta({ description: 'Vehicle service type' }).exactOptional(),
    vehicle_category: z.string().meta({ description: 'Vehicle category' }).exactOptional(),
    vehicle_id: z.string().meta({ description: 'Vehicle ID' }).exactOptional(),
    vehicle_type: z.string().meta({ description: 'Vehicle type' }).exactOptional(),
    year: z.int().meta({ description: 'Vehicle model year' }).exactOptional(),
  })
  .meta({ description: 'Represents the summary of a vehicle background check' })

export type VehicleSummary = z.infer<typeof VehicleSummarySchema>

export const WrongInputSchema = z
  .object({
    Input: z
      .literal('document_expedition_date')
      .meta({ description: 'Parameter entered that differs from the information obtained' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a parameter entered during the background check creation that does not match the information obtained',
    examples: [{ input: 'document_expedition_date' }],
  })

export type WrongInput = z.infer<typeof WrongInputSchema>

export const CheckSchema = z
  .object({
    birth_certificate: z.string().meta({ description: 'Person birth certificate' }).exactOptional(),
    check_id: z.string().meta({ description: 'Background check ID' }),
    company_summary: CompanySummarySchema.meta({
      description: 'Summary of the company background check process',
    }).exactOptional(),
    country: z
      .enum(['ALL', 'BR', 'CL', 'CO', 'CR', 'EC', 'MX', 'PE', 'AR'])
      .meta({ description: 'ID Document country' }),
    creation_date: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Background check creation date' }),
    date_of_birth: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Person birthdate. Shown only if provided during check creation. YYYY-MM-DD format',
      })
      .exactOptional(),
    diplomatic_id: z.string().meta({ description: 'Person diplomatic id' }).exactOptional(),
    driver_license: z.string().meta({ description: "Person driver's license" }).exactOptional(),
    first_name: z
      .string()
      .meta({
        description: 'Person or entity first name. Shown only if provided during check creation',
      })
      .exactOptional(),
    foreign_id: z.string().meta({ description: 'Person foreign identification' }).exactOptional(),
    homonym_probability: z
      .float32()
      .meta({
        description:
          '[Experimental] Analyzes the probability that the results by name are attributed to a homonym. Number between 0 and 1 where 1 is the the greatest probability',
      })
      .exactOptional(),
    homonym_score: z
      .float32()
      .min(0)
      .max(1)
      .meta({
        description:
          'Background check score including results by name only. This might contain homonym information',
      })
      .exactOptional(),
    homonym_scores: z
      .array(ScoreSchema)
      .meta({
        description:
          'Background check scores by name for each profile group. [Deprecated for API key V1]',
      })
      .exactOptional(),
    id_score: z
      .float32()
      .meta({
        description:
          'Background check score regarding results by ID number only. It is a number between 0 and 1 where 1 is the best score. This result is a weighted average of the id_scores listed under scores.',
      }),
    issue_date: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Issue date of the person ID' })
      .exactOptional(),
    last_name: z
      .string()
      .meta({
        description: 'Person or entity last name. Shown only if provided during check creation',
      })
      .exactOptional(),
    license_plate: z.string().meta({ description: 'Vehicle license plate' }).exactOptional(),
    national_id: z.string().meta({ description: 'Person national identification' }).exactOptional(),
    native_country: z
      .enum([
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
      ])
      .meta({ description: 'Person origin country' })
      .exactOptional(),
    owner_document_id: z
      .string()
      .meta({ description: 'Vehicle owner identification' })
      .exactOptional(),
    owner_document_type: z
      .string()
      .meta({ description: 'Vehicle owner document type' })
      .exactOptional(),
    passport: z.string().meta({ description: 'Person passport' }).exactOptional(),
    payment_date: z.string().meta({ description: 'Vehicle license payment date' }).exactOptional(),
    pep: z
      .string()
      .meta({ description: 'Colombian PEP idenfitication for Venezuelans' })
      .exactOptional(),
    phone_number: z
      .string()
      .meta({
        description:
          'Person phone number. Required by law in order to notify the person their background is being checked',
      })
      .exactOptional(),
    professional_card: z
      .string()
      .meta({ description: 'Person professional card number' })
      .exactOptional(),
    ptp: z
      .string()
      .meta({ description: 'Temporary residence permit of the person' })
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
          'Region where the background is to be checked. By default, background checks in Brazil are performed in region where the person is from. Applies for some Brazil collectors only. Allowed values are: DF: Distrito Federal, AC: Acre, AL: Alagoas, AP: Amapá, AM: Amazonas, BA: Bahía, CE: Ceará, ES: Espírito Santo, GO: Goiás, MA: Maranhão, MT: Mato Grosso, MS: Mato Grosso do Sul, MG: Minas Gerais, PA: Pará, PB: Paraíba, PR: Paraná, PE: Pernambuco, PI: Piauí, RJ: Río de Janeiro, RN: Río Grande do Norte, RS: Río Grande do Sul, RO: Rondônia, RR: Roraima, SC: Santa Catarina, SP: São Paulo, SE: Sergipe, TO : Tocantins.\r\n',
      })
      .exactOptional(),
    report_id: z
      .string()
      .meta({ description: 'Report ID the background check is associated with' })
      .exactOptional(),
    score: z
      .float32()
      .min(0)
      .max(1)
      .meta({
        description: 'Background check score. Number between 0 and 1 where 1 is the best score',
      }),
    scores: z
      .array(ScoreSchema)
      .meta({ description: 'Background check score of each profile group and dataset' })
      .exactOptional(),
    status: z
      .enum(['not_started', 'in_progress', 'completed', 'error', 'delayed'])
      .meta({
        description:
          'Result status of the background check. **Not_started** means the background check is still in queue, since there is a limit of background checks that can be processed simultaneously, **completed** means the check finished successfully, **error** means the check failed, **in_progress** means the check is currently being processed, **delayed** means the check is waiting for an additional requirement to be met, this can last up to 3 days. **Completed** and **error** are the two only final statuses',
      }),
    statuses: z.array(StatusSchema).meta({ description: 'Database status list' }),
    summary: SummarySchema.meta({ description: 'Background check process summary' }),
    tax_id: z.string().meta({ description: 'Person or company tax id' }).exactOptional(),
    type: z.enum(['company', 'person', 'vehicle']).meta({ description: 'Background check type' }),
    update_date: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Background check update date' })
      .exactOptional(),
    vehicle_id: z.string().meta({ description: 'Vehicle identification' }).exactOptional(),
    vehicle_summary: VehicleSummarySchema.meta({
      description: 'Summary of the vehicle background check process',
    }).exactOptional(),
    wrong_inputs: z
      .array(WrongInputSchema)
      .meta({
        description:
          'List of parameters entered during background check creation that do not match the information obtained',
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type Check = z.infer<typeof CheckSchema>

export const TableCellSchema = z
  .object({
    label: z.string().meta({ description: 'Cell label' }),
    value: z.string().meta({ description: 'Cell value' }),
  })
  .meta({ description: 'Represents a table cell' })

export type TableCell = z.infer<typeof TableCellSchema>

export const TableRowSchema = z
  .object({ cells: z.array(TableCellSchema).meta({ description: 'Row cells' }) })
  .meta({ description: 'A table row, containing one or more cells' })

export type TableRow = z.infer<typeof TableRowSchema>

export const TableSchema = z
  .object({
    rows: z.array(TableRowSchema).meta({ description: 'Table rows' }),
    title: z.string().meta({ description: 'Table title' }),
  })
  .meta({ description: 'Represents a table to lay out search results' })

export type Table = z.infer<typeof TableSchema>

export const CheckDetailsSchema = z
  .object({
    check_id: z.string().meta({ description: 'Associated background check ID' }),
    data_set: z.string().meta({ description: 'Details dataset' }),
    database_name: z
      .string()
      .meta({
        description:
          'Database name. Do not use this field to identify the database as its value may vary as the check is completed',
      }),
    group: z
      .enum(['profile', 'legal', 'affiliations', 'vehicle', 'global', 'media', 'unknown'])
      .meta({ description: 'table group type' }),
    id: z.string().meta({ description: 'Detail ID' }),
    result: z
      .enum(['pending', 'found', 'not_found', 'error'])
      .meta({ description: 'Database result' }),
    score: z
      .number()
      .meta({
        description: 'Partial detail score. Scores are aggregated later in the background check',
      }),
    tables: z.array(TableSchema).meta({ description: 'Query detailed information' }),
  })
  .meta({
    description: 'Represents background check details',
    examples: [
      '{\n    "details": [\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "",\n            "database_name": "Permiso Especial de Permanencia",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL01517c1c39ddc95c7aaa666f9169cd80",\n            "issued_at": "",\n            "result": "ignored",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.744534427Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "",\n            "database_name": "Reputational Score",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL04f41606f588357800040e3db341233f",\n            "issued_at": "",\n            "result": "ignored",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.714144016Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "international_background",\n            "database_name": "Fugitivos buscados por la DEA",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL070cb2b7c986717951396233242f6149",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.538430761Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "",\n            "database_name": "Policía: Sistema Registro Nacional de Medidas Correctivas",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL07516c1ce1e175a9a68b17eb7f97810d",\n            "issued_at": "",\n            "result": "ignored",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.724237843Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "",\n            "database_name": "Certificación del estado de Cédula de Extranjería",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL0847f6c3eaf8f37bbc33bcbca6ab8fe6",\n            "issued_at": "",\n            "result": "ignored",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.714552784Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "international_background",\n            "database_name": "Consolidated Screening Lists",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL0ac51d4fd9beba3dfe72da2e8ada9292",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.546955261Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "business_background",\n            "database_name": "Banco Interamericano de Desarrollo",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL0c554e290fd791243a6443ead757bc66",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.537528917Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "professional_background",\n            "database_name": "Certificados Digitales SENA",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL1a32fc0c11dc96c8af86e76d2e3a1b06",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person",\n            "severity": "unknown",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.794932848Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "personal_identity",\n            "database_name": "Policía Nacional de Colombia",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "DANIEL",\n            "found_last_name": "PERILLA OCAMPO",\n            "found_rfc": "",\n            "id": "DTL2506c29ee2f8afe3dfa1dae30fbddf52",\n            "issued_at": "",\n            "result": "found",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.81398584Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "professional_background",\n            "database_name": "Consulta antecedentes disciplinarios Colombia",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL2afe1d921806d2061ce13b84defa73fd",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.798192725Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "international_background",\n            "database_name": "World Bank Debarred Firms",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL2bc8aae0e1363d65956e4427555fcd31",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.541260667Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "international_background",\n            "database_name": "Federal Bureau Of Prisons",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL2c30c2f61b9ac3433dbff85e3a01d309",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.542345514Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "",\n            "database_name": "Registro Único de Afiliados",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL3e957dc203f7fe5f49469620da2ba796",\n            "issued_at": "",\n            "result": "ignored",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.715970317Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "personal_identity",\n            "database_name": "Lugar de votación",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL3f36182d388da0fa45bf004d75f2e1e5",\n            "issued_at": "",\n            "result": "found",\n            "route": "person",\n            "severity": "none",\n            "tables": [\n                {\n                    "title": "Información general",\n                    "rows": [\n                        {\n                            "cells": [\n                                {\n                                    "label": "NUIP",\n                                    "value": "1143861771"\n                                },\n                                {\n                                    "label": "DEPARTAMENTO",\n                                    "value": "BOGOTA D.C."\n                                },\n                                {\n                                    "label": "MUNICIPIO",\n                                    "value": "BOGOTA. D.C."\n                                },\n                                {\n                                    "label": "PUESTO",\n                                    "value": "HACIENDA SANTA BARBARA"\n                                },\n                                {\n                                    "label": "DIRECCIÓN",\n                                    "value": "CLL 114 CR 6 ENT. ZONA C-CRA 6 No 115-65 ENT. F"\n                                },\n                                {\n                                    "label": "MESA",\n                                    "value": "46"\n                                },\n                                {\n                                    "label": "FECHA INSCRIPCIÓN",\n                                    "value": "Oct 29 2017 12:00AM"\n                                }\n                            ]\n                        }\n                    ]\n                }\n            ],\n            "update_date": "2019-08-08T19:48:03.72155298Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "affiliations_and_insurances",\n            "database_name": "Fondo de Pensiones Públicas",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL583fefc7ff636631c7fb8a65731990e4",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person",\n            "severity": "unknown",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.711765389Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "alert_in_media",\n            "database_name": "Google",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL5bbf3f005f098fe9a78611e7ee1927ca",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.584036916Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "legal_background",\n            "database_name": "Procesos Judiciales",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL5ea28119815396422268ba6c47a2ac18",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.76521174Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "legal_background",\n            "database_name": "Sistema Electrónico de Contratación Pública Colombia",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL5f7fe3a476a9eb2ca5f03cd99db03495",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person",\n            "severity": "unknown",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.719849266Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "personal_identity",\n            "database_name": "Procuraduría",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "DANIEL",\n            "found_last_name": "PERILLA OCAMPO",\n            "found_rfc": "",\n            "id": "DTL657c426daaf23b25c5c0554412e46e0c",\n            "issued_at": "",\n            "result": "found",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.738352721Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "criminal_record",\n            "database_name": "Instituto Nacional Penitenciario y Carcelario",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL6cb0095baf857ed41988efbf00043c2a",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:19.963833191Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "legal_background",\n            "database_name": "Boletín de Deudores Morosos del Estado",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL7b8a285ffd13393fe1f52af8b175e563",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.720675312Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "criminal_record",\n            "database_name": "Policía Nacional de Colombia",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "DANIEL",\n            "found_last_name": "PERILLA OCAMPO",\n            "found_rfc": "",\n            "id": "DTL7c87b3fba1c3b12f4624d5818b84242c",\n            "issued_at": "",\n            "result": "found",\n            "route": "person",\n            "severity": "none",\n            "tables": [\n                {\n                    "title": "Reporte Policía",\n                    "rows": [\n                        {\n                            "cells": [\n                                {\n                                    "label": "Nombre Completo",\n                                    "value": "PERILLA OCAMPO DANIEL"\n                                },\n                                {\n                                    "label": "Resultado",\n                                    "value": "NO TIENE ASUNTOS PENDIENTES CON LAS AUTORIDADES JUDICIALES"\n                                }\n                            ]\n                        }\n                    ]\n                }\n            ],\n            "update_date": "2019-08-08T19:48:03.813979628Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "international_background",\n            "database_name": "Oficina de control de activos extranjeros",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL8045640030144c2fc8881325827cb4ec",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.790974816Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "international_background",\n            "database_name": "United Nations Security Council Consolidate List",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL8b68831f398a6cea0161c1933ae63637",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.541204049Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "international_background",\n            "database_name": "Offshore Leaks Database - Officers",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL8d5eb2af69dd2f18929d05080e519d91",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.556381167Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "affiliations_and_insurances",\n            "database_name": "Afiliados del régimen contributivo y subsidiado",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "DANIEL",\n            "found_last_name": "PERILLA OCAMPO",\n            "found_rfc": "",\n            "id": "DTL8f2dadba8e04240cfda6cbb93b4c21b8",\n            "issued_at": "",\n            "result": "found",\n            "route": "person",\n            "severity": "none",\n            "tables": [\n                {\n                    "title": "Información general",\n                    "rows": [\n                        {\n                            "cells": [\n                                {\n                                    "label": "Tipo de Identificación",\n                                    "value": "CC"\n                                },\n                                {\n                                    "label": "Número de Identificación",\n                                    "value": "1143861771"\n                                },\n                                {\n                                    "label": "Nombres",\n                                    "value": "DANIEL"\n                                },\n                                {\n                                    "label": "Apellidos",\n                                    "value": "PERILLA OCAMPO"\n                                },\n                                {\n                                    "label": "Departamento",\n                                    "value": "BOGOTA D.C."\n                                },\n                                {\n                                    "label": "Municipio",\n                                    "value": "BOGOTA D.C."\n                                }\n                            ]\n                        }\n                    ]\n                },\n                {\n                    "title": "Información afiliación",\n                    "rows": [\n                        {\n                            "cells": [\n                                {\n                                    "label": "Estado",\n                                    "value": "RETIRADO"\n                                },\n                                {\n                                    "label": "Entidad",\n                                    "value": "COMPENSAR E.P.S."\n                                },\n                                {\n                                    "label": "Régimen",\n                                    "value": "CONTRIBUTIVO"\n                                },\n                                {\n                                    "label": "Fecha afiliación efectiva",\n                                    "value": "01/10/2016"\n                                },\n                                {\n                                    "label": "Fecha finalización afiliación",\n                                    "value": "30/04/2018"\n                                },\n                                {\n                                    "label": "Tipo de afiliado",\n                                    "value": "COTIZANTE"\n                                }\n                            ]\n                        }\n                    ]\n                }\n            ],\n            "update_date": "2019-08-08T19:48:03.738153169Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "criminal_record",\n            "database_name": "Sistema Penal Oral Acusatorio Colombiano - Sentencias crímenes contra sindicalistas",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTL91324cc91090e4398021e6e025566707",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.5420584Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "international_background",\n            "database_name": "Offshore Leaks Database - Intermediares",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTLa16d8446a8227752aa2ae58b3fc43e5f",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.602335361Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "legal_background",\n            "database_name": "Procesos Judiciales",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTLbdc2f8b9cbbc8fd087c6b6673538219f",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.591445055Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "international_background",\n            "database_name": "Reportados en el sistema financiero de la unión europea",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTLc5fa9dab4b5c374cc2f8bbf9c733c64a",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.538825052Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "criminal_record",\n            "database_name": "Juzgados De Ejecución De Penas Y Medidas De Seguridad",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTLc7071b89f577331c89c0f5104ca43a47",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.813472509Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "legal_background",\n            "database_name": "Sistema Penal Oral Acusatorio Colombiano - Notificación a deudores",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTLc72a9aa99663ab7df2f4f331ad29c964",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.719786828Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "affiliations_and_insurances",\n            "database_name": "Sistema de Selección de Beneficiarios Para Programas Sociales -SISBEN",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTLcbf55abed9129c60243ac47c52ed7767",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person",\n            "severity": "unknown",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:03.785395167Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "international_background",\n            "database_name": "FBI",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTLd06d79f4d07ef759b43ab15fa9faeda7",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.600501951Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "criminal_record",\n            "database_name": "Procuraduría",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "DANIEL",\n            "found_last_name": "PERILLA OCAMPO",\n            "found_rfc": "",\n            "id": "DTLdf21036f47303e6af8c7f3c91d8e02b5",\n            "issued_at": "",\n            "result": "found",\n            "route": "person",\n            "severity": "none",\n            "tables": [\n                {\n                    "title": "Información general",\n                    "rows": [\n                        {\n                            "cells": [\n                                {\n                                    "label": "Nombre Completo",\n                                    "value": "DANIEL PERILLA OCAMPO"\n                                },\n                                {\n                                    "label": "Descripción",\n                                    "value": "EL CIUDADANO NO PRESENTA ANTECEDENTES"\n                                },\n                                {\n                                    "label": "Resumen",\n                                    "value": ""\n                                }\n                            ]\n                        }\n                    ]\n                }\n            ],\n            "update_date": "2019-08-08T19:48:04.807292878Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "personal_identity",\n            "database_name": "Situación Militar",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "DANIEL",\n            "found_last_name": "PERILLA OCAMPO",\n            "found_rfc": "",\n            "id": "DTLecf4b2fb7632ed4909cd2fa1e3bc8a11",\n            "issued_at": "",\n            "result": "found",\n            "route": "person",\n            "severity": "none",\n            "tables": [\n                {\n                    "title": "Información general",\n                    "rows": [\n                        {\n                            "cells": [\n                                {\n                                    "label": "Nombre",\n                                    "value": "DANIEL PERILLA OCAMPO"\n                                },\n                                {\n                                    "label": "Estado",\n                                    "value": "Citado - Junta para Remisos"\n                                },\n                                {\n                                    "label": "Lugar",\n                                    "value": ""\n                                },\n                                {\n                                    "label": "Dirección",\n                                    "value": ""\n                                },\n                                {\n                                    "label": "Fecha",\n                                    "value": "04/12/2017 6:00 a. m."\n                                },\n                                {\n                                    "label": "Sexo",\n                                    "value": "hombre"\n                                }\n                            ]\n                        }\n                    ]\n                }\n            ],\n            "update_date": "2019-08-08T19:48:03.773359876Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "international_background",\n            "database_name": "Lista de los buscados por Interpol",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTLf22fde71f18770029c48622e28537ad4",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.555362779Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "professional_background",\n            "database_name": "Sistema de Información y Gestión del Empleo Público",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTLf307b6a1cf42013077ceff4db01a99a5",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.524434594Z"\n        },\n        {\n            "check_id": "CHKb6e4db0cf044d5849a46ffe8a53c4ebe",\n            "data_set": "international_background",\n            "database_name": "Lista de los mas buscados de la Union Europea",\n            "depth": 0,\n            "found_company_name": "",\n            "found_first_name": "",\n            "found_last_name": "",\n            "found_rfc": "",\n            "id": "DTLf4331692ddc3f4ab6447461dd73093e8",\n            "issued_at": "",\n            "result": "not_found",\n            "route": "person-name",\n            "severity": "none",\n            "tables": null,\n            "update_date": "2019-08-08T19:48:06.541203842Z"\n        }\n    ],\n    "self": "/v1/checks/CHKb6e4db0cf044d5849a46ffe8a53c4ebe/details",\n    "next": ""\n}',
    ],
  })

export type CheckDetails = z.infer<typeof CheckDetailsSchema>

export const CheckDetailsOutputSchema = z
  .object({
    details: z.array(CheckDetailsSchema).meta({ description: 'Detail list' }),
    next: z.string().meta({ description: 'Next page path' }).exactOptional(),
    self: z.string().meta({ description: 'Current page path' }),
  })
  .meta({ description: 'Represents a list of background check details' })

export type CheckDetailsOutput = z.infer<typeof CheckDetailsOutputSchema>

export const CheckOutputSchema = z
  .object({
    check: CheckSchema.meta({ description: 'Background check data found' }),
    details: z.string().meta({ description: 'Detail path' }),
    self: z.string().meta({ description: 'Background check URL' }),
  })
  .meta({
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
  })

export type CheckOutput = z.infer<typeof CheckOutputSchema>

export const ChecksOutputSchema = z
  .object({
    checks: z.array(CheckSchema).meta({ description: 'Background check list in the page' }),
    next: z.string().meta({ description: 'Next page path' }).exactOptional(),
    self: z.string().meta({ description: 'Current page path' }),
  })
  .meta({ description: 'Represents the results of a background check search' })

export type ChecksOutput = z.infer<typeof ChecksOutputSchema>

export const CommentSchema = z.object({
  check_id: z.string().meta({ description: 'Background check ID' }),
  content: z.string().meta({ description: 'Comment content' }),
  creation_date: z.string().meta({ description: 'Comment creation date' }),
  id: z.string().meta({ description: 'Comment ID' }),
  parent_id: z.string().meta({ description: 'Comment parent ID' }).exactOptional(),
  update_date: z.string().meta({ description: 'Comment update date' }),
  username: z.string().meta({ description: 'Comment creator username' }),
})

export type Comment = z.infer<typeof CommentSchema>

export const CommentOutputSchema = z
  .object({
    comment: CommentSchema.meta({ description: 'Comment object' }),
    self: z.string().meta({ description: 'Current comment path' }),
  })
  .meta({ description: 'Represents a comment search result' })

export type CommentOutput = z.infer<typeof CommentOutputSchema>

export const CommentsOutputSchema = z
  .object({
    comments: z.array(CommentSchema).meta({ description: 'Comment list' }),
    next: z.string().meta({ description: 'Next page path' }),
    previous: z.string().meta({ description: 'Previous page path' }),
  })
  .meta({ description: 'Represents comment search results' })

export type CommentsOutput = z.infer<typeof CommentsOutputSchema>

export const ScoreConfigSchema = z
  .object({
    data_set: z.string().meta({ description: 'Background check dataset' }),
    weight: z.string().meta({ description: 'Dataset weight for score calculation' }),
  })
  .meta({
    description: 'Represents a set of configurations to determine the background check score',
  })

export type ScoreConfig = z.infer<typeof ScoreConfigSchema>

export const ConfigSchema = z.object({
  client_id: z.string().meta({ description: 'Client ID' }),
  config_id: z.string().meta({ description: 'Configuration ID' }),
  score_config: ScoreConfigSchema.meta({ description: 'Score ID' }),
})

export type Config = z.infer<typeof ConfigSchema>

export const ContinuousCheckEntrySchema = z
  .object({
    changes: z
      .array(ChangeSchema)
      .meta({ description: 'Change list of background check scores' })
      .exactOptional(),
    check_id: z.string().meta({ description: 'Check ID' }).exactOptional(),
    continuous_check_id: z.string().meta({ description: 'Continuous check ID' }).exactOptional(),
    creation_date: z.iso
      .date()
      .meta({ description: 'Continuous check creation date in RFC3339 format\r\n' })
      .exactOptional(),
    previous_check_id: z.string().meta({ description: 'Previous check ID' }).exactOptional(),
  })
  .meta({ description: 'Represents to changelog entry of a continuous check' })

export type ContinuousCheckEntry = z.infer<typeof ContinuousCheckEntrySchema>

export const ContinuousCheckSchema = z
  .object({
    ContinuousCheckID: z
      .string()
      .meta({ description: 'Continuous check ID [partition key and sort key]' })
      .exactOptional(),
    ContinuousCheckStatus: z
      .enum(['new', 'up', 'down', 'same'])
      .meta({
        description:
          'Shows whether the background check score rose, fell, stood the same or was just created',
      }),
    CreationDate: z.iso
      .date()
      .meta({ description: 'Continuous check creation date in RFC3339 format' })
      .exactOptional(),
    Enabled: z
      .boolean()
      .meta({ description: 'Indicates whether continuous check is enabled' })
      .exactOptional(),
    Frequency: z
      .string()
      .meta({
        description:
          'Time between background checks. It can be daily, weekly, monthly, yearly or have a custom frequency written as a number accompanied by d: day, w: week, m: month, y: year for instance: 3d: every three days, 2w: every two weeks',
      }),
    History: ContinuousCheckEntrySchema.meta({
      description: 'Background check changelog',
    }).exactOptional(),
    LastCheckID: z.string().meta({ description: 'Last check ID' }),
    NextRunDate: z.iso
      .date()
      .meta({ description: 'Next background check date, in RFC3339 format (without time)' })
      .exactOptional(),
    OriginalCheck: CheckSchema.meta({ description: 'First check' }).exactOptional(),
    UpdateDate: z.iso
      .date()
      .meta({ description: 'Continuous check update date in RFC3339 format' })
      .exactOptional(),
  })
  .meta({
    description:
      'Continuous check allows for background checks to be performed on the same people or vehicles periodically and notifies if new information is found. Allowing companies to keep an eye on their workforce or vehicle fleet for any recent wrongdoing they might be involved in.',
  })

export type ContinuousCheck = z.infer<typeof ContinuousCheckSchema>

export const CreateAPIKeyInputSchema = z
  .object({
    days_exp: z
      .int()
      .meta({ description: 'Time in days the API key will be valid for. 365 by default' }),
    key_name: z.string().meta({ description: 'API key name' }),
    tenant: z.string().meta({ description: 'API key owner name' }),
    version: z.string().meta({ description: 'API key version. 0 by default' }),
  })
  .meta({ description: 'Represents information required to create an API key' })

export type CreateAPIKeyInput = z.infer<typeof CreateAPIKeyInputSchema>

export const CreateBehaviorInputSchema = z
  .object({
    birth_date: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Birth date of reported person' }),
    country: z
      .enum(['co', 've', 'cl', 'mx', 'pe', 'do', 'sv', 'gt', 'bo', 'cr', 'ec', 'pa', 'br'])
      .meta({ description: 'Document country' }),
    document_id: z.string().meta({ description: 'Person document ID' }),
    document_type: z
      .enum([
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
      ])
      .meta({ description: 'Document type associated with the background check' }),
    email: z.string().meta({ description: 'Reported person e-mail' }),
    feedback_date: z.iso.datetime({ offset: true }).meta({ description: 'Behavior report date' }),
    first_name: z.string().meta({ description: 'Person first name' }),
    last_name: z.string().meta({ description: 'Person last name' }),
    phone_number: z
      .string()
      .meta({ description: 'Phone number of the reported person' })
      .exactOptional(),
    reason: z
      .enum([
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
      ])
      .meta({ description: 'Report reason' }),
  })
  .meta({ description: 'Represents paramaters required to give behavior feedback' })

export type CreateBehaviorInput = z.infer<typeof CreateBehaviorInputSchema>

export const CreateCheckInputSchema = z
  .object({
    birth_certificate: z.string().meta({ description: 'Person birth certificate' }).exactOptional(),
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
    driver_license: z.string().meta({ description: "Driver's license number" }).exactOptional(),
    escrow: z.string().meta({ description: 'Colombian escrow' }).exactOptional(),
    first_name: z
      .string()
      .meta({
        description:
          'Person or entity first name. If the document type and number are not provided, the report might include homonyms. Required when searching by first name, Required in order to get complete background checks in Brazil',
      })
      .exactOptional(),
    force_creation: z
      .boolean()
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
    pep: z.string().meta({ description: 'ID for Venezuelans working in Colombia' }).exactOptional(),
    phone_number: z
      .string()
      .meta({
        description:
          'Person phone number. Required by law to notify the person their background is being checked',
      })
      .exactOptional(),
    professional_card: z.string().meta({ description: 'Professional ID card' }).exactOptional(),
    ptp: z.string().meta({ description: 'ID for Venezuelans working in Peru' }).exactOptional(),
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
    tax_id: z.string().meta({ description: 'Company ID used for tax payments' }).exactOptional(),
    type: z
      .enum(['person', 'vehicle', 'company', 'custom_type_name'])
      .meta({ description: 'Background check type' }),
    user_authorized: z
      .boolean()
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
  })

export type CreateCheckInput = z.infer<typeof CreateCheckInputSchema>

export const CreateCommentInputSchema = z
  .object({ content: z.any().meta({ description: 'Comment content' }).exactOptional() })
  .meta({ description: 'Represents paramaters required to create a comment' })

export type CreateCommentInput = z.infer<typeof CreateCommentInputSchema>

export const CreateConfigInputSchema = z
  .object({
    country: z
      .enum(['ALL', 'BR', 'CL', 'CO', 'CR', 'EC', 'MX', 'PE', 'AR'])
      .meta({
        description:
          'Country where this set of rules applies. Use "all" if the check type searches by name by relying on international databases',
      }),
    dataset_affiliations_and_insurances: z
      .float32()
      .meta({ description: 'Affiliation and insurance weight for score calculation. From 0 to 1' })
      .exactOptional(),
    dataset_alert_in_media: z
      .float32()
      .meta({ description: 'Alert in media weight for score calculation. From 0 to 1' })
      .exactOptional(),
    dataset_business_background: z
      .float32()
      .meta({ description: 'Business background weight for score calculation. From 0 to 1' })
      .exactOptional(),
    dataset_criminal_record: z
      .float32()
      .meta({ description: 'Criminal record weight for score calculation. From 0 to 1' })
      .exactOptional(),
    dataset_driving_licenses: z
      .float32()
      .meta({ description: 'Driving license weight for score calculation. From 0 to 1' })
      .exactOptional(),
    dataset_international_background: z
      .float32()
      .meta({ description: 'International background weight for score calculation. From 0 to 1' })
      .exactOptional(),
    dataset_legal_background: z
      .float32()
      .meta({ description: 'Legal background weight for score calculation. From 0 to 1' })
      .exactOptional(),
    dataset_personal_identity: z
      .float32()
      .meta({ description: 'Personal identity weight for score calculation. From 0 to 1' })
      .exactOptional(),
    dataset_professional_background: z
      .float32()
      .meta({ description: 'Professional background weight for score calculation. From 0 to 1' })
      .exactOptional(),
    dataset_taxes_and_finances: z
      .float32()
      .meta({
        description: 'Taxes and financial background weight for score calculation. From 0 to 1',
      })
      .exactOptional(),
    dataset_traffic_fines: z
      .float32()
      .meta({ description: 'Traffic fines weight for score calculation. From 0 to 1' })
      .exactOptional(),
    dataset_vehicle_information: z
      .float32()
      .meta({ description: 'Vehicle information weight for score calculation. From 0 to 1' })
      .exactOptional(),
    dataset_vehicle_permits: z
      .float32()
      .meta({
        description: 'Vehicle certificate background weight for score calculation. From 0 to 1',
      })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'Score configuration name. It cannot be person, vehicle, or company' }),
  })
  .meta({ description: 'Represents paramaters required to create a score configuration' })

export type CreateConfigInput = z.infer<typeof CreateConfigInputSchema>

export const CreateContinuousCheckInputSchema = z
  .object({
    check_id: z
      .string()
      .meta({ description: 'Background checks to be processed recurrently' })
      .exactOptional(),
    frequency: z
      .string()
      .meta({
        description:
          'Time between background checks. It can be daily, weekly, monthly, yearly or have a custom frequency written as a number accompanied by d: day, w: week, m: month, y: year for instance: 3d: every three days, 2w: every two weeks',
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'Indicates whether the background checks must be processed recurrently (enabled | disabled)',
      })
      .exactOptional(),
  })
  .meta({ description: ' Represents to CreateContinuousCheckInput' })

export type CreateContinuousCheckInput = z.infer<typeof CreateContinuousCheckInputSchema>

export const CreateHookInputSchema = z
  .object({
    actions: z
      .array(z.string())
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
      .meta({ description: 'indicates whether the hook is active or not. enabled by default' })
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
  .meta({ description: 'Creates a hook related to previous created check.' })

export type CreateHookInput = z.infer<typeof CreateHookInputSchema>

export const CreateReportInputSchema = z
  .object({ name: z.string().meta({ description: 'Report name' }) })
  .meta({ description: 'Represents paramaters required to create a report' })

export type CreateReportInput = z.infer<typeof CreateReportInputSchema>

export const CreateRuleInputSchema = z
  .object({
    label: z.string().meta({ description: 'Used on the scores that fulfil this rule' }),
    level: z.enum(['danger', 'warning', 'success', 'info']).meta({ description: 'Rule nature' }),
    operation: z
      .enum(['==', '>=', '>', '<', '<='])
      .meta({ description: 'Comparison between the rule and score values' }),
    value: z.number().meta({ description: 'Rule value' }),
  })
  .meta({ description: 'Represents paramaters required to create a rule' })

export type CreateRuleInput = z.infer<typeof CreateRuleInputSchema>

export const CreateUserInputSchema = z
  .object({
    country: z.string().meta({ description: 'User country' }),
    email: z.string().meta({ description: 'User account email' }),
    phone_number: z.string().meta({ description: 'User phone number (including country code)' }),
    tenant: z.string().meta({ description: 'Account name' }),
  })
  .meta({ description: 'Represents the inputs required to create a user for an API-key version' })

export type CreateUserInput = z.infer<typeof CreateUserInputSchema>

export const DatabaseSchema = z
  .object({
    data_sets: z
      .array(z.string())
      .meta({
        description:
          'List of data sets fed by the database. It can contain ``affiliations_and_insurances``, ``alert_in:media``, ``business_background``, ``criminal_record``, ``driving_licenses``, ``international_background``, ``legal_background``, ``personal_identity``, ``permiso_de_circulación_covid-19``, ``professional_background``, ``traffic_fines``, ``vehicle_information``, ``vehicle_permits``, ``behaviour_and_reputation``, or ``taxes_and_finances``',
      })
      .exactOptional(),
    database_id: z.string().meta({ description: 'Database identifier' }).exactOptional(),
    database_name: z
      .string()
      .meta({
        description:
          'Database name. Do not use this field to identify the database as it might change, use database_id instead',
      })
      .exactOptional(),
    hourly_status: z
      .array(z.string())
      .meta({
        description:
          'An hourly list of the database statuses. The ``operational`` status means the database executions were at least 90% successful, ``degraded_performance`` means the database executions were from 50 to 90% successful, ``partial_outage`` means the database executions were from 10 to 50% sucessful, ``major_outage`` means the database executions were under 10% successful. ``under_maintenance`` means the database is temporarily out of service for maintenance, ``deprecated`` means the database is permanently out of service, ``undetermined`` means there was no enough data to assess the database status',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a database as well as an hourly status' })

export type Database = z.infer<typeof DatabaseSchema>

export const DeleteAPIKeyInputSchema = z
  .object({ key_name: z.string().meta({ description: 'Key name' }) })
  .meta({ description: 'Represents the input required to delete an API Key' })

export type DeleteAPIKeyInput = z.infer<typeof DeleteAPIKeyInputSchema>

export const DeleteConfigInputSchema = z
  .object({})
  .meta({ description: 'Represents the inputs required to delete a Custom Type' })

export type DeleteConfigInput = z.infer<typeof DeleteConfigInputSchema>

export const DeleteUserInputSchema = z
  .object({ email: z.string().meta({ description: 'email of the API key user' }) })
  .meta({ description: 'Repersents the input required to delete an API key user' })

export type DeleteUserInput = z.infer<typeof DeleteUserInputSchema>

export const ErrorSchema = z
  .object({
    code: z.string().meta({ description: 'Error code' }),
    message: z.string().meta({ description: 'Message describing the error' }),
  })
  .meta({
    description:
      'The error type is returned when an error occurred in the platform.\n\nError codes include:\n\n- 10404: resource was not found',
  })

export type Error = z.infer<typeof ErrorSchema>

export const GetContiuousCheckHistoryOutputSchema = z
  .object({
    history: z.array(ChangeSchema).meta({ description: 'List of background check changelogs' }),
    next: z.string().meta({ description: 'Next page URL' }).exactOptional(),
    self: z.string().meta({ description: 'Current page URL' }).exactOptional(),
  })
  .meta({ description: 'GetContiuousCheckHistoryOutput' })

export type GetContiuousCheckHistoryOutput = z.infer<typeof GetContiuousCheckHistoryOutputSchema>

export const GetHealthDashboardInputSchema = z
  .object({
    country: z
      .string()
      .meta({ description: 'Database country in ISO 3166 code. Must be in all caps.' }),
    unixTimestampSeconds: z
      .string()
      .meta({ description: 'Unix timestamp. Send the current time to know the status' }),
    unixtimezoneOffsetSeconds: z
      .string()
      .meta({
        description:
          'Offset between the local time and the UTC time in seconds. (e.g., Colombia is located at UTC -18000 seconds)',
      }),
  })
  .meta({ description: 'Represents the input required for health dashboard searches' })

export type GetHealthDashboardInput = z.infer<typeof GetHealthDashboardInputSchema>

export const HookSchema = z
  .object({
    actions: z
      .array(z.string())
      .meta({
        description:
          'Actions you want to be notified. Possible inputs are created, started, and finished or any combination of those three',
      })
      .exactOptional(),
    event_type: z
      .enum(['all', 'check'])
      .meta({
        description:
          'Entity events you want to be notified. If all is selected, there is no need to enter actions',
      })
      .exactOptional(),
    signing_key: z
      .string()
      .meta({
        description:
          'Secret random hexadecimal key used to sign the event and confirm its legitimacy. Signing keys are used to decode the JWT you get as payload from events',
      })
      .exactOptional(),
    status: z
      .enum(['enabled', 'disabled'])
      .meta({ description: 'indicates whether the hook is active or not. enabled by default' })
      .exactOptional(),
    subscriber_type: z
      .string()
      .meta({
        description:
          'Platform with an endpoint ready to process the information. Only web is supported currently',
      })
      .exactOptional(),
    subscriber_url: z
      .string()
      .meta({
        description:
          'Link where notification requests will be sent, required when subscriber_type is web',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a hook configuration' })

export type Hook = z.infer<typeof HookSchema>

export const HookOutputSchema = z
  .object({
    hooks: z
      .array(HookSchema)
      .meta({ description: 'List of hooks in current page.' })
      .exactOptional(),
    next: z.string().meta({ description: 'Next page URL' }).exactOptional(),
    self: z.string().meta({ description: 'Current page URL' }).exactOptional(),
    signing_key: z
      .string()
      .meta({
        description:
          'HMAC key needed to decode the JWTs you will receive. All events are sent in JWT format, this key is needed in order to ensure that only authorized users can decode the information.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of lists hooks request.' })

export type HookOutput = z.infer<typeof HookOutputSchema>

export const ListContinuousChecksOutputSchema = z
  .object({
    continuous_checks: z
      .array(CheckSchema)
      .meta({ description: 'List of continuous checks in current page\r\n\r\nDefault: all' })
      .exactOptional(),
    next: z.string().meta({ description: 'Next page URL' }).exactOptional(),
    self: z.string().meta({ description: 'Current page URL' }).exactOptional(),
  })
  .meta({ description: 'Represents to ListContinuousChecksOutput' })

export type ListContinuousChecksOutput = z.infer<typeof ListContinuousChecksOutputSchema>

export const ReportSchema = z
  .object({
    created_by: z
      .string()
      .meta({ description: 'name of the user who created the report' })
      .exactOptional(),
    created_checks_count: z
      .int()
      .meta({ description: 'Amount of created checks. Returned only when a file is uploaded' })
      .exactOptional(),
    creation_date: z.iso.datetime({ offset: true }).meta({ description: 'Report creation date' }),
    has_data: z
      .boolean()
      .meta({ description: 'Indicates whether the report has an associated file' })
      .exactOptional(),
    id: z.string().meta({ description: 'Report ID' }),
    invalid_checks_count: z
      .int()
      .meta({
        description:
          'number of invalid rows in the uploaded file. Returned only when a file is uploaded',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'Report name' }),
    size: z
      .int()
      .meta({ description: 'Uploaded file row count. Returned only when a file is uploaded' })
      .exactOptional(),
    update_date: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Latest modification date of the report' }),
  })
  .meta({ description: 'Represents reports' })

export type Report = z.infer<typeof ReportSchema>

export const ReportOutputSchema = z
  .object({
    checks: z.string().meta({ description: 'Path to background check list' }),
    report: ReportSchema.meta({ description: 'Report searched' }),
    self: z.string().meta({ description: 'Path to this resource' }).exactOptional(),
  })
  .meta({ description: 'Reprents the report creation result' })

export type ReportOutput = z.infer<typeof ReportOutputSchema>

export const ReportsOutputSchema = z
  .object({
    next: z.string().meta({ description: 'Next page path' }).exactOptional(),
    reports: z.array(ReportSchema).meta({ description: 'Report list' }),
    self: z.string().meta({ description: 'Current page path' }),
  })
  .meta({ description: 'Represents the result of report searches' })

export type ReportsOutput = z.infer<typeof ReportsOutputSchema>

export const RuleSchema = z
  .object({
    level: z.enum(['danger', 'warning', 'success', 'info']).meta({ description: 'Rule nature' }),
    operation: z
      .enum(['==', '>=', '>', '<', '<='])
      .meta({ description: 'Comparison between the rule and score values' }),
    outcome_label: z
      .string()
      .meta({ description: 'Used on the scores that fulfil this rule' })
      .exactOptional(),
    value: z.number().meta({ description: 'Rule value' }),
  })
  .meta({ description: 'Represents a rule' })

export type Rule = z.infer<typeof RuleSchema>

export const RuleOutputSchema = z
  .object({
    rule: RuleSchema.meta({ description: 'Rule object' }),
    self: z.string().meta({ description: 'Path to this rule' }),
  })
  .meta({ description: 'Represents the result of a rule search' })

export type RuleOutput = z.infer<typeof RuleOutputSchema>

export const ScoreConfigOutputSchema = z
  .object({
    ScoreConfigByCountry: z
      .array(ScoreConfigSchema)
      .meta({ description: 'List of score configs that apply for the country' })
      .exactOptional(),
  })
  .meta({ description: 'Represents a list of score configurations that apply in the country' })

export type ScoreConfigOutput = z.infer<typeof ScoreConfigOutputSchema>

export const ScoreConfigsOutputSchema = z
  .object({
    score_configs: z
      .array(ScoreConfigOutputSchema)
      .meta({ description: 'The list of score configs' }),
  })
  .meta({ description: 'The result of an operation that returns multiple score configs' })

export type ScoreConfigsOutput = z.infer<typeof ScoreConfigsOutputSchema>

export const SubscriberSchema = z
  .object({
    url: z
      .string()
      .meta({
        description: 'Link where notification requests will be sent in case subscriber_type is web',
      }),
  })
  .meta({ description: 'Subscriber attribute that depends on the subscriber_type.' })

export type Subscriber = z.infer<typeof SubscriberSchema>

export const UpdateAPIKeyInputSchema = z
  .object({
    api_key_version: z.string().meta({ description: 'API key Version' }),
    key_name: z.string().meta({ description: 'API key name' }),
  })
  .meta({ description: 'Represents the input required to update an API key' })

export type UpdateAPIKeyInput = z.infer<typeof UpdateAPIKeyInputSchema>

export const UpdateContinuousCheckInputSchema = z
  .object({
    frequency: z.string().meta({ description: 'Time between background checks' }),
    status: z
      .enum(['enabled', 'disabled'])
      .meta({
        description: 'Indicates whether the background checks must be processed recurrently',
      }),
  })
  .meta({ description: ' Represents to UpdateContinuousCheckInput' })

export type UpdateContinuousCheckInput = z.infer<typeof UpdateContinuousCheckInputSchema>

export const UserSchema = z
  .object({
    email: z.string().meta({ description: 'User email' }).exactOptional(),
    enabled: z
      .boolean()
      .meta({ description: 'Indicates whether the user is allowed to access or not' })
      .exactOptional(),
    user_creation_date: z
      .string()
      .meta({ description: 'Date on which the user was created' })
      .exactOptional(),
    user_status: z
      .enum(['FORCE_CHANGE_PASSWORD', 'CONFIRMED'])
      .meta({
        description: 'Indicates whether the user is confirmed or needs to change their password',
      })
      .exactOptional(),
    username: z.string().meta({ description: 'Username' }).exactOptional(),
  })
  .meta({ description: 'Represents a user of API-key access control' })

export type User = z.infer<typeof UserSchema>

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
  query: z.object({ start_key: z.string().exactOptional(), report_id: z.string().exactOptional() }),
  response: ChecksOutputSchema,
})

export const postV1ChecksHandler = defineHandler({
  header: z.object({ 'truora-priority': z.enum(['low', 'medium', 'high']).exactOptional() }),
  form: z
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
      driver_license: z.string().meta({ description: "Driver's license number" }).exactOptional(),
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
      professional_card: z.string().meta({ description: 'Professional ID card' }).exactOptional(),
      ptp: z.string().meta({ description: 'ID for Venezuelans working in Peru' }).exactOptional(),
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
      tax_id: z.string().meta({ description: 'Company ID used for tax payments' }).exactOptional(),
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
  response: CheckOutputSchema,
})

export const getV1ChecksHealthHandler = defineHandler({
  query: z.object({
    country: z.string().exactOptional(),
    unixTimestampSeconds: z.string().exactOptional(),
    unixtimezoneOffsetSeconds: z.string().exactOptional(),
  }),
  response: z.array(DatabaseSchema),
})

export const getV1ChecksCheckIdHandler = defineHandler({
  param: z.object({ check_id: z.string() }),
  response: CheckOutputSchema,
})

export const getV1ChecksCheckIdDetailsHandler = defineHandler({
  param: z.object({ check_id: z.string() }),
  query: z.object({ start_key: z.string().exactOptional(), lang: z.string().exactOptional() }),
  response: CheckDetailsOutputSchema,
})

export const getV1ChecksCheckIdPdfHandler = defineHandler({
  param: z.object({ check_id: z.string() }),
  query: z.object({ lang: z.string().exactOptional() }),
})

export const postV1ChecksCheckIdPdfHandler = defineHandler({
  param: z.object({ check_id: z.string() }),
})

export const getV1ConfigHandler = defineHandler({
  query: z.object({ start_key: z.string().exactOptional() }),
  response: ScoreConfigsOutputSchema,
})

export const putV1ConfigHandler = defineHandler({
  form: z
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
        .meta({ description: 'International background weight for score calculation. From 0 to 1' })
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
        .meta({ description: 'Professional background weight for score calculation. From 0 to 1' })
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
          description: 'Taxes and financial background weight for score calculation. From 0 to 1',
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
          description: 'Vehicle certificate background weight for score calculation. From 0 to 1',
        })
        .exactOptional(),
      type: z
        .string()
        .meta({
          description: 'Score configuration name. It cannot be person, vehicle, or company',
        }),
    })
    .meta({ description: 'Represents paramaters required to create a score configuration' }),
})

export const postV1ConfigHandler = defineHandler({
  form: z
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
        .meta({ description: 'International background weight for score calculation. From 0 to 1' })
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
        .meta({ description: 'Professional background weight for score calculation. From 0 to 1' })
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
          description: 'Taxes and financial background weight for score calculation. From 0 to 1',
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
          description: 'Vehicle certificate background weight for score calculation. From 0 to 1',
        })
        .exactOptional(),
      type: z
        .string()
        .meta({
          description: 'Score configuration name. It cannot be person, vehicle, or company',
        }),
    })
    .meta({ description: 'Represents paramaters required to create a score configuration' }),
  response: ScoreConfigOutputSchema,
})

export const deleteV1ConfigHandler = defineHandler({
  query: z.object({
    type: z.string(),
    country: z.enum(['BR', 'CL', 'CO', 'CR', 'EC', 'MX', 'PE', 'ALL']).exactOptional(),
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
  param: z.object({
    continuous_check_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  response: ContinuousCheckSchema,
})

export const putV1ContinuousChecksContinuousCheckIdHandler = defineHandler({
  param: z.object({
    continuous_check_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  form: UpdateContinuousCheckInputSchema,
  response: ContinuousCheckSchema,
})

export const getV1ContinuousChecksContinuousCheckIdHistoryHandler = defineHandler({
  param: z.object({ continuous_check_id: z.string() }),
  response: GetContiuousCheckHistoryOutputSchema,
})

export const getV1HooksHandler = defineHandler({ response: HookOutputSchema })

export const postV1HooksHandler = defineHandler({
  form: z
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
        .meta({ description: 'indicates whether the hook is active or not. enabled by default' })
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
  response: HookSchema,
})

export const putV1HooksHookIdHandler = defineHandler({
  param: z.object({ hook_id: z.string() }),
  form: z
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
        .meta({ description: 'indicates whether the hook is active or not. enabled by default' })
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
})

export const deleteV1HooksHookIdHandler = defineHandler({
  param: z.object({ hook_id: z.string() }),
  response: z.string(),
})

export const getV1ReportsHandler = defineHandler({
  query: z.object({ start_key: z.string().exactOptional(), username: z.string().exactOptional() }),
  response: ReportsOutputSchema,
})

export const postV1ReportsHandler = defineHandler({
  form: CreateReportInputSchema,
  response: ReportOutputSchema,
})

export const getV1ReportsReportIdHandler = defineHandler({
  param: z.object({ report_id: z.string() }),
  response: ReportOutputSchema,
})

export const postV1ReportsReportIdUploadHandler = defineHandler({
  param: z.object({ report_id: z.string() }),
  form: z
    .object({
      file: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.file()),
        )
        .meta({ description: 'Uploaded file name' }),
    })
    .meta({ description: 'Represents the parameters required to perform a batch upload' }),
  response: ReportOutputSchema,
})
