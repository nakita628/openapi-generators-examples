import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const ApplicationInfoSchema = Type.Object(
  {
    emails: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional but at least one of uris, emails or instruction must be specified. Use this field to specify email address(es) to which resumes or applications can be sent. The maximum number of allowed characters for each entry is 255.',
      }),
    ),
    instruction: Type.Optional(
      Type.String({
        description:
          'Optional but at least one of uris, emails or instruction must be specified. Use this field to provide instructions, such as "Mail your application to ...", that a candidate can follow to apply for the job. This field accepts and sanitizes HTML input, and also accepts bold, italic, ordered list, and unordered list markup tags. The maximum number of allowed characters is 3,000.',
      }),
    ),
    uris: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional but at least one of uris, emails or instruction must be specified. Use this URI field to direct an applicant to a website, for example to link to an online application form. The maximum number of allowed characters for each entry is 2,000.',
      }),
    ),
  },
  { ref: 'ApplicationInfo', description: 'Application related details of a job posting.' },
)

export type ApplicationInfo = Static<typeof ApplicationInfoSchema>

export const BatchDeleteJobsRequestSchema = Type.Object(
  {
    filter: Type.Optional(
      Type.String({
        description:
          'Required. The filter string specifies the jobs to be deleted. Supported operator: =, AND The fields eligible for filtering are: * `companyName` (Required) * `requisitionId` (Required) Sample Query: companyName = "projects/api-test-project/companies/123" AND requisitionId = "req-1"',
      }),
    ),
  },
  { ref: 'BatchDeleteJobsRequest', description: 'Input only. Batch delete jobs request.' },
)

export type BatchDeleteJobsRequest = Static<typeof BatchDeleteJobsRequestSchema>

export const BucketRangeSchema = Type.Object(
  {
    from: Type.Optional(Type.Number({ description: 'Starting value of the bucket range.' })),
    to: Type.Optional(Type.Number({ description: 'Ending value of the bucket range.' })),
  },
  { ref: 'BucketRange', description: 'Represents starting and ending value of a range in double.' },
)

export type BucketRange = Static<typeof BucketRangeSchema>

export const BucketizedCountSchema = Type.Object(
  {
    count: Type.Optional(
      Type.Integer({ description: 'Number of jobs whose numeric field value fall into `range`.' }),
    ),
    range: Type.Optional(BucketRangeSchema),
  },
  { ref: 'BucketizedCount', description: 'Represents count of jobs within one bucket.' },
)

export type BucketizedCount = Static<typeof BucketizedCountSchema>

export const JobEventSchema = Type.Object(
  {
    jobs: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Required. The job name(s) associated with this event. For example, if this is an impression event, this field contains the identifiers of all jobs shown to the job seeker. If this was a view event, this field contains the identifier of the viewed job.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('JOB_EVENT_TYPE_UNSPECIFIED'),
          Type.Literal('IMPRESSION'),
          Type.Literal('VIEW'),
          Type.Literal('VIEW_REDIRECT'),
          Type.Literal('APPLICATION_START'),
          Type.Literal('APPLICATION_FINISH'),
          Type.Literal('APPLICATION_QUICK_SUBMISSION'),
          Type.Literal('APPLICATION_REDIRECT'),
          Type.Literal('APPLICATION_START_FROM_SEARCH'),
          Type.Literal('APPLICATION_REDIRECT_FROM_SEARCH'),
          Type.Literal('APPLICATION_COMPANY_SUBMIT'),
          Type.Literal('BOOKMARK'),
          Type.Literal('NOTIFICATION'),
          Type.Literal('HIRED'),
          Type.Literal('SENT_CV'),
          Type.Literal('INTERVIEW_GRANTED'),
          Type.Literal('NOT_INTERESTED'),
        ],
        { description: 'Required. The type of the event (see JobEventType).' },
      ),
    ),
  },
  {
    ref: 'JobEvent',
    description:
      'An event issued when a job seeker interacts with the application that implements Cloud Talent Solution.',
  },
)

export type JobEvent = Static<typeof JobEventSchema>

export const ClientEventSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({ description: 'Required. The timestamp of the event.' }),
    ),
    eventId: Type.Optional(
      Type.String({
        description:
          'Required. A unique identifier, generated by the client application. This `event_id` is used to establish the relationship between different events (see parent_event_id).',
      }),
    ),
    extraInfo: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. Extra information about this event. Used for storing information with no matching field in event payload, for example, user application specific context or details. At most 20 keys are supported. The maximum total size of all keys and values is 2 KB.',
      }),
    ),
    jobEvent: Type.Optional(JobEventSchema),
    parentEventId: Type.Optional(
      Type.String({
        description:
          'Optional. The event_id of an event that resulted in the current event. For example, a Job view event usually follows a parent impression event: A job seeker first does a search where a list of jobs appears (impression). The job seeker then selects a result and views the description of a particular job (Job view).',
      }),
    ),
    requestId: Type.Optional(
      Type.String({
        description:
          'Required. A unique ID generated in the API responses. It can be found in ResponseMetadata.request_id.',
      }),
    ),
  },
  {
    ref: 'ClientEvent',
    description:
      'An event issued when an end user interacts with the application that implements Cloud Talent Solution. Providing this information improves the quality of search and recommendation for the API clients, enabling the service to perform optimally. The number of events sent must be consistent with other calls, such as job searches, issued to the service by the client.',
  },
)

export type ClientEvent = Static<typeof ClientEventSchema>

export const TimeOfDaySchema = Type.Object(
  {
    hours: Type.Optional(
      Type.Integer({
        description:
          'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
      }),
    ),
    minutes: Type.Optional(
      Type.Integer({ description: 'Minutes of hour of day. Must be from 0 to 59.' }),
    ),
    nanos: Type.Optional(
      Type.Integer({
        description: 'Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.',
      }),
    ),
    seconds: Type.Optional(
      Type.Integer({
        description:
          'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
      }),
    ),
  },
  {
    ref: 'TimeOfDay',
    description:
      'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
  },
)

export type TimeOfDay = Static<typeof TimeOfDaySchema>

export const LatLngSchema = Type.Object(
  {
    latitude: Type.Optional(
      Type.Number({
        description: 'The latitude in degrees. It must be in the range [-90.0, +90.0].',
      }),
    ),
    longitude: Type.Optional(
      Type.Number({
        description: 'The longitude in degrees. It must be in the range [-180.0, +180.0].',
      }),
    ),
  },
  {
    ref: 'LatLng',
    description:
      'An object that represents a latitude/longitude pair. This is expressed as a pair of doubles to represent degrees latitude and degrees longitude. Unless specified otherwise, this object must conform to the WGS84 standard. Values must be within normalized ranges.',
  },
)

export type LatLng = Static<typeof LatLngSchema>

export const CommuteFilterSchema = Type.Object(
  {
    allowImpreciseAddresses: Type.Optional(
      Type.Boolean({
        description:
          'Optional. If true, jobs without "precise" addresses (street level addresses or GPS coordinates) might also be returned. For city and coarser level addresses, text matching is used. If this field is set to false or is not specified, only jobs that include precise addresses are returned by Commute Search. Note: If `allow_imprecise_addresses` is set to true, Commute Search is not able to calculate accurate commute times to jobs with city level and coarser address information. Jobs with imprecise addresses will return a `travel_duration` time of 0 regardless of distance from the job seeker.',
      }),
    ),
    commuteMethod: Type.Optional(
      Type.Union(
        [
          Type.Literal('COMMUTE_METHOD_UNSPECIFIED'),
          Type.Literal('DRIVING'),
          Type.Literal('TRANSIT'),
          Type.Literal('WALKING'),
          Type.Literal('CYCLING'),
        ],
        {
          description:
            'Required. The method of transportation for which to calculate the commute time.',
        },
      ),
    ),
    departureTime: Type.Optional(TimeOfDaySchema),
    roadTraffic: Type.Optional(
      Type.Union(
        [
          Type.Literal('ROAD_TRAFFIC_UNSPECIFIED'),
          Type.Literal('TRAFFIC_FREE'),
          Type.Literal('BUSY_HOUR'),
        ],
        {
          description:
            'Optional. Specifies the traffic density to use when calculating commute time.',
        },
      ),
    ),
    startCoordinates: Type.Optional(LatLngSchema),
    travelDuration: Type.Optional(
      Type.String({
        description:
          'Required. The maximum travel time in seconds. The maximum allowed value is `3600s` (one hour). Format is `123s`.',
      }),
    ),
  },
  { ref: 'CommuteFilter', description: 'Input only. Parameters needed for commute search.' },
)

export type CommuteFilter = Static<typeof CommuteFilterSchema>

export const PostalAddressSchema = Type.Object(
  {
    addressLines: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Unstructured address lines describing the lower levels of an address. Because values in address_lines do not have type information and may sometimes contain multiple values in a single field (e.g. "Austin, TX"), it is important that the line order is clear. The order of address lines should be "envelope order" for the country/region of the address. In places where this can vary (e.g. Japan), address_language is used to make it explicit (e.g. "ja" for large-to-small ordering and "ja-Latn" or "en" for small-to-large). This way, the most specific line of an address can be selected based on the language. The minimum permitted structural representation of an address consists of a region_code with all remaining information placed in the address_lines. It would be possible to format such an address very approximately without geocoding, but no semantic reasoning could be made about any of the address components until it was at least partially resolved. Creating an address only containing a region_code and address_lines, and then geocoding is the recommended way to handle completely unstructured addresses (as opposed to guessing which parts of the address should be localities or administrative areas).',
      }),
    ),
    administrativeArea: Type.Optional(
      Type.String({
        description:
          'Optional. Highest administrative subdivision which is used for postal addresses of a country or region. For example, this can be a state, a province, an oblast, or a prefecture. Specifically, for Spain this is the province and not the autonomous community (e.g. "Barcelona" and not "Catalonia"). Many countries don\'t use an administrative area in postal addresses. E.g. in Switzerland this should be left unpopulated.',
      }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description:
          'Optional. BCP-47 language code of the contents of this address (if known). This is often the UI language of the input form or is expected to match one of the languages used in the address\' country/region, or their transliterated equivalents. This can affect formatting in certain countries, but is not critical to the correctness of the data and will never affect any validation or other non-formatting related operations. If this value is not known, it should be omitted (rather than specifying a possibly incorrect default). Examples: "zh-Hant", "ja", "ja-Latn", "en".',
      }),
    ),
    locality: Type.Optional(
      Type.String({
        description:
          'Optional. Generally refers to the city/town portion of the address. Examples: US city, IT comune, UK post town. In regions of the world where localities are not well defined or do not fit into this structure well, leave locality empty and use address_lines.',
      }),
    ),
    organization: Type.Optional(
      Type.String({ description: 'Optional. The name of the organization at the address.' }),
    ),
    postalCode: Type.Optional(
      Type.String({
        description:
          'Optional. Postal code of the address. Not all countries use or require postal codes to be present, but where they are used, they may trigger additional validation with other parts of the address (e.g. state/zip validation in the U.S.A.).',
      }),
    ),
    recipients: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. The recipient at the address. This field may, under certain circumstances, contain multiline information. For example, it might contain "care of" information.',
      }),
    ),
    regionCode: Type.Optional(
      Type.String({
        description:
          'Required. CLDR region code of the country/region of the address. This is never inferred and it is up to the user to ensure the value is correct. See https://cldr.unicode.org/ and https://www.unicode.org/cldr/charts/30/supplemental/territory_information.html for details. Example: "CH" for Switzerland.',
      }),
    ),
    revision: Type.Optional(
      Type.Integer({
        description:
          'The schema revision of the `PostalAddress`. This must be set to 0, which is the latest revision. All new revisions **must** be backward compatible with old revisions.',
      }),
    ),
    sortingCode: Type.Optional(
      Type.String({
        description:
          'Optional. Additional, country-specific, sorting code. This is not used in most regions. Where it is used, the value is either a string like "CEDEX", optionally followed by a number (e.g. "CEDEX 7"), or just a number alone, representing the "sector code" (Jamaica), "delivery area indicator" (Malawi) or "post office indicator" (e.g. Côte d\'Ivoire).',
      }),
    ),
    sublocality: Type.Optional(
      Type.String({
        description:
          'Optional. Sublocality of the address. For example, this can be neighborhoods, boroughs, districts.',
      }),
    ),
  },
  {
    ref: 'PostalAddress',
    description:
      'Represents a postal address, e.g. for postal delivery or payments addresses. Given a postal address, a postal service can deliver items to a premise, P.O. Box or similar. It is not intended to model geographical locations (roads, towns, mountains). In typical usage an address would be created via user input or from importing existing data, depending on the type of process. Advice on address input / editing: - Use an internationalization-ready address widget such as https://github.com/google/libaddressinput) - Users should not be presented with UI elements for input or editing of fields outside countries where that field is used. For more guidance on how to use this schema, please see: https://support.google.com/business/answer/6397478',
  },
)

