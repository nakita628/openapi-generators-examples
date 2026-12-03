import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ApplicationInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        emails: v.pipe(
          v.array(v.string()),
          v.description(
            'Optional but at least one of uris, emails or instruction must be specified. Use this field to specify email address(es) to which resumes or applications can be sent. The maximum number of allowed characters for each entry is 255.',
          ),
        ),
        instruction: v.pipe(
          v.string(),
          v.description(
            'Optional but at least one of uris, emails or instruction must be specified. Use this field to provide instructions, such as "Mail your application to ...", that a candidate can follow to apply for the job. This field accepts and sanitizes HTML input, and also accepts bold, italic, ordered list, and unordered list markup tags. The maximum number of allowed characters is 3,000.',
          ),
        ),
        uris: v.pipe(
          v.array(v.string()),
          v.description(
            'Optional but at least one of uris, emails or instruction must be specified. Use this URI field to direct an applicant to a website, for example to link to an online application form. The maximum number of allowed characters for each entry is 2,000.',
          ),
        ),
      }),
    ),
    v.description('Application related details of a job posting.'),
  ),
  v.metadata({ ref: 'ApplicationInfo' }),
)

export type ApplicationInfo = v.InferOutput<typeof ApplicationInfoSchema>

export const BatchDeleteJobsRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        filter: v.pipe(
          v.string(),
          v.description(
            'Required. The filter string specifies the jobs to be deleted. Supported operator: =, AND The fields eligible for filtering are: * `companyName` (Required) * `requisitionId` (Required) Sample Query: companyName = "projects/api-test-project/companies/123" AND requisitionId = "req-1"',
          ),
        ),
      }),
    ),
    v.description('Input only. Batch delete jobs request.'),
  ),
  v.metadata({ ref: 'BatchDeleteJobsRequest' }),
)

export type BatchDeleteJobsRequest = v.InferOutput<typeof BatchDeleteJobsRequestSchema>

export const BucketRangeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        from: v.pipe(v.number(), v.description('Starting value of the bucket range.')),
        to: v.pipe(v.number(), v.description('Ending value of the bucket range.')),
      }),
    ),
    v.description('Represents starting and ending value of a range in double.'),
  ),
  v.metadata({ ref: 'BucketRange' }),
)

export type BucketRange = v.InferOutput<typeof BucketRangeSchema>

export const BucketizedCountSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        count: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Number of jobs whose numeric field value fall into `range`.'),
        ),
        range: v.pipe(
          BucketRangeSchema,
          v.description(
            'Bucket range on which histogram was performed for the numeric field, that is, the count represents number of jobs in this range.',
          ),
        ),
      }),
    ),
    v.description('Represents count of jobs within one bucket.'),
  ),
  v.metadata({ ref: 'BucketizedCount' }),
)

export type BucketizedCount = v.InferOutput<typeof BucketizedCountSchema>

export const JobEventSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        jobs: v.pipe(
          v.array(v.string()),
          v.description(
            'Required. The job name(s) associated with this event. For example, if this is an impression event, this field contains the identifiers of all jobs shown to the job seeker. If this was a view event, this field contains the identifier of the viewed job.',
          ),
        ),
        type: v.pipe(
          v.picklist([
            'JOB_EVENT_TYPE_UNSPECIFIED',
            'IMPRESSION',
            'VIEW',
            'VIEW_REDIRECT',
            'APPLICATION_START',
            'APPLICATION_FINISH',
            'APPLICATION_QUICK_SUBMISSION',
            'APPLICATION_REDIRECT',
            'APPLICATION_START_FROM_SEARCH',
            'APPLICATION_REDIRECT_FROM_SEARCH',
            'APPLICATION_COMPANY_SUBMIT',
            'BOOKMARK',
            'NOTIFICATION',
            'HIRED',
            'SENT_CV',
            'INTERVIEW_GRANTED',
            'NOT_INTERESTED',
          ]),
          v.description('Required. The type of the event (see JobEventType).'),
        ),
      }),
    ),
    v.description(
      'An event issued when a job seeker interacts with the application that implements Cloud Talent Solution.',
    ),
  ),
  v.metadata({ ref: 'JobEvent' }),
)

export type JobEvent = v.InferOutput<typeof JobEventSchema>

export const ClientEventSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createTime: v.pipe(v.string(), v.description('Required. The timestamp of the event.')),
        eventId: v.pipe(
          v.string(),
          v.description(
            'Required. A unique identifier, generated by the client application. This `event_id` is used to establish the relationship between different events (see parent_event_id).',
          ),
        ),
        extraInfo: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'Optional. Extra information about this event. Used for storing information with no matching field in event payload, for example, user application specific context or details. At most 20 keys are supported. The maximum total size of all keys and values is 2 KB.',
          ),
        ),
        jobEvent: v.pipe(
          JobEventSchema,
          v.description(
            'A event issued when a job seeker interacts with the application that implements Cloud Talent Solution.',
          ),
        ),
        parentEventId: v.pipe(
          v.string(),
          v.description(
            'Optional. The event_id of an event that resulted in the current event. For example, a Job view event usually follows a parent impression event: A job seeker first does a search where a list of jobs appears (impression). The job seeker then selects a result and views the description of a particular job (Job view).',
          ),
        ),
        requestId: v.pipe(
          v.string(),
          v.description(
            'Required. A unique ID generated in the API responses. It can be found in ResponseMetadata.request_id.',
          ),
        ),
      }),
    ),
    v.description(
      'An event issued when an end user interacts with the application that implements Cloud Talent Solution. Providing this information improves the quality of search and recommendation for the API clients, enabling the service to perform optimally. The number of events sent must be consistent with other calls, such as job searches, issued to the service by the client.',
    ),
  ),
  v.metadata({ ref: 'ClientEvent' }),
)

export type ClientEvent = v.InferOutput<typeof ClientEventSchema>

export const TimeOfDaySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        hours: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
          ),
        ),
        minutes: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Minutes of hour of day. Must be from 0 to 59.'),
        ),
        nanos: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.'),
        ),
        seconds: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
          ),
        ),
      }),
    ),
    v.description(
      'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
    ),
  ),
  v.metadata({ ref: 'TimeOfDay' }),
)

export type TimeOfDay = v.InferOutput<typeof TimeOfDaySchema>

export const LatLngSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        latitude: v.pipe(
          v.number(),
          v.description('The latitude in degrees. It must be in the range [-90.0, +90.0].'),
        ),
        longitude: v.pipe(
          v.number(),
          v.description('The longitude in degrees. It must be in the range [-180.0, +180.0].'),
        ),
      }),
    ),
    v.description(
      'An object that represents a latitude/longitude pair. This is expressed as a pair of doubles to represent degrees latitude and degrees longitude. Unless specified otherwise, this object must conform to the WGS84 standard. Values must be within normalized ranges.',
    ),
  ),
  v.metadata({ ref: 'LatLng' }),
)

export type LatLng = v.InferOutput<typeof LatLngSchema>

export const CommuteFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        allowImpreciseAddresses: v.pipe(
          v.boolean(),
          v.description(
            'Optional. If true, jobs without "precise" addresses (street level addresses or GPS coordinates) might also be returned. For city and coarser level addresses, text matching is used. If this field is set to false or is not specified, only jobs that include precise addresses are returned by Commute Search. Note: If `allow_imprecise_addresses` is set to true, Commute Search is not able to calculate accurate commute times to jobs with city level and coarser address information. Jobs with imprecise addresses will return a `travel_duration` time of 0 regardless of distance from the job seeker.',
          ),
        ),
        commuteMethod: v.pipe(
          v.picklist(['COMMUTE_METHOD_UNSPECIFIED', 'DRIVING', 'TRANSIT', 'WALKING', 'CYCLING']),
          v.description(
            'Required. The method of transportation for which to calculate the commute time.',
          ),
        ),
        departureTime: v.pipe(
          TimeOfDaySchema,
          v.description(
            'Optional. The departure time used to calculate traffic impact, represented as google.type.TimeOfDay in local time zone. Currently traffic model is restricted to hour level resolution.',
          ),
        ),
        roadTraffic: v.pipe(
          v.picklist(['ROAD_TRAFFIC_UNSPECIFIED', 'TRAFFIC_FREE', 'BUSY_HOUR']),
          v.description(
            'Optional. Specifies the traffic density to use when calculating commute time.',
          ),
        ),
        startCoordinates: v.pipe(
          LatLngSchema,
          v.description(
            'Required. The latitude and longitude of the location from which to calculate the commute time.',
          ),
        ),
        travelDuration: v.pipe(
          v.string(),
          v.description(
            'Required. The maximum travel time in seconds. The maximum allowed value is `3600s` (one hour). Format is `123s`.',
          ),
        ),
      }),
    ),
    v.description('Input only. Parameters needed for commute search.'),
  ),
  v.metadata({ ref: 'CommuteFilter' }),
)

export type CommuteFilter = v.InferOutput<typeof CommuteFilterSchema>

export const PostalAddressSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        addressLines: v.pipe(
          v.array(v.string()),
          v.description(
            'Unstructured address lines describing the lower levels of an address. Because values in address_lines do not have type information and may sometimes contain multiple values in a single field (e.g. "Austin, TX"), it is important that the line order is clear. The order of address lines should be "envelope order" for the country/region of the address. In places where this can vary (e.g. Japan), address_language is used to make it explicit (e.g. "ja" for large-to-small ordering and "ja-Latn" or "en" for small-to-large). This way, the most specific line of an address can be selected based on the language. The minimum permitted structural representation of an address consists of a region_code with all remaining information placed in the address_lines. It would be possible to format such an address very approximately without geocoding, but no semantic reasoning could be made about any of the address components until it was at least partially resolved. Creating an address only containing a region_code and address_lines, and then geocoding is the recommended way to handle completely unstructured addresses (as opposed to guessing which parts of the address should be localities or administrative areas).',
          ),
        ),
        administrativeArea: v.pipe(
          v.string(),
          v.description(
            'Optional. Highest administrative subdivision which is used for postal addresses of a country or region. For example, this can be a state, a province, an oblast, or a prefecture. Specifically, for Spain this is the province and not the autonomous community (e.g. "Barcelona" and not "Catalonia"). Many countries don\'t use an administrative area in postal addresses. E.g. in Switzerland this should be left unpopulated.',
          ),
        ),
        languageCode: v.pipe(
          v.string(),
          v.description(
            'Optional. BCP-47 language code of the contents of this address (if known). This is often the UI language of the input form or is expected to match one of the languages used in the address\' country/region, or their transliterated equivalents. This can affect formatting in certain countries, but is not critical to the correctness of the data and will never affect any validation or other non-formatting related operations. If this value is not known, it should be omitted (rather than specifying a possibly incorrect default). Examples: "zh-Hant", "ja", "ja-Latn", "en".',
          ),
        ),
        locality: v.pipe(
          v.string(),
          v.description(
            'Optional. Generally refers to the city/town portion of the address. Examples: US city, IT comune, UK post town. In regions of the world where localities are not well defined or do not fit into this structure well, leave locality empty and use address_lines.',
          ),
        ),
        organization: v.pipe(
          v.string(),
          v.description('Optional. The name of the organization at the address.'),
        ),
        postalCode: v.pipe(
          v.string(),
          v.description(
            'Optional. Postal code of the address. Not all countries use or require postal codes to be present, but where they are used, they may trigger additional validation with other parts of the address (e.g. state/zip validation in the U.S.A.).',
          ),
        ),
        recipients: v.pipe(
          v.array(v.string()),
          v.description(
            'Optional. The recipient at the address. This field may, under certain circumstances, contain multiline information. For example, it might contain "care of" information.',
          ),
        ),
        regionCode: v.pipe(
          v.string(),
          v.description(
            'Required. CLDR region code of the country/region of the address. This is never inferred and it is up to the user to ensure the value is correct. See https://cldr.unicode.org/ and https://www.unicode.org/cldr/charts/30/supplemental/territory_information.html for details. Example: "CH" for Switzerland.',
          ),
        ),
        revision: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The schema revision of the `PostalAddress`. This must be set to 0, which is the latest revision. All new revisions **must** be backward compatible with old revisions.',
          ),
        ),
        sortingCode: v.pipe(
          v.string(),
          v.description(
            'Optional. Additional, country-specific, sorting code. This is not used in most regions. Where it is used, the value is either a string like "CEDEX", optionally followed by a number (e.g. "CEDEX 7"), or just a number alone, representing the "sector code" (Jamaica), "delivery area indicator" (Malawi) or "post office indicator" (e.g. Côte d\'Ivoire).',
          ),
        ),
        sublocality: v.pipe(
          v.string(),
          v.description(
            'Optional. Sublocality of the address. For example, this can be neighborhoods, boroughs, districts.',
          ),
        ),
      }),
    ),
    v.description(
      'Represents a postal address, e.g. for postal delivery or payments addresses. Given a postal address, a postal service can deliver items to a premise, P.O. Box or similar. It is not intended to model geographical locations (roads, towns, mountains). In typical usage an address would be created via user input or from importing existing data, depending on the type of process. Advice on address input / editing: - Use an internationalization-ready address widget such as https://github.com/google/libaddressinput) - Users should not be presented with UI elements for input or editing of fields outside countries where that field is used. For more guidance on how to use this schema, please see: https://support.google.com/business/answer/6397478',
    ),
  ),
  v.metadata({ ref: 'PostalAddress' }),
)

export type PostalAddress = v.InferOutput<typeof PostalAddressSchema>

export const LocationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        latLng: v.pipe(
          LatLngSchema,
          v.description('An object representing a latitude/longitude pair.'),
        ),
        locationType: v.pipe(
          v.picklist([
            'LOCATION_TYPE_UNSPECIFIED',
            'COUNTRY',
            'ADMINISTRATIVE_AREA',
            'SUB_ADMINISTRATIVE_AREA',
            'LOCALITY',
            'POSTAL_CODE',
            'SUB_LOCALITY',
            'SUB_LOCALITY_1',
            'SUB_LOCALITY_2',
            'NEIGHBORHOOD',
            'STREET_ADDRESS',
          ]),
          v.description(
            'The type of a location, which corresponds to the address lines field of PostalAddress. For example, "Downtown, Atlanta, GA, USA" has a type of LocationType#NEIGHBORHOOD, and "Kansas City, KS, USA" has a type of LocationType#LOCALITY.',
          ),
        ),
        postalAddress: v.pipe(
          PostalAddressSchema,
          v.description(
            'Postal address of the location that includes human readable information, such as postal delivery and payments addresses. Given a postal address, a postal service can deliver items to a premises, P.O. Box, or other delivery location.',
          ),
        ),
        radiusInMiles: v.pipe(
          v.number(),
          v.description(
            'Radius in miles of the job location. This value is derived from the location bounding box in which a circle with the specified radius centered from LatLng covers the area associated with the job location. For example, currently, "Mountain View, CA, USA" has a radius of 6.17 miles.',
          ),
        ),
      }),
    ),
    v.description(
      'Output only. A resource that represents a location with full geographic information.',
    ),
  ),
  v.metadata({ ref: 'Location' }),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const CommuteInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        jobLocation: v.pipe(
          LocationSchema,
          v.description('Location used as the destination in the commute calculation.'),
        ),
        travelDuration: v.pipe(
          v.string(),
          v.description(
            'The number of seconds required to travel to the job location from the query location. A duration of 0 seconds indicates that the job is not reachable within the requested duration, but was returned as part of an expanded query.',
          ),
        ),
      }),
    ),
    v.description('Output only. Commute details related to this job.'),
  ),
  v.metadata({ ref: 'CommuteInfo' }),
)

export type CommuteInfo = v.InferOutput<typeof CommuteInfoSchema>

export const CompanyDerivedInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        headquartersLocation: v.pipe(
          LocationSchema,
          v.description(
            'A structured headquarters location of the company, resolved from Company.hq_location if provided.',
          ),
        ),
      }),
    ),
    v.description('Derived details about the company.'),
  ),
  v.metadata({ ref: 'CompanyDerivedInfo' }),
)

export type CompanyDerivedInfo = v.InferOutput<typeof CompanyDerivedInfoSchema>

export const CompanySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        careerSiteUri: v.pipe(
          v.string(),
          v.description(
            'Optional. The URI to employer\'s career site or careers page on the employer\'s web site, for example, "https://careers.google.com".',
          ),
        ),
        derivedInfo: v.pipe(
          CompanyDerivedInfoSchema,
          v.description('Output only. Derived details about the company.'),
        ),
        displayName: v.pipe(
          v.string(),
          v.description('Required. The display name of the company, for example, "Google LLC".'),
        ),
        eeoText: v.pipe(
          v.string(),
          v.description(
            'Optional. Equal Employment Opportunity legal disclaimer text to be associated with all jobs, and typically to be displayed in all roles. The maximum number of allowed characters is 500.',
          ),
        ),
        externalId: v.pipe(
          v.string(),
          v.description(
            'Required. Client side company identifier, used to uniquely identify the company. The maximum number of allowed characters is 255.',
          ),
        ),
        headquartersAddress: v.pipe(
          v.string(),
          v.description(
            "Optional. The street address of the company's main headquarters, which may be different from the job location. The service attempts to geolocate the provided address, and populates a more specific location wherever possible in DerivedInfo.headquarters_location.",
          ),
        ),
        hiringAgency: v.pipe(
          v.boolean(),
          v.description(
            'Optional. Set to true if it is the hiring agency that post jobs for other employers. Defaults to false if not provided.',
          ),
        ),
        imageUri: v.pipe(
          v.string(),
          v.description("Optional. A URI that hosts the employer's company logo."),
        ),
        keywordSearchableJobCustomAttributes: v.pipe(
          v.array(v.string()),
          v.description(
            "Optional. This field is deprecated. Please set the searchability of the custom attribute in the Job.custom_attributes going forward. A list of keys of filterable Job.custom_attributes, whose corresponding `string_values` are used in keyword search. Jobs with `string_values` under these specified field keys are returned if any of the values matches the search keyword. Custom field values with parenthesis, brackets and special symbols won't be properly searchable, and those keyword queries need to be surrounded by quotes.",
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Required during company update. The resource name for a company. This is generated by the service when a company is created. The format is "projects/{project_id}/companies/{company_id}", for example, "projects/api-test-project/companies/foo".',
          ),
        ),
        size: v.pipe(
          v.picklist([
            'COMPANY_SIZE_UNSPECIFIED',
            'MINI',
            'SMALL',
            'SMEDIUM',
            'MEDIUM',
            'BIG',
            'BIGGER',
            'GIANT',
          ]),
          v.description("Optional. The employer's company size."),
        ),
        suspended: v.pipe(
          v.boolean(),
          v.description(
            'Output only. Indicates whether a company is flagged to be suspended from public availability by the service when job content appears suspicious, abusive, or spammy.',
          ),
        ),
        websiteUri: v.pipe(
          v.string(),
          v.description(
            'Optional. The URI representing the company\'s primary web site or home page, for example, "https://www.google.com". The maximum number of allowed characters is 255.',
          ),
        ),
      }),
    ),
    v.description(
      'A Company resource represents a company in the service. A company is the entity that owns job postings, that is, the hiring entity responsible for employing applicants for the job position.',
    ),
  ),
  v.metadata({ ref: 'Company' }),
)

export type Company = v.InferOutput<typeof CompanySchema>

export const MoneySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        currencyCode: v.pipe(
          v.string(),
          v.description('The three-letter currency code defined in ISO 4217.'),
        ),
        nanos: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
          ),
        ),
        units: v.pipe(
          v.string(),
          v.description(
            'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
          ),
        ),
      }),
    ),
    v.description('Represents an amount of money with its currency type.'),
  ),
  v.metadata({ ref: 'Money' }),
)

export type Money = v.InferOutput<typeof MoneySchema>

export const CompensationRangeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        maxCompensation: v.pipe(
          MoneySchema,
          v.description(
            'Optional. The maximum amount of compensation. If left empty, the value is set to a maximal compensation value and the currency code is set to match the currency code of min_compensation.',
          ),
        ),
        minCompensation: v.pipe(
          MoneySchema,
          v.description(
            'Optional. The minimum amount of compensation. If left empty, the value is set to zero and the currency code is set to match the currency code of max_compensation.',
          ),
        ),
      }),
    ),
    v.description('Compensation range.'),
  ),
  v.metadata({ ref: 'CompensationRange' }),
)

export type CompensationRange = v.InferOutput<typeof CompensationRangeSchema>

export const CompensationEntrySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        amount: v.pipe(MoneySchema, v.description('Optional. Compensation amount.')),
        description: v.pipe(
          v.string(),
          v.description(
            'Optional. Compensation description. For example, could indicate equity terms or provide additional context to an estimated bonus.',
          ),
        ),
        expectedUnitsPerYear: v.pipe(
          v.number(),
          v.description(
            'Optional. Expected number of units paid each year. If not specified, when Job.employment_types is FULLTIME, a default value is inferred based on unit. Default values: - HOURLY: 2080 - DAILY: 260 - WEEKLY: 52 - MONTHLY: 12 - ANNUAL: 1',
          ),
        ),
        range: v.pipe(CompensationRangeSchema, v.description('Optional. Compensation range.')),
        type: v.pipe(
          v.picklist([
            'COMPENSATION_TYPE_UNSPECIFIED',
            'BASE',
            'BONUS',
            'SIGNING_BONUS',
            'EQUITY',
            'PROFIT_SHARING',
            'COMMISSIONS',
            'TIPS',
            'OTHER_COMPENSATION_TYPE',
          ]),
          v.description(
            'Optional. Compensation type. Default is CompensationUnit.COMPENSATION_TYPE_UNSPECIFIED.',
          ),
        ),
        unit: v.pipe(
          v.picklist([
            'COMPENSATION_UNIT_UNSPECIFIED',
            'HOURLY',
            'DAILY',
            'WEEKLY',
            'MONTHLY',
            'YEARLY',
            'ONE_TIME',
            'OTHER_COMPENSATION_UNIT',
          ]),
          v.description(
            'Optional. Frequency of the specified amount. Default is CompensationUnit.COMPENSATION_UNIT_UNSPECIFIED.',
          ),
        ),
      }),
    ),
    v.description(
      'A compensation entry that represents one component of compensation, such as base pay, bonus, or other compensation type. Annualization: One compensation entry can be annualized if - it contains valid amount or range. - and its expected_units_per_year is set or can be derived. Its annualized range is determined as (amount or range) times expected_units_per_year.',
    ),
  ),
  v.metadata({ ref: 'CompensationEntry' }),
)

export type CompensationEntry = v.InferOutput<typeof CompensationEntrySchema>

export const CompensationFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        includeJobsWithUnspecifiedCompensationRange: v.pipe(
          v.boolean(),
          v.description(
            'Optional. If set to true, jobs with unspecified compensation range fields are included.',
          ),
        ),
        range: v.pipe(CompensationRangeSchema, v.description('Optional. Compensation range.')),
        type: v.pipe(
          v.picklist([
            'FILTER_TYPE_UNSPECIFIED',
            'UNIT_ONLY',
            'UNIT_AND_AMOUNT',
            'ANNUALIZED_BASE_AMOUNT',
            'ANNUALIZED_TOTAL_AMOUNT',
          ]),
          v.description('Required. Type of filter.'),
        ),
        units: v.pipe(
          v.array(
            v.picklist([
              'COMPENSATION_UNIT_UNSPECIFIED',
              'HOURLY',
              'DAILY',
              'WEEKLY',
              'MONTHLY',
              'YEARLY',
              'ONE_TIME',
              'OTHER_COMPENSATION_UNIT',
            ]),
          ),
          v.description(
            "Required. Specify desired `base compensation entry's` CompensationInfo.CompensationUnit.",
          ),
        ),
      }),
    ),
    v.description('Input only. Filter on job compensation type and amount.'),
  ),
  v.metadata({ ref: 'CompensationFilter' }),
)