export type PostalAddress = Static<typeof PostalAddressSchema>

export const LocationSchema = Type.Object(
  {
    latLng: Type.Optional(LatLngSchema),
    locationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('LOCATION_TYPE_UNSPECIFIED'),
          Type.Literal('COUNTRY'),
          Type.Literal('ADMINISTRATIVE_AREA'),
          Type.Literal('SUB_ADMINISTRATIVE_AREA'),
          Type.Literal('LOCALITY'),
          Type.Literal('POSTAL_CODE'),
          Type.Literal('SUB_LOCALITY'),
          Type.Literal('SUB_LOCALITY_1'),
          Type.Literal('SUB_LOCALITY_2'),
          Type.Literal('NEIGHBORHOOD'),
          Type.Literal('STREET_ADDRESS'),
        ],
        {
          description:
            'The type of a location, which corresponds to the address lines field of PostalAddress. For example, "Downtown, Atlanta, GA, USA" has a type of LocationType#NEIGHBORHOOD, and "Kansas City, KS, USA" has a type of LocationType#LOCALITY.',
        },
      ),
    ),
    postalAddress: Type.Optional(PostalAddressSchema),
    radiusInMiles: Type.Optional(
      Type.Number({
        description:
          'Radius in miles of the job location. This value is derived from the location bounding box in which a circle with the specified radius centered from LatLng covers the area associated with the job location. For example, currently, "Mountain View, CA, USA" has a radius of 6.17 miles.',
      }),
    ),
  },
  {
    ref: 'Location',
    description:
      'Output only. A resource that represents a location with full geographic information.',
  },
)

export type Location = Static<typeof LocationSchema>

export const CommuteInfoSchema = Type.Object(
  {
    jobLocation: Type.Optional(LocationSchema),
    travelDuration: Type.Optional(
      Type.String({
        description:
          'The number of seconds required to travel to the job location from the query location. A duration of 0 seconds indicates that the job is not reachable within the requested duration, but was returned as part of an expanded query.',
      }),
    ),
  },
  { ref: 'CommuteInfo', description: 'Output only. Commute details related to this job.' },
)

export type CommuteInfo = Static<typeof CommuteInfoSchema>

export const CompanyDerivedInfoSchema = Type.Object(
  { headquartersLocation: Type.Optional(LocationSchema) },
  { ref: 'CompanyDerivedInfo', description: 'Derived details about the company.' },
)

export type CompanyDerivedInfo = Static<typeof CompanyDerivedInfoSchema>

export const CompanySchema = Type.Object(
  {
    careerSiteUri: Type.Optional(
      Type.String({
        description:
          'Optional. The URI to employer\'s career site or careers page on the employer\'s web site, for example, "https://careers.google.com".',
      }),
    ),
    derivedInfo: Type.Optional(CompanyDerivedInfoSchema),
    displayName: Type.Optional(
      Type.String({
        description: 'Required. The display name of the company, for example, "Google LLC".',
      }),
    ),
    eeoText: Type.Optional(
      Type.String({
        description:
          'Optional. Equal Employment Opportunity legal disclaimer text to be associated with all jobs, and typically to be displayed in all roles. The maximum number of allowed characters is 500.',
      }),
    ),
    externalId: Type.Optional(
      Type.String({
        description:
          'Required. Client side company identifier, used to uniquely identify the company. The maximum number of allowed characters is 255.',
      }),
    ),
    headquartersAddress: Type.Optional(
      Type.String({
        description:
          "Optional. The street address of the company's main headquarters, which may be different from the job location. The service attempts to geolocate the provided address, and populates a more specific location wherever possible in DerivedInfo.headquarters_location.",
      }),
    ),
    hiringAgency: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Set to true if it is the hiring agency that post jobs for other employers. Defaults to false if not provided.',
      }),
    ),
    imageUri: Type.Optional(
      Type.String({ description: "Optional. A URI that hosts the employer's company logo." }),
    ),
    keywordSearchableJobCustomAttributes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Optional. This field is deprecated. Please set the searchability of the custom attribute in the Job.custom_attributes going forward. A list of keys of filterable Job.custom_attributes, whose corresponding `string_values` are used in keyword search. Jobs with `string_values` under these specified field keys are returned if any of the values matches the search keyword. Custom field values with parenthesis, brackets and special symbols won't be properly searchable, and those keyword queries need to be surrounded by quotes.",
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Required during company update. The resource name for a company. This is generated by the service when a company is created. The format is "projects/{project_id}/companies/{company_id}", for example, "projects/api-test-project/companies/foo".',
      }),
    ),
    size: Type.Optional(
      Type.Union(
        [
          Type.Literal('COMPANY_SIZE_UNSPECIFIED'),
          Type.Literal('MINI'),
          Type.Literal('SMALL'),
          Type.Literal('SMEDIUM'),
          Type.Literal('MEDIUM'),
          Type.Literal('BIG'),
          Type.Literal('BIGGER'),
          Type.Literal('GIANT'),
        ],
        { description: "Optional. The employer's company size." },
      ),
    ),
    suspended: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Indicates whether a company is flagged to be suspended from public availability by the service when job content appears suspicious, abusive, or spammy.',
      }),
    ),
    websiteUri: Type.Optional(
      Type.String({
        description:
          'Optional. The URI representing the company\'s primary web site or home page, for example, "https://www.google.com". The maximum number of allowed characters is 255.',
      }),
    ),
  },
  {
    ref: 'Company',
    description:
      'A Company resource represents a company in the service. A company is the entity that owns job postings, that is, the hiring entity responsible for employing applicants for the job position.',
  },
)

export type Company = Static<typeof CompanySchema>

export const MoneySchema = Type.Object(
  {
    currencyCode: Type.Optional(
      Type.String({ description: 'The three-letter currency code defined in ISO 4217.' }),
    ),
    nanos: Type.Optional(
      Type.Integer({
        description:
          'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
      }),
    ),
    units: Type.Optional(
      Type.String({
        description:
          'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
      }),
    ),
  },
  { ref: 'Money', description: 'Represents an amount of money with its currency type.' },
)

export type Money = Static<typeof MoneySchema>

export const CompensationRangeSchema = Type.Object(
  { maxCompensation: Type.Optional(MoneySchema), minCompensation: Type.Optional(MoneySchema) },
  { ref: 'CompensationRange', description: 'Compensation range.' },
)

export type CompensationRange = Static<typeof CompensationRangeSchema>

export const CompensationEntrySchema = Type.Object(
  {
    amount: Type.Optional(MoneySchema),
    description: Type.Optional(
      Type.String({
        description:
          'Optional. Compensation description. For example, could indicate equity terms or provide additional context to an estimated bonus.',
      }),
    ),
    expectedUnitsPerYear: Type.Optional(
      Type.Number({
        description:
          'Optional. Expected number of units paid each year. If not specified, when Job.employment_types is FULLTIME, a default value is inferred based on unit. Default values: - HOURLY: 2080 - DAILY: 260 - WEEKLY: 52 - MONTHLY: 12 - ANNUAL: 1',
      }),
    ),
    range: Type.Optional(CompensationRangeSchema),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('COMPENSATION_TYPE_UNSPECIFIED'),
          Type.Literal('BASE'),
          Type.Literal('BONUS'),
          Type.Literal('SIGNING_BONUS'),
          Type.Literal('EQUITY'),
          Type.Literal('PROFIT_SHARING'),
          Type.Literal('COMMISSIONS'),
          Type.Literal('TIPS'),
          Type.Literal('OTHER_COMPENSATION_TYPE'),
        ],
        {
          description:
            'Optional. Compensation type. Default is CompensationUnit.COMPENSATION_TYPE_UNSPECIFIED.',
        },
      ),
    ),
    unit: Type.Optional(
      Type.Union(
        [
          Type.Literal('COMPENSATION_UNIT_UNSPECIFIED'),
          Type.Literal('HOURLY'),
          Type.Literal('DAILY'),
          Type.Literal('WEEKLY'),
          Type.Literal('MONTHLY'),
          Type.Literal('YEARLY'),
          Type.Literal('ONE_TIME'),
          Type.Literal('OTHER_COMPENSATION_UNIT'),
        ],
        {
          description:
            'Optional. Frequency of the specified amount. Default is CompensationUnit.COMPENSATION_UNIT_UNSPECIFIED.',
        },
      ),
    ),
  },
  {
    ref: 'CompensationEntry',
    description:
      'A compensation entry that represents one component of compensation, such as base pay, bonus, or other compensation type. Annualization: One compensation entry can be annualized if - it contains valid amount or range. - and its expected_units_per_year is set or can be derived. Its annualized range is determined as (amount or range) times expected_units_per_year.',
  },
)

export type CompensationEntry = Static<typeof CompensationEntrySchema>

export const CompensationFilterSchema = Type.Object(
  {
    includeJobsWithUnspecifiedCompensationRange: Type.Optional(
      Type.Boolean({
        description:
          'Optional. If set to true, jobs with unspecified compensation range fields are included.',
      }),
    ),
    range: Type.Optional(CompensationRangeSchema),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('FILTER_TYPE_UNSPECIFIED'),
          Type.Literal('UNIT_ONLY'),
          Type.Literal('UNIT_AND_AMOUNT'),
          Type.Literal('ANNUALIZED_BASE_AMOUNT'),
          Type.Literal('ANNUALIZED_TOTAL_AMOUNT'),
        ],
        { description: 'Required. Type of filter.' },
      ),
    ),
    units: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('COMPENSATION_UNIT_UNSPECIFIED'),
          Type.Literal('HOURLY'),
          Type.Literal('DAILY'),
          Type.Literal('WEEKLY'),
          Type.Literal('MONTHLY'),
          Type.Literal('YEARLY'),
          Type.Literal('ONE_TIME'),
          Type.Literal('OTHER_COMPENSATION_UNIT'),
        ]),
        {
          description:
            "Required. Specify desired `base compensation entry's` CompensationInfo.CompensationUnit.",
        },
      ),
    ),
  },
  {
    ref: 'CompensationFilter',
    description: 'Input only. Filter on job compensation type and amount.',
  },
)