export type CompensationFilter = v.InferOutput<typeof CompensationFilterSchema>

export const NumericBucketingOptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bucketBounds: v.pipe(
          v.array(v.number()),
          v.description(
            'Required. Two adjacent values form a histogram bucket. Values should be in ascending order. For example, if [5, 10, 15] are provided, four buckets are created: (-inf, 5), 5, 10), [10, 15), [15, inf). At most 20 [buckets_bound is supported.',
          ),
        ),
        requiresMinMax: v.pipe(
          v.boolean(),
          v.description(
            'Optional. If set to true, the histogram result includes minimum/maximum value of the numeric field.',
          ),
        ),
      }),
    ),
    v.description(
      'Input only. Use this field to specify bucketing option for the histogram search response.',
    ),
  ),
  v.metadata({ ref: 'NumericBucketingOption' }),
)

export type NumericBucketingOption = v.InferOutput<typeof NumericBucketingOptionSchema>

export const CompensationHistogramRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bucketingOption: v.pipe(
          NumericBucketingOptionSchema,
          v.description(
            'Required. Numeric histogram options, like buckets, whether include min or max value.',
          ),
        ),
        type: v.pipe(
          v.picklist([
            'COMPENSATION_HISTOGRAM_REQUEST_TYPE_UNSPECIFIED',
            'BASE',
            'ANNUALIZED_BASE',
            'ANNUALIZED_TOTAL',
          ]),
          v.description(
            'Required. Type of the request, representing which field the histogramming should be performed over. A single request can only specify one histogram of each `CompensationHistogramRequestType`.',
          ),
        ),
      }),
    ),
    v.description('Input only. Compensation based histogram request.'),
  ),
  v.metadata({ ref: 'CompensationHistogramRequest' }),
)

export type CompensationHistogramRequest = v.InferOutput<typeof CompensationHistogramRequestSchema>

export const NumericBucketingResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        counts: v.pipe(
          v.array(BucketizedCountSchema),
          v.description(
            'Count within each bucket. Its size is the length of NumericBucketingOption.bucket_bounds plus 1.',
          ),
        ),
        maxValue: v.pipe(
          v.number(),
          v.description(
            'Stores the maximum value of the numeric field. Is populated only if [NumericBucketingOption.requires_min_max] is set to true.',
          ),
        ),
        minValue: v.pipe(
          v.number(),
          v.description(
            'Stores the minimum value of the numeric field. Will be populated only if [NumericBucketingOption.requires_min_max] is set to true.',
          ),
        ),
      }),
    ),
    v.description('Output only. Custom numeric bucketing result.'),
  ),
  v.metadata({ ref: 'NumericBucketingResult' }),
)

export type NumericBucketingResult = v.InferOutput<typeof NumericBucketingResultSchema>

export const CompensationHistogramResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        result: v.pipe(NumericBucketingResultSchema, v.description('Histogram result.')),
        type: v.pipe(
          v.picklist([
            'COMPENSATION_HISTOGRAM_REQUEST_TYPE_UNSPECIFIED',
            'BASE',
            'ANNUALIZED_BASE',
            'ANNUALIZED_TOTAL',
          ]),
          v.description('Type of the request, corresponding to CompensationHistogramRequest.type.'),
        ),
      }),
    ),
    v.description('Output only. Compensation based histogram result.'),
  ),
  v.metadata({ ref: 'CompensationHistogramResult' }),
)

export type CompensationHistogramResult = v.InferOutput<typeof CompensationHistogramResultSchema>

export const CompensationInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annualizedBaseCompensationRange: v.pipe(
          CompensationRangeSchema,
          v.description(
            "Output only. Annualized base compensation range. Computed as base compensation entry's CompensationEntry.compensation times CompensationEntry.expected_units_per_year. See CompensationEntry for explanation on compensation annualization.",
          ),
        ),
        annualizedTotalCompensationRange: v.pipe(
          CompensationRangeSchema,
          v.description(
            "Output only. Annualized total compensation range. Computed as all compensation entries' CompensationEntry.compensation times CompensationEntry.expected_units_per_year. See CompensationEntry for explanation on compensation annualization.",
          ),
        ),
        entries: v.pipe(
          v.array(CompensationEntrySchema),
          v.description(
            'Optional. Job compensation information. At most one entry can be of type CompensationInfo.CompensationType.BASE, which is referred as ** base compensation entry ** for the job.',
          ),
        ),
      }),
    ),
    v.description('Job compensation details.'),
  ),
  v.metadata({ ref: 'CompensationInfo' }),
)

export type CompensationInfo = v.InferOutput<typeof CompensationInfoSchema>

export const CompletionResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        imageUri: v.pipe(
          v.string(),
          v.description('The URI of the company image for CompletionType.COMPANY_NAME.'),
        ),
        suggestion: v.pipe(v.string(), v.description('The suggestion for the query.')),
        type: v.pipe(
          v.picklist(['COMPLETION_TYPE_UNSPECIFIED', 'JOB_TITLE', 'COMPANY_NAME', 'COMBINED']),
          v.description('The completion topic.'),
        ),
      }),
    ),
    v.description('Output only. Resource that represents completion results.'),
  ),
  v.metadata({ ref: 'CompletionResult' }),
)

export type CompletionResult = v.InferOutput<typeof CompletionResultSchema>

export const ResponseMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        requestId: v.pipe(
          v.string(),
          v.description(
            'A unique id associated with this call. This id is logged for tracking purposes.',
          ),
        ),
      }),
    ),
    v.description(
      'Output only. Additional information returned to client, such as debugging information.',
    ),
  ),
  v.metadata({ ref: 'ResponseMetadata' }),
)

export type ResponseMetadata = v.InferOutput<typeof ResponseMetadataSchema>

export const CompleteQueryResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        completionResults: v.pipe(
          v.array(CompletionResultSchema),
          v.description('Results of the matching job/company candidates.'),
        ),
        metadata: v.pipe(
          ResponseMetadataSchema,
          v.description(
            'Additional information for the API invocation, such as the request tracking id.',
          ),
        ),
      }),
    ),
    v.description('Output only. Response of auto-complete query.'),
  ),
  v.metadata({ ref: 'CompleteQueryResponse' }),
)

export type CompleteQueryResponse = v.InferOutput<typeof CompleteQueryResponseSchema>

export const CreateClientEventRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        clientEvent: v.pipe(
          ClientEventSchema,
          v.description(
            "Required. Events issued when end user interacts with customer's application that uses Cloud Talent Solution.",
          ),
        ),
      }),
    ),
    v.description('The report event request.'),
  ),
  v.metadata({ ref: 'CreateClientEventRequest' }),
)

export type CreateClientEventRequest = v.InferOutput<typeof CreateClientEventRequestSchema>

export const CreateCompanyRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        company: v.pipe(CompanySchema, v.description('Required. The company to be created.')),
      }),
    ),
    v.description('Input only. The Request of the CreateCompany method.'),
  ),
  v.metadata({ ref: 'CreateCompanyRequest' }),
)

export type CreateCompanyRequest = v.InferOutput<typeof CreateCompanyRequestSchema>

export const CustomAttributeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        filterable: v.pipe(
          v.boolean(),
          v.description(
            'Optional. If the `filterable` flag is true, the custom field values may be used for custom attribute filters JobQuery.custom_attribute_filter. If false, these values may not be used for custom attribute filters. Default is false.',
          ),
        ),
        longValues: v.pipe(
          v.array(v.string()),
          v.description(
            'Optional but exactly one of string_values or long_values must be specified. This field is used to perform number range search. (`EQ`, `GT`, `GE`, `LE`, `LT`) over filterable `long_value`. Currently at most 1 long_values is supported.',
          ),
        ),
        stringValues: v.pipe(
          v.array(v.string()),
          v.description(
            'Optional but exactly one of string_values or long_values must be specified. This field is used to perform a string match (`CASE_SENSITIVE_MATCH` or `CASE_INSENSITIVE_MATCH`) search. For filterable `string_value`s, a maximum total number of 200 values is allowed, with each `string_value` has a byte size of no more than 500B. For unfilterable `string_values`, the maximum total byte size of unfilterable `string_values` is 50KB. Empty string is not allowed.',
          ),
        ),
      }),
    ),
    v.description('Custom attribute values that are either filterable or non-filterable.'),
  ),
  v.metadata({ ref: 'CustomAttribute' }),
)

export type CustomAttribute = v.InferOutput<typeof CustomAttributeSchema>

export const JobDerivedInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        jobCategories: v.pipe(
          v.array(
            v.picklist([
              'JOB_CATEGORY_UNSPECIFIED',
              'ACCOUNTING_AND_FINANCE',
              'ADMINISTRATIVE_AND_OFFICE',
              'ADVERTISING_AND_MARKETING',
              'ANIMAL_CARE',
              'ART_FASHION_AND_DESIGN',
              'BUSINESS_OPERATIONS',
              'CLEANING_AND_FACILITIES',
              'COMPUTER_AND_IT',
              'CONSTRUCTION',
              'CUSTOMER_SERVICE',
              'EDUCATION',
              'ENTERTAINMENT_AND_TRAVEL',
              'FARMING_AND_OUTDOORS',
              'HEALTHCARE',
              'HUMAN_RESOURCES',
              'INSTALLATION_MAINTENANCE_AND_REPAIR',
              'LEGAL',
              'MANAGEMENT',
              'MANUFACTURING_AND_WAREHOUSE',
              'MEDIA_COMMUNICATIONS_AND_WRITING',
              'OIL_GAS_AND_MINING',
              'PERSONAL_CARE_AND_SERVICES',
              'PROTECTIVE_SERVICES',
              'REAL_ESTATE',
              'RESTAURANT_AND_HOSPITALITY',
              'SALES_AND_RETAIL',
              'SCIENCE_AND_ENGINEERING',
              'SOCIAL_SERVICES_AND_NON_PROFIT',
              'SPORTS_FITNESS_AND_RECREATION',
              'TRANSPORTATION_AND_LOGISTICS',
            ]),
          ),
          v.description('Job categories derived from Job.title and Job.description.'),
        ),
        locations: v.pipe(
          v.array(LocationSchema),
          v.description(
            'Structured locations of the job, resolved from Job.addresses. locations are exactly matched to Job.addresses in the same order.',
          ),
        ),
      }),
    ),
    v.description('Output only. Derived details about the job posting.'),
  ),
  v.metadata({ ref: 'JobDerivedInfo' }),
)

export type JobDerivedInfo = v.InferOutput<typeof JobDerivedInfoSchema>

export const ProcessingOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        disableStreetAddressResolution: v.pipe(
          v.boolean(),
          v.description(
            'Optional. If set to `true`, the service does not attempt to resolve a more precise address for the job.',
          ),
        ),
        htmlSanitization: v.pipe(
          v.picklist([
            'HTML_SANITIZATION_UNSPECIFIED',
            'HTML_SANITIZATION_DISABLED',
            'SIMPLE_FORMATTING_ONLY',
          ]),
          v.description(
            'Optional. Option for job HTML content sanitization. Applied fields are: * description * applicationInfo.instruction * incentives * qualifications * responsibilities HTML tags in these fields may be stripped if sanitiazation is not disabled. Defaults to HtmlSanitization.SIMPLE_FORMATTING_ONLY.',
          ),
        ),
      }),
    ),
    v.description('Input only. Options for job processing.'),
  ),
  v.metadata({ ref: 'ProcessingOptions' }),
)

export type ProcessingOptions = v.InferOutput<typeof ProcessingOptionsSchema>

export const JobSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        addresses: v.pipe(
          v.array(v.string()),
          v.description(
            "Optional but strongly recommended for the best service experience. Location(s) where the employer is looking to hire for this job posting. Specifying the full street address(es) of the hiring location enables better API results, especially job searches by commute time. At most 50 locations are allowed for best search performance. If a job has more locations, it is suggested to split it into multiple jobs with unique requisition_ids (e.g. 'ReqA' becomes 'ReqA-1', 'ReqA-2', etc.) as multiple jobs with the same company_name, language_code and requisition_id are not allowed. If the original requisition_id must be preserved, a custom field should be used for storage. It is also suggested to group the locations that close to each other in the same job for better search experience. Jobs with multiple addresses must have their addresses with the same LocationType to allow location filtering to work properly. (For example, a Job with addresses \"1600 Amphitheatre Parkway, Mountain View, CA, USA\" and \"London, UK\" may not have location filters applied correctly at search time since the first is a LocationType.STREET_ADDRESS and the second is a LocationType.LOCALITY.) If a job needs to have multiple addresses, it is suggested to split it into multiple jobs with same LocationTypes. The maximum number of allowed characters is 500.",
          ),
        ),
        applicationInfo: v.pipe(
          ApplicationInfoSchema,
          v.description(
            'Required. At least one field within ApplicationInfo must be specified. Job application information.',
          ),
        ),
        companyDisplayName: v.pipe(
          v.string(),
          v.description('Output only. Display name of the company listing the job.'),
        ),
        companyName: v.pipe(
          v.string(),
          v.description(
            'Required. The resource name of the company listing the job, such as "projects/api-test-project/companies/foo".',
          ),
        ),
        compensationInfo: v.pipe(
          CompensationInfoSchema,
          v.description('Optional. Job compensation information.'),
        ),
        customAttributes: v.pipe(
          v.record(v.string(), CustomAttributeSchema),
          v.description(
            'Optional. A map of fields to hold both filterable and non-filterable custom job attributes that are not covered by the provided structured fields. The keys of the map are strings up to 64 bytes and must match the pattern: a-zA-Z*. For example, key0LikeThis or KEY_1_LIKE_THIS. At most 100 filterable and at most 100 unfilterable keys are supported. For filterable `string_values`, across all keys at most 200 values are allowed, with each string no more than 255 characters. For unfilterable `string_values`, the maximum total size of `string_values` across all keys is 50KB.',
          ),
        ),
        degreeTypes: v.pipe(
          v.array(
            v.picklist([
              'DEGREE_TYPE_UNSPECIFIED',
              'PRIMARY_EDUCATION',
              'LOWER_SECONDARY_EDUCATION',
              'UPPER_SECONDARY_EDUCATION',
              'ADULT_REMEDIAL_EDUCATION',
              'ASSOCIATES_OR_EQUIVALENT',
              'BACHELORS_OR_EQUIVALENT',
              'MASTERS_OR_EQUIVALENT',
              'DOCTORAL_OR_EQUIVALENT',
            ]),
          ),
          v.description(
            'Optional. The desired education degrees for the job, such as Bachelors, Masters.',
          ),
        ),
        department: v.pipe(
          v.string(),
          v.description(
            'Optional. The department or functional area within the company with the open position. The maximum number of allowed characters is 255.',
          ),
        ),
        derivedInfo: v.pipe(
          JobDerivedInfoSchema,
          v.description('Output only. Derived details about the job posting.'),
        ),
        description: v.pipe(
          v.string(),
          v.description(
            'Required. The description of the job, which typically includes a multi-paragraph description of the company and related information. Separate fields are provided on the job object for responsibilities, qualifications, and other job characteristics. Use of these separate job fields is recommended. This field accepts and sanitizes HTML input, and also accepts bold, italic, ordered list, and unordered list markup tags. The maximum number of allowed characters is 100,000.',
          ),
        ),
        employmentTypes: v.pipe(
          v.array(
            v.picklist([
              'EMPLOYMENT_TYPE_UNSPECIFIED',
              'FULL_TIME',
              'PART_TIME',
              'CONTRACTOR',
              'CONTRACT_TO_HIRE',
              'TEMPORARY',
              'INTERN',
              'VOLUNTEER',
              'PER_DIEM',
              'FLY_IN_FLY_OUT',
              'OTHER_EMPLOYMENT_TYPE',
            ]),
          ),
          v.description(
            'Optional. The employment type(s) of a job, for example, full time or part time.',
          ),
        ),
        incentives: v.pipe(
          v.string(),
          v.description(
            'Optional. A description of bonus, commission, and other compensation incentives associated with the job not including salary or pay. The maximum number of allowed characters is 10,000.',
          ),
        ),
        jobBenefits: v.pipe(
          v.array(
            v.picklist([
              'JOB_BENEFIT_UNSPECIFIED',
              'CHILD_CARE',
              'DENTAL',
              'DOMESTIC_PARTNER',
              'FLEXIBLE_HOURS',
              'MEDICAL',
              'LIFE_INSURANCE',
              'PARENTAL_LEAVE',
              'RETIREMENT_PLAN',
              'SICK_DAYS',
              'VACATION',
              'VISION',
            ]),
          ),
          v.description('Optional. The benefits included with the job.'),
        ),
        jobEndTime: v.pipe(
          v.string(),
          v.description(
            'Optional. The end timestamp of the job. Typically this field is used for contracting engagements. Invalid timestamps are ignored.',
          ),
        ),
        jobLevel: v.pipe(
          v.picklist([
            'JOB_LEVEL_UNSPECIFIED',
            'ENTRY_LEVEL',
            'EXPERIENCED',
            'MANAGER',
            'DIRECTOR',
            'EXECUTIVE',
          ]),
          v.description(
            'Optional. The experience level associated with the job, such as "Entry Level".',
          ),
        ),
        jobStartTime: v.pipe(
          v.string(),
          v.description(
            'Optional. The start timestamp of the job in UTC time zone. Typically this field is used for contracting engagements. Invalid timestamps are ignored.',
          ),
        ),
        languageCode: v.pipe(
          v.string(),
          v.description(
            'Optional. The language of the posting. This field is distinct from any requirements for fluency that are associated with the job. Language codes must be in BCP-47 format, such as "en-US" or "sr-Latn". For more information, see [Tags for Identifying Languages](https://tools.ietf.org/html/bcp47){: class="external" target="_blank" }. If this field is unspecified and Job.description is present, detected language code based on Job.description is assigned, otherwise defaults to \'en_US\'.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Required during job update. The resource name for the job. This is generated by the service when a job is created. The format is "projects/{project_id}/jobs/{job_id}", for example, "projects/api-test-project/jobs/1234". Use of this field in job queries and API calls is preferred over the use of requisition_id since this value is unique.',
          ),
        ),
        postingCreateTime: v.pipe(
          v.string(),
          v.description('Output only. The timestamp when this job posting was created.'),
        ),
        postingExpireTime: v.pipe(
          v.string(),
          v.description(
            "Optional but strongly recommended for the best service experience. The expiration timestamp of the job. After this timestamp, the job is marked as expired, and it no longer appears in search results. The expired job can't be deleted or listed by the DeleteJob and ListJobs APIs, but it can be retrieved with the GetJob API or updated with the UpdateJob API. An expired job can be updated and opened again by using a future expiration timestamp. Updating an expired job fails if there is another existing open job with same company_name, language_code and requisition_id. The expired jobs are retained in our system for 90 days. However, the overall expired job count cannot exceed 3 times the maximum of open jobs count over the past week, otherwise jobs with earlier expire time are cleaned first. Expired jobs are no longer accessible after they are cleaned out. Invalid timestamps are ignored, and treated as expire time not provided. Timestamp before the instant request is made is considered valid, the job will be treated as expired immediately. If this value is not provided at the time of job creation or is invalid, the job posting expires after 30 days from the job's creation time. For example, if the job was created on 2017/01/01 13:00AM UTC with an unspecified expiration date, the job expires after 2017/01/31 13:00AM UTC. If this value is not provided on job update, it depends on the field masks set by UpdateJobRequest.update_mask. If the field masks include expiry_time, or the masks are empty meaning that every field is updated, the job posting expires after 30 days from the job's last update time. Otherwise the expiration date isn't updated.",
          ),
        ),
        postingPublishTime: v.pipe(
          v.string(),
          v.description(
            'Optional. The timestamp this job posting was most recently published. The default value is the time the request arrives at the server. Invalid timestamps are ignored.',
          ),
        ),
        postingRegion: v.pipe(
          v.picklist([
            'POSTING_REGION_UNSPECIFIED',
            'ADMINISTRATIVE_AREA',
            'NATION',
            'TELECOMMUTE',
          ]),
          v.description(
            "Optional. The job PostingRegion (for example, state, country) throughout which the job is available. If this field is set, a LocationFilter in a search query within the job region finds this job posting if an exact location match isn't specified. If this field is set to PostingRegion.NATION or PostingRegion.ADMINISTRATIVE_AREA, setting job Job.addresses to the same location level as this field is strongly recommended.",
          ),
        ),
        postingUpdateTime: v.pipe(
          v.string(),
          v.description('Output only. The timestamp when this job posting was last updated.'),
        ),
        processingOptions: v.pipe(
          ProcessingOptionsSchema,
          v.description('Optional. Options for job processing.'),
        ),
        promotionValue: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Optional. A promotion value of the job, as determined by the client. The value determines the sort order of the jobs returned when searching for jobs using the featured jobs search call, with higher promotional values being returned first and ties being resolved by relevance sort. Only the jobs with a promotionValue >0 are returned in a FEATURED_JOB_SEARCH. Default value is 0, and negative values are treated as 0.',
          ),
        ),
        qualifications: v.pipe(
          v.string(),
          v.description(
            'Optional. A description of the qualifications required to perform the job. The use of this field is recommended as an alternative to using the more general description field. This field accepts and sanitizes HTML input, and also accepts bold, italic, ordered list, and unordered list markup tags. The maximum number of allowed characters is 10,000.',
          ),
        ),
        requisitionId: v.pipe(
          v.string(),
          v.description(
            'Required. The requisition ID, also referred to as the posting ID, assigned by the client to identify a job. This field is intended to be used by clients for client identification and tracking of postings. A job is not allowed to be created if there is another job with the same [company_name], language_code and requisition_id. The maximum number of allowed characters is 255.',
          ),
        ),
        responsibilities: v.pipe(
          v.string(),
          v.description(
            'Optional. A description of job responsibilities. The use of this field is recommended as an alternative to using the more general description field. This field accepts and sanitizes HTML input, and also accepts bold, italic, ordered list, and unordered list markup tags. The maximum number of allowed characters is 10,000.',
          ),
        ),
        title: v.pipe(
          v.string(),
          v.description(
            'Required. The title of the job, such as "Software Engineer" The maximum number of allowed characters is 500.',
          ),
        ),
        visibility: v.pipe(
          v.picklist([
            'VISIBILITY_UNSPECIFIED',
            'ACCOUNT_ONLY',
            'SHARED_WITH_GOOGLE',
            'SHARED_WITH_PUBLIC',
          ]),
          v.description(
            'Deprecated. The job is only visible to the owner. The visibility of the job. Defaults to Visibility.ACCOUNT_ONLY if not specified.',
          ),
        ),
      }),
    ),
    v.description(
      'A Job resource represents a job posting (also referred to as a "job listing" or "job requisition"). A job belongs to a Company, which is the hiring entity responsible for the job.',
    ),
  ),
  v.metadata({ ref: 'Job' }),
)