export type CompensationFilter = Static<typeof CompensationFilterSchema>

export const NumericBucketingOptionSchema = Type.Object(
  {
    bucketBounds: Type.Optional(
      Type.Array(Type.Number(), {
        description:
          'Required. Two adjacent values form a histogram bucket. Values should be in ascending order. For example, if [5, 10, 15] are provided, four buckets are created: (-inf, 5), 5, 10), [10, 15), [15, inf). At most 20 [buckets_bound is supported.',
      }),
    ),
    requiresMinMax: Type.Optional(
      Type.Boolean({
        description:
          'Optional. If set to true, the histogram result includes minimum/maximum value of the numeric field.',
      }),
    ),
  },
  {
    ref: 'NumericBucketingOption',
    description:
      'Input only. Use this field to specify bucketing option for the histogram search response.',
  },
)

export type NumericBucketingOption = Static<typeof NumericBucketingOptionSchema>

export const CompensationHistogramRequestSchema = Type.Object(
  {
    bucketingOption: Type.Optional(NumericBucketingOptionSchema),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('COMPENSATION_HISTOGRAM_REQUEST_TYPE_UNSPECIFIED'),
          Type.Literal('BASE'),
          Type.Literal('ANNUALIZED_BASE'),
          Type.Literal('ANNUALIZED_TOTAL'),
        ],
        {
          description:
            'Required. Type of the request, representing which field the histogramming should be performed over. A single request can only specify one histogram of each `CompensationHistogramRequestType`.',
        },
      ),
    ),
  },
  {
    ref: 'CompensationHistogramRequest',
    description: 'Input only. Compensation based histogram request.',
  },
)

export type CompensationHistogramRequest = Static<typeof CompensationHistogramRequestSchema>

export const NumericBucketingResultSchema = Type.Object(
  {
    counts: Type.Optional(
      Type.Array(BucketizedCountSchema, {
        description:
          'Count within each bucket. Its size is the length of NumericBucketingOption.bucket_bounds plus 1.',
      }),
    ),
    maxValue: Type.Optional(
      Type.Number({
        description:
          'Stores the maximum value of the numeric field. Is populated only if [NumericBucketingOption.requires_min_max] is set to true.',
      }),
    ),
    minValue: Type.Optional(
      Type.Number({
        description:
          'Stores the minimum value of the numeric field. Will be populated only if [NumericBucketingOption.requires_min_max] is set to true.',
      }),
    ),
  },
  { ref: 'NumericBucketingResult', description: 'Output only. Custom numeric bucketing result.' },
)

export type NumericBucketingResult = Static<typeof NumericBucketingResultSchema>

export const CompensationHistogramResultSchema = Type.Object(
  {
    result: Type.Optional(NumericBucketingResultSchema),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('COMPENSATION_HISTOGRAM_REQUEST_TYPE_UNSPECIFIED'),
          Type.Literal('BASE'),
          Type.Literal('ANNUALIZED_BASE'),
          Type.Literal('ANNUALIZED_TOTAL'),
        ],
        { description: 'Type of the request, corresponding to CompensationHistogramRequest.type.' },
      ),
    ),
  },
  {
    ref: 'CompensationHistogramResult',
    description: 'Output only. Compensation based histogram result.',
  },
)

export type CompensationHistogramResult = Static<typeof CompensationHistogramResultSchema>

export const CompensationInfoSchema = Type.Object(
  {
    annualizedBaseCompensationRange: Type.Optional(CompensationRangeSchema),
    annualizedTotalCompensationRange: Type.Optional(CompensationRangeSchema),
    entries: Type.Optional(
      Type.Array(CompensationEntrySchema, {
        description:
          'Optional. Job compensation information. At most one entry can be of type CompensationInfo.CompensationType.BASE, which is referred as ** base compensation entry ** for the job.',
      }),
    ),
  },
  { ref: 'CompensationInfo', description: 'Job compensation details.' },
)

export type CompensationInfo = Static<typeof CompensationInfoSchema>

export const CompletionResultSchema = Type.Object(
  {
    imageUri: Type.Optional(
      Type.String({ description: 'The URI of the company image for CompletionType.COMPANY_NAME.' }),
    ),
    suggestion: Type.Optional(Type.String({ description: 'The suggestion for the query.' })),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('COMPLETION_TYPE_UNSPECIFIED'),
          Type.Literal('JOB_TITLE'),
          Type.Literal('COMPANY_NAME'),
          Type.Literal('COMBINED'),
        ],
        { description: 'The completion topic.' },
      ),
    ),
  },
  {
    ref: 'CompletionResult',
    description: 'Output only. Resource that represents completion results.',
  },
)

export type CompletionResult = Static<typeof CompletionResultSchema>

export const ResponseMetadataSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.String({
        description:
          'A unique id associated with this call. This id is logged for tracking purposes.',
      }),
    ),
  },
  {
    ref: 'ResponseMetadata',
    description:
      'Output only. Additional information returned to client, such as debugging information.',
  },
)

export type ResponseMetadata = Static<typeof ResponseMetadataSchema>

export const CompleteQueryResponseSchema = Type.Object(
  {
    completionResults: Type.Optional(
      Type.Array(CompletionResultSchema, {
        description: 'Results of the matching job/company candidates.',
      }),
    ),
    metadata: Type.Optional(ResponseMetadataSchema),
  },
  { ref: 'CompleteQueryResponse', description: 'Output only. Response of auto-complete query.' },
)

export type CompleteQueryResponse = Static<typeof CompleteQueryResponseSchema>

export const CreateClientEventRequestSchema = Type.Object(
  { clientEvent: Type.Optional(ClientEventSchema) },
  { ref: 'CreateClientEventRequest', description: 'The report event request.' },
)

export type CreateClientEventRequest = Static<typeof CreateClientEventRequestSchema>

export const CreateCompanyRequestSchema = Type.Object(
  { company: Type.Optional(CompanySchema) },
  {
    ref: 'CreateCompanyRequest',
    description: 'Input only. The Request of the CreateCompany method.',
  },
)

export type CreateCompanyRequest = Static<typeof CreateCompanyRequestSchema>

export const CustomAttributeSchema = Type.Object(
  {
    filterable: Type.Optional(
      Type.Boolean({
        description:
          'Optional. If the `filterable` flag is true, the custom field values may be used for custom attribute filters JobQuery.custom_attribute_filter. If false, these values may not be used for custom attribute filters. Default is false.',
      }),
    ),
    longValues: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional but exactly one of string_values or long_values must be specified. This field is used to perform number range search. (`EQ`, `GT`, `GE`, `LE`, `LT`) over filterable `long_value`. Currently at most 1 long_values is supported.',
      }),
    ),
    stringValues: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional but exactly one of string_values or long_values must be specified. This field is used to perform a string match (`CASE_SENSITIVE_MATCH` or `CASE_INSENSITIVE_MATCH`) search. For filterable `string_value`s, a maximum total number of 200 values is allowed, with each `string_value` has a byte size of no more than 500B. For unfilterable `string_values`, the maximum total byte size of unfilterable `string_values` is 50KB. Empty string is not allowed.',
      }),
    ),
  },
  {
    ref: 'CustomAttribute',
    description: 'Custom attribute values that are either filterable or non-filterable.',
  },
)

export type CustomAttribute = Static<typeof CustomAttributeSchema>

export const JobDerivedInfoSchema = Type.Object(
  {
    jobCategories: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('JOB_CATEGORY_UNSPECIFIED'),
          Type.Literal('ACCOUNTING_AND_FINANCE'),
          Type.Literal('ADMINISTRATIVE_AND_OFFICE'),
          Type.Literal('ADVERTISING_AND_MARKETING'),
          Type.Literal('ANIMAL_CARE'),
          Type.Literal('ART_FASHION_AND_DESIGN'),
          Type.Literal('BUSINESS_OPERATIONS'),
          Type.Literal('CLEANING_AND_FACILITIES'),
          Type.Literal('COMPUTER_AND_IT'),
          Type.Literal('CONSTRUCTION'),
          Type.Literal('CUSTOMER_SERVICE'),
          Type.Literal('EDUCATION'),
          Type.Literal('ENTERTAINMENT_AND_TRAVEL'),
          Type.Literal('FARMING_AND_OUTDOORS'),
          Type.Literal('HEALTHCARE'),
          Type.Literal('HUMAN_RESOURCES'),
          Type.Literal('INSTALLATION_MAINTENANCE_AND_REPAIR'),
          Type.Literal('LEGAL'),
          Type.Literal('MANAGEMENT'),
          Type.Literal('MANUFACTURING_AND_WAREHOUSE'),
          Type.Literal('MEDIA_COMMUNICATIONS_AND_WRITING'),
          Type.Literal('OIL_GAS_AND_MINING'),
          Type.Literal('PERSONAL_CARE_AND_SERVICES'),
          Type.Literal('PROTECTIVE_SERVICES'),
          Type.Literal('REAL_ESTATE'),
          Type.Literal('RESTAURANT_AND_HOSPITALITY'),
          Type.Literal('SALES_AND_RETAIL'),
          Type.Literal('SCIENCE_AND_ENGINEERING'),
          Type.Literal('SOCIAL_SERVICES_AND_NON_PROFIT'),
          Type.Literal('SPORTS_FITNESS_AND_RECREATION'),
          Type.Literal('TRANSPORTATION_AND_LOGISTICS'),
        ]),
        { description: 'Job categories derived from Job.title and Job.description.' },
      ),
    ),
    locations: Type.Optional(
      Type.Array(LocationSchema, {
        description:
          'Structured locations of the job, resolved from Job.addresses. locations are exactly matched to Job.addresses in the same order.',
      }),
    ),
  },
  { ref: 'JobDerivedInfo', description: 'Output only. Derived details about the job posting.' },
)

export type JobDerivedInfo = Static<typeof JobDerivedInfoSchema>

export const ProcessingOptionsSchema = Type.Object(
  {
    disableStreetAddressResolution: Type.Optional(
      Type.Boolean({
        description:
          'Optional. If set to `true`, the service does not attempt to resolve a more precise address for the job.',
      }),
    ),
    htmlSanitization: Type.Optional(
      Type.Union(
        [
          Type.Literal('HTML_SANITIZATION_UNSPECIFIED'),
          Type.Literal('HTML_SANITIZATION_DISABLED'),
          Type.Literal('SIMPLE_FORMATTING_ONLY'),
        ],
        {
          description:
            'Optional. Option for job HTML content sanitization. Applied fields are: * description * applicationInfo.instruction * incentives * qualifications * responsibilities HTML tags in these fields may be stripped if sanitiazation is not disabled. Defaults to HtmlSanitization.SIMPLE_FORMATTING_ONLY.',
        },
      ),
    ),
  },
  { ref: 'ProcessingOptions', description: 'Input only. Options for job processing.' },
)