export type Job = v.InferOutput<typeof JobSchema>

export const CreateJobRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ job: v.pipe(JobSchema, v.description('Required. The Job to be created.')) }),
    ),
    v.description('Input only. Create job request.'),
  ),
  v.metadata({ ref: 'CreateJobRequest' }),
)

export type CreateJobRequest = v.InferOutput<typeof CreateJobRequestSchema>

export const CustomAttributeHistogramRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        key: v.pipe(
          v.string(),
          v.description(
            'Required. Specifies the custom field key to perform a histogram on. If specified without `long_value_histogram_bucketing_option`, histogram on string values of the given `key` is triggered, otherwise histogram is performed on long values.',
          ),
        ),
        longValueHistogramBucketingOption: v.pipe(
          NumericBucketingOptionSchema,
          v.description(
            "Optional. Specifies buckets used to perform a range histogram on Job's filterable long custom field values, or min/max value requirements.",
          ),
        ),
        stringValueHistogram: v.pipe(
          v.boolean(),
          v.description(
            'Optional. If set to true, the response includes the histogram value for each key as a string.',
          ),
        ),
      }),
    ),
    v.description(
      'Custom attributes histogram request. An error is thrown if neither string_value_histogram or long_value_histogram_bucketing_option has been defined.',
    ),
  ),
  v.metadata({ ref: 'CustomAttributeHistogramRequest' }),
)

export type CustomAttributeHistogramRequest = v.InferOutput<
  typeof CustomAttributeHistogramRequestSchema
>

export const CustomAttributeHistogramResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        key: v.pipe(
          v.string(),
          v.description('Stores the key of custom attribute the histogram is performed on.'),
        ),
        longValueHistogramResult: v.pipe(
          NumericBucketingResultSchema,
          v.description(
            'Stores bucketed histogram counting result or min/max values for custom attribute long values associated with `key`.',
          ),
        ),
        stringValueHistogramResult: v.pipe(
          v.record(
            v.string(),
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description(
            'Stores a map from the values of string custom field associated with `key` to the number of jobs with that value in this histogram result.',
          ),
        ),
      }),
    ),
    v.description('Output only. Custom attribute histogram result.'),
  ),
  v.metadata({ ref: 'CustomAttributeHistogramResult' }),
)

export type CustomAttributeHistogramResult = v.InferOutput<
  typeof CustomAttributeHistogramResultSchema
>

export const CustomRankingInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        importanceLevel: v.pipe(
          v.picklist([
            'IMPORTANCE_LEVEL_UNSPECIFIED',
            'NONE',
            'LOW',
            'MILD',
            'MEDIUM',
            'HIGH',
            'EXTREME',
          ]),
          v.description(
            "Required. Controls over how important the score of CustomRankingInfo.ranking_expression gets applied to job's final ranking position. An error is thrown if not specified.",
          ),
        ),
        rankingExpression: v.pipe(
          v.string(),
          v.description(
            "Required. Controls over how job documents get ranked on top of existing relevance score (determined by API algorithm). A combination of the ranking expression and relevance score is used to determine job's final ranking position. The syntax for this expression is a subset of Google SQL syntax. Supported operators are: +, -, *, /, where the left and right side of the operator is either a numeric Job.custom_attributes key, integer/double value or an expression that can be evaluated to a number. Parenthesis are supported to adjust calculation precedence. The expression must be < 200 characters in length. The expression is considered invalid for a job if the expression references custom attributes that are not populated on the job or if the expression results in a divide by zero. If an expression is invalid for a job, that job is demoted to the end of the results. Sample ranking expression (year + 25) * 0.25 - (freshness / 0.5)",
          ),
        ),
      }),
    ),
    v.description('Input only. Custom ranking information for SearchJobsRequest.'),
  ),
  v.metadata({ ref: 'CustomRankingInfo' }),
)

export type CustomRankingInfo = v.InferOutput<typeof CustomRankingInfoSchema>

export const DeviceInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deviceType: v.pipe(
          v.picklist([
            'DEVICE_TYPE_UNSPECIFIED',
            'WEB',
            'MOBILE_WEB',
            'ANDROID',
            'IOS',
            'BOT',
            'OTHER',
          ]),
          v.description('Optional. Type of the device.'),
        ),
        id: v.pipe(
          v.string(),
          v.description(
            'Optional. A device-specific ID. The ID must be a unique identifier that distinguishes the device from other devices.',
          ),
        ),
      }),
    ),
    v.description(
      'Device information collected from the job seeker, candidate, or other entity conducting the job search. Providing this information improves the quality of the search results across devices.',
    ),
  ),
  v.metadata({ ref: 'DeviceInfo' }),
)

export type DeviceInfo = v.InferOutput<typeof DeviceInfoSchema>

export const EmptySchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
    ),
  ),
  v.metadata({ ref: 'Empty' }),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const HistogramFacetsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        compensationHistogramFacets: v.pipe(
          v.array(CompensationHistogramRequestSchema),
          v.description(
            'Optional. Specifies compensation field-based histogram requests. Duplicate values of CompensationHistogramRequest.type are not allowed.',
          ),
        ),
        customAttributeHistogramFacets: v.pipe(
          v.array(CustomAttributeHistogramRequestSchema),
          v.description(
            'Optional. Specifies the custom attributes histogram requests. Duplicate values of CustomAttributeHistogramRequest.key are not allowed.',
          ),
        ),
        simpleHistogramFacets: v.pipe(
          v.array(
            v.picklist([
              'SEARCH_TYPE_UNSPECIFIED',
              'COMPANY_ID',
              'EMPLOYMENT_TYPE',
              'COMPANY_SIZE',
              'DATE_PUBLISHED',
              'EDUCATION_LEVEL',
              'EXPERIENCE_LEVEL',
              'ADMIN_1',
              'COUNTRY',
              'CITY',
              'LOCALE',
              'LANGUAGE',
              'CATEGORY',
              'CITY_COORDINATE',
              'ADMIN_1_COUNTRY',
              'COMPANY_DISPLAY_NAME',
              'BASE_COMPENSATION_UNIT',
            ]),
          ),
          v.description(
            'Optional. Specifies the simple type of histogram facets, for example, `COMPANY_SIZE`, `EMPLOYMENT_TYPE` etc.',
          ),
        ),
      }),
    ),
    v.description('Input only. Histogram facets to be specified in SearchJobsRequest.'),
  ),
  v.metadata({ ref: 'HistogramFacets' }),
)

export type HistogramFacets = v.InferOutput<typeof HistogramFacetsSchema>

export const HistogramQuerySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        histogramQuery: v.pipe(
          v.string(),
          v.description(
            'An expression specifies a histogram request against matching resources (for example, jobs) for searches. Expression syntax is a aggregation function call with histogram facets and other options. Available aggregation function calls are: * `count(string_histogram_facet)`: Count the number of matching entity, for each distinct attribute value. * `count(numeric_histogram_facet, list of buckets)`: Count the number of matching entity within each bucket. A maximum of 200 histogram buckets are supported. Data types: * Histogram facet: facet names with format a-zA-Z+. * String: string like "any string with backslash escape for quote(\\")." * Number: whole number and floating point number like 10, -1 and -0.01. * List: list of elements with comma(,) separator surrounded by square brackets. For example, [1, 2, 3] and ["one", "two", "three"]. Built-in constants: * MIN (minimum number similar to java Double.MIN_VALUE) * MAX (maximum number similar to java Double.MAX_VALUE) Built-in functions: * bucket(start, end[, label]): bucket built-in function creates a bucket with range of start, end). Note that the end is exclusive. For example, bucket(1, MAX, "positive number") or bucket(1, 10). Job histogram facets: * company_id: histogram by [Job.distributor_company_id. * company_display_name: histogram by Job.company_display_name. * employment_type: histogram by Job.employment_types. For example, "FULL_TIME", "PART_TIME". * company_size (DEPRECATED): histogram by CompanySize, for example, "SMALL", "MEDIUM", "BIG". * publish_time_in_day: histogram by the Job.publish_time in days. Must specify list of numeric buckets in spec. * publish_time_in_month: histogram by the Job.publish_time in months. Must specify list of numeric buckets in spec. * publish_time_in_year: histogram by the Job.publish_time in years. Must specify list of numeric buckets in spec. * degree_type: histogram by the Job.degree_type. For example, "Bachelors", "Masters". * job_level: histogram by the Job.job_level. For example, "Entry Level". * country: histogram by the country code of jobs. For example, "US", "FR". * admin1: histogram by the admin1 code of jobs, which is a global placeholder referring to the state, province, or the particular term a country uses to define the geographic structure below the country level. For example, "CA", "IL". * city: histogram by a combination of the "city name, admin1 code". For example, "Mountain View, CA", "New York, NY". * admin1_country: histogram by a combination of the "admin1 code, country". For example, "CA, US", "IL, US". * city_coordinate: histogram by the city center\'s GPS coordinates (latitude and longitude). For example, 37.4038522,-122.0987765. Since the coordinates of a city center can change, customers may need to refresh them periodically. * locale: histogram by the Job.language_code. For example, "en-US", "fr-FR". * language: histogram by the language subtag of the Job.language_code. For example, "en", "fr". * category: histogram by the JobCategory. For example, "COMPUTER_AND_IT", "HEALTHCARE". * base_compensation_unit: histogram by the CompensationUnit of base salary. For example, "WEEKLY", "MONTHLY". * base_compensation: histogram by the base salary. Must specify list of numeric buckets to group results by. * annualized_base_compensation: histogram by the base annualized salary. Must specify list of numeric buckets to group results by. * annualized_total_compensation: histogram by the total annualized salary. Must specify list of numeric buckets to group results by. * string_custom_attribute: histogram by string Job.custom_attributes. Values can be accessed via square bracket notations like string_custom_attribute["key1"]. * numeric_custom_attribute: histogram by numeric Job.custom_attributes. Values can be accessed via square bracket notations like numeric_custom_attribute["key1"]. Must specify list of numeric buckets to group results by. Example expressions: * count(admin1) * count(base_compensation, [bucket(1000, 10000), bucket(10000, 100000), bucket(100000, MAX)]) * count(string_custom_attribute["some-string-custom-attribute"]) * count(numeric_custom_attribute["some-numeric-custom-attribute"], [bucket(MIN, 0, "negative"), bucket(0, MAX, "non-negative")])',
          ),
        ),
      }),
    ),
    v.description('Input Only. The histogram request.'),
  ),
  v.metadata({ ref: 'HistogramQuery' }),
)

export type HistogramQuery = v.InferOutput<typeof HistogramQuerySchema>

export const HistogramQueryResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        histogram: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'A map from the values of the facet associated with distinct values to the number of matching entries with corresponding value. The key format is: * (for string histogram) string values stored in the field. * (for named numeric bucket) name specified in `bucket()` function, like for `bucket(0, MAX, "non-negative")`, the key will be `non-negative`. * (for anonymous numeric bucket) range formatted as `-`, for example, `0-1000`, `MIN-0`, and `0-MAX`.',
          ),
        ),
        histogramQuery: v.pipe(v.string(), v.description('Requested histogram expression.')),
      }),
    ),
    v.description(
      'Output only. Histogram result that matches HistogramSpec specified in searches.',
    ),
  ),
  v.metadata({ ref: 'HistogramQueryResult' }),
)

export type HistogramQueryResult = v.InferOutput<typeof HistogramQueryResultSchema>

export const HistogramResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        searchType: v.pipe(
          v.picklist([
            'SEARCH_TYPE_UNSPECIFIED',
            'COMPANY_ID',
            'EMPLOYMENT_TYPE',
            'COMPANY_SIZE',
            'DATE_PUBLISHED',
            'EDUCATION_LEVEL',
            'EXPERIENCE_LEVEL',
            'ADMIN_1',
            'COUNTRY',
            'CITY',
            'LOCALE',
            'LANGUAGE',
            'CATEGORY',
            'CITY_COORDINATE',
            'ADMIN_1_COUNTRY',
            'COMPANY_DISPLAY_NAME',
            'BASE_COMPENSATION_UNIT',
          ]),
          v.description('The Histogram search filters.'),
        ),
        values: v.pipe(
          v.record(
            v.string(),
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description(
            'A map from the values of field to the number of jobs with that value in this search result. Key: search type (filter names, such as the companyName). Values: the count of jobs that match the filter for this search.',
          ),
        ),
      }),
    ),
    v.description(
      'Output only. Result of a histogram call. The response contains the histogram map for the search type specified by HistogramResult.field. The response is a map of each filter value to the corresponding count of jobs for that filter.',
    ),
  ),
  v.metadata({ ref: 'HistogramResult' }),
)

export type HistogramResult = v.InferOutput<typeof HistogramResultSchema>

export const HistogramResultsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        compensationHistogramResults: v.pipe(
          v.array(CompensationHistogramResultSchema),
          v.description(
            'Specifies compensation field-based histogram results that match HistogramFacets.compensation_histogram_requests.',
          ),
        ),
        customAttributeHistogramResults: v.pipe(
          v.array(CustomAttributeHistogramResultSchema),
          v.description(
            'Specifies histogram results for custom attributes that match HistogramFacets.custom_attribute_histogram_facets.',
          ),
        ),
        simpleHistogramResults: v.pipe(
          v.array(HistogramResultSchema),
          v.description(
            'Specifies histogram results that matches HistogramFacets.simple_histogram_facets.',
          ),
        ),
      }),
    ),
    v.description(
      'Output only. Histogram results that match HistogramFacets specified in SearchJobsRequest.',
    ),
  ),
  v.metadata({ ref: 'HistogramResults' }),
)

export type HistogramResults = v.InferOutput<typeof HistogramResultsSchema>

export const LocationFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        address: v.pipe(
          v.string(),
          v.description('Optional. The address name, such as "Mountain View" or "Bay Area".'),
        ),
        distanceInMiles: v.pipe(
          v.number(),
          v.description(
            'Optional. The distance_in_miles is applied when the location being searched for is identified as a city or smaller. When the location being searched for is a state or larger, this field is ignored.',
          ),
        ),
        latLng: v.pipe(
          LatLngSchema,
          v.description(
            "Optional. The latitude and longitude of the geographic center from which to search. This field's ignored if `address` is provided.",
          ),
        ),
        regionCode: v.pipe(
          v.string(),
          v.description(
            'Optional. CLDR region code of the country/region. This field may be used in two ways: 1) If telecommute preference is not set, this field is used address ambiguity of the user-input address. For example, "Liverpool" may refer to "Liverpool, NY, US" or "Liverpool, UK". This region code biases the address resolution toward a specific country or territory. If this field is not set, address resolution is biased toward the United States by default. 2) If telecommute preference is set to TELECOMMUTE_ALLOWED, the telecommute location filter will be limited to the region specified in this field. If this field is not set, the telecommute job locations will not be limited. See https://unicode-org.github.io/cldr-staging/charts/latest/supplemental/territory_information.html for details. Example: "CH" for Switzerland.',
          ),
        ),
        telecommutePreference: v.pipe(
          v.picklist([
            'TELECOMMUTE_PREFERENCE_UNSPECIFIED',
            'TELECOMMUTE_EXCLUDED',
            'TELECOMMUTE_ALLOWED',
            'TELECOMMUTE_JOBS_EXCLUDED',
          ]),
          v.description(
            'Optional. Allows the client to return jobs without a set location, specifically, telecommuting jobs (telecommuting is considered by the service as a special location). Job.posting_region indicates if a job permits telecommuting. If this field is set to TelecommutePreference.TELECOMMUTE_ALLOWED, telecommuting jobs are searched, and address and lat_lng are ignored. If not set or set to TelecommutePreference.TELECOMMUTE_EXCLUDED, the telecommute status of the jobs is ignored. Jobs that have PostingRegion.TELECOMMUTE and have additional Job.addresses may still be matched based on other location filters using address or latlng. This filter can be used by itself to search exclusively for telecommuting jobs, or it can be combined with another location filter to search for a combination of job locations, such as "Mountain View" or "telecommuting" jobs. However, when used in combination with other location filters, telecommuting jobs can be treated as less relevant than other jobs in the search response.',
          ),
        ),
      }),
    ),
    v.description('Input only. Geographic region of the search.'),
  ),
  v.metadata({ ref: 'LocationFilter' }),
)

export type LocationFilter = v.InferOutput<typeof LocationFilterSchema>

export const TimestampRangeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        endTime: v.pipe(v.string(), v.description('End of the period.')),
        startTime: v.pipe(v.string(), v.description('Begin of the period.')),
      }),
    ),
    v.description('Message representing a period of time between two timestamps.'),
  ),
  v.metadata({ ref: 'TimestampRange' }),
)

export type TimestampRange = v.InferOutput<typeof TimestampRangeSchema>

export const JobQuerySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        commuteFilter: v.pipe(
          CommuteFilterSchema,
          v.description(
            "Optional. Allows filtering jobs by commute time with different travel methods (for example, driving or public transit). Note: This only works with COMMUTE MODE. When specified, [JobQuery.location_filters] is ignored. Currently we don't support sorting by commute time.",
          ),
        ),
        companyDisplayNames: v.pipe(
          v.array(v.string()),
          v.description(
            "Optional. This filter specifies the company Company.display_name of the jobs to search against. The company name must match the value exactly. Alternatively, the value being searched for can be wrapped in different match operators. `SUBSTRING_MATCH([value])` The company name must contain a case insensitive substring match of the value. Using this function may increase latency. Sample Value: `SUBSTRING_MATCH(google)` `MULTI_WORD_TOKEN_MATCH([value])` The value will be treated as a multi word token and the company name must contain a case insensitive match of the value. Using this function may increase latency. Sample Value: `MULTI_WORD_TOKEN_MATCH(google)` If a value isn't specified, jobs within the search results are associated with any company. If multiple values are specified, jobs within the search results may be associated with any of the specified companies. At most 20 company display name filters are allowed.",
          ),
        ),
        companyNames: v.pipe(
          v.array(v.string()),
          v.description(
            'Optional. This filter specifies the company entities to search against. If a value isn\'t specified, jobs are searched for against all companies. If multiple values are specified, jobs are searched against the companies specified. The format is "projects/{project_id}/companies/{company_id}", for example, "projects/api-test-project/companies/foo". At most 20 company filters are allowed.',
          ),
        ),
        compensationFilter: v.pipe(
          CompensationFilterSchema,
          v.description(
            'Optional. This search filter is applied only to Job.compensation_info. For example, if the filter is specified as "Hourly job with per-hour compensation > $15", only jobs meeting these criteria are searched. If a filter isn\'t defined, all open jobs are searched.',
          ),
        ),
        customAttributeFilter: v.pipe(
          v.string(),
          v.description(
            'Optional. This filter specifies a structured syntax to match against the Job.custom_attributes marked as `filterable`. The syntax for this expression is a subset of SQL syntax. Supported operators are: `=`, `!=`, `<`, `<=`, `>`, and `>=` where the left of the operator is a custom field key and the right of the operator is a number or a quoted string. You must escape backslash (\\\\) and quote (\\") characters. Supported functions are `LOWER([field_name])` to perform a case insensitive match and `EMPTY([field_name])` to filter on the existence of a key. Boolean expressions (AND/OR/NOT) are supported up to 3 levels of nesting (for example, "((A AND B AND C) OR NOT D) AND E"), a maximum of 100 comparisons or functions are allowed in the expression. The expression must be < 10000 bytes in length. Sample Query: `(LOWER(driving_license)="class \\"a\\"" OR EMPTY(driving_license)) AND driving_years > 10`',
          ),
        ),
        disableSpellCheck: v.pipe(
          v.boolean(),
          v.description(
            'Optional. This flag controls the spell-check feature. If false, the service attempts to correct a misspelled query, for example, "enginee" is corrected to "engineer". Defaults to false: a spell check is performed.',
          ),
        ),
        employmentTypes: v.pipe(
          v.array(
            v.picklist([
              'EMPLOYMENT_TYPE_UNSPECIFIED',
              'FULL_TIME',
              'PART_TIME',
              'CONTRACTOR',
              'CONTRACT_TO_HIRE',
              'TEMPORARY',
              'INTERN',
              'VOLUNTEER',
              'PER_DIEM',
              'FLY_IN_FLY_OUT',
              'OTHER_EMPLOYMENT_TYPE',
            ]),
          ),
          v.description(
            'Optional. The employment type filter specifies the employment type of jobs to search against, such as EmploymentType.FULL_TIME. If a value is not specified, jobs in the search results includes any employment type. If multiple values are specified, jobs in the search results include any of the specified employment types.',
          ),
        ),
        excludedJobs: v.pipe(
          v.array(v.string()),
          v.description(
            'Optional. This filter specifies a list of job names to be excluded during search. At most 400 excluded job names are allowed.',
          ),
        ),
        jobCategories: v.pipe(
          v.array(
            v.picklist([
              'JOB_CATEGORY_UNSPECIFIED',
              'ACCOUNTING_AND_FINANCE',
              'ADMINISTRATIVE_AND_OFFICE',
              'ADVERTISING_AND_MARKETING',
              'ANIMAL_CARE',
              'ART_FASHION_AND_DESIGN',
              'BUSINESS_OPERATIONS',
              'CLEANING_AND_FACILITIES',
              'COMPUTER_AND_IT',
              'CONSTRUCTION',
              'CUSTOMER_SERVICE',
              'EDUCATION',
              'ENTERTAINMENT_AND_TRAVEL',
              'FARMING_AND_OUTDOORS',
              'HEALTHCARE',
              'HUMAN_RESOURCES',
              'INSTALLATION_MAINTENANCE_AND_REPAIR',
              'LEGAL',
              'MANAGEMENT',
              'MANUFACTURING_AND_WAREHOUSE',
              'MEDIA_COMMUNICATIONS_AND_WRITING',
              'OIL_GAS_AND_MINING',
              'PERSONAL_CARE_AND_SERVICES',
              'PROTECTIVE_SERVICES',
              'REAL_ESTATE',
              'RESTAURANT_AND_HOSPITALITY',
              'SALES_AND_RETAIL',
              'SCIENCE_AND_ENGINEERING',
              'SOCIAL_SERVICES_AND_NON_PROFIT',
              'SPORTS_FITNESS_AND_RECREATION',
              'TRANSPORTATION_AND_LOGISTICS',
            ]),
          ),
          v.description(
            'Optional. The category filter specifies the categories of jobs to search against. See Category for more information. If a value is not specified, jobs from any category are searched against. If multiple values are specified, jobs from any of the specified categories are searched against.',
          ),
        ),
        languageCodes: v.pipe(
          v.array(v.string()),
          v.description(
            'Optional. This filter specifies the locale of jobs to search against, for example, "en-US". If a value isn\'t specified, the search results can contain jobs in any locale. Language codes should be in BCP-47 format, such as "en-US" or "sr-Latn". For more information, see [Tags for Identifying Languages](https://tools.ietf.org/html/bcp47). At most 10 language code filters are allowed.',
          ),
        ),
        locationFilters: v.pipe(
          v.array(LocationFilterSchema),
          v.description(
            "Optional. The location filter specifies geo-regions containing the jobs to search against. See LocationFilter for more information. If a location value isn't specified, jobs fitting the other search criteria are retrieved regardless of where they're located. If multiple values are specified, jobs are retrieved from any of the specified locations. If different values are specified for the LocationFilter.distance_in_miles parameter, the maximum provided distance is used for all locations. At most 5 location filters are allowed.",
          ),
        ),
        publishTimeRange: v.pipe(
          TimestampRangeSchema,
          v.description(
            'Optional. Jobs published within a range specified by this filter are searched against.',
          ),
        ),
        query: v.pipe(
          v.string(),
          v.description(
            'Optional. The query string that matches against the job title, description, and location fields. The maximum number of allowed characters is 255.',
          ),
        ),
        queryLanguageCode: v.pipe(
          v.string(),
          v.description(
            'The language code of query. For example, "en-US". This field helps to better interpret the query. If a value isn\'t specified, the query language code is automatically detected, which may not be accurate. Language code should be in BCP-47 format, such as "en-US" or "sr-Latn". For more information, see [Tags for Identifying Languages](https://tools.ietf.org/html/bcp47).',
          ),
        ),
      }),
    ),
    v.description('Input only. The query required to perform a search query.'),
  ),
  v.metadata({ ref: 'JobQuery' }),
)