export type ProcessingOptions = Static<typeof ProcessingOptionsSchema>

export const JobSchema = Type.Object(
  {
    addresses: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Optional but strongly recommended for the best service experience. Location(s) where the employer is looking to hire for this job posting. Specifying the full street address(es) of the hiring location enables better API results, especially job searches by commute time. At most 50 locations are allowed for best search performance. If a job has more locations, it is suggested to split it into multiple jobs with unique requisition_ids (e.g. 'ReqA' becomes 'ReqA-1', 'ReqA-2', etc.) as multiple jobs with the same company_name, language_code and requisition_id are not allowed. If the original requisition_id must be preserved, a custom field should be used for storage. It is also suggested to group the locations that close to each other in the same job for better search experience. Jobs with multiple addresses must have their addresses with the same LocationType to allow location filtering to work properly. (For example, a Job with addresses \"1600 Amphitheatre Parkway, Mountain View, CA, USA\" and \"London, UK\" may not have location filters applied correctly at search time since the first is a LocationType.STREET_ADDRESS and the second is a LocationType.LOCALITY.) If a job needs to have multiple addresses, it is suggested to split it into multiple jobs with same LocationTypes. The maximum number of allowed characters is 500.",
      }),
    ),
    applicationInfo: Type.Optional(ApplicationInfoSchema),
    companyDisplayName: Type.Optional(
      Type.String({ description: 'Output only. Display name of the company listing the job.' }),
    ),
    companyName: Type.Optional(
      Type.String({
        description:
          'Required. The resource name of the company listing the job, such as "projects/api-test-project/companies/foo".',
      }),
    ),
    compensationInfo: Type.Optional(CompensationInfoSchema),
    customAttributes: Type.Optional(
      Type.Record(Type.String(), CustomAttributeSchema, {
        description:
          'Optional. A map of fields to hold both filterable and non-filterable custom job attributes that are not covered by the provided structured fields. The keys of the map are strings up to 64 bytes and must match the pattern: a-zA-Z*. For example, key0LikeThis or KEY_1_LIKE_THIS. At most 100 filterable and at most 100 unfilterable keys are supported. For filterable `string_values`, across all keys at most 200 values are allowed, with each string no more than 255 characters. For unfilterable `string_values`, the maximum total size of `string_values` across all keys is 50KB.',
      }),
    ),
    degreeTypes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('DEGREE_TYPE_UNSPECIFIED'),
          Type.Literal('PRIMARY_EDUCATION'),
          Type.Literal('LOWER_SECONDARY_EDUCATION'),
          Type.Literal('UPPER_SECONDARY_EDUCATION'),
          Type.Literal('ADULT_REMEDIAL_EDUCATION'),
          Type.Literal('ASSOCIATES_OR_EQUIVALENT'),
          Type.Literal('BACHELORS_OR_EQUIVALENT'),
          Type.Literal('MASTERS_OR_EQUIVALENT'),
          Type.Literal('DOCTORAL_OR_EQUIVALENT'),
        ]),
        {
          description:
            'Optional. The desired education degrees for the job, such as Bachelors, Masters.',
        },
      ),
    ),
    department: Type.Optional(
      Type.String({
        description:
          'Optional. The department or functional area within the company with the open position. The maximum number of allowed characters is 255.',
      }),
    ),
    derivedInfo: Type.Optional(JobDerivedInfoSchema),
    description: Type.Optional(
      Type.String({
        description:
          'Required. The description of the job, which typically includes a multi-paragraph description of the company and related information. Separate fields are provided on the job object for responsibilities, qualifications, and other job characteristics. Use of these separate job fields is recommended. This field accepts and sanitizes HTML input, and also accepts bold, italic, ordered list, and unordered list markup tags. The maximum number of allowed characters is 100,000.',
      }),
    ),
    employmentTypes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('EMPLOYMENT_TYPE_UNSPECIFIED'),
          Type.Literal('FULL_TIME'),
          Type.Literal('PART_TIME'),
          Type.Literal('CONTRACTOR'),
          Type.Literal('CONTRACT_TO_HIRE'),
          Type.Literal('TEMPORARY'),
          Type.Literal('INTERN'),
          Type.Literal('VOLUNTEER'),
          Type.Literal('PER_DIEM'),
          Type.Literal('FLY_IN_FLY_OUT'),
          Type.Literal('OTHER_EMPLOYMENT_TYPE'),
        ]),
        {
          description:
            'Optional. The employment type(s) of a job, for example, full time or part time.',
        },
      ),
    ),
    incentives: Type.Optional(
      Type.String({
        description:
          'Optional. A description of bonus, commission, and other compensation incentives associated with the job not including salary or pay. The maximum number of allowed characters is 10,000.',
      }),
    ),
    jobBenefits: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('JOB_BENEFIT_UNSPECIFIED'),
          Type.Literal('CHILD_CARE'),
          Type.Literal('DENTAL'),
          Type.Literal('DOMESTIC_PARTNER'),
          Type.Literal('FLEXIBLE_HOURS'),
          Type.Literal('MEDICAL'),
          Type.Literal('LIFE_INSURANCE'),
          Type.Literal('PARENTAL_LEAVE'),
          Type.Literal('RETIREMENT_PLAN'),
          Type.Literal('SICK_DAYS'),
          Type.Literal('VACATION'),
          Type.Literal('VISION'),
        ]),
        { description: 'Optional. The benefits included with the job.' },
      ),
    ),
    jobEndTime: Type.Optional(
      Type.String({
        description:
          'Optional. The end timestamp of the job. Typically this field is used for contracting engagements. Invalid timestamps are ignored.',
      }),
    ),
    jobLevel: Type.Optional(
      Type.Union(
        [
          Type.Literal('JOB_LEVEL_UNSPECIFIED'),
          Type.Literal('ENTRY_LEVEL'),
          Type.Literal('EXPERIENCED'),
          Type.Literal('MANAGER'),
          Type.Literal('DIRECTOR'),
          Type.Literal('EXECUTIVE'),
        ],
        {
          description:
            'Optional. The experience level associated with the job, such as "Entry Level".',
        },
      ),
    ),
    jobStartTime: Type.Optional(
      Type.String({
        description:
          'Optional. The start timestamp of the job in UTC time zone. Typically this field is used for contracting engagements. Invalid timestamps are ignored.',
      }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description:
          'Optional. The language of the posting. This field is distinct from any requirements for fluency that are associated with the job. Language codes must be in BCP-47 format, such as "en-US" or "sr-Latn". For more information, see [Tags for Identifying Languages](https://tools.ietf.org/html/bcp47){: class="external" target="_blank" }. If this field is unspecified and Job.description is present, detected language code based on Job.description is assigned, otherwise defaults to \'en_US\'.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Required during job update. The resource name for the job. This is generated by the service when a job is created. The format is "projects/{project_id}/jobs/{job_id}", for example, "projects/api-test-project/jobs/1234". Use of this field in job queries and API calls is preferred over the use of requisition_id since this value is unique.',
      }),
    ),
    postingCreateTime: Type.Optional(
      Type.String({ description: 'Output only. The timestamp when this job posting was created.' }),
    ),
    postingExpireTime: Type.Optional(
      Type.String({
        description:
          "Optional but strongly recommended for the best service experience. The expiration timestamp of the job. After this timestamp, the job is marked as expired, and it no longer appears in search results. The expired job can't be deleted or listed by the DeleteJob and ListJobs APIs, but it can be retrieved with the GetJob API or updated with the UpdateJob API. An expired job can be updated and opened again by using a future expiration timestamp. Updating an expired job fails if there is another existing open job with same company_name, language_code and requisition_id. The expired jobs are retained in our system for 90 days. However, the overall expired job count cannot exceed 3 times the maximum of open jobs count over the past week, otherwise jobs with earlier expire time are cleaned first. Expired jobs are no longer accessible after they are cleaned out. Invalid timestamps are ignored, and treated as expire time not provided. Timestamp before the instant request is made is considered valid, the job will be treated as expired immediately. If this value is not provided at the time of job creation or is invalid, the job posting expires after 30 days from the job's creation time. For example, if the job was created on 2017/01/01 13:00AM UTC with an unspecified expiration date, the job expires after 2017/01/31 13:00AM UTC. If this value is not provided on job update, it depends on the field masks set by UpdateJobRequest.update_mask. If the field masks include expiry_time, or the masks are empty meaning that every field is updated, the job posting expires after 30 days from the job's last update time. Otherwise the expiration date isn't updated.",
      }),
    ),
    postingPublishTime: Type.Optional(
      Type.String({
        description:
          'Optional. The timestamp this job posting was most recently published. The default value is the time the request arrives at the server. Invalid timestamps are ignored.',
      }),
    ),
    postingRegion: Type.Optional(
      Type.Union(
        [
          Type.Literal('POSTING_REGION_UNSPECIFIED'),
          Type.Literal('ADMINISTRATIVE_AREA'),
          Type.Literal('NATION'),
          Type.Literal('TELECOMMUTE'),
        ],
        {
          description:
            "Optional. The job PostingRegion (for example, state, country) throughout which the job is available. If this field is set, a LocationFilter in a search query within the job region finds this job posting if an exact location match isn't specified. If this field is set to PostingRegion.NATION or PostingRegion.ADMINISTRATIVE_AREA, setting job Job.addresses to the same location level as this field is strongly recommended.",
        },
      ),
    ),
    postingUpdateTime: Type.Optional(
      Type.String({
        description: 'Output only. The timestamp when this job posting was last updated.',
      }),
    ),
    processingOptions: Type.Optional(ProcessingOptionsSchema),
    promotionValue: Type.Optional(
      Type.Integer({
        description:
          'Optional. A promotion value of the job, as determined by the client. The value determines the sort order of the jobs returned when searching for jobs using the featured jobs search call, with higher promotional values being returned first and ties being resolved by relevance sort. Only the jobs with a promotionValue >0 are returned in a FEATURED_JOB_SEARCH. Default value is 0, and negative values are treated as 0.',
      }),
    ),
    qualifications: Type.Optional(
      Type.String({
        description:
          'Optional. A description of the qualifications required to perform the job. The use of this field is recommended as an alternative to using the more general description field. This field accepts and sanitizes HTML input, and also accepts bold, italic, ordered list, and unordered list markup tags. The maximum number of allowed characters is 10,000.',
      }),
    ),
    requisitionId: Type.Optional(
      Type.String({
        description:
          'Required. The requisition ID, also referred to as the posting ID, assigned by the client to identify a job. This field is intended to be used by clients for client identification and tracking of postings. A job is not allowed to be created if there is another job with the same [company_name], language_code and requisition_id. The maximum number of allowed characters is 255.',
      }),
    ),
    responsibilities: Type.Optional(
      Type.String({
        description:
          'Optional. A description of job responsibilities. The use of this field is recommended as an alternative to using the more general description field. This field accepts and sanitizes HTML input, and also accepts bold, italic, ordered list, and unordered list markup tags. The maximum number of allowed characters is 10,000.',
      }),
    ),
    title: Type.Optional(
      Type.String({
        description:
          'Required. The title of the job, such as "Software Engineer" The maximum number of allowed characters is 500.',
      }),
    ),
    visibility: Type.Optional(
      Type.Union(
        [
          Type.Literal('VISIBILITY_UNSPECIFIED'),
          Type.Literal('ACCOUNT_ONLY'),
          Type.Literal('SHARED_WITH_GOOGLE'),
          Type.Literal('SHARED_WITH_PUBLIC'),
        ],
        {
          description:
            'Deprecated. The job is only visible to the owner. The visibility of the job. Defaults to Visibility.ACCOUNT_ONLY if not specified.',
        },
      ),
    ),
  },
  {
    ref: 'Job',
    description:
      'A Job resource represents a job posting (also referred to as a "job listing" or "job requisition"). A job belongs to a Company, which is the hiring entity responsible for the job.',
  },
)

export type Job = Static<typeof JobSchema>

export const CreateJobRequestSchema = Type.Object(
  { job: Type.Optional(JobSchema) },
  { ref: 'CreateJobRequest', description: 'Input only. Create job request.' },
)

export type CreateJobRequest = Static<typeof CreateJobRequestSchema>

export const CustomAttributeHistogramRequestSchema = Type.Object(
  {
    key: Type.Optional(
      Type.String({
        description:
          'Required. Specifies the custom field key to perform a histogram on. If specified without `long_value_histogram_bucketing_option`, histogram on string values of the given `key` is triggered, otherwise histogram is performed on long values.',
      }),
    ),
    longValueHistogramBucketingOption: Type.Optional(NumericBucketingOptionSchema),
    stringValueHistogram: Type.Optional(
      Type.Boolean({
        description:
          'Optional. If set to true, the response includes the histogram value for each key as a string.',
      }),
    ),
  },
  {
    ref: 'CustomAttributeHistogramRequest',
    description:
      'Custom attributes histogram request. An error is thrown if neither string_value_histogram or long_value_histogram_bucketing_option has been defined.',
  },
)

export type CustomAttributeHistogramRequest = Static<typeof CustomAttributeHistogramRequestSchema>

export const CustomAttributeHistogramResultSchema = Type.Object(
  {
    key: Type.Optional(
      Type.String({
        description: 'Stores the key of custom attribute the histogram is performed on.',
      }),
    ),
    longValueHistogramResult: Type.Optional(NumericBucketingResultSchema),
    stringValueHistogramResult: Type.Optional(
      Type.Record(Type.String(), Type.Integer(), {
        description:
          'Stores a map from the values of string custom field associated with `key` to the number of jobs with that value in this histogram result.',
      }),
    ),
  },
  {
    ref: 'CustomAttributeHistogramResult',
    description: 'Output only. Custom attribute histogram result.',
  },
)

export type CustomAttributeHistogramResult = Static<typeof CustomAttributeHistogramResultSchema>

export const CustomRankingInfoSchema = Type.Object(
  {
    importanceLevel: Type.Optional(
      Type.Union(
        [
          Type.Literal('IMPORTANCE_LEVEL_UNSPECIFIED'),
          Type.Literal('NONE'),
          Type.Literal('LOW'),
          Type.Literal('MILD'),
          Type.Literal('MEDIUM'),
          Type.Literal('HIGH'),
          Type.Literal('EXTREME'),
        ],
        {
          description:
            "Required. Controls over how important the score of CustomRankingInfo.ranking_expression gets applied to job's final ranking position. An error is thrown if not specified.",
        },
      ),
    ),
    rankingExpression: Type.Optional(
      Type.String({
        description:
          "Required. Controls over how job documents get ranked on top of existing relevance score (determined by API algorithm). A combination of the ranking expression and relevance score is used to determine job's final ranking position. The syntax for this expression is a subset of Google SQL syntax. Supported operators are: +, -, *, /, where the left and right side of the operator is either a numeric Job.custom_attributes key, integer/double value or an expression that can be evaluated to a number. Parenthesis are supported to adjust calculation precedence. The expression must be < 200 characters in length. The expression is considered invalid for a job if the expression references custom attributes that are not populated on the job or if the expression results in a divide by zero. If an expression is invalid for a job, that job is demoted to the end of the results. Sample ranking expression (year + 25) * 0.25 - (freshness / 0.5)",
      }),
    ),
  },
  {
    ref: 'CustomRankingInfo',
    description: 'Input only. Custom ranking information for SearchJobsRequest.',
  },
)

export type CustomRankingInfo = Static<typeof CustomRankingInfoSchema>

export const DeviceInfoSchema = Type.Object(
  {
    deviceType: Type.Optional(
      Type.Union(
        [
          Type.Literal('DEVICE_TYPE_UNSPECIFIED'),
          Type.Literal('WEB'),
          Type.Literal('MOBILE_WEB'),
          Type.Literal('ANDROID'),
          Type.Literal('IOS'),
          Type.Literal('BOT'),
          Type.Literal('OTHER'),
        ],
        { description: 'Optional. Type of the device.' },
      ),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'Optional. A device-specific ID. The ID must be a unique identifier that distinguishes the device from other devices.',
      }),
    ),
  },
  {
    ref: 'DeviceInfo',
    description:
      'Device information collected from the job seeker, candidate, or other entity conducting the job search. Providing this information improves the quality of the search results across devices.',
  },
)

export type DeviceInfo = Static<typeof DeviceInfoSchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const HistogramFacetsSchema = Type.Object(
  {
    compensationHistogramFacets: Type.Optional(
      Type.Array(CompensationHistogramRequestSchema, {
        description:
          'Optional. Specifies compensation field-based histogram requests. Duplicate values of CompensationHistogramRequest.type are not allowed.',
      }),
    ),
    customAttributeHistogramFacets: Type.Optional(
      Type.Array(CustomAttributeHistogramRequestSchema, {
        description:
          'Optional. Specifies the custom attributes histogram requests. Duplicate values of CustomAttributeHistogramRequest.key are not allowed.',
      }),
    ),
    simpleHistogramFacets: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('SEARCH_TYPE_UNSPECIFIED'),
          Type.Literal('COMPANY_ID'),
          Type.Literal('EMPLOYMENT_TYPE'),
          Type.Literal('COMPANY_SIZE'),
          Type.Literal('DATE_PUBLISHED'),
          Type.Literal('EDUCATION_LEVEL'),
          Type.Literal('EXPERIENCE_LEVEL'),
          Type.Literal('ADMIN_1'),
          Type.Literal('COUNTRY'),
          Type.Literal('CITY'),
          Type.Literal('LOCALE'),
          Type.Literal('LANGUAGE'),
          Type.Literal('CATEGORY'),
          Type.Literal('CITY_COORDINATE'),
          Type.Literal('ADMIN_1_COUNTRY'),
          Type.Literal('COMPANY_DISPLAY_NAME'),
          Type.Literal('BASE_COMPENSATION_UNIT'),
        ]),
        {
          description:
            'Optional. Specifies the simple type of histogram facets, for example, `COMPANY_SIZE`, `EMPLOYMENT_TYPE` etc.',
        },
      ),
    ),
  },
  {
    ref: 'HistogramFacets',
    description: 'Input only. Histogram facets to be specified in SearchJobsRequest.',
  },
)

export type HistogramFacets = Static<typeof HistogramFacetsSchema>

export const HistogramQuerySchema = Type.Object(
  {
    histogramQuery: Type.Optional(
      Type.String({
        description:
          'An expression specifies a histogram request against matching resources (for example, jobs) for searches. Expression syntax is a aggregation function call with histogram facets and other options. Available aggregation function calls are: * `count(string_histogram_facet)`: Count the number of matching entity, for each distinct attribute value. * `count(numeric_histogram_facet, list of buckets)`: Count the number of matching entity within each bucket. A maximum of 200 histogram buckets are supported. Data types: * Histogram facet: facet names with format a-zA-Z+. * String: string like "any string with backslash escape for quote(\\")." * Number: whole number and floating point number like 10, -1 and -0.01. * List: list of elements with comma(,) separator surrounded by square brackets. For example, [1, 2, 3] and ["one", "two", "three"]. Built-in constants: * MIN (minimum number similar to java Double.MIN_VALUE) * MAX (maximum number similar to java Double.MAX_VALUE) Built-in functions: * bucket(start, end[, label]): bucket built-in function creates a bucket with range of start, end). Note that the end is exclusive. For example, bucket(1, MAX, "positive number") or bucket(1, 10). Job histogram facets: * company_id: histogram by [Job.distributor_company_id. * company_display_name: histogram by Job.company_display_name. * employment_type: histogram by Job.employment_types. For example, "FULL_TIME", "PART_TIME". * company_size (DEPRECATED): histogram by CompanySize, for example, "SMALL", "MEDIUM", "BIG". * publish_time_in_day: histogram by the Job.publish_time in days. Must specify list of numeric buckets in spec. * publish_time_in_month: histogram by the Job.publish_time in months. Must specify list of numeric buckets in spec. * publish_time_in_year: histogram by the Job.publish_time in years. Must specify list of numeric buckets in spec. * degree_type: histogram by the Job.degree_type. For example, "Bachelors", "Masters". * job_level: histogram by the Job.job_level. For example, "Entry Level". * country: histogram by the country code of jobs. For example, "US", "FR". * admin1: histogram by the admin1 code of jobs, which is a global placeholder referring to the state, province, or the particular term a country uses to define the geographic structure below the country level. For example, "CA", "IL". * city: histogram by a combination of the "city name, admin1 code". For example, "Mountain View, CA", "New York, NY". * admin1_country: histogram by a combination of the "admin1 code, country". For example, "CA, US", "IL, US". * city_coordinate: histogram by the city center\'s GPS coordinates (latitude and longitude). For example, 37.4038522,-122.0987765. Since the coordinates of a city center can change, customers may need to refresh them periodically. * locale: histogram by the Job.language_code. For example, "en-US", "fr-FR". * language: histogram by the language subtag of the Job.language_code. For example, "en", "fr". * category: histogram by the JobCategory. For example, "COMPUTER_AND_IT", "HEALTHCARE". * base_compensation_unit: histogram by the CompensationUnit of base salary. For example, "WEEKLY", "MONTHLY". * base_compensation: histogram by the base salary. Must specify list of numeric buckets to group results by. * annualized_base_compensation: histogram by the base annualized salary. Must specify list of numeric buckets to group results by. * annualized_total_compensation: histogram by the total annualized salary. Must specify list of numeric buckets to group results by. * string_custom_attribute: histogram by string Job.custom_attributes. Values can be accessed via square bracket notations like string_custom_attribute["key1"]. * numeric_custom_attribute: histogram by numeric Job.custom_attributes. Values can be accessed via square bracket notations like numeric_custom_attribute["key1"]. Must specify list of numeric buckets to group results by. Example expressions: * count(admin1) * count(base_compensation, [bucket(1000, 10000), bucket(10000, 100000), bucket(100000, MAX)]) * count(string_custom_attribute["some-string-custom-attribute"]) * count(numeric_custom_attribute["some-numeric-custom-attribute"], [bucket(MIN, 0, "negative"), bucket(0, MAX, "non-negative")])',
      }),
    ),
  },
  { ref: 'HistogramQuery', description: 'Input Only. The histogram request.' },
)