export type JobQuery = v.InferOutput<typeof JobQuerySchema>

export const ListCompaniesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        companies: v.pipe(
          v.array(CompanySchema),
          v.description('Companies for the current client.'),
        ),
        metadata: v.pipe(
          ResponseMetadataSchema,
          v.description(
            'Additional information for the API invocation, such as the request tracking id.',
          ),
        ),
        nextPageToken: v.pipe(
          v.string(),
          v.description('A token to retrieve the next page of results.'),
        ),
      }),
    ),
    v.description('Output only. The List companies response object.'),
  ),
  v.metadata({ ref: 'ListCompaniesResponse' }),
)

export type ListCompaniesResponse = v.InferOutput<typeof ListCompaniesResponseSchema>

export const ListJobsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        jobs: v.pipe(
          v.array(JobSchema),
          v.description(
            'The Jobs for a given company. The maximum number of items returned is based on the limit field provided in the request.',
          ),
        ),
        metadata: v.pipe(
          ResponseMetadataSchema,
          v.description(
            'Additional information for the API invocation, such as the request tracking id.',
          ),
        ),
        nextPageToken: v.pipe(
          v.string(),
          v.description('A token to retrieve the next page of results.'),
        ),
      }),
    ),
    v.description('Output only. List jobs response.'),
  ),
  v.metadata({ ref: 'ListJobsResponse' }),
)

export type ListJobsResponse = v.InferOutput<typeof ListJobsResponseSchema>

export const MatchingJobSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        commuteInfo: v.pipe(
          CommuteInfoSchema,
          v.description('Commute information which is generated based on specified CommuteFilter.'),
        ),
        job: v.pipe(
          JobSchema,
          v.description('Job resource that matches the specified SearchJobsRequest.'),
        ),
        jobSummary: v.pipe(
          v.string(),
          v.description(
            "A summary of the job with core information that's displayed on the search results listing page.",
          ),
        ),
        jobTitleSnippet: v.pipe(
          v.string(),
          v.description(
            "Contains snippets of text from the Job.job_title field most closely matching a search query's keywords, if available. The matching query keywords are enclosed in HTML bold tags.",
          ),
        ),
        searchTextSnippet: v.pipe(
          v.string(),
          v.description(
            "Contains snippets of text from the Job.description and similar fields that most closely match a search query's keywords, if available. All HTML tags in the original fields are stripped when returned in this field, and matching query keywords are enclosed in HTML bold tags.",
          ),
        ),
      }),
    ),
    v.description('Output only. Job entry with metadata inside SearchJobsResponse.'),
  ),
  v.metadata({ ref: 'MatchingJob' }),
)

export type MatchingJob = v.InferOutput<typeof MatchingJobSchema>

export const NamespacedDebugInputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        absolutelyForcedExpNames: v.pipe(
          v.array(v.string()),
          v.description(
            'Set of experiment names to be absolutely forced. These experiments will be forced without evaluating the conditions.',
          ),
        ),
        absolutelyForcedExpTags: v.pipe(
          v.array(v.string()),
          v.description(
            'Set of experiment tags to be absolutely forced. The experiments with these tags will be forced without evaluating the conditions.',
          ),
        ),
        absolutelyForcedExps: v.pipe(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
          v.description(
            'Set of experiment ids to be absolutely forced. These ids will be forced without evaluating the conditions.',
          ),
        ),
        conditionallyForcedExpNames: v.pipe(
          v.array(v.string()),
          v.description(
            "Set of experiment names to be conditionally forced. These experiments will be forced only if their conditions and their parent domain's conditions are true.",
          ),
        ),
        conditionallyForcedExpTags: v.pipe(
          v.array(v.string()),
          v.description(
            "Set of experiment tags to be conditionally forced. The experiments with these tags will be forced only if their conditions and their parent domain's conditions are true.",
          ),
        ),
        conditionallyForcedExps: v.pipe(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
          v.description(
            "Set of experiment ids to be conditionally forced. These ids will be forced only if their conditions and their parent domain's conditions are true.",
          ),
        ),
        disableAutomaticEnrollmentSelection: v.pipe(
          v.boolean(),
          v.description(
            "If true, disable automatic enrollment selection (at all diversion points). Automatic enrollment selection means experiment selection process based on the experiment's automatic enrollment condition. This does not disable selection of forced experiments. Setting this field to false does not change anything in the experiment selection process.",
          ),
        ),
        disableExpNames: v.pipe(
          v.array(v.string()),
          v.description(
            'Set of experiment names to be disabled. If an experiment is disabled, it is never selected nor forced. If an aggregate experiment is disabled, its partitions are disabled together. If an experiment with an enrollment is disabled, the enrollment is disabled together. If a name corresponds to a domain, the domain itself and all descendant experiments and domains are disabled together.',
          ),
        ),
        disableExpTags: v.pipe(
          v.array(v.string()),
          v.description(
            'Set of experiment tags to be disabled. All experiments that are tagged with one or more of these tags are disabled. If an experiment is disabled, it is never selected nor forced. If an aggregate experiment is disabled, its partitions are disabled together. If an experiment with an enrollment is disabled, the enrollment is disabled together.',
          ),
        ),
        disableExps: v.pipe(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
          v.description(
            'Set of experiment ids to be disabled. If an experiment is disabled, it is never selected nor forced. If an aggregate experiment is disabled, its partitions are disabled together. If an experiment with an enrollment is disabled, the enrollment is disabled together. If an ID corresponds to a domain, the domain itself and all descendant experiments and domains are disabled together.',
          ),
        ),
        disableManualEnrollmentSelection: v.pipe(
          v.boolean(),
          v.description(
            "If true, disable manual enrollment selection (at all diversion points). Manual enrollment selection means experiment selection process based on the request's manual enrollment states (a.k.a. opt-in experiments). This does not disable selection of forced experiments. Setting this field to false does not change anything in the experiment selection process.",
          ),
        ),
        disableOrganicSelection: v.pipe(
          v.boolean(),
          v.description(
            'If true, disable organic experiment selection (at all diversion points). Organic selection means experiment selection process based on traffic allocation and diversion condition evaluation. This does not disable selection of forced experiments. This is useful in cases when it is not known whether experiment selection behavior is responsible for a error or breakage. Disabling organic selection may help to isolate the cause of a given problem. Setting this field to false does not change anything in the experiment selection process.',
          ),
        ),
        forcedFlags: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'Flags to force in a particular experiment state. Map from flag name to flag value.',
          ),
        ),
        forcedRollouts: v.pipe(
          v.record(v.string(), v.boolean()),
          v.description(
            'Rollouts to force in a particular experiment state. Map from rollout name to rollout value.',
          ),
        ),
        testingMode: v.pipe(
          v.picklist(['TESTING_MODE_UNSPECIFIED', 'TESTING_MODE_ALL_OFF', 'TESTING_MODE_ALL_ON']),
          v.description(
            'Sets different testing modes. See the documentation in the TestingMode message for more information.',
          ),
        ),
      }),
    ),
    v.description('Next ID: 16'),
  ),
  v.metadata({ ref: 'NamespacedDebugInput' }),
)

export type NamespacedDebugInput = v.InferOutput<typeof NamespacedDebugInputSchema>

export const MendelDebugInputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        namespacedDebugInput: v.pipe(
          v.record(v.string(), NamespacedDebugInputSchema),
          v.description(
            'When a request spans multiple servers, a MendelDebugInput may travel with the request and take effect in all the servers. This field is a map of namespaces to NamespacedMendelDebugInput protos. In a single server, up to two NamespacedMendelDebugInput protos are applied: 1. NamespacedMendelDebugInput with the global namespace (key == ""). 2. NamespacedMendelDebugInput with the server\'s namespace. When both NamespacedMendelDebugInput protos are present, they are merged. See go/mendel-debug-forcing for more details.',
          ),
        ),
      }),
    ),
    v.description(
      'Message representing input to a Mendel server for debug forcing. See go/mendel-debug-forcing for more details. Next ID: 2',
    ),
  ),
  v.metadata({ ref: 'MendelDebugInput' }),
)

export type MendelDebugInput = v.InferOutput<typeof MendelDebugInputSchema>

export const StatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The status code, which should be an enum value of google.rpc.Code.'),
        ),
        details: v.pipe(
          v.array(
            v.record(
              v.string(),
              v.pipe(
                v.any(),
                v.description('Properties of the object. Contains field @type with type URL.'),
              ),
            ),
          ),
          v.description(
            'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
          ),
        ),
        message: v.pipe(
          v.string(),
          v.description(
            'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
          ),
        ),
      }),
    ),
    v.description(
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
    ),
  ),
  v.metadata({ ref: 'Status' }),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const OperationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        done: v.pipe(
          v.boolean(),
          v.description(
            'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
          ),
        ),
        error: v.pipe(
          StatusSchema,
          v.description('The error result of the operation in case of failure or cancellation.'),
        ),
        metadata: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
          v.description(
            'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
          ),
        ),
        response: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
          v.description(
            'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
          ),
        ),
      }),
    ),
    v.description(
      'This resource represents a long-running operation that is the result of a network API call.',
    ),
  ),
  v.metadata({ ref: 'Operation' }),
)

export type Operation = v.InferOutput<typeof OperationSchema>

export const RequestMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deviceInfo: v.pipe(
          DeviceInfoSchema,
          v.description(
            'Optional. The type of device used by the job seeker at the time of the call to the service.',
          ),
        ),
        domain: v.pipe(
          v.string(),
          v.description(
            'Required. The client-defined scope or source of the service call, which typically is the domain on which the service has been implemented and is currently being run. For example, if the service is being run by client *Foo, Inc.*, on job board www.foo.com and career site www.bar.com, then this field is set to "foo.com" for use on the job board, and "bar.com" for use on the career site. If this field isn\'t available for some reason, send "UNKNOWN". Any improvements to the model for a particular tenant site rely on this field being set correctly to a domain. The maximum number of allowed characters is 255.',
          ),
        ),
        sessionId: v.pipe(
          v.string(),
          v.description(
            'Required. A unique session identification string. A session is defined as the duration of an end user\'s interaction with the service over a certain period. Obfuscate this field for privacy concerns before providing it to the service. If this field is not available for some reason, send "UNKNOWN". Note that any improvements to the model for a particular tenant site, rely on this field being set correctly to some unique session_id. The maximum number of allowed characters is 255.',
          ),
        ),
        userId: v.pipe(
          v.string(),
          v.description(
            'Required. A unique user identification string, as determined by the client. To have the strongest positive impact on search quality make sure the client-level is unique. Obfuscate this field for privacy concerns before providing it to the service. If this field is not available for some reason, send "UNKNOWN". Note that any improvements to the model for a particular tenant site, rely on this field being set correctly to a unique user_id. The maximum number of allowed characters is 255.',
          ),
        ),
      }),
    ),
    v.description(
      'Input only. Meta information related to the job searcher or entity conducting the job search. This information is used to improve the performance of the service.',
    ),
  ),
  v.metadata({ ref: 'RequestMetadata' }),
)