export type HistogramQuery = Static<typeof HistogramQuerySchema>

export const HistogramQueryResultSchema = Type.Object(
  {
    histogram: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'A map from the values of the facet associated with distinct values to the number of matching entries with corresponding value. The key format is: * (for string histogram) string values stored in the field. * (for named numeric bucket) name specified in `bucket()` function, like for `bucket(0, MAX, "non-negative")`, the key will be `non-negative`. * (for anonymous numeric bucket) range formatted as `-`, for example, `0-1000`, `MIN-0`, and `0-MAX`.',
      }),
    ),
    histogramQuery: Type.Optional(Type.String({ description: 'Requested histogram expression.' })),
  },
  {
    ref: 'HistogramQueryResult',
    description: 'Output only. Histogram result that matches HistogramSpec specified in searches.',
  },
)

export type HistogramQueryResult = Static<typeof HistogramQueryResultSchema>

export const HistogramResultSchema = Type.Object(
  {
    searchType: Type.Optional(
      Type.Union(
        [
          Type.Literal('SEARCH_TYPE_UNSPECIFIED'),
          Type.Literal('COMPANY_ID'),
          Type.Literal('EMPLOYMENT_TYPE'),
          Type.Literal('COMPANY_SIZE'),
          Type.Literal('DATE_PUBLISHED'),
          Type.Literal('EDUCATION_LEVEL'),
          Type.Literal('EXPERIENCE_LEVEL'),
          Type.Literal('ADMIN_1'),
          Type.Literal('COUNTRY'),
          Type.Literal('CITY'),
          Type.Literal('LOCALE'),
          Type.Literal('LANGUAGE'),
          Type.Literal('CATEGORY'),
          Type.Literal('CITY_COORDINATE'),
          Type.Literal('ADMIN_1_COUNTRY'),
          Type.Literal('COMPANY_DISPLAY_NAME'),
          Type.Literal('BASE_COMPENSATION_UNIT'),
        ],
        { description: 'The Histogram search filters.' },
      ),
    ),
    values: Type.Optional(
      Type.Record(Type.String(), Type.Integer(), {
        description:
          'A map from the values of field to the number of jobs with that value in this search result. Key: search type (filter names, such as the companyName). Values: the count of jobs that match the filter for this search.',
      }),
    ),
  },
  {
    ref: 'HistogramResult',
    description:
      'Output only. Result of a histogram call. The response contains the histogram map for the search type specified by HistogramResult.field. The response is a map of each filter value to the corresponding count of jobs for that filter.',
  },
)

export type HistogramResult = Static<typeof HistogramResultSchema>

export const HistogramResultsSchema = Type.Object(
  {
    compensationHistogramResults: Type.Optional(
      Type.Array(CompensationHistogramResultSchema, {
        description:
          'Specifies compensation field-based histogram results that match HistogramFacets.compensation_histogram_requests.',
      }),
    ),
    customAttributeHistogramResults: Type.Optional(
      Type.Array(CustomAttributeHistogramResultSchema, {
        description:
          'Specifies histogram results for custom attributes that match HistogramFacets.custom_attribute_histogram_facets.',
      }),
    ),
    simpleHistogramResults: Type.Optional(
      Type.Array(HistogramResultSchema, {
        description:
          'Specifies histogram results that matches HistogramFacets.simple_histogram_facets.',
      }),
    ),
  },
  {
    ref: 'HistogramResults',
    description:
      'Output only. Histogram results that match HistogramFacets specified in SearchJobsRequest.',
  },
)

export type HistogramResults = Static<typeof HistogramResultsSchema>

export const LocationFilterSchema = Type.Object(
  {
    address: Type.Optional(
      Type.String({
        description: 'Optional. The address name, such as "Mountain View" or "Bay Area".',
      }),
    ),
    distanceInMiles: Type.Optional(
      Type.Number({
        description:
          'Optional. The distance_in_miles is applied when the location being searched for is identified as a city or smaller. When the location being searched for is a state or larger, this field is ignored.',
      }),
    ),
    latLng: Type.Optional(LatLngSchema),
    regionCode: Type.Optional(
      Type.String({
        description:
          'Optional. CLDR region code of the country/region. This field may be used in two ways: 1) If telecommute preference is not set, this field is used address ambiguity of the user-input address. For example, "Liverpool" may refer to "Liverpool, NY, US" or "Liverpool, UK". This region code biases the address resolution toward a specific country or territory. If this field is not set, address resolution is biased toward the United States by default. 2) If telecommute preference is set to TELECOMMUTE_ALLOWED, the telecommute location filter will be limited to the region specified in this field. If this field is not set, the telecommute job locations will not be limited. See https://unicode-org.github.io/cldr-staging/charts/latest/supplemental/territory_information.html for details. Example: "CH" for Switzerland.',
      }),
    ),
    telecommutePreference: Type.Optional(
      Type.Union(
        [
          Type.Literal('TELECOMMUTE_PREFERENCE_UNSPECIFIED'),
          Type.Literal('TELECOMMUTE_EXCLUDED'),
          Type.Literal('TELECOMMUTE_ALLOWED'),
          Type.Literal('TELECOMMUTE_JOBS_EXCLUDED'),
        ],
        {
          description:
            'Optional. Allows the client to return jobs without a set location, specifically, telecommuting jobs (telecommuting is considered by the service as a special location). Job.posting_region indicates if a job permits telecommuting. If this field is set to TelecommutePreference.TELECOMMUTE_ALLOWED, telecommuting jobs are searched, and address and lat_lng are ignored. If not set or set to TelecommutePreference.TELECOMMUTE_EXCLUDED, the telecommute status of the jobs is ignored. Jobs that have PostingRegion.TELECOMMUTE and have additional Job.addresses may still be matched based on other location filters using address or latlng. This filter can be used by itself to search exclusively for telecommuting jobs, or it can be combined with another location filter to search for a combination of job locations, such as "Mountain View" or "telecommuting" jobs. However, when used in combination with other location filters, telecommuting jobs can be treated as less relevant than other jobs in the search response.',
        },
      ),
    ),
  },
  { ref: 'LocationFilter', description: 'Input only. Geographic region of the search.' },
)

export type LocationFilter = Static<typeof LocationFilterSchema>

export const TimestampRangeSchema = Type.Object(
  {
    endTime: Type.Optional(Type.String({ description: 'End of the period.' })),
    startTime: Type.Optional(Type.String({ description: 'Begin of the period.' })),
  },
  {
    ref: 'TimestampRange',
    description: 'Message representing a period of time between two timestamps.',
  },
)

export type TimestampRange = Static<typeof TimestampRangeSchema>

export const JobQuerySchema = Type.Object(
  {
    commuteFilter: Type.Optional(CommuteFilterSchema),
    companyDisplayNames: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Optional. This filter specifies the company Company.display_name of the jobs to search against. The company name must match the value exactly. Alternatively, the value being searched for can be wrapped in different match operators. `SUBSTRING_MATCH([value])` The company name must contain a case insensitive substring match of the value. Using this function may increase latency. Sample Value: `SUBSTRING_MATCH(google)` `MULTI_WORD_TOKEN_MATCH([value])` The value will be treated as a multi word token and the company name must contain a case insensitive match of the value. Using this function may increase latency. Sample Value: `MULTI_WORD_TOKEN_MATCH(google)` If a value isn't specified, jobs within the search results are associated with any company. If multiple values are specified, jobs within the search results may be associated with any of the specified companies. At most 20 company display name filters are allowed.",
      }),
    ),
    companyNames: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. This filter specifies the company entities to search against. If a value isn\'t specified, jobs are searched for against all companies. If multiple values are specified, jobs are searched against the companies specified. The format is "projects/{project_id}/companies/{company_id}", for example, "projects/api-test-project/companies/foo". At most 20 company filters are allowed.',
      }),
    ),
    compensationFilter: Type.Optional(CompensationFilterSchema),
    customAttributeFilter: Type.Optional(
      Type.String({
        description:
          'Optional. This filter specifies a structured syntax to match against the Job.custom_attributes marked as `filterable`. The syntax for this expression is a subset of SQL syntax. Supported operators are: `=`, `!=`, `<`, `<=`, `>`, and `>=` where the left of the operator is a custom field key and the right of the operator is a number or a quoted string. You must escape backslash (\\\\) and quote (\\") characters. Supported functions are `LOWER([field_name])` to perform a case insensitive match and `EMPTY([field_name])` to filter on the existence of a key. Boolean expressions (AND/OR/NOT) are supported up to 3 levels of nesting (for example, "((A AND B AND C) OR NOT D) AND E"), a maximum of 100 comparisons or functions are allowed in the expression. The expression must be < 10000 bytes in length. Sample Query: `(LOWER(driving_license)="class \\"a\\"" OR EMPTY(driving_license)) AND driving_years > 10`',
      }),
    ),
    disableSpellCheck: Type.Optional(
      Type.Boolean({
        description:
          'Optional. This flag controls the spell-check feature. If false, the service attempts to correct a misspelled query, for example, "enginee" is corrected to "engineer". Defaults to false: a spell check is performed.',
      }),
    ),
    employmentTypes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('EMPLOYMENT_TYPE_UNSPECIFIED'),
          Type.Literal('FULL_TIME'),
          Type.Literal('PART_TIME'),
          Type.Literal('CONTRACTOR'),
          Type.Literal('CONTRACT_TO_HIRE'),
          Type.Literal('TEMPORARY'),
          Type.Literal('INTERN'),
          Type.Literal('VOLUNTEER'),
          Type.Literal('PER_DIEM'),
          Type.Literal('FLY_IN_FLY_OUT'),
          Type.Literal('OTHER_EMPLOYMENT_TYPE'),
        ]),
        {
          description:
            'Optional. The employment type filter specifies the employment type of jobs to search against, such as EmploymentType.FULL_TIME. If a value is not specified, jobs in the search results includes any employment type. If multiple values are specified, jobs in the search results include any of the specified employment types.',
        },
      ),
    ),
    excludedJobs: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. This filter specifies a list of job names to be excluded during search. At most 400 excluded job names are allowed.',
      }),
    ),
    jobCategories: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('JOB_CATEGORY_UNSPECIFIED'),
          Type.Literal('ACCOUNTING_AND_FINANCE'),
          Type.Literal('ADMINISTRATIVE_AND_OFFICE'),
          Type.Literal('ADVERTISING_AND_MARKETING'),
          Type.Literal('ANIMAL_CARE'),
          Type.Literal('ART_FASHION_AND_DESIGN'),
          Type.Literal('BUSINESS_OPERATIONS'),
          Type.Literal('CLEANING_AND_FACILITIES'),
          Type.Literal('COMPUTER_AND_IT'),
          Type.Literal('CONSTRUCTION'),
          Type.Literal('CUSTOMER_SERVICE'),
          Type.Literal('EDUCATION'),
          Type.Literal('ENTERTAINMENT_AND_TRAVEL'),
          Type.Literal('FARMING_AND_OUTDOORS'),
          Type.Literal('HEALTHCARE'),
          Type.Literal('HUMAN_RESOURCES'),
          Type.Literal('INSTALLATION_MAINTENANCE_AND_REPAIR'),
          Type.Literal('LEGAL'),
          Type.Literal('MANAGEMENT'),
          Type.Literal('MANUFACTURING_AND_WAREHOUSE'),
          Type.Literal('MEDIA_COMMUNICATIONS_AND_WRITING'),
          Type.Literal('OIL_GAS_AND_MINING'),
          Type.Literal('PERSONAL_CARE_AND_SERVICES'),
          Type.Literal('PROTECTIVE_SERVICES'),
          Type.Literal('REAL_ESTATE'),
          Type.Literal('RESTAURANT_AND_HOSPITALITY'),
          Type.Literal('SALES_AND_RETAIL'),
          Type.Literal('SCIENCE_AND_ENGINEERING'),
          Type.Literal('SOCIAL_SERVICES_AND_NON_PROFIT'),
          Type.Literal('SPORTS_FITNESS_AND_RECREATION'),
          Type.Literal('TRANSPORTATION_AND_LOGISTICS'),
        ]),
        {
          description:
            'Optional. The category filter specifies the categories of jobs to search against. See Category for more information. If a value is not specified, jobs from any category are searched against. If multiple values are specified, jobs from any of the specified categories are searched against.',
        },
      ),
    ),
    languageCodes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. This filter specifies the locale of jobs to search against, for example, "en-US". If a value isn\'t specified, the search results can contain jobs in any locale. Language codes should be in BCP-47 format, such as "en-US" or "sr-Latn". For more information, see [Tags for Identifying Languages](https://tools.ietf.org/html/bcp47). At most 10 language code filters are allowed.',
      }),
    ),
    locationFilters: Type.Optional(
      Type.Array(LocationFilterSchema, {
        description:
          "Optional. The location filter specifies geo-regions containing the jobs to search against. See LocationFilter for more information. If a location value isn't specified, jobs fitting the other search criteria are retrieved regardless of where they're located. If multiple values are specified, jobs are retrieved from any of the specified locations. If different values are specified for the LocationFilter.distance_in_miles parameter, the maximum provided distance is used for all locations. At most 5 location filters are allowed.",
      }),
    ),
    publishTimeRange: Type.Optional(TimestampRangeSchema),
    query: Type.Optional(
      Type.String({
        description:
          'Optional. The query string that matches against the job title, description, and location fields. The maximum number of allowed characters is 255.',
      }),
    ),
    queryLanguageCode: Type.Optional(
      Type.String({
        description:
          'The language code of query. For example, "en-US". This field helps to better interpret the query. If a value isn\'t specified, the query language code is automatically detected, which may not be accurate. Language code should be in BCP-47 format, such as "en-US" or "sr-Latn". For more information, see [Tags for Identifying Languages](https://tools.ietf.org/html/bcp47).',
      }),
    ),
  },
  { ref: 'JobQuery', description: 'Input only. The query required to perform a search query.' },
)

export type JobQuery = Static<typeof JobQuerySchema>

export const ListCompaniesResponseSchema = Type.Object(
  {
    companies: Type.Optional(
      Type.Array(CompanySchema, { description: 'Companies for the current client.' }),
    ),
    metadata: Type.Optional(ResponseMetadataSchema),
    nextPageToken: Type.Optional(
      Type.String({ description: 'A token to retrieve the next page of results.' }),
    ),
  },
  { ref: 'ListCompaniesResponse', description: 'Output only. The List companies response object.' },
)

export type ListCompaniesResponse = Static<typeof ListCompaniesResponseSchema>

export const ListJobsResponseSchema = Type.Object(
  {
    jobs: Type.Optional(
      Type.Array(JobSchema, {
        description:
          'The Jobs for a given company. The maximum number of items returned is based on the limit field provided in the request.',
      }),
    ),
    metadata: Type.Optional(ResponseMetadataSchema),
    nextPageToken: Type.Optional(
      Type.String({ description: 'A token to retrieve the next page of results.' }),
    ),
  },
  { ref: 'ListJobsResponse', description: 'Output only. List jobs response.' },
)

export type ListJobsResponse = Static<typeof ListJobsResponseSchema>

export const MatchingJobSchema = Type.Object(
  {
    commuteInfo: Type.Optional(CommuteInfoSchema),
    job: Type.Optional(JobSchema),
    jobSummary: Type.Optional(
      Type.String({
        description:
          "A summary of the job with core information that's displayed on the search results listing page.",
      }),
    ),
    jobTitleSnippet: Type.Optional(
      Type.String({
        description:
          "Contains snippets of text from the Job.job_title field most closely matching a search query's keywords, if available. The matching query keywords are enclosed in HTML bold tags.",
      }),
    ),
    searchTextSnippet: Type.Optional(
      Type.String({
        description:
          "Contains snippets of text from the Job.description and similar fields that most closely match a search query's keywords, if available. All HTML tags in the original fields are stripped when returned in this field, and matching query keywords are enclosed in HTML bold tags.",
      }),
    ),
  },
  {
    ref: 'MatchingJob',
    description: 'Output only. Job entry with metadata inside SearchJobsResponse.',
  },
)

export type MatchingJob = Static<typeof MatchingJobSchema>

export const NamespacedDebugInputSchema = Type.Object(
  {
    absolutelyForcedExpNames: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Set of experiment names to be absolutely forced. These experiments will be forced without evaluating the conditions.',
      }),
    ),
    absolutelyForcedExpTags: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Set of experiment tags to be absolutely forced. The experiments with these tags will be forced without evaluating the conditions.',
      }),
    ),
    absolutelyForcedExps: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'Set of experiment ids to be absolutely forced. These ids will be forced without evaluating the conditions.',
      }),
    ),
    conditionallyForcedExpNames: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Set of experiment names to be conditionally forced. These experiments will be forced only if their conditions and their parent domain's conditions are true.",
      }),
    ),
    conditionallyForcedExpTags: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Set of experiment tags to be conditionally forced. The experiments with these tags will be forced only if their conditions and their parent domain's conditions are true.",
      }),
    ),
    conditionallyForcedExps: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          "Set of experiment ids to be conditionally forced. These ids will be forced only if their conditions and their parent domain's conditions are true.",
      }),
    ),
    disableAutomaticEnrollmentSelection: Type.Optional(
      Type.Boolean({
        description:
          "If true, disable automatic enrollment selection (at all diversion points). Automatic enrollment selection means experiment selection process based on the experiment's automatic enrollment condition. This does not disable selection of forced experiments. Setting this field to false does not change anything in the experiment selection process.",
      }),
    ),
    disableExpNames: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Set of experiment names to be disabled. If an experiment is disabled, it is never selected nor forced. If an aggregate experiment is disabled, its partitions are disabled together. If an experiment with an enrollment is disabled, the enrollment is disabled together. If a name corresponds to a domain, the domain itself and all descendant experiments and domains are disabled together.',
      }),
    ),
    disableExpTags: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Set of experiment tags to be disabled. All experiments that are tagged with one or more of these tags are disabled. If an experiment is disabled, it is never selected nor forced. If an aggregate experiment is disabled, its partitions are disabled together. If an experiment with an enrollment is disabled, the enrollment is disabled together.',
      }),
    ),
    disableExps: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'Set of experiment ids to be disabled. If an experiment is disabled, it is never selected nor forced. If an aggregate experiment is disabled, its partitions are disabled together. If an experiment with an enrollment is disabled, the enrollment is disabled together. If an ID corresponds to a domain, the domain itself and all descendant experiments and domains are disabled together.',
      }),
    ),
    disableManualEnrollmentSelection: Type.Optional(
      Type.Boolean({
        description:
          "If true, disable manual enrollment selection (at all diversion points). Manual enrollment selection means experiment selection process based on the request's manual enrollment states (a.k.a. opt-in experiments). This does not disable selection of forced experiments. Setting this field to false does not change anything in the experiment selection process.",
      }),
    ),
    disableOrganicSelection: Type.Optional(
      Type.Boolean({
        description:
          'If true, disable organic experiment selection (at all diversion points). Organic selection means experiment selection process based on traffic allocation and diversion condition evaluation. This does not disable selection of forced experiments. This is useful in cases when it is not known whether experiment selection behavior is responsible for a error or breakage. Disabling organic selection may help to isolate the cause of a given problem. Setting this field to false does not change anything in the experiment selection process.',
      }),
    ),
    forcedFlags: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Flags to force in a particular experiment state. Map from flag name to flag value.',
      }),
    ),
    forcedRollouts: Type.Optional(
      Type.Record(Type.String(), Type.Boolean(), {
        description:
          'Rollouts to force in a particular experiment state. Map from rollout name to rollout value.',
      }),
    ),
    testingMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('TESTING_MODE_UNSPECIFIED'),
          Type.Literal('TESTING_MODE_ALL_OFF'),
          Type.Literal('TESTING_MODE_ALL_ON'),
        ],
        {
          description:
            'Sets different testing modes. See the documentation in the TestingMode message for more information.',
        },
      ),
    ),
  },
  { ref: 'NamespacedDebugInput', description: 'Next ID: 16' },
)

export type NamespacedDebugInput = Static<typeof NamespacedDebugInputSchema>

export const MendelDebugInputSchema = Type.Object(
  {
    namespacedDebugInput: Type.Optional(
      Type.Record(Type.String(), NamespacedDebugInputSchema, {
        description:
          'When a request spans multiple servers, a MendelDebugInput may travel with the request and take effect in all the servers. This field is a map of namespaces to NamespacedMendelDebugInput protos. In a single server, up to two NamespacedMendelDebugInput protos are applied: 1. NamespacedMendelDebugInput with the global namespace (key == ""). 2. NamespacedMendelDebugInput with the server\'s namespace. When both NamespacedMendelDebugInput protos are present, they are merged. See go/mendel-debug-forcing for more details.',
      }),
    ),
  },
  {
    ref: 'MendelDebugInput',
    description:
      'Message representing input to a Mendel server for debug forcing. See go/mendel-debug-forcing for more details. Next ID: 2',
  },
)

export type MendelDebugInput = Static<typeof MendelDebugInputSchema>