export type RequestMetadata = v.InferOutput<typeof RequestMetadataSchema>

export const SearchJobsRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        customRankingInfo: v.pipe(
          CustomRankingInfoSchema,
          v.description(
            'Optional. Controls over how job documents get ranked on top of existing relevance score (determined by API algorithm).',
          ),
        ),
        disableKeywordMatch: v.pipe(
          v.boolean(),
          v.description(
            'Optional. Controls whether to disable exact keyword match on Job.job_title, Job.description, Job.company_display_name, Job.locations, Job.qualifications. When disable keyword match is turned off, a keyword match returns jobs that do not match given category filters when there are matching keywords. For example, the query "program manager," a result is returned even if the job posting has the title "software developer," which does not fall into "program manager" ontology, but does have "program manager" appearing in its description. For queries like "cloud" that does not contain title or location specific ontology, jobs with "cloud" keyword matches are returned regardless of this flag\'s value. Please use Company.keyword_searchable_custom_fields or Company.keyword_searchable_custom_attributes if company specific globally matched custom field/attribute string values is needed. Enabling keyword match improves recall of subsequent search requests. Defaults to false.',
          ),
        ),
        diversificationLevel: v.pipe(
          v.picklist(['DIVERSIFICATION_LEVEL_UNSPECIFIED', 'DISABLED', 'SIMPLE']),
          v.description(
            'Optional. Controls whether highly similar jobs are returned next to each other in the search results. Jobs are identified as highly similar based on their titles, job categories, and locations. Highly similar results are clustered so that only one representative job of the cluster is displayed to the job seeker higher up in the results, with the other jobs being displayed lower down in the results. Defaults to DiversificationLevel.SIMPLE if no value is specified.',
          ),
        ),
        enableBroadening: v.pipe(
          v.boolean(),
          v.description(
            'Optional. Controls whether to broaden the search when it produces sparse results. Broadened queries append results to the end of the matching results list. Defaults to false.',
          ),
        ),
        histogramFacets: v.pipe(
          HistogramFacetsSchema,
          v.description('Optional. Histogram requests for jobs matching JobQuery.'),
        ),
        histogramQueries: v.pipe(
          v.array(HistogramQuerySchema),
          v.description(
            'Optional. Expression based histogram requests for jobs matching JobQuery.',
          ),
        ),
        jobQuery: v.pipe(
          JobQuerySchema,
          v.description(
            'Optional. Query used to search against jobs, such as keyword, location filters, etc.',
          ),
        ),
        jobView: v.pipe(
          v.picklist([
            'JOB_VIEW_UNSPECIFIED',
            'JOB_VIEW_ID_ONLY',
            'JOB_VIEW_MINIMAL',
            'JOB_VIEW_SMALL',
            'JOB_VIEW_FULL',
          ]),
          v.description(
            'Optional. The desired job attributes returned for jobs in the search response. Defaults to JobView.SMALL if no value is specified.',
          ),
        ),
        offset: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Optional. An integer that specifies the current offset (that is, starting result location, amongst the jobs deemed by the API as relevant) in search results. This field is only considered if page_token is unset. The maximum allowed value is 5000. Otherwise an error is thrown. For example, 0 means to return results starting from the first matching job, and 10 means to return from the 11th job. This can be used for pagination, (for example, pageSize = 10 and offset = 10 means to return from the second page).',
          ),
        ),
        orderBy: v.pipe(
          v.string(),
          v.description(
            'Optional. The criteria determining how search results are sorted. Default is "relevance desc". Supported options are: * `"relevance desc"`: By relevance descending, as determined by the API algorithms. Relevance thresholding of query results is only available with this ordering. * `"posting_publish_time desc"`: By Job.posting_publish_time descending. * `"posting_update_time desc"`: By Job.posting_update_time descending. * `"title"`: By Job.title ascending. * `"title desc"`: By Job.title descending. * `"annualized_base_compensation"`: By job\'s CompensationInfo.annualized_base_compensation_range ascending. Jobs whose annualized base compensation is unspecified are put at the end of search results. * `"annualized_base_compensation desc"`: By job\'s CompensationInfo.annualized_base_compensation_range descending. Jobs whose annualized base compensation is unspecified are put at the end of search results. * `"annualized_total_compensation"`: By job\'s CompensationInfo.annualized_total_compensation_range ascending. Jobs whose annualized base compensation is unspecified are put at the end of search results. * `"annualized_total_compensation desc"`: By job\'s CompensationInfo.annualized_total_compensation_range descending. Jobs whose annualized base compensation is unspecified are put at the end of search results. * `"custom_ranking desc"`: By the relevance score adjusted to the SearchJobsRequest.custom_ranking_info.ranking_expression with weight factor assigned by SearchJobsRequest.custom_ranking_info.importance_level in descending order. * Location sorting: Use the special syntax to order jobs by distance: "`distance_from(\'Hawaii\')`": Order by distance from Hawaii. "`distance_from(19.89, 155.5)`": Order by distance from a coordinate. "`distance_from(\'Hawaii\'), distance_from(\'Puerto Rico\')`": Order by multiple locations. See details below. "`distance_from(\'Hawaii\'), distance_from(19.89, 155.5)`": Order by multiple locations. See details below. The string can have a maximum of 256 characters. When multiple distance centers are provided, a job that is close to any of the distance centers would have a high rank. When a job has multiple locations, the job location closest to one of the distance centers will be used. Jobs that don\'t have locations will be ranked at the bottom. Distance is calculated with a precision of 11.3 meters (37.4 feet). Diversification strategy is still applied unless explicitly disabled in diversification_level.',
          ),
        ),
        pageSize: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Optional. A limit on the number of jobs returned in the search results. Increasing this value above the default value of 10 can increase search response time. The value can be between 1 and 100.',
          ),
        ),
        pageToken: v.pipe(
          v.string(),
          v.description(
            'Optional. The token specifying the current offset within search results. See SearchJobsResponse.next_page_token for an explanation of how to obtain the next set of query results.',
          ),
        ),
        requestMetadata: v.pipe(
          RequestMetadataSchema,
          v.description(
            'Required. The meta information collected about the job searcher, used to improve the search quality of the service. The identifiers (such as `user_id`) are provided by users, and must be unique and consistent.',
          ),
        ),
        requirePreciseResultSize: v.pipe(v.boolean(), v.description('This field is deprecated.')),
        searchMode: v.pipe(
          v.picklist(['SEARCH_MODE_UNSPECIFIED', 'JOB_SEARCH', 'FEATURED_JOB_SEARCH']),
          v.description('Optional. Mode of a search. Defaults to SearchMode.JOB_SEARCH.'),
        ),
      }),
    ),
    v.description('Input only. The Request body of the `SearchJobs` call.'),
  ),
  v.metadata({ ref: 'SearchJobsRequest' }),
)

export type SearchJobsRequest = v.InferOutput<typeof SearchJobsRequestSchema>

export const SpellingCorrectionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        corrected: v.pipe(
          v.boolean(),
          v.description('Indicates if the query was corrected by the spell checker.'),
        ),
        correctedText: v.pipe(
          v.string(),
          v.description('Correction output consisting of the corrected keyword string.'),
        ),
      }),
    ),
    v.description('Output only. Spell check result.'),
  ),
  v.metadata({ ref: 'SpellingCorrection' }),
)

export type SpellingCorrection = v.InferOutput<typeof SpellingCorrectionSchema>

export const SearchJobsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        broadenedQueryJobsCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            "If query broadening is enabled, we may append additional results from the broadened query. This number indicates how many of the jobs returned in the jobs field are from the broadened query. These results are always at the end of the jobs list. In particular, a value of 0, or if the field isn't set, all the jobs in the jobs list are from the original (without broadening) query. If this field is non-zero, subsequent requests with offset after this result set should contain all broadened results.",
          ),
        ),
        estimatedTotalSize: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'An estimation of the number of jobs that match the specified query. This number is not guaranteed to be accurate. For accurate results, see SearchJobsResponse.total_size.',
          ),
        ),
        histogramQueryResults: v.pipe(
          v.array(HistogramQueryResultSchema),
          v.description(
            'The histogram results that match with specified SearchJobsRequest.histogram_queries.',
          ),
        ),
        histogramResults: v.pipe(
          HistogramResultsSchema,
          v.description(
            'The histogram results that match specified SearchJobsRequest.histogram_facets.',
          ),
        ),
        locationFilters: v.pipe(
          v.array(LocationSchema),
          v.description(
            'The location filters that the service applied to the specified query. If any filters are lat-lng based, the JobLocation.location_type is JobLocation.LocationType#LOCATION_TYPE_UNSPECIFIED.',
          ),
        ),
        matchingJobs: v.pipe(
          v.array(MatchingJobSchema),
          v.description('The Job entities that match the specified SearchJobsRequest.'),
        ),
        metadata: v.pipe(
          ResponseMetadataSchema,
          v.description(
            'Additional information for the API invocation, such as the request tracking id.',
          ),
        ),
        nextPageToken: v.pipe(
          v.string(),
          v.description(
            'The token that specifies the starting position of the next page of results. This field is empty if there are no more results.',
          ),
        ),
        spellCorrection: v.pipe(
          SpellingCorrectionSchema,
          v.description('The spell checking result, and correction.'),
        ),
        totalSize: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The precise result count with limit 100,000.'),
        ),
      }),
    ),
    v.description('Output only. Response for SearchJob method.'),
  ),
  v.metadata({ ref: 'SearchJobsResponse' }),
)

export type SearchJobsResponse = v.InferOutput<typeof SearchJobsResponseSchema>

export const UpdateCompanyRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        company: v.pipe(
          CompanySchema,
          v.description(
            'Required. The company resource to replace the current resource in the system.',
          ),
        ),
        updateMask: v.pipe(
          v.string(),
          v.description(
            'Optional but strongly recommended for the best service experience. If update_mask is provided, only the specified fields in company are updated. Otherwise all the fields are updated. A field mask to specify the company fields to be updated. Only top level fields of Company are supported.',
          ),
        ),
      }),
    ),
    v.description('Input only. Request for updating a specified company.'),
  ),
  v.metadata({ ref: 'UpdateCompanyRequest' }),
)

export type UpdateCompanyRequest = v.InferOutput<typeof UpdateCompanyRequestSchema>

export const UpdateJobRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        job: v.pipe(JobSchema, v.description('Required. The Job to be updated.')),
        updateMask: v.pipe(
          v.string(),
          v.description(
            'Optional but strongly recommended to be provided for the best service experience. If update_mask is provided, only the specified fields in job are updated. Otherwise all the fields are updated. A field mask to restrict the fields that are updated. Only top level fields of Job are supported.',
          ),
        ),
      }),
    ),
    v.description('Input only. Update job request.'),
  ),
  v.metadata({ ref: 'UpdateJobRequest' }),
)

export type UpdateJobRequest = v.InferOutput<typeof UpdateJobRequestSchema>

export const XgafvParamsSchema = resolver(v.picklist(['1', '2']))
export const AccessTokenParamsSchema = resolver(v.string())
export const AltParamsSchema = resolver(v.picklist(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(v.string())
export const FieldsParamsSchema = resolver(v.string())
export const KeyParamsSchema = resolver(v.string())
export const OauthTokenParamsSchema = resolver(v.string())
export const PrettyPrintParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const QuotaUserParamsSchema = resolver(v.string())
export const UploadTypeParamsSchema = resolver(v.string())
export const UploadProtocolParamsSchema = resolver(v.string())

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