export const StatusSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Integer({
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
        {
          description:
            'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        },
      ),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    ref: 'Status',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type Status = Static<typeof StatusSchema>

export const OperationSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: Type.Optional(StatusSchema),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        },
      ),
    ),
  },
  {
    ref: 'Operation',
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export type Operation = Static<typeof OperationSchema>

export const RequestMetadataSchema = Type.Object(
  {
    deviceInfo: Type.Optional(DeviceInfoSchema),
    domain: Type.Optional(
      Type.String({
        description:
          'Required. The client-defined scope or source of the service call, which typically is the domain on which the service has been implemented and is currently being run. For example, if the service is being run by client *Foo, Inc.*, on job board www.foo.com and career site www.bar.com, then this field is set to "foo.com" for use on the job board, and "bar.com" for use on the career site. If this field isn\'t available for some reason, send "UNKNOWN". Any improvements to the model for a particular tenant site rely on this field being set correctly to a domain. The maximum number of allowed characters is 255.',
      }),
    ),
    sessionId: Type.Optional(
      Type.String({
        description:
          'Required. A unique session identification string. A session is defined as the duration of an end user\'s interaction with the service over a certain period. Obfuscate this field for privacy concerns before providing it to the service. If this field is not available for some reason, send "UNKNOWN". Note that any improvements to the model for a particular tenant site, rely on this field being set correctly to some unique session_id. The maximum number of allowed characters is 255.',
      }),
    ),
    userId: Type.Optional(
      Type.String({
        description:
          'Required. A unique user identification string, as determined by the client. To have the strongest positive impact on search quality make sure the client-level is unique. Obfuscate this field for privacy concerns before providing it to the service. If this field is not available for some reason, send "UNKNOWN". Note that any improvements to the model for a particular tenant site, rely on this field being set correctly to a unique user_id. The maximum number of allowed characters is 255.',
      }),
    ),
  },
  {
    ref: 'RequestMetadata',
    description:
      'Input only. Meta information related to the job searcher or entity conducting the job search. This information is used to improve the performance of the service.',
  },
)

export type RequestMetadata = Static<typeof RequestMetadataSchema>

export const SearchJobsRequestSchema = Type.Object(
  {
    customRankingInfo: Type.Optional(CustomRankingInfoSchema),
    disableKeywordMatch: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Controls whether to disable exact keyword match on Job.job_title, Job.description, Job.company_display_name, Job.locations, Job.qualifications. When disable keyword match is turned off, a keyword match returns jobs that do not match given category filters when there are matching keywords. For example, the query "program manager," a result is returned even if the job posting has the title "software developer," which does not fall into "program manager" ontology, but does have "program manager" appearing in its description. For queries like "cloud" that does not contain title or location specific ontology, jobs with "cloud" keyword matches are returned regardless of this flag\'s value. Please use Company.keyword_searchable_custom_fields or Company.keyword_searchable_custom_attributes if company specific globally matched custom field/attribute string values is needed. Enabling keyword match improves recall of subsequent search requests. Defaults to false.',
      }),
    ),
    diversificationLevel: Type.Optional(
      Type.Union(
        [
          Type.Literal('DIVERSIFICATION_LEVEL_UNSPECIFIED'),
          Type.Literal('DISABLED'),
          Type.Literal('SIMPLE'),
        ],
        {
          description:
            'Optional. Controls whether highly similar jobs are returned next to each other in the search results. Jobs are identified as highly similar based on their titles, job categories, and locations. Highly similar results are clustered so that only one representative job of the cluster is displayed to the job seeker higher up in the results, with the other jobs being displayed lower down in the results. Defaults to DiversificationLevel.SIMPLE if no value is specified.',
        },
      ),
    ),
    enableBroadening: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Controls whether to broaden the search when it produces sparse results. Broadened queries append results to the end of the matching results list. Defaults to false.',
      }),
    ),
    histogramFacets: Type.Optional(HistogramFacetsSchema),
    histogramQueries: Type.Optional(
      Type.Array(HistogramQuerySchema, {
        description: 'Optional. Expression based histogram requests for jobs matching JobQuery.',
      }),
    ),
    jobQuery: Type.Optional(JobQuerySchema),
    jobView: Type.Optional(
      Type.Union(
        [
          Type.Literal('JOB_VIEW_UNSPECIFIED'),
          Type.Literal('JOB_VIEW_ID_ONLY'),
          Type.Literal('JOB_VIEW_MINIMAL'),
          Type.Literal('JOB_VIEW_SMALL'),
          Type.Literal('JOB_VIEW_FULL'),
        ],
        {
          description:
            'Optional. The desired job attributes returned for jobs in the search response. Defaults to JobView.SMALL if no value is specified.',
        },
      ),
    ),
    offset: Type.Optional(
      Type.Integer({
        description:
          'Optional. An integer that specifies the current offset (that is, starting result location, amongst the jobs deemed by the API as relevant) in search results. This field is only considered if page_token is unset. The maximum allowed value is 5000. Otherwise an error is thrown. For example, 0 means to return results starting from the first matching job, and 10 means to return from the 11th job. This can be used for pagination, (for example, pageSize = 10 and offset = 10 means to return from the second page).',
      }),
    ),
    orderBy: Type.Optional(
      Type.String({
        description:
          'Optional. The criteria determining how search results are sorted. Default is "relevance desc". Supported options are: * `"relevance desc"`: By relevance descending, as determined by the API algorithms. Relevance thresholding of query results is only available with this ordering. * `"posting_publish_time desc"`: By Job.posting_publish_time descending. * `"posting_update_time desc"`: By Job.posting_update_time descending. * `"title"`: By Job.title ascending. * `"title desc"`: By Job.title descending. * `"annualized_base_compensation"`: By job\'s CompensationInfo.annualized_base_compensation_range ascending. Jobs whose annualized base compensation is unspecified are put at the end of search results. * `"annualized_base_compensation desc"`: By job\'s CompensationInfo.annualized_base_compensation_range descending. Jobs whose annualized base compensation is unspecified are put at the end of search results. * `"annualized_total_compensation"`: By job\'s CompensationInfo.annualized_total_compensation_range ascending. Jobs whose annualized base compensation is unspecified are put at the end of search results. * `"annualized_total_compensation desc"`: By job\'s CompensationInfo.annualized_total_compensation_range descending. Jobs whose annualized base compensation is unspecified are put at the end of search results. * `"custom_ranking desc"`: By the relevance score adjusted to the SearchJobsRequest.custom_ranking_info.ranking_expression with weight factor assigned by SearchJobsRequest.custom_ranking_info.importance_level in descending order. * Location sorting: Use the special syntax to order jobs by distance: "`distance_from(\'Hawaii\')`": Order by distance from Hawaii. "`distance_from(19.89, 155.5)`": Order by distance from a coordinate. "`distance_from(\'Hawaii\'), distance_from(\'Puerto Rico\')`": Order by multiple locations. See details below. "`distance_from(\'Hawaii\'), distance_from(19.89, 155.5)`": Order by multiple locations. See details below. The string can have a maximum of 256 characters. When multiple distance centers are provided, a job that is close to any of the distance centers would have a high rank. When a job has multiple locations, the job location closest to one of the distance centers will be used. Jobs that don\'t have locations will be ranked at the bottom. Distance is calculated with a precision of 11.3 meters (37.4 feet). Diversification strategy is still applied unless explicitly disabled in diversification_level.',
      }),
    ),
    pageSize: Type.Optional(
      Type.Integer({
        description:
          'Optional. A limit on the number of jobs returned in the search results. Increasing this value above the default value of 10 can increase search response time. The value can be between 1 and 100.',
      }),
    ),
    pageToken: Type.Optional(
      Type.String({
        description:
          'Optional. The token specifying the current offset within search results. See SearchJobsResponse.next_page_token for an explanation of how to obtain the next set of query results.',
      }),
    ),
    requestMetadata: Type.Optional(RequestMetadataSchema),
    requirePreciseResultSize: Type.Optional(
      Type.Boolean({ description: 'This field is deprecated.' }),
    ),
    searchMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('SEARCH_MODE_UNSPECIFIED'),
          Type.Literal('JOB_SEARCH'),
          Type.Literal('FEATURED_JOB_SEARCH'),
        ],
        { description: 'Optional. Mode of a search. Defaults to SearchMode.JOB_SEARCH.' },
      ),
    ),
  },
  {
    ref: 'SearchJobsRequest',
    description: 'Input only. The Request body of the `SearchJobs` call.',
  },
)

export type SearchJobsRequest = Static<typeof SearchJobsRequestSchema>

export const SpellingCorrectionSchema = Type.Object(
  {
    corrected: Type.Optional(
      Type.Boolean({ description: 'Indicates if the query was corrected by the spell checker.' }),
    ),
    correctedText: Type.Optional(
      Type.String({ description: 'Correction output consisting of the corrected keyword string.' }),
    ),
  },
  { ref: 'SpellingCorrection', description: 'Output only. Spell check result.' },
)

export type SpellingCorrection = Static<typeof SpellingCorrectionSchema>

export const SearchJobsResponseSchema = Type.Object(
  {
    broadenedQueryJobsCount: Type.Optional(
      Type.Integer({
        description:
          "If query broadening is enabled, we may append additional results from the broadened query. This number indicates how many of the jobs returned in the jobs field are from the broadened query. These results are always at the end of the jobs list. In particular, a value of 0, or if the field isn't set, all the jobs in the jobs list are from the original (without broadening) query. If this field is non-zero, subsequent requests with offset after this result set should contain all broadened results.",
      }),
    ),
    estimatedTotalSize: Type.Optional(
      Type.Integer({
        description:
          'An estimation of the number of jobs that match the specified query. This number is not guaranteed to be accurate. For accurate results, see SearchJobsResponse.total_size.',
      }),
    ),
    histogramQueryResults: Type.Optional(
      Type.Array(HistogramQueryResultSchema, {
        description:
          'The histogram results that match with specified SearchJobsRequest.histogram_queries.',
      }),
    ),
    histogramResults: Type.Optional(HistogramResultsSchema),
    locationFilters: Type.Optional(
      Type.Array(LocationSchema, {
        description:
          'The location filters that the service applied to the specified query. If any filters are lat-lng based, the JobLocation.location_type is JobLocation.LocationType#LOCATION_TYPE_UNSPECIFIED.',
      }),
    ),
    matchingJobs: Type.Optional(
      Type.Array(MatchingJobSchema, {
        description: 'The Job entities that match the specified SearchJobsRequest.',
      }),
    ),
    metadata: Type.Optional(ResponseMetadataSchema),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The token that specifies the starting position of the next page of results. This field is empty if there are no more results.',
      }),
    ),
    spellCorrection: Type.Optional(SpellingCorrectionSchema),
    totalSize: Type.Optional(
      Type.Integer({ description: 'The precise result count with limit 100,000.' }),
    ),
  },
  { ref: 'SearchJobsResponse', description: 'Output only. Response for SearchJob method.' },
)

export type SearchJobsResponse = Static<typeof SearchJobsResponseSchema>

export const UpdateCompanyRequestSchema = Type.Object(
  {
    company: Type.Optional(CompanySchema),
    updateMask: Type.Optional(
      Type.String({
        description:
          'Optional but strongly recommended for the best service experience. If update_mask is provided, only the specified fields in company are updated. Otherwise all the fields are updated. A field mask to specify the company fields to be updated. Only top level fields of Company are supported.',
      }),
    ),
  },
  {
    ref: 'UpdateCompanyRequest',
    description: 'Input only. Request for updating a specified company.',
  },
)

export type UpdateCompanyRequest = Static<typeof UpdateCompanyRequestSchema>

export const UpdateJobRequestSchema = Type.Object(
  {
    job: Type.Optional(JobSchema),
    updateMask: Type.Optional(
      Type.String({
        description:
          'Optional but strongly recommended to be provided for the best service experience. If update_mask is provided, only the specified fields in job are updated. Otherwise all the fields are updated. A field mask to restrict the fields that are updated. Only top level fields of Job are supported.',
      }),
    ),
  },
  { ref: 'UpdateJobRequest', description: 'Input only. Update job request.' },
)

export type UpdateJobRequest = Static<typeof UpdateJobRequestSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
        'https://www.googleapis.com/auth/jobs': 'Manage job postings',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
        'https://www.googleapis.com/auth/jobs': 'Manage job postings',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
