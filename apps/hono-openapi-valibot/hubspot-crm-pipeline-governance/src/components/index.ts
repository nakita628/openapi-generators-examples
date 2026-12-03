import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ErrorDetailSchema = v.pipe(
  v.pipe(
    v.object({
      code: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The status code associated with the error detail. This is a string property.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      context: v.optional(
        v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
              v.metadata({ examples: [null] }),
            ),
          ),
          v.description(
            'Context about the error condition, represented as an object with additional properties. Each property is an array of strings providing further details.',
          ),
          v.metadata({ examples: ['{missingScopes=[scope1, scope2]}'] }),
        ),
      ),
      in: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The name of the field or parameter in which the error was found. This is a string property.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A human readable message describing the error along with remediation steps where appropriate. It is a required string property.',
        ),
        v.metadata({ examples: [null] }),
      ),
      subCategory: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A specific category that contains more specific detail about the error. This is a string property.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ErrorDetail' }),
)

export type ErrorDetail = v.InferOutput<typeof ErrorDetailSchema>

export const ErrorSchema = v.pipe(
  v.pipe(
    v.object({
      category: v.pipe(
        v.string(),
        v.description('A string representing the general category of the error.'),
        v.metadata({ examples: [null] }),
      ),
      context: v.optional(
        v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
              v.metadata({ examples: [null] }),
            ),
          ),
          v.description(
            'An object containing additional context about the error condition, with properties as arrays of strings.',
          ),
          v.metadata({
            examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
          }),
        ),
      ),
      correlationId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'A string that uniquely identifies the request for tracking and debugging purposes.',
        ),
        v.metadata({ examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'] }),
      ),
      errors: v.optional(
        v.pipe(
          v.array(ErrorDetailSchema),
          v.description(
            'An array of ErrorDetail objects that provide detailed information about each error encountered.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      links: v.optional(
        v.pipe(
          v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description(
            'An object containing related links, where each key is a string and the value is a string representing a URL.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description('A string containing a human-readable message describing the error.'),
        v.metadata({ examples: ['An error occurred'] }),
      ),
      subCategory: v.optional(
        v.pipe(
          v.string(),
          v.description('A string providing more specific details about the error category.'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
    ),
    v.metadata({
      examples: [
        {
          message: 'Invalid input (details will vary based on the error)',
          correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
          category: 'VALIDATION_ERROR',
          links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
        },
      ],
    }),
  ),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const PublicAbsoluteComparativeTimestampRefineBySchema = v.pipe(
  v.pipe(
    v.object({
      comparison: v.pipe(
        v.string(),
        v.description(
          'A string representing the type of comparison to be made with the timestamp.',
        ),
        v.metadata({ examples: [null] }),
      ),
      timestamp: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'An integer representing the specific point in time to be used for the comparison, formatted as a Unix timestamp in milliseconds.',
        ),
        v.metadata({ examples: [null] }),
      ),
      type: v.pipe(
        v.optional(v.literal('ABSOLUTE_COMPARATIVE'), 'ABSOLUTE_COMPARATIVE'),
        v.description(
          "A string indicating the type of refinement, which is 'ABSOLUTE_COMPARATIVE'.",
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      "The PublicAbsoluteComparativeTimestampRefineBy component is used to refine timestamp-based filters in HubSpot's ListAppService API. It specifies an absolute timestamp and a comparison type to filter data based on specific time criteria.",
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicAbsoluteComparativeTimestampRefineBy' }),
)

export type PublicAbsoluteComparativeTimestampRefineBy = v.InferOutput<
  typeof PublicAbsoluteComparativeTimestampRefineBySchema
>

export const PublicAbsoluteRangedTimestampRefineBySchema = v.pipe(
  v.pipe(
    v.object({
      lowerTimestamp: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'An integer representing the lower bound of the timestamp range, specified as a Unix timestamp in milliseconds.',
        ),
        v.metadata({ examples: [null] }),
      ),
      rangeType: v.pipe(
        v.string(),
        v.description('A string representing the type of range being defined.'),
        v.metadata({ examples: [null] }),
      ),
      type: v.pipe(
        v.optional(v.literal('ABSOLUTE_RANGED'), 'ABSOLUTE_RANGED'),
        v.description(
          "A string that specifies the type of refine by operation. The default value is 'ABSOLUTE_RANGED'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      upperTimestamp: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'An integer representing the upper bound of the timestamp range, specified as a Unix timestamp in milliseconds.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'The PublicAbsoluteRangedTimestampRefineBy component is used to define a filter based on an absolute time range. It specifies a fixed lower and upper timestamp to refine results in API requests, particularly for filtering data within a specific time period.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicAbsoluteRangedTimestampRefineBy' }),
)

export type PublicAbsoluteRangedTimestampRefineBy = v.InferOutput<
  typeof PublicAbsoluteRangedTimestampRefineBySchema
>

export const PublicAdsSearchFilterSchema = v.pipe(
  v.pipe(
    v.object({
      adNetwork: v.pipe(
        v.string(),
        v.description('A string identifying the ad network where the search is performed.'),
        v.metadata({ examples: [null] }),
      ),
      entityType: v.pipe(
        v.string(),
        v.description('A string representing the type of entity being filtered.'),
        v.metadata({ examples: [null] }),
      ),
      filterType: v.pipe(
        v.optional(v.literal('ADS_SEARCH'), 'ADS_SEARCH'),
        v.description(
          "A string indicating the type of filter being applied. Default value is 'ADS_SEARCH'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.string(),
        v.description('A string that specifies the operation or condition applied to the filter.'),
        v.metadata({ examples: [null] }),
      ),
      searchTermType: v.pipe(
        v.string(),
        v.description('A string specifying the type of search term used in the filter.'),
        v.metadata({ examples: [null] }),
      ),
      searchTerms: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An array of strings containing the terms used to search within the ad network.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'The PublicAdsSearchFilter component is used to define filters for searching advertisements within the HubSpot API. It specifies the criteria for filtering ads based on various parameters such as filter type, entity type, search term type, and more.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicAdsSearchFilter' }),
)

export type PublicAdsSearchFilter = v.InferOutput<typeof PublicAdsSearchFilterSchema>

export const PublicNumOccurrencesRefineBySchema = v.pipe(
  v.pipe(
    v.object({
      maxOccurrences: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer specifying the maximum number of occurrences allowed.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      minOccurrences: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer specifying the minimum number of occurrences required.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      type: v.pipe(
        v.optional(v.literal('NUM_OCCURRENCES'), 'NUM_OCCURRENCES'),
        v.description("A string indicating the type of refinement, which is 'NUM_OCCURRENCES'."),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'Represents a refinement criterion based on the number of occurrences, used in filtering operations within the ListAppService API. This component is typically used to specify the minimum and maximum number of times an event or condition should occur.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicNumOccurrencesRefineBy' }),
)

export type PublicNumOccurrencesRefineBy = v.InferOutput<typeof PublicNumOccurrencesRefineBySchema>

export const PublicSetOccurrencesRefineBySchema = v.pipe(
  v.pipe(
    v.object({
      setType: v.pipe(
        v.string(),
        v.description('A string that specifies the set type for the occurrences refinement.'),
        v.metadata({ examples: [null] }),
      ),
      type: v.pipe(
        v.optional(v.literal('SET_OCCURRENCES'), 'SET_OCCURRENCES'),
        v.description(
          "A string representing the type of refinement. The default value is 'SET_OCCURRENCES'.",
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'Represents a refinement criterion for filtering based on a set number of occurrences. This component is used within filter operations to specify how occurrences should be refined.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicSetOccurrencesRefineBy' }),
)

export type PublicSetOccurrencesRefineBy = v.InferOutput<typeof PublicSetOccurrencesRefineBySchema>

export const PublicTimeOffsetSchema = v.pipe(
  v.pipe(
    v.object({
      amount: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('An integer specifying the amount of time units for the offset.'),
        v.metadata({ examples: [null] }),
      ),
      offsetDirection: v.pipe(
        v.string(),
        v.description(
          "A string indicating the direction of the time offset. Valid values are 'BEFORE' and 'AFTER'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      timeUnit: v.pipe(
        v.string(),
        v.description(
          "A string representing the unit of time for the offset, such as 'DAYS', 'HOURS', 'MINUTES', etc.",
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'The PublicTimeOffset component represents a time offset used in various operations within the API. It is used to specify a direction, unit, and amount of time to offset, typically in contexts where relative time calculations are needed.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicTimeOffset' }),
)

export type PublicTimeOffset = v.InferOutput<typeof PublicTimeOffsetSchema>

export const PublicRelativeComparativeTimestampRefineBySchema = v.pipe(
  v.pipe(
    v.object({
      comparison: v.pipe(
        v.string(),
        v.description('A string representing the comparison operation to be performed.'),
        v.metadata({ examples: [null] }),
      ),
      timeOffset: PublicTimeOffsetSchema,
      type: v.pipe(
        v.optional(v.literal('RELATIVE_COMPARATIVE'), 'RELATIVE_COMPARATIVE'),
        v.description(
          "A string indicating the type of refinement, which is 'RELATIVE_COMPARATIVE'.",
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'Represents a refinement criterion for timestamp-based filters in a relative comparative manner. This component is used to specify conditions for filtering data based on relative time comparisons.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicRelativeComparativeTimestampRefineBy' }),
)

export type PublicRelativeComparativeTimestampRefineBy = v.InferOutput<
  typeof PublicRelativeComparativeTimestampRefineBySchema
>

export const PublicRelativeRangedTimestampRefineBySchema = v.pipe(
  v.pipe(
    v.object({
      lowerBoundOffset: PublicTimeOffsetSchema,
      rangeType: v.pipe(
        v.string(),
        v.description(
          'A string indicating the type of range being used for the timestamp refinement.',
        ),
        v.metadata({ examples: [null] }),
      ),
      type: v.pipe(
        v.optional(v.literal('RELATIVE_RANGED'), 'RELATIVE_RANGED'),
        v.description(
          "A string that specifies the type of the refine by operation, which is 'RELATIVE_RANGED'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      upperBoundOffset: PublicTimeOffsetSchema,
    }),
    v.description(
      'Represents a refinement filter for timestamp-based criteria within a relative range. It is used in scenarios where filtering by a time range relative to the current time is necessary.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicRelativeRangedTimestampRefineBy' }),
)

export type PublicRelativeRangedTimestampRefineBy = v.InferOutput<
  typeof PublicRelativeRangedTimestampRefineBySchema
>

export const PublicAllHistoryRefineBySchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        v.optional(v.literal('ALL_HISTORY'), 'ALL_HISTORY'),
        v.description(
          "A string representing the type of refinement. The default and only valid value is 'ALL_HISTORY'.",
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'The PublicAllHistoryRefineBy component is used to specify a refinement criterion that considers all historical data. It is typically used within filter operations to ensure that all past occurrences are taken into account.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicAllHistoryRefineBy' }),
)

export type PublicAllHistoryRefineBy = v.InferOutput<typeof PublicAllHistoryRefineBySchema>

export const PublicDatePointSchema = v.pipe(
  v.pipe(
    v.object({
      day: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('An integer representing the day component of the date.'),
        v.metadata({ examples: [null] }),
      ),
      hour: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the hour component of the time.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      millisecond: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the millisecond component of the time.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      minute: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the minute component of the time.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      month: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('An integer representing the month component of the date.'),
        v.metadata({ examples: [null] }),
      ),
      second: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the second component of the time.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      timeType: v.pipe(
        v.optional(v.literal('DATE'), 'DATE'),
        v.description('A string indicating the type of time representation.'),
        v.metadata({ examples: [null] }),
      ),
      timezoneSource: v.optional(
        v.pipe(
          v.string(),
          v.description('A string specifying the source of the timezone information.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      year: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('An integer representing the year component of the date.'),
        v.metadata({ examples: [null] }),
      ),
      zoneId: v.pipe(
        v.string(),
        v.description('A string representing the identifier for the timezone.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'The PublicDatePoint component represents a specific point in time, defined by various time-related properties. It is used within the API to specify or reference exact dates and times, potentially for operations that require precise time points.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicDatePoint' }),
)

export type PublicDatePoint = v.InferOutput<typeof PublicDatePointSchema>

export const PublicNowReferenceSchema = v.pipe(
  v.pipe(
    v.object({
      hour: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the hour of the current time.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      millisecond: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the millisecond of the current time.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      minute: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the minute of the current time.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      referenceType: v.pipe(
        v.optional(v.literal('NOW'), 'NOW'),
        v.description(
          "A string that indicates the type of reference, which is always 'NOW' for this component.",
        ),
        v.metadata({ examples: [null] }),
      ),
      second: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the second of the current time.'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'The PublicNowReference component represents a reference to the current time, used within the API to specify or manipulate time-related data. It is utilized in scenarios where the current time is needed as a reference point, such as in time-based operations or calculations.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicNowReference' }),
)

export type PublicNowReference = v.InferOutput<typeof PublicNowReferenceSchema>

export const PublicTodayReferenceSchema = v.pipe(
  v.pipe(
    v.object({
      hour: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the hour of the day.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      millisecond: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the millisecond within the second.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      minute: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the minute within the hour.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      referenceType: v.pipe(
        v.optional(v.literal('TODAY'), 'TODAY'),
        v.description("A string indicating the type of reference, which is 'TODAY' by default."),
        v.metadata({ examples: [null] }),
      ),
      second: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the second within the minute.'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      "Represents a reference to the current day, used in time-related operations within the API. This component is typically utilized when specifying or manipulating time points relative to today's date.",
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicTodayReference' }),
)

export type PublicTodayReference = v.InferOutput<typeof PublicTodayReferenceSchema>

export const PublicWeekReferenceSchema = v.pipe(
  v.pipe(
    v.object({
      dayOfWeek: v.pipe(
        v.picklist(['FRIDAY', 'MONDAY', 'SATURDAY', 'SUNDAY', 'THURSDAY', 'TUESDAY', 'WEDNESDAY']),
        v.description(
          "A string representing the day of the week. Valid values include 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      hour: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the hour of the day.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      millisecond: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the millisecond within the second.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      minute: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the minute within the hour.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      referenceType: v.pipe(
        v.optional(v.literal('WEEK'), 'WEEK'),
        v.description("A string indicating the type of reference, which is 'WEEK' by default."),
        v.metadata({ examples: [null] }),
      ),
      second: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the second within the minute.'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'Represents a reference to a specific week, including detailed time components. This component is used to specify a particular week and time within that week in various API operations.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicWeekReference' }),
)

export type PublicWeekReference = v.InferOutput<typeof PublicWeekReferenceSchema>

export const PublicFiscalQuarterReferenceSchema = v.pipe(
  v.pipe(
    v.object({
      day: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('An integer representing the day of the month within the fiscal quarter.'),
        v.metadata({ examples: [null] }),
      ),
      hour: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the hour of the day.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      millisecond: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the millisecond within the second.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      minute: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the minute within the hour.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      month: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('An integer representing the month of the fiscal quarter.'),
        v.metadata({ examples: [null] }),
      ),
      referenceType: v.pipe(
        v.optional(v.literal('FISCAL_QUARTER'), 'FISCAL_QUARTER'),
        v.description(
          "A string indicating the type of reference, which is 'FISCAL_QUARTER' by default.",
        ),
        v.metadata({ examples: [null] }),
      ),
      second: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the second within the minute.'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'Represents a reference to a specific fiscal quarter, including details such as the time and date components. This component is used to specify or interpret a point in time within a fiscal quarter context.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicFiscalQuarterReference' }),
)

export type PublicFiscalQuarterReference = v.InferOutput<typeof PublicFiscalQuarterReferenceSchema>

export const PublicFiscalYearReferenceSchema = v.pipe(
  v.pipe(
    v.object({
      day: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('An integer representing the day component of the date.'),
        v.metadata({ examples: [null] }),
      ),
      hour: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the hour component of the time.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      millisecond: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the millisecond component of the time.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      minute: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the minute component of the time.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      month: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('An integer representing the month component of the date.'),
        v.metadata({ examples: [null] }),
      ),
      referenceType: v.pipe(
        v.optional(v.literal('FISCAL_YEAR'), 'FISCAL_YEAR'),
        v.description(
          "A string that specifies the type of reference, defaulting to 'FISCAL_YEAR'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      second: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the second component of the time.'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'Represents a reference to a fiscal year in the context of the ListAppService API. It is used to specify a particular time point within a fiscal year, including details such as the month, day, and time components.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicFiscalYearReference' }),
)

export type PublicFiscalYearReference = v.InferOutput<typeof PublicFiscalYearReferenceSchema>

export const PublicYearReferenceSchema = v.pipe(
  v.pipe(
    v.object({
      day: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('An integer representing the day of the month.'),
        v.metadata({ examples: [null] }),
      ),
      hour: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the hour of the day.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      millisecond: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the millisecond within the second.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      minute: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the minute within the hour.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      month: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('An integer representing the month of the year.'),
        v.metadata({ examples: [null] }),
      ),
      referenceType: v.pipe(
        v.optional(v.literal('YEAR'), 'YEAR'),
        v.description("A string that indicates the type of reference, which is 'YEAR' by default."),
        v.metadata({ examples: [null] }),
      ),
      second: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the second within the minute.'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'The PublicYearReference component represents a reference to a specific year within the API. It is used to define a point in time with detailed granularity, including the year, month, day, and optional time components such as hour, minute, second, and millisecond.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicYearReference' }),
)

export type PublicYearReference = v.InferOutput<typeof PublicYearReferenceSchema>

export const PublicQuarterReferenceSchema = v.pipe(
  v.pipe(
    v.object({
      day: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('An integer representing the day within the month.'),
        v.metadata({ examples: [null] }),
      ),
      hour: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the hour of the day.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      millisecond: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the millisecond within the second.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      minute: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the minute within the hour.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      month: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('An integer representing the month within the quarter.'),
        v.metadata({ examples: [null] }),
      ),
      referenceType: v.pipe(
        v.optional(v.literal('QUARTER'), 'QUARTER'),
        v.description(
          "A string indicating the type of reference, which is 'QUARTER' for this component.",
        ),
        v.metadata({ examples: [null] }),
      ),
      second: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the second within the minute.'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'Represents a reference to a specific quarter, including details such as the day, month, and time components. This component is used in the API to specify or retrieve information related to a particular quarter.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicQuarterReference' }),
)

export type PublicQuarterReference = v.InferOutput<typeof PublicQuarterReferenceSchema>

export const PublicMonthReferenceSchema = v.pipe(
  v.pipe(
    v.object({
      day: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('An integer representing the day of the month.'),
        v.metadata({ examples: [null] }),
      ),
      hour: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the hour of the day.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      millisecond: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the millisecond within the second.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      minute: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the minute within the hour.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      referenceType: v.pipe(
        v.optional(v.literal('MONTH'), 'MONTH'),
        v.description("A string indicating the type of reference, which is 'MONTH' by default."),
        v.metadata({ examples: [null] }),
      ),
      second: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the second within the minute.'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'Represents a reference to a specific month, including detailed time components. This component is used within the API to specify or manipulate date and time information at the month level.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicMonthReference' }),
)

export type PublicMonthReference = v.InferOutput<typeof PublicMonthReferenceSchema>

export const PublicIndexOffsetSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        days: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the number of days for the offset.'),
          v.metadata({ examples: [null] }),
        ),
        hours: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the number of hours for the offset.'),
          v.metadata({ examples: [null] }),
        ),
        milliseconds: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the number of milliseconds for the offset.'),
          v.metadata({ examples: [null] }),
        ),
        minutes: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the number of minutes for the offset.'),
          v.metadata({ examples: [null] }),
        ),
        months: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the number of months for the offset.'),
          v.metadata({ examples: [null] }),
        ),
        quarters: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the number of quarters for the offset.'),
          v.metadata({ examples: [null] }),
        ),
        seconds: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the number of seconds for the offset.'),
          v.metadata({ examples: [null] }),
        ),
        weeks: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the number of weeks for the offset.'),
          v.metadata({ examples: [null] }),
        ),
        years: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the number of years for the offset.'),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    v.description(
      'The PublicIndexOffset component represents a set of time offsets used in various time-related operations within the API. It is utilized to specify adjustments in time units such as years, months, days, etc., and can be used in contexts where time manipulation is required.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicIndexOffset' }),
)

export type PublicIndexOffset = v.InferOutput<typeof PublicIndexOffsetSchema>

export const PublicIndexedTimePointSchema = v.pipe(
  v.pipe(
    v.object({
      indexReference: v.pipe(
        v.union([
          PublicNowReferenceSchema,
          PublicTodayReferenceSchema,
          PublicWeekReferenceSchema,
          PublicFiscalQuarterReferenceSchema,
          PublicFiscalYearReferenceSchema,
          PublicYearReferenceSchema,
          PublicQuarterReferenceSchema,
          PublicMonthReferenceSchema,
        ]),
        v.description(
          "A reference point for indexing the time, which can be one of several predefined time references such as 'NOW', 'TODAY', 'WEEK', etc.",
        ),
        v.metadata({ examples: [null] }),
      ),
      offset: v.optional(PublicIndexOffsetSchema),
      timeType: v.pipe(
        v.optional(v.literal('INDEXED'), 'INDEXED'),
        v.description("A string representing the type of time point, which is always 'INDEXED'."),
        v.metadata({ examples: [null] }),
      ),
      timezoneSource: v.optional(
        v.pipe(
          v.string(),
          v.description('A string indicating the source of the timezone information.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      zoneId: v.pipe(
        v.string(),
        v.description('A string representing the identifier for the timezone.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      "Represents a specific point in time indexed by a reference, used within the API to define time-related operations or filters. It is utilized in contexts where a time point needs to be specified relative to a known index, such as 'now' or 'today'.",
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicIndexedTimePoint' }),
)

export type PublicIndexedTimePoint = v.InferOutput<typeof PublicIndexedTimePointSchema>

export const PublicPropertyReferencedTimeSchema = v.pipe(
  v.pipe(
    v.object({
      property: v.pipe(
        v.string(),
        v.description(
          'A string that denotes the property used as the reference for the time operation.',
        ),
        v.metadata({ examples: [null] }),
      ),
      referenceType: v.pipe(
        v.string(),
        v.description('A string indicating the type of reference used for the property.'),
        v.metadata({ examples: [null] }),
      ),
      timeType: v.pipe(
        v.optional(v.literal('PROPERTY_REFERENCED'), 'PROPERTY_REFERENCED'),
        v.description(
          "A string indicating the type of time reference, which is 'PROPERTY_REFERENCED' by default.",
        ),
        v.metadata({ examples: [null] }),
      ),
      timezoneSource: v.optional(
        v.pipe(
          v.string(),
          v.description('A string representing the source of the timezone information.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      zoneId: v.pipe(
        v.string(),
        v.description('A string specifying the identifier for the timezone.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'The PublicPropertyReferencedTime component represents a specific point in time that is determined by a property value. It is used within the API to specify time-related operations or filters that are based on property values.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicPropertyReferencedTime' }),
)

export type PublicPropertyReferencedTime = v.InferOutput<typeof PublicPropertyReferencedTimeSchema>

export const PublicTimePointOperationSchema = v.pipe(
  v.pipe(
    v.object({
      endpointBehavior: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A string describing the behavior of the endpoint in the context of the time point operation.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      includeObjectsWithNoValueSet: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether to include objects with no value set in the operation.',
        ),
        v.metadata({ examples: [null] }),
      ),
      operationType: v.pipe(
        v.optional(v.literal('TIME_POINT'), 'TIME_POINT'),
        v.description("A string indicating the type of operation, defaulting to 'TIME_POINT'."),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.string(),
        v.description('A string representing the operator used in the time point operation.'),
        v.metadata({ examples: [null] }),
      ),
      propertyParser: v.optional(
        v.pipe(
          v.string(),
          v.description('A string specifying the parser used for the property in the operation.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      timePoint: v.pipe(
        v.union([
          PublicDatePointSchema,
          PublicIndexedTimePointSchema,
          PublicPropertyReferencedTimeSchema,
        ]),
        v.description(
          'Defines the specific time point for the operation. It can be one of several types, including PublicDatePoint, PublicIndexedTimePoint, or PublicPropertyReferencedTime.',
        ),
        v.metadata({ examples: [null] }),
      ),
      type: v.pipe(
        v.string(),
        v.description('A string representing the type of the time point operation.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'Represents a time point operation used in filtering or querying data based on specific time-related criteria. This component is typically used in scenarios where time-based operations are required, such as filtering records by a specific date or time point.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicTimePointOperation' }),
)

export type PublicTimePointOperation = v.InferOutput<typeof PublicTimePointOperationSchema>

export const PublicRangedTimeOperationSchema = v.pipe(
  v.pipe(
    v.object({
      includeObjectsWithNoValueSet: v.pipe(
        v.boolean(),
        v.description('A boolean indicating whether to include objects that have no value set.'),
        v.metadata({ examples: [null] }),
      ),
      lowerBoundEndpointBehavior: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A string that specifies the behavior of the lower bound endpoint in the time range.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      lowerBoundTimePoint: v.pipe(
        v.union([
          PublicDatePointSchema,
          PublicIndexedTimePointSchema,
          PublicPropertyReferencedTimeSchema,
        ]),
        v.description(
          'An object that defines the lower bound time point of the range. It can be a date point, indexed time point, or property-referenced time.',
        ),
        v.metadata({ examples: [null] }),
      ),
      operationType: v.pipe(
        v.string(),
        v.description('A string that specifies the type of operation being performed.'),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.string(),
        v.description('A string that defines the operator used in the time operation.'),
        v.metadata({ examples: [null] }),
      ),
      propertyParser: v.optional(
        v.pipe(
          v.string(),
          v.description('A string that indicates the property parser used in the operation.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      type: v.pipe(
        v.optional(v.literal('TIME_RANGED'), 'TIME_RANGED'),
        v.description(
          "A string that specifies the type of operation, with a default value of 'TIME_RANGED'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      upperBoundEndpointBehavior: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A string that specifies the behavior of the upper bound endpoint in the time range.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      upperBoundTimePoint: v.pipe(
        v.union([
          PublicDatePointSchema,
          PublicIndexedTimePointSchema,
          PublicPropertyReferencedTimeSchema,
        ]),
        v.description(
          'An object that defines the upper bound time point of the range. It can be a date point, indexed time point, or property-referenced time.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'Represents a time-based range operation used within the ListAppService API to filter or manipulate data based on time constraints. This component is utilized in scenarios where operations need to consider a range of time points, such as filtering records within a specific time frame.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicRangedTimeOperation' }),
)

export type PublicRangedTimeOperation = v.InferOutput<typeof PublicRangedTimeOperationSchema>

export const PublicAdsTimeFilterSchema = v.pipe(
  v.pipe(
    v.object({
      filterType: v.pipe(
        v.optional(v.literal('ADS_TIME'), 'ADS_TIME'),
        v.description(
          "A string that indicates the type of filter being applied. The default value is 'ADS_TIME'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      pruningRefineBy: v.pipe(
        v.union([
          PublicNumOccurrencesRefineBySchema,
          PublicSetOccurrencesRefineBySchema,
          PublicRelativeComparativeTimestampRefineBySchema,
          PublicRelativeRangedTimestampRefineBySchema,
          PublicAbsoluteComparativeTimestampRefineBySchema,
          PublicAbsoluteRangedTimestampRefineBySchema,
          PublicAllHistoryRefineBySchema,
          PublicTimePointOperationSchema,
          PublicRangedTimeOperationSchema,
        ]),
        v.description(
          'An object that defines the criteria for refining the filter based on time attributes. It can be one of several types, such as PublicNumOccurrencesRefineBy, PublicSetOccurrencesRefineBy, or various timestamp refine types.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'The PublicAdsTimeFilter component is used to define a filter for advertisements based on time-related criteria. It is typically utilized in scenarios where time-based filtering of ad data is required.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicAdsTimeFilter' }),
)

export type PublicAdsTimeFilter = v.InferOutput<typeof PublicAdsTimeFilterSchema>

export const PublicAllPropertyTypesOperationSchema = v.pipe(
  v.pipe(
    v.object({
      includeObjectsWithNoValueSet: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether to include objects that have no value set for the property.',
        ),
        v.metadata({ examples: [null] }),
      ),
      operationType: v.pipe(
        v.optional(v.literal('ALL_PROPERTY'), 'ALL_PROPERTY'),
        v.description(
          "A string indicating the type of operation. The default and only valid value is 'ALL_PROPERTY_TYPES'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.string(),
        v.description('A string representing the operator to be used in the operation.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'The PublicAllPropertyTypesOperation component represents a filter operation that can handle various property types within the HubSpot API. It is used to specify conditions for filtering objects based on their properties, and it is typically utilized in search or filter operations.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicAllPropertyTypesOperation' }),
)

export type PublicAllPropertyTypesOperation = v.InferOutput<
  typeof PublicAllPropertyTypesOperationSchema
>

export const PublicBoolPropertyOperationSchema = v.pipe(
  v.pipe(
    v.object({
      includeObjectsWithNoValueSet: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether objects with no value set should be included in the operation.',
        ),
        v.metadata({ examples: [null] }),
      ),
      operationType: v.pipe(
        v.optional(v.literal('BOOL'), 'BOOL'),
        v.description(
          "A string representing the type of operation. The default value is 'BOOLEAN'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.string(),
        v.description('A string indicating the operator used in the boolean operation.'),
        v.metadata({ examples: [null] }),
      ),
      value: v.pipe(
        v.boolean(),
        v.description('A boolean representing the value to be used in the operation.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'Represents an operation for boolean properties in a HubSpot account. This component is used to define how boolean properties should be evaluated in various operations, such as filtering or searching.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicBoolPropertyOperation' }),
)

export type PublicBoolPropertyOperation = v.InferOutput<typeof PublicBoolPropertyOperationSchema>

export const PublicNumberPropertyOperationSchema = v.pipe(
  v.pipe(
    v.object({
      includeObjectsWithNoValueSet: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether objects with no value set should be included in the operation.',
        ),
        v.metadata({ examples: [null] }),
      ),
      operationType: v.pipe(
        v.optional(v.literal('NUMBER'), 'NUMBER'),
        v.description("A string indicating the type of operation. The default value is 'NUMBER'."),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.string(),
        v.description('A string representing the operator used in the operation.'),
        v.metadata({ examples: [null] }),
      ),
      value: v.pipe(
        v.number(),
        v.description('A number representing the value used in the operation.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'Represents an operation for handling number properties in a list within the HubSpot ListAppService API. This component is used to define operations that involve number-based criteria, such as filtering or evaluating list items based on numerical values.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicNumberPropertyOperation' }),
)

export type PublicNumberPropertyOperation = v.InferOutput<
  typeof PublicNumberPropertyOperationSchema
>

export const PublicStringPropertyOperationSchema = v.pipe(
  v.pipe(
    v.object({
      includeObjectsWithNoValueSet: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether objects without a value set for the property should be included in the operation.',
        ),
        v.metadata({ examples: [null] }),
      ),
      operationType: v.pipe(
        v.optional(v.literal('STRING'), 'STRING'),
        v.description(
          "A string indicating the type of operation, which is always 'STRING' for this component.",
        ),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.string(),
        v.description(
          'A string representing the operator to be used in the operation. The specific operators are not detailed in the spec.',
        ),
        v.metadata({ examples: [null] }),
      ),
      value: v.pipe(
        v.string(),
        v.description('A string representing the value to be used in the operation.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      "Represents an operation for handling string properties in the context of HubSpot's ListAppService API. This component is used to define operations on string properties, including specifying the type of operation, the operator to use, and any values involved.",
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicStringPropertyOperation' }),
)

export type PublicStringPropertyOperation = v.InferOutput<
  typeof PublicStringPropertyOperationSchema
>

export const PublicDateTimePropertyOperationSchema = v.pipe(
  v.pipe(
    v.object({
      includeObjectsWithNoValueSet: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether objects without a set value should be included in the operation.',
        ),
        v.metadata({ examples: [null] }),
      ),
      operationType: v.pipe(
        v.optional(v.literal('DATETIME'), 'DATETIME'),
        v.description(
          "A string indicating the type of operation, which is always 'DATETIME' for this component.",
        ),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.string(),
        v.description('A string representing the operator used in the datetime operation.'),
        v.metadata({ examples: [null] }),
      ),
      requiresTimeZoneConversion: v.pipe(
        v.boolean(),
        v.description(
          'A boolean specifying whether the datetime operation requires conversion based on time zones.',
        ),
        v.metadata({ examples: [null] }),
      ),
      timestamp: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'An integer representing the timestamp involved in the operation, formatted as an int64.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'Represents an operation on a date-time property within the HubSpot ListAppService API. This component is used to define operations involving date-time properties, such as filtering or querying data based on specific date-time criteria.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicDateTimePropertyOperation' }),
)

export type PublicDateTimePropertyOperation = v.InferOutput<
  typeof PublicDateTimePropertyOperationSchema
>

export const PublicRangedDatePropertyOperationSchema = v.pipe(
  v.pipe(
    v.object({
      includeObjectsWithNoValueSet: v.pipe(
        v.boolean(),
        v.description('A boolean indicating whether objects with no value set should be included.'),
        v.metadata({ examples: [null] }),
      ),
      lowerBound: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'An integer representing the lower bound of the date range, in int64 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
      operationType: v.pipe(
        v.optional(v.literal('RANGED_DATE'), 'RANGED_DATE'),
        v.description(
          "A string that specifies the type of operation, with a default value of 'RANGED_DATE'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.string(),
        v.description('A string representing the operator used in the operation.'),
        v.metadata({ examples: [null] }),
      ),
      requiresTimeZoneConversion: v.pipe(
        v.boolean(),
        v.description('A boolean indicating whether the operation requires time zone conversion.'),
        v.metadata({ examples: [null] }),
      ),
      upperBound: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'An integer representing the upper bound of the date range, in int64 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'Represents an operation for filtering objects based on a date range property, used in contexts where date-based filtering is required. This component is typically used in request bodies to specify criteria for ranged date operations.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicRangedDatePropertyOperation' }),
)

export type PublicRangedDatePropertyOperation = v.InferOutput<
  typeof PublicRangedDatePropertyOperationSchema
>

export const PublicComparativePropertyUpdatedOperationSchema = v.pipe(
  v.pipe(
    v.object({
      comparisonPropertyName: v.pipe(
        v.string(),
        v.description('A string representing the name of the property to compare against.'),
        v.metadata({ examples: [null] }),
      ),
      defaultComparisonValue: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An optional value used as a default for comparison if the comparison property is not set.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      includeObjectsWithNoValueSet: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether objects without a value set for the property should be included in the operation.',
        ),
        v.metadata({ examples: [null] }),
      ),
      operationType: v.pipe(
        v.optional(v.literal('COMPARATIVE_PROPERTY_UPDATED'), 'COMPARATIVE_PROPERTY_UPDATED'),
        v.description(
          "A string that specifies the type of operation. The default value is 'COMPARATIVE_PROPERTY_UPDATED'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.string(),
        v.description('A string that defines the operator used in the comparison.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'Represents an operation for updating comparative properties in a list within the HubSpot ListAppService API. This component is used to define the criteria for comparing and updating properties based on specified conditions.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicComparativePropertyUpdatedOperation' }),
)

export type PublicComparativePropertyUpdatedOperation = v.InferOutput<
  typeof PublicComparativePropertyUpdatedOperationSchema
>

export const PublicComparativeDatePropertyOperationSchema = v.pipe(
  v.pipe(
    v.object({
      comparisonPropertyName: v.pipe(
        v.string(),
        v.description('A string specifying the name of the property to be used for comparison.'),
        v.metadata({ examples: [null] }),
      ),
      defaultComparisonValue: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A string representing the default value to be used for comparison if no other value is set.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      includeObjectsWithNoValueSet: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether objects with no value set should be included in the operation.',
        ),
        v.metadata({ examples: [null] }),
      ),
      operationType: v.pipe(
        v.optional(v.literal('COMPARATIVE_DATE'), 'COMPARATIVE_DATE'),
        v.description(
          "A string indicating the type of operation. The default value is 'COMPARATIVE_DATE'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.string(),
        v.description('A string representing the operator used for comparison.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'The PublicComparativeDatePropertyOperation component represents an operation used to compare date properties within a HubSpot account. It is typically used in contexts where date-based comparisons are necessary, such as filtering or querying records based on specific date criteria.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicComparativeDatePropertyOperation' }),
)

export type PublicComparativeDatePropertyOperation = v.InferOutput<
  typeof PublicComparativeDatePropertyOperationSchema
>

export const PublicRollingDateRangePropertyOperationSchema = v.pipe(
  v.pipe(
    v.object({
      includeObjectsWithNoValueSet: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether to include objects that do not have a value set for the property being operated on.',
        ),
        v.metadata({ examples: [null] }),
      ),
      numberOfDays: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'An integer specifying the number of days that define the rolling date range.',
        ),
        v.metadata({ examples: [null] }),
      ),
      operationType: v.pipe(
        v.optional(v.literal('ROLLING_DATE_RANGE'), 'ROLLING_DATE_RANGE'),
        v.description(
          "A string indicating the type of operation, which is 'ROLLING_DATE_RANGE' by default.",
        ),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.string(),
        v.description('A string representing the operator used in the operation.'),
        v.metadata({ examples: [null] }),
      ),
      requiresTimeZoneConversion: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether the operation requires conversion based on time zone.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      "The PublicRollingDateRangePropertyOperation component represents a filter operation for properties that involve a rolling date range. It is used in scenarios where you need to filter data based on a dynamic date range, such as the last 'n' days. This component is typically used in request bodies for filtering operations within the API.",
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicRollingDateRangePropertyOperation' }),
)

export type PublicRollingDateRangePropertyOperation = v.InferOutput<
  typeof PublicRollingDateRangePropertyOperationSchema
>

export const PublicRollingPropertyUpdatedOperationSchema = v.pipe(
  v.pipe(
    v.object({
      includeObjectsWithNoValueSet: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether to include objects that have no value set for the property.',
        ),
        v.metadata({ examples: [null] }),
      ),
      numberOfDays: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'An integer specifying the number of days over which the rolling update operation is applied.',
        ),
        v.metadata({ examples: [null] }),
      ),
      operationType: v.pipe(
        v.optional(v.literal('ROLLING_PROPERTY_UPDATED'), 'ROLLING_PROPERTY_UPDATED'),
        v.description(
          "A string indicating the type of operation. The default value is 'ROLLING_PROPERTY_UPDATED'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.string(),
        v.description('A string representing the operator used in the operation.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'Represents an operation that updates a property based on a rolling time window. It is used in scenarios where properties need to be updated dynamically over a specified number of days.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicRollingPropertyUpdatedOperation' }),
)

export type PublicRollingPropertyUpdatedOperation = v.InferOutput<
  typeof PublicRollingPropertyUpdatedOperationSchema
>

export const PublicEnumerationPropertyOperationSchema = v.pipe(
  v.pipe(
    v.object({
      includeObjectsWithNoValueSet: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether objects with no value set should be included in the operation.',
        ),
        v.metadata({ examples: [null] }),
      ),
      operationType: v.pipe(
        v.optional(v.literal('ENUMERATION'), 'ENUMERATION'),
        v.description("A string representing the type of operation, defaulting to 'ENUMERATION'."),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.string(),
        v.description('A string indicating the operator used in the operation.'),
        v.metadata({ examples: [null] }),
      ),
      values: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An array of strings representing the values involved in the enumeration operation.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'Represents an operation for handling enumeration properties within the API. This component is used to define operations that involve enumeration types, specifying how they should be processed or filtered.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicEnumerationPropertyOperation' }),
)

export type PublicEnumerationPropertyOperation = v.InferOutput<
  typeof PublicEnumerationPropertyOperationSchema
>

export const PublicRangedNumberPropertyOperationSchema = v.pipe(
  v.pipe(
    v.object({
      includeObjectsWithNoValueSet: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether to include objects that do not have a value set.',
        ),
        v.metadata({ examples: [null] }),
      ),
      lowerBound: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('An integer representing the lower bound of the range.'),
        v.metadata({ examples: [null] }),
      ),
      operationType: v.pipe(
        v.optional(v.literal('NUMBER_RANGED'), 'NUMBER_RANGED'),
        v.description(
          "A string that specifies the type of operation. The default value is 'RANGED_NUMBER'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.string(),
        v.description('A string representing the operator used in the operation.'),
        v.metadata({ examples: [null] }),
      ),
      upperBound: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('An integer representing the upper bound of the range.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'Represents a ranged number property operation used in the ListAppService API. This component is utilized to define operations that involve numerical properties with specified upper and lower bounds.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicRangedNumberPropertyOperation' }),
)

export type PublicRangedNumberPropertyOperation = v.InferOutput<
  typeof PublicRangedNumberPropertyOperationSchema
>

export const PublicMultiStringPropertyOperationSchema = v.pipe(
  v.pipe(
    v.object({
      includeObjectsWithNoValueSet: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether objects with no value set should be included in the operation.',
        ),
        v.metadata({ examples: [null] }),
      ),
      operationType: v.pipe(
        v.optional(v.literal('MULTISTRING'), 'MULTISTRING'),
        v.description(
          "A string indicating the type of operation, which is 'MULTISTRING' by default.",
        ),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.string(),
        v.description('A string representing the operator used for the operation.'),
        v.metadata({ examples: [null] }),
      ),
      values: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description('An array of strings representing the values to be used in the operation.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'The PublicMultiStringPropertyOperation component represents an operation that involves multiple string properties. It is used in the context of filtering or processing data where multiple string values need to be considered. This component is typically used as part of a request or response in APIs that handle complex data operations.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicMultiStringPropertyOperation' }),
)

export type PublicMultiStringPropertyOperation = v.InferOutput<
  typeof PublicMultiStringPropertyOperationSchema
>

export const PublicDatePropertyOperationSchema = v.pipe(
  v.pipe(
    v.object({
      day: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('An integer representing the day involved in the date operation.'),
        v.metadata({ examples: [null] }),
      ),
      includeObjectsWithNoValueSet: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether objects without a set value should be included in the operation.',
        ),
        v.metadata({ examples: [null] }),
      ),
      month: v.pipe(
        v.string(),
        v.description('A string representing the month involved in the date operation.'),
        v.metadata({ examples: [null] }),
      ),
      operationType: v.pipe(
        v.optional(v.literal('DATE'), 'DATE'),
        v.description("A string indicating the type of operation, which is always 'DATE'."),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.string(),
        v.description('A string representing the operator used in the date operation.'),
        v.metadata({ examples: [null] }),
      ),
      year: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('An integer representing the year involved in the date operation.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'The PublicDatePropertyOperation component represents a date-based operation used within the ListAppService API. It is utilized to specify date-related criteria for filtering or processing data, often as part of a request or response object.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicDatePropertyOperation' }),
)

export type PublicDatePropertyOperation = v.InferOutput<typeof PublicDatePropertyOperationSchema>

export const PublicCalendarDatePropertyOperationSchema = v.pipe(
  v.pipe(
    v.object({
      fiscalYearStart: v.optional(
        v.pipe(
          v.picklist([
            'APRIL',
            'AUGUST',
            'DECEMBER',
            'FEBRUARY',
            'JANUARY',
            'JULY',
            'JUNE',
            'MARCH',
            'MAY',
            'NOVEMBER',
            'OCTOBER',
            'SEPTEMBER',
          ]),
          v.description(
            "A string indicating the start month of the fiscal year. Valid values include 'JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE', 'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', and 'DECEMBER'.",
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      includeObjectsWithNoValueSet: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether to include objects that have no value set for the property.',
        ),
        v.metadata({ examples: [null] }),
      ),
      operationType: v.pipe(
        v.optional(v.literal('CALENDAR_DATE'), 'CALENDAR_DATE'),
        v.description(
          "A string indicating the type of operation, which is always 'CALENDAR_DATE'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.string(),
        v.description('A string representing the operator used in the operation.'),
        v.metadata({ examples: [null] }),
      ),
      timeUnit: v.pipe(
        v.string(),
        v.description('A string specifying the unit of time for the operation.'),
        v.metadata({ examples: [null] }),
      ),
      timeUnitCount: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer specifying the count of the time units for the operation.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      useFiscalYear: v.optional(
        v.pipe(
          v.boolean(),
          v.description('A boolean indicating whether the fiscal year should be used.'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'The PublicCalendarDatePropertyOperation component represents an operation that can be performed on calendar date properties within the HubSpot API. It is used to define operations that involve calendar dates, such as filtering or manipulating date-based data.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicCalendarDatePropertyOperation' }),
)

export type PublicCalendarDatePropertyOperation = v.InferOutput<
  typeof PublicCalendarDatePropertyOperationSchema
>

export const PublicComparativeStringPropertyOperationSchema = v.pipe(
  v.pipe(
    v.object({
      comparisonPropertyName: v.pipe(
        v.string(),
        v.description('A string specifying the name of the property to be compared.'),
        v.metadata({ examples: [null] }),
      ),
      defaultComparisonValue: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The default value to be used for comparison if the property value is not set, represented as a string.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      includeObjectsWithNoValueSet: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether to include objects that have no value set for the property.',
        ),
        v.metadata({ examples: [null] }),
      ),
      operationType: v.pipe(
        v.optional(v.literal('COMPARATIVE_STRING'), 'COMPARATIVE_STRING'),
        v.description(
          "A string indicating the type of operation, which is 'COMPARATIVE_STRING' by default.",
        ),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.string(),
        v.description('The operator used for the comparison operation. It is a string value.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'Represents a comparative string property operation used in filtering or querying within the HubSpot API. This component is typically used to compare string properties of objects, allowing for operations based on the comparison results.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicComparativeStringPropertyOperation' }),
)

export type PublicComparativeStringPropertyOperation = v.InferOutput<
  typeof PublicComparativeStringPropertyOperationSchema
>

export const PublicComparativeNumberPropertyOperationSchema = v.pipe(
  v.pipe(
    v.object({
      comparisonPropertyName: v.pipe(
        v.string(),
        v.description(
          'The name of the property to be compared, represented as a string. This property is required.',
        ),
        v.metadata({ examples: [null] }),
      ),
      defaultComparisonValue: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The default value used for comparison if no specific value is provided. This is an optional string value.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      includeObjectsWithNoValueSet: v.pipe(
        v.boolean(),
        v.description(
          'A required boolean that determines whether objects without a set value for the comparison property should be included in the operation.',
        ),
        v.metadata({ examples: [null] }),
      ),
      operationType: v.pipe(
        v.optional(v.literal('COMPARATIVE_NUMBER'), 'COMPARATIVE_NUMBER'),
        v.description('A required string that defines the type of operation being performed.'),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.string(),
        v.description(
          "A required string that specifies the comparison operator to be used, such as 'greater than' or 'less than'.",
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'The PublicComparativeNumberPropertyOperation component is used to define operations that compare numerical properties within HubSpot. It is typically used in scenarios where numerical comparisons are needed to filter or evaluate data.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicComparativeNumberPropertyOperation' }),
)

export type PublicComparativeNumberPropertyOperation = v.InferOutput<
  typeof PublicComparativeNumberPropertyOperationSchema
>

export const PublicPropertyFilterSchema = v.pipe(
  v.pipe(
    v.object({
      filterType: v.pipe(
        v.optional(v.literal('PROPERTY'), 'PROPERTY'),
        v.description("A string indicating the type of filter. The default value is 'PROPERTY'."),
        v.metadata({ examples: [null] }),
      ),
      operation: v.pipe(
        v.union([
          PublicBoolPropertyOperationSchema,
          PublicNumberPropertyOperationSchema,
          PublicStringPropertyOperationSchema,
          PublicDateTimePropertyOperationSchema,
          PublicRangedDatePropertyOperationSchema,
          PublicComparativePropertyUpdatedOperationSchema,
          PublicComparativeDatePropertyOperationSchema,
          PublicRollingDateRangePropertyOperationSchema,
          PublicRollingPropertyUpdatedOperationSchema,
          PublicEnumerationPropertyOperationSchema,
          PublicAllPropertyTypesOperationSchema,
          PublicRangedNumberPropertyOperationSchema,
          PublicMultiStringPropertyOperationSchema,
          PublicDatePropertyOperationSchema,
          PublicCalendarDatePropertyOperationSchema,
          PublicTimePointOperationSchema,
          PublicRangedTimeOperationSchema,
          PublicComparativeStringPropertyOperationSchema,
          PublicComparativeNumberPropertyOperationSchema,
        ]),
        v.description(
          'Defines the operation to be performed on the property. This can be one of several operation types, such as boolean, number, string, date, and more, each with its own specific behavior.',
        ),
        v.metadata({ examples: [null] }),
      ),
      property: v.pipe(
        v.string(),
        v.description('A string representing the name of the property to be filtered.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'Represents a filter applied to a property within a list in the HubSpot ListAppService API. This component is used to define criteria for filtering list items based on property values.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicPropertyFilter' }),
)

export type PublicPropertyFilter = v.InferOutput<typeof PublicPropertyFilterSchema>

export const PublicAssociationInListFilterSchema = v.pipe(
  v.pipe(
    v.object({
      associationCategory: v.pipe(
        v.string(),
        v.description('A string that specifies the category of the association.'),
        v.metadata({ examples: [null] }),
      ),
      associationTypeId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('An integer that identifies the type of association.'),
        v.metadata({ examples: [null] }),
      ),
      coalescingRefineBy: v.pipe(
        v.union([
          PublicNumOccurrencesRefineBySchema,
          PublicSetOccurrencesRefineBySchema,
          PublicRelativeComparativeTimestampRefineBySchema,
          PublicRelativeRangedTimestampRefineBySchema,
          PublicAbsoluteComparativeTimestampRefineBySchema,
          PublicAbsoluteRangedTimestampRefineBySchema,
          PublicAllHistoryRefineBySchema,
          PublicTimePointOperationSchema,
          PublicRangedTimeOperationSchema,
        ]),
        v.description(
          'An object that defines the criteria for refining the filter. It can be one of several types, such as PublicNumOccurrencesRefineBy or PublicTimePointOperation.',
        ),
        v.metadata({ examples: [null] }),
      ),
      filterType: v.pipe(
        v.optional(v.literal('ASSOCIATION'), 'ASSOCIATION'),
        v.description(
          "A string that specifies the type of filter. The default value is 'ASSOCIATION'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      listId: v.pipe(
        v.string(),
        v.description('A string that identifies the list to which the filter is applied.'),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.string(),
        v.description('A string that represents the operator used in the filter.'),
        v.metadata({ examples: [null] }),
      ),
      toObjectType: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A string that specifies the type of the object to which the association is made.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      toObjectTypeId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A string that specifies the type ID of the object to which the association is made.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'The PublicAssociationInListFilter component is used to define a filter that applies to associations within a list. It specifies the criteria for filtering associations based on their type, category, and related object types. This component is typically used as part of a request to filter results in list-related operations.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicAssociationInListFilter' }),
)

export type PublicAssociationInListFilter = v.InferOutput<
  typeof PublicAssociationInListFilterSchema
>

export const PublicPageViewAnalyticsFilterSchema = v.pipe(
  v.pipe(
    v.object({
      coalescingRefineBy: v.optional(
        v.pipe(
          v.union([
            PublicNumOccurrencesRefineBySchema,
            PublicSetOccurrencesRefineBySchema,
            PublicRelativeComparativeTimestampRefineBySchema,
            PublicRelativeRangedTimestampRefineBySchema,
            PublicAbsoluteComparativeTimestampRefineBySchema,
            PublicAbsoluteRangedTimestampRefineBySchema,
            PublicAllHistoryRefineBySchema,
            PublicTimePointOperationSchema,
            PublicRangedTimeOperationSchema,
          ]),
          v.description(
            'An optional refinement criterion that can be one of several predefined schemas, used to further refine the filter results.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      enableTracking: v.optional(
        v.pipe(
          v.boolean(),
          v.description('A boolean indicating whether tracking is enabled for this filter.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      filterType: v.pipe(
        v.optional(v.literal('PAGE_VIEW'), 'PAGE_VIEW'),
        v.description("A string representing the type of filter. Default value is 'PAGE_VIEW'."),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.string(),
        v.description('A string representing the operator used in the filter.'),
        v.metadata({ examples: [null] }),
      ),
      pageUrl: v.pipe(
        v.string(),
        v.description('A string representing the URL of the page to be filtered.'),
        v.metadata({ examples: [null] }),
      ),
      pruningRefineBy: v.optional(
        v.pipe(
          v.union([
            PublicNumOccurrencesRefineBySchema,
            PublicSetOccurrencesRefineBySchema,
            PublicRelativeComparativeTimestampRefineBySchema,
            PublicRelativeRangedTimestampRefineBySchema,
            PublicAbsoluteComparativeTimestampRefineBySchema,
            PublicAbsoluteRangedTimestampRefineBySchema,
            PublicAllHistoryRefineBySchema,
            PublicTimePointOperationSchema,
            PublicRangedTimeOperationSchema,
          ]),
          v.description(
            'An optional refinement criterion that can be one of several predefined schemas, used to prune the filter results.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'The PublicPageViewAnalyticsFilter component is used to define filters for page view analytics within the HubSpot API. It specifies the criteria for tracking and analyzing page views, including the type of filter, operator, and specific page URL. This component is typically used in contexts where page view data needs to be filtered or refined for analytics purposes.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicPageViewAnalyticsFilter' }),
)

export type PublicPageViewAnalyticsFilter = v.InferOutput<
  typeof PublicPageViewAnalyticsFilterSchema
>

export const PublicCtaAnalyticsFilterSchema = v.pipe(
  v.pipe(
    v.object({
      coalescingRefineBy: v.optional(
        v.pipe(
          v.union([
            PublicNumOccurrencesRefineBySchema,
            PublicSetOccurrencesRefineBySchema,
            PublicRelativeComparativeTimestampRefineBySchema,
            PublicRelativeRangedTimestampRefineBySchema,
            PublicAbsoluteComparativeTimestampRefineBySchema,
            PublicAbsoluteRangedTimestampRefineBySchema,
            PublicAllHistoryRefineBySchema,
            PublicTimePointOperationSchema,
            PublicRangedTimeOperationSchema,
          ]),
          v.description(
            'An optional refinement criterion that can be one of several types, including occurrences and timestamp comparisons.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      ctaName: v.pipe(
        v.string(),
        v.description('A string representing the name of the Call-To-Action being filtered.'),
        v.metadata({ examples: [null] }),
      ),
      filterType: v.pipe(
        v.optional(v.literal('CTA'), 'CTA'),
        v.description("A string that specifies the type of filter, defaulting to 'CTA'."),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.string(),
        v.description('A string that defines the operation to be applied in the filter.'),
        v.metadata({ examples: [null] }),
      ),
      pruningRefineBy: v.optional(
        v.pipe(
          v.union([
            PublicNumOccurrencesRefineBySchema,
            PublicSetOccurrencesRefineBySchema,
            PublicRelativeComparativeTimestampRefineBySchema,
            PublicRelativeRangedTimestampRefineBySchema,
            PublicAbsoluteComparativeTimestampRefineBySchema,
            PublicAbsoluteRangedTimestampRefineBySchema,
            PublicAllHistoryRefineBySchema,
            PublicTimePointOperationSchema,
            PublicRangedTimeOperationSchema,
          ]),
          v.description(
            'An optional refinement criterion used to narrow down data, similar to coalescingRefineBy, with options like occurrences and timestamp comparisons.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'Represents a filter for analyzing Call-To-Action (CTA) interactions in HubSpot. This component is used to specify criteria for filtering CTA analytics data, such as the type of filter, operator, and specific CTA name.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicCtaAnalyticsFilter' }),
)

export type PublicCtaAnalyticsFilter = v.InferOutput<typeof PublicCtaAnalyticsFilterSchema>

export const PublicEventAnalyticsFilterSchema = v.pipe(
  v.pipe(
    v.object({
      coalescingRefineBy: v.optional(
        v.pipe(
          v.union([
            PublicNumOccurrencesRefineBySchema,
            PublicSetOccurrencesRefineBySchema,
            PublicRelativeComparativeTimestampRefineBySchema,
            PublicRelativeRangedTimestampRefineBySchema,
            PublicAbsoluteComparativeTimestampRefineBySchema,
            PublicAbsoluteRangedTimestampRefineBySchema,
            PublicAllHistoryRefineBySchema,
            PublicTimePointOperationSchema,
            PublicRangedTimeOperationSchema,
          ]),
          v.description(
            'An optional refinement criterion that can be one of several types, such as occurrences or timestamp comparisons, to further refine the filter results.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      eventId: v.pipe(
        v.string(),
        v.description('A string that uniquely identifies the event to be filtered.'),
        v.metadata({ examples: [null] }),
      ),
      filterType: v.pipe(
        v.optional(v.literal('EVENT'), 'EVENT'),
        v.description(
          "A string indicating the type of filter, which is always 'EVENT' for this component.",
        ),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.string(),
        v.description('A string representing the operation or condition applied in the filter.'),
        v.metadata({ examples: [null] }),
      ),
      pruningRefineBy: v.optional(
        v.pipe(
          v.union([
            PublicNumOccurrencesRefineBySchema,
            PublicSetOccurrencesRefineBySchema,
            PublicRelativeComparativeTimestampRefineBySchema,
            PublicRelativeRangedTimestampRefineBySchema,
            PublicAbsoluteComparativeTimestampRefineBySchema,
            PublicAbsoluteRangedTimestampRefineBySchema,
            PublicAllHistoryRefineBySchema,
            PublicTimePointOperationSchema,
            PublicRangedTimeOperationSchema,
          ]),
          v.description(
            'An optional refinement criterion similar to coalescingRefineBy, used to prune the filter results based on specific conditions.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'The PublicEventAnalyticsFilter is a schema used to define filters for event analytics within the HubSpot API. It is used to specify criteria for filtering event data based on various parameters and is typically utilized in analytics and reporting contexts.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicEventAnalyticsFilter' }),
)

export type PublicEventAnalyticsFilter = v.InferOutput<typeof PublicEventAnalyticsFilterSchema>

export const PublicFormSubmissionFilterSchema = v.pipe(
  v.pipe(
    v.object({
      coalescingRefineBy: v.optional(
        v.pipe(
          v.union([
            PublicNumOccurrencesRefineBySchema,
            PublicSetOccurrencesRefineBySchema,
            PublicRelativeComparativeTimestampRefineBySchema,
            PublicRelativeRangedTimestampRefineBySchema,
            PublicAbsoluteComparativeTimestampRefineBySchema,
            PublicAbsoluteRangedTimestampRefineBySchema,
            PublicAllHistoryRefineBySchema,
            PublicTimePointOperationSchema,
            PublicRangedTimeOperationSchema,
          ]),
          v.description(
            'An object used to refine the filter by coalescing criteria. It can be one of several types, such as occurrences or timestamp-based refinements.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      filterType: v.pipe(
        v.optional(v.literal('FORM_SUBMISSION'), 'FORM_SUBMISSION'),
        v.description(
          "A string that specifies the type of filter. The default value is 'FORM_SUBMISSION'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      formId: v.optional(
        v.pipe(
          v.string(),
          v.description('A string representing the unique identifier of the form.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      operator: v.pipe(
        v.picklist(['FILLED_OUT', 'NOT_FILLED_OUT']),
        v.description(
          "A string that specifies the operation to apply, with valid values being 'FILLED_OUT' or 'NOT_FILLED_OUT'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      pruningRefineBy: v.optional(
        v.pipe(
          v.union([
            PublicNumOccurrencesRefineBySchema,
            PublicSetOccurrencesRefineBySchema,
            PublicRelativeComparativeTimestampRefineBySchema,
            PublicRelativeRangedTimestampRefineBySchema,
            PublicAbsoluteComparativeTimestampRefineBySchema,
            PublicAbsoluteRangedTimestampRefineBySchema,
            PublicAllHistoryRefineBySchema,
            PublicTimePointOperationSchema,
            PublicRangedTimeOperationSchema,
          ]),
          v.description(
            'An object used to refine the filter by pruning criteria. It can be one of several types, such as occurrences or timestamp-based refinements.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'The PublicFormSubmissionFilter component is used to define criteria for filtering form submissions in HubSpot. It specifies the conditions under which a form submission is considered relevant, such as whether a form was filled out or not. This component is typically used in list filtering operations within the API.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicFormSubmissionFilter' }),
)

export type PublicFormSubmissionFilter = v.InferOutput<typeof PublicFormSubmissionFilterSchema>

export const PublicFormSubmissionOnPageFilterSchema = v.pipe(
  v.pipe(
    v.object({
      coalescingRefineBy: v.optional(
        v.pipe(
          v.union([
            PublicNumOccurrencesRefineBySchema,
            PublicSetOccurrencesRefineBySchema,
            PublicRelativeComparativeTimestampRefineBySchema,
            PublicRelativeRangedTimestampRefineBySchema,
            PublicAbsoluteComparativeTimestampRefineBySchema,
            PublicAbsoluteRangedTimestampRefineBySchema,
            PublicAllHistoryRefineBySchema,
            PublicTimePointOperationSchema,
            PublicRangedTimeOperationSchema,
          ]),
          v.description(
            'Criteria used to refine the filter by coalescing, which can include various timestamp operations.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      filterType: v.pipe(
        v.optional(v.literal('FORM_SUBMISSION_ON_PAGE'), 'FORM_SUBMISSION_ON_PAGE'),
        v.description("The type of filter being applied. Defaults to 'FORM_SUBMISSION_ON_PAGE'."),
        v.metadata({ examples: [null] }),
      ),
      formId: v.optional(
        v.pipe(
          v.string(),
          v.description('The unique identifier of the form being filtered.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      operator: v.pipe(
        v.picklist(['FILLED_OUT', 'NOT_FILLED_OUT']),
        v.description(
          "The operation to apply, which can be either 'FILLED_OUT' or 'NOT_FILLED_OUT'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      pageId: v.pipe(
        v.string(),
        v.description(
          'The unique identifier of the page where the form submission is being filtered.',
        ),
        v.metadata({ examples: [null] }),
      ),
      pruningRefineBy: v.optional(
        v.pipe(
          v.union([
            PublicNumOccurrencesRefineBySchema,
            PublicSetOccurrencesRefineBySchema,
            PublicRelativeComparativeTimestampRefineBySchema,
            PublicRelativeRangedTimestampRefineBySchema,
            PublicAbsoluteComparativeTimestampRefineBySchema,
            PublicAbsoluteRangedTimestampRefineBySchema,
            PublicAllHistoryRefineBySchema,
            PublicTimePointOperationSchema,
            PublicRangedTimeOperationSchema,
          ]),
          v.description(
            'Criteria used to refine the filter by pruning, which can include various timestamp operations.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'Represents a filter used to determine form submissions on specific pages in the HubSpot ListAppService API. This component is utilized to filter form submissions based on specific criteria such as form ID and page ID, and is typically used in search or filtering operations.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicFormSubmissionOnPageFilter' }),
)

export type PublicFormSubmissionOnPageFilter = v.InferOutput<
  typeof PublicFormSubmissionOnPageFilterSchema
>

export const PublicEventFilterMetadataSchema = v.pipe(
  v.pipe(
    v.object({
      operation: v.pipe(
        v.union([
          PublicBoolPropertyOperationSchema,
          PublicNumberPropertyOperationSchema,
          PublicStringPropertyOperationSchema,
          PublicDateTimePropertyOperationSchema,
          PublicRangedDatePropertyOperationSchema,
          PublicComparativePropertyUpdatedOperationSchema,
          PublicComparativeDatePropertyOperationSchema,
          PublicRollingDateRangePropertyOperationSchema,
          PublicRollingPropertyUpdatedOperationSchema,
          PublicEnumerationPropertyOperationSchema,
          PublicAllPropertyTypesOperationSchema,
          PublicRangedNumberPropertyOperationSchema,
          PublicMultiStringPropertyOperationSchema,
          PublicDatePropertyOperationSchema,
          PublicCalendarDatePropertyOperationSchema,
          PublicTimePointOperationSchema,
          PublicRangedTimeOperationSchema,
          PublicComparativeStringPropertyOperationSchema,
          PublicComparativeNumberPropertyOperationSchema,
        ]),
        v.description(
          'An object that defines the operation to be performed on the specified property. This operation can be one of several types, such as boolean, number, string, or date operations, among others.',
        ),
        v.metadata({ examples: [null] }),
      ),
      property: v.pipe(
        v.string(),
        v.description(
          'A string representing the specific property of the event that the filter is targeting.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'PublicEventFilterMetadata is a schema used within the ListAppService API to define metadata for event filters. It is utilized to specify the criteria for filtering events based on certain properties and operations.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicEventFilterMetadata' }),
)

export type PublicEventFilterMetadata = v.InferOutput<typeof PublicEventFilterMetadataSchema>

export const PublicIntegrationEventFilterSchema = v.pipe(
  v.pipe(
    v.object({
      eventTypeId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'A string that uniquely identifies the type of event to be filtered. This property is used to specify which event type the filter applies to.',
        ),
        v.metadata({ examples: [null] }),
      ),
      filterLines: v.pipe(
        v.array(PublicEventFilterMetadataSchema),
        v.description(
          'An array of filter lines that contain the metadata for the event filter. Each item in the array is a detailed specification of the criteria used to filter events.',
        ),
        v.metadata({ examples: [null] }),
      ),
      filterType: v.pipe(
        v.optional(v.literal('INTEGRATION_EVENT'), 'INTEGRATION_EVENT'),
        v.description(
          'A string representing the type of filter. It is a required field and typically has a default value specific to the filter type.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'The PublicIntegrationEventFilter component is used to define filters for integration events within the HubSpot API. It specifies the criteria for filtering events based on their type and associated filter lines. This component is typically used in contexts where integration event filtering is required, such as in list operations or event processing.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicIntegrationEventFilter' }),
)

export type PublicIntegrationEventFilter = v.InferOutput<typeof PublicIntegrationEventFilterSchema>

export const PublicEmailSubscriptionFilterSchema = v.pipe(
  v.pipe(
    v.object({
      acceptedStatuses: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An array of strings indicating the statuses that are accepted for the filter.',
        ),
        v.metadata({ examples: [null] }),
      ),
      filterType: v.pipe(
        v.optional(v.literal('EMAIL_SUBSCRIPTION'), 'EMAIL_SUBSCRIPTION'),
        v.description(
          "A string indicating the type of filter, which is 'EMAIL_SUBSCRIPTION' for this component.",
        ),
        v.metadata({ examples: [null] }),
      ),
      subscriptionIds: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An array of strings representing the IDs of the subscriptions to be filtered.',
        ),
        v.metadata({ examples: [null] }),
      ),
      subscriptionType: v.optional(
        v.pipe(
          v.string(),
          v.description('A string representing the type of subscription.'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'Represents a filter for email subscriptions in a HubSpot account, used to specify criteria for filtering email subscription data. This component is typically used within filter branches to refine search or list operations based on email subscription status and type.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicEmailSubscriptionFilter' }),
)

export type PublicEmailSubscriptionFilter = v.InferOutput<
  typeof PublicEmailSubscriptionFilterSchema
>

export const PublicCommunicationSubscriptionFilterSchema = v.pipe(
  v.pipe(
    v.object({
      acceptedOptStates: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An array of strings representing the accepted opt-in states for the subscription.',
        ),
        v.metadata({ examples: [null] }),
      ),
      businessUnitId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A string representing the ID of the business unit associated with the subscription.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      channel: v.pipe(
        v.string(),
        v.description(
          'A string indicating the communication channel associated with the subscription.',
        ),
        v.metadata({ examples: [null] }),
      ),
      filterType: v.pipe(
        v.optional(v.literal('COMMUNICATION_SUBSCRIPTION'), 'COMMUNICATION_SUBSCRIPTION'),
        v.description(
          "A string that indicates the type of filter. The default value is 'COMMUNICATION_SUBSCRIPTION'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      subscriptionIds: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An array of strings representing the IDs of the subscriptions to be filtered.',
        ),
        v.metadata({ examples: [null] }),
      ),
      subscriptionType: v.pipe(
        v.string(),
        v.description('A string indicating the type of subscription.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'Represents a filter for communication subscriptions in the HubSpot API, used to specify criteria for filtering communication subscriptions based on various parameters.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicCommunicationSubscriptionFilter' }),
)

export type PublicCommunicationSubscriptionFilter = v.InferOutput<
  typeof PublicCommunicationSubscriptionFilterSchema
>

export const PublicSurveyMonkeyFilterSchema = v.pipe(
  v.pipe(
    v.object({
      filterType: v.pipe(
        v.optional(v.literal('SURVEY_MONKEY'), 'SURVEY_MONKEY'),
        v.description(
          "A string that specifies the type of filter being used. The default value is 'SURVEY_MONKEY', indicating that this filter is for SurveyMonkey data.",
        ),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.string(),
        v.description(
          'A string that defines the operation or condition to apply when filtering the survey data.',
        ),
        v.metadata({ examples: [null] }),
      ),
      surveyId: v.pipe(
        v.string(),
        v.description(
          'A string representing the unique identifier of the SurveyMonkey survey to be filtered.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'Represents a filter used in the ListAppService API to apply conditions based on SurveyMonkey data. This component is utilized when filtering lists by specific survey responses.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicSurveyMonkeyFilter' }),
)

export type PublicSurveyMonkeyFilter = v.InferOutput<typeof PublicSurveyMonkeyFilterSchema>

export const PublicSurveyMonkeyValueFilterSchema = v.pipe(
  v.pipe(
    v.object({
      filterType: v.pipe(
        v.optional(v.literal('SURVEY_MONKEY_VALUE'), 'SURVEY_MONKEY_VALUE'),
        v.description("A string indicating the type of filter. Defaults to 'SURVEY_MONKEY_VALUE'."),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.string(),
        v.description(
          'A string that specifies the operator used in the filter, determining how the survey data is evaluated against the filter criteria.',
        ),
        v.metadata({ examples: [null] }),
      ),
      surveyAnswerColId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A string representing the column identifier of the survey answer, used for filtering specific responses.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      surveyAnswerRowId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A string representing the row identifier of the survey answer, used for filtering specific responses.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      surveyId: v.pipe(
        v.string(),
        v.description('A string representing the unique identifier of the SurveyMonkey survey.'),
        v.metadata({ examples: [null] }),
      ),
      surveyQuestion: v.pipe(
        v.string(),
        v.description('A string specifying the question within the survey to filter responses by.'),
        v.metadata({ examples: [null] }),
      ),
      valueComparison: v.pipe(
        v.union([
          PublicBoolPropertyOperationSchema,
          PublicNumberPropertyOperationSchema,
          PublicStringPropertyOperationSchema,
          PublicDateTimePropertyOperationSchema,
          PublicRangedDatePropertyOperationSchema,
          PublicComparativePropertyUpdatedOperationSchema,
          PublicComparativeDatePropertyOperationSchema,
          PublicRollingDateRangePropertyOperationSchema,
          PublicRollingPropertyUpdatedOperationSchema,
          PublicEnumerationPropertyOperationSchema,
          PublicAllPropertyTypesOperationSchema,
          PublicRangedNumberPropertyOperationSchema,
          PublicMultiStringPropertyOperationSchema,
          PublicDatePropertyOperationSchema,
          PublicCalendarDatePropertyOperationSchema,
          PublicTimePointOperationSchema,
          PublicRangedTimeOperationSchema,
          PublicComparativeStringPropertyOperationSchema,
          PublicComparativeNumberPropertyOperationSchema,
        ]),
        v.description(
          'An object that defines the operation for comparing survey answer values. It can be one of several types, such as number, string, or date operations.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'Represents a filter used to evaluate SurveyMonkey responses within the HubSpot ListAppService API. This component is used to specify criteria for filtering SurveyMonkey survey data based on specific questions and answers.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicSurveyMonkeyValueFilter' }),
)

export type PublicSurveyMonkeyValueFilter = v.InferOutput<
  typeof PublicSurveyMonkeyValueFilterSchema
>

export const PublicWebinarFilterSchema = v.pipe(
  v.pipe(
    v.object({
      filterType: v.pipe(
        v.optional(v.literal('WEBINAR'), 'WEBINAR'),
        v.description(
          "A string that specifies the type of filter. The default value is 'WEBINAR'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.string(),
        v.description('A string representing the operator used in the filter.'),
        v.metadata({ examples: [null] }),
      ),
      webinarId: v.optional(
        v.pipe(
          v.string(),
          v.description('A string that uniquely identifies the webinar to be filtered.'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'Represents a filter used in the context of webinars, specifying the type of filter and its criteria. This component is used to filter webinar-related data based on specific conditions.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicWebinarFilter' }),
)

export type PublicWebinarFilter = v.InferOutput<typeof PublicWebinarFilterSchema>

export const PublicEmailEventFilterSchema = v.pipe(
  v.pipe(
    v.object({
      appId: v.pipe(
        v.string(),
        v.description('A string that identifies the application associated with the email event.'),
        v.metadata({ examples: [null] }),
      ),
      clickUrl: v.optional(
        v.pipe(
          v.string(),
          v.description('A string representing the URL that was clicked in the email event.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      emailId: v.pipe(
        v.string(),
        v.description('A string that uniquely identifies the email associated with the event.'),
        v.metadata({ examples: [null] }),
      ),
      filterType: v.pipe(
        v.optional(v.literal('EMAIL_EVENT'), 'EMAIL_EVENT'),
        v.description(
          "A string that specifies the type of filter. The default value is 'EMAIL_EVENT'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      level: v.pipe(
        v.string(),
        v.description('A string representing the level of the email event.'),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.picklist([
          'BOUNCED',
          'LINK_CLICKED',
          'MARKED_SPAM',
          'OPENED',
          'OPENED_BUT_LINK_NOT_CLICKED',
          'OPENED_BUT_NOT_REPLIED',
          'RECEIVED',
          'RECEIVED_BUT_NOT_OPENED',
          'REPLIED',
          'SENT',
          'SENT_BUT_LINK_NOT_CLICKED',
          'SENT_BUT_NOT_RECEIVED',
          'UNSUBSCRIBED',
        ]),
        v.description(
          "A string that defines the operation or event type for filtering. Valid values include 'LINK_CLICKED', 'MARKED_SPAM', 'OPENED', 'OPENED_BUT_LINK_NOT_CLICKED', 'OPENED_BUT_NOT_REPLIED', 'REPLIED', 'UNSUBSCRIBED', 'BOUNCED', 'RECEIVED', 'RECEIVED_BUT_NOT_OPENED', 'SENT', 'SENT_BUT_LINK_NOT_CLICKED', and 'SENT_BUT_NOT_RECEIVED'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      pruningRefineBy: v.optional(
        v.pipe(
          v.union([
            PublicNumOccurrencesRefineBySchema,
            PublicSetOccurrencesRefineBySchema,
            PublicRelativeComparativeTimestampRefineBySchema,
            PublicRelativeRangedTimestampRefineBySchema,
            PublicAbsoluteComparativeTimestampRefineBySchema,
            PublicAbsoluteRangedTimestampRefineBySchema,
            PublicAllHistoryRefineBySchema,
            PublicTimePointOperationSchema,
            PublicRangedTimeOperationSchema,
          ]),
          v.description(
            "An object that specifies additional criteria for refining the filter, which can be one of several types such as 'PublicNumOccurrencesRefineBy', 'PublicSetOccurrencesRefineBy', 'PublicRelativeComparativeTimestampRefineBy', 'PublicRelativeRangedTimestampRefineBy', 'PublicAbsoluteComparativeTimestampRefineBy', 'PublicAbsoluteRangedTimestampRefineBy', 'PublicAllHistoryRefineBy', 'PublicTimePointOperation', or 'PublicRangedTimeOperation'.",
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'The PublicEmailEventFilter component is used to define filters for email events within the HubSpot API. It specifies criteria for filtering email events based on various properties such as filter type, level, email ID, and more. This component is typically used in scenarios where email event data needs to be filtered or refined according to specific conditions.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicEmailEventFilter' }),
)

export type PublicEmailEventFilter = v.InferOutput<typeof PublicEmailEventFilterSchema>

export const PublicPrivacyAnalyticsFilterSchema = v.pipe(
  v.pipe(
    v.object({
      filterType: v.pipe(
        v.optional(v.literal('PRIVACY'), 'PRIVACY'),
        v.description(
          "A string indicating the type of filter, which is 'PRIVACY' for this component.",
        ),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.string(),
        v.description(
          'A string specifying the operator to be used in conjunction with the privacyName for filtering.',
        ),
        v.metadata({ examples: [null] }),
      ),
      privacyName: v.pipe(
        v.string(),
        v.description(
          'A string representing the name of the privacy setting to be used in the filter.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'The PublicPrivacyAnalyticsFilter is a schema used to define filters related to privacy analytics in the HubSpot API. It is typically used within filter branches to specify conditions based on privacy-related data.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicPrivacyAnalyticsFilter' }),
)

export type PublicPrivacyAnalyticsFilter = v.InferOutput<typeof PublicPrivacyAnalyticsFilterSchema>

export const PublicInListFilterMetadataSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          'The unique identifier for the list. It is a string that specifies which list the filter is associated with.',
        ),
        v.metadata({ examples: [null] }),
      ),
      inListType: v.pipe(
        v.string(),
        v.description(
          'A string representing the type of list used in the filter. This property defines the context or category of the list being referenced.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'The PublicInListFilterMetadata component represents metadata information for a filter that checks if an item is part of a list. This component is used within the context of filtering operations in the ListAppService API.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicInListFilterMetadata' }),
)

export type PublicInListFilterMetadata = v.InferOutput<typeof PublicInListFilterMetadataSchema>

export const PublicInListFilterSchema = v.pipe(
  v.pipe(
    v.object({
      filterType: v.pipe(
        v.optional(v.literal('IN_LIST'), 'IN_LIST'),
        v.description(
          "A string that specifies the type of filter being applied. The default value is 'IN_LIST'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      listId: v.pipe(
        v.string(),
        v.description(
          'A string representing the unique identifier of the list to be used in the filter.',
        ),
        v.metadata({ examples: [null] }),
      ),
      metadata: v.optional(PublicInListFilterMetadataSchema),
      operator: v.pipe(
        v.string(),
        v.description('A string that defines the operator used in the filter.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'Represents a filter used to determine if an item is part of a specified list in HubSpot. This component is used in filtering operations where inclusion in a list is a criterion.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicInListFilter' }),
)

export type PublicInListFilter = v.InferOutput<typeof PublicInListFilterSchema>

export const PublicUnifiedEventsFilterSchema = v.pipe(
  v.pipe(
    v.object({
      coalescingRefineBy: v.optional(
        v.pipe(
          v.union([
            PublicNumOccurrencesRefineBySchema,
            PublicSetOccurrencesRefineBySchema,
            PublicRelativeComparativeTimestampRefineBySchema,
            PublicRelativeRangedTimestampRefineBySchema,
            PublicAbsoluteComparativeTimestampRefineBySchema,
            PublicAbsoluteRangedTimestampRefineBySchema,
            PublicAllHistoryRefineBySchema,
            PublicTimePointOperationSchema,
            PublicRangedTimeOperationSchema,
          ]),
          v.description(
            'An object that specifies refinement criteria for coalescing events. It can be one of several predefined schemas such as PublicNumOccurrencesRefineBy or PublicTimePointOperation.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      eventTypeId: v.optional(
        v.pipe(
          v.string(),
          v.description('A string representing the unique identifier for the event type.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      filterLines: v.pipe(
        v.array(PublicEventFilterMetadataSchema),
        v.description(
          'An array of objects, each conforming to the PublicEventFilterMetadata schema, representing the individual filter lines that make up the unified events filter.',
        ),
        v.metadata({ examples: [null] }),
      ),
      filterType: v.pipe(
        v.optional(v.literal('UNIFIED_EVENTS'), 'UNIFIED_EVENTS'),
        v.description(
          "A string indicating the type of filter. The default value is 'UNIFIED_EVENTS'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      pruningRefineBy: v.optional(
        v.pipe(
          v.union([
            PublicNumOccurrencesRefineBySchema,
            PublicSetOccurrencesRefineBySchema,
            PublicRelativeComparativeTimestampRefineBySchema,
            PublicRelativeRangedTimestampRefineBySchema,
            PublicAbsoluteComparativeTimestampRefineBySchema,
            PublicAbsoluteRangedTimestampRefineBySchema,
            PublicAllHistoryRefineBySchema,
            PublicTimePointOperationSchema,
            PublicRangedTimeOperationSchema,
          ]),
          v.description(
            'An object that specifies refinement criteria for pruning events. It can be one of several predefined schemas such as PublicNumOccurrencesRefineBy or PublicTimePointOperation.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'The PublicUnifiedEventsFilter component is used to define a filter for unified events in the HubSpot API. It specifies the criteria for filtering events based on their type and other refining conditions. This component is typically used within filter branches to refine event data based on specific conditions.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicUnifiedEventsFilter' }),
)

export type PublicUnifiedEventsFilter = v.InferOutput<typeof PublicUnifiedEventsFilterSchema>

export const PublicConstantFilterSchema = v.pipe(
  v.pipe(
    v.object({
      filterType: v.pipe(
        v.optional(v.literal('CONSTANT'), 'CONSTANT'),
        v.description(
          "A string indicating the type of filter. It defaults to 'CONSTANT' and must be one of the predefined filter types.",
        ),
        v.metadata({ examples: [null] }),
      ),
      shouldAccept: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether the filter should accept the criteria it evaluates.',
        ),
        v.metadata({ examples: [null] }),
      ),
      source: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A string representing the origin or context from which the filter is applied.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'The PublicConstantFilter component represents a filter used in the HubSpot ListAppService API to apply constant conditions to lists. It is typically used as part of filter branches to define static criteria that do not change over time.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicConstantFilter' }),
)

export type PublicConstantFilter = v.InferOutput<typeof PublicConstantFilterSchema>

type PublicAndFilterBranchType = {
  filterBranchOperator: string
  filterBranchType: 'AND'
  filterBranches: (
    | v.InferOutput<typeof PublicOrFilterBranchSchema>
    | PublicAndFilterBranchType
    | v.InferOutput<typeof PublicNotAllFilterBranchSchema>
    | v.InferOutput<typeof PublicNotAnyFilterBranchSchema>
    | v.InferOutput<typeof PublicRestrictedFilterBranchSchema>
    | v.InferOutput<typeof PublicUnifiedEventsFilterBranchSchema>
    | v.InferOutput<typeof PublicAssociationFilterBranchSchema>
  )[]
  filters: (
    | v.InferOutput<typeof PublicPropertyFilterSchema>
    | v.InferOutput<typeof PublicAssociationInListFilterSchema>
    | v.InferOutput<typeof PublicPageViewAnalyticsFilterSchema>
    | v.InferOutput<typeof PublicCtaAnalyticsFilterSchema>
    | v.InferOutput<typeof PublicEventAnalyticsFilterSchema>
    | v.InferOutput<typeof PublicFormSubmissionFilterSchema>
    | v.InferOutput<typeof PublicFormSubmissionOnPageFilterSchema>
    | v.InferOutput<typeof PublicIntegrationEventFilterSchema>
    | v.InferOutput<typeof PublicEmailSubscriptionFilterSchema>
    | v.InferOutput<typeof PublicCommunicationSubscriptionFilterSchema>
    | v.InferOutput<typeof PublicSurveyMonkeyFilterSchema>
    | v.InferOutput<typeof PublicSurveyMonkeyValueFilterSchema>
    | v.InferOutput<typeof PublicWebinarFilterSchema>
    | v.InferOutput<typeof PublicEmailEventFilterSchema>
    | v.InferOutput<typeof PublicPrivacyAnalyticsFilterSchema>
    | v.InferOutput<typeof PublicAdsSearchFilterSchema>
    | v.InferOutput<typeof PublicAdsTimeFilterSchema>
    | v.InferOutput<typeof PublicInListFilterSchema>
    | v.InferOutput<typeof PublicUnifiedEventsFilterSchema>
    | v.InferOutput<typeof PublicConstantFilterSchema>
  )[]
}

export const PublicAndFilterBranchSchema: v.GenericSchema<PublicAndFilterBranchType> = v.pipe(
  v.pipe(
    v.object({
      filterBranchOperator: v.pipe(
        v.string(),
        v.description('A string representing the logical operator used in the filter branch.'),
        v.metadata({ examples: [null] }),
      ),
      filterBranchType: v.pipe(
        v.optional(v.literal('AND'), 'AND'),
        v.description("A string indicating the type of filter branch. Defaults to 'AND'."),
        v.metadata({ examples: [null] }),
      ),
      filterBranches: v.pipe(
        v.array(
          v.pipe(
            v.union([
              v.lazy(() => PublicOrFilterBranchSchema),
              v.lazy(() => PublicAndFilterBranchSchema),
              v.lazy(() => PublicNotAllFilterBranchSchema),
              v.lazy(() => PublicNotAnyFilterBranchSchema),
              v.lazy(() => PublicRestrictedFilterBranchSchema),
              v.lazy(() => PublicUnifiedEventsFilterBranchSchema),
              v.lazy(() => PublicAssociationFilterBranchSchema),
            ]),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description(
          "An array of nested filter branches, which can include 'OR', 'AND', 'NOT_ALL', 'NOT_ANY', 'RESTRICTED', 'UNIFIED_EVENTS', and 'ASSOCIATION' filter branches.",
        ),
        v.metadata({ examples: [null] }),
      ),
      filters: v.pipe(
        v.array(
          v.pipe(
            v.union([
              PublicPropertyFilterSchema,
              PublicAssociationInListFilterSchema,
              PublicPageViewAnalyticsFilterSchema,
              PublicCtaAnalyticsFilterSchema,
              PublicEventAnalyticsFilterSchema,
              PublicFormSubmissionFilterSchema,
              PublicFormSubmissionOnPageFilterSchema,
              PublicIntegrationEventFilterSchema,
              PublicEmailSubscriptionFilterSchema,
              PublicCommunicationSubscriptionFilterSchema,
              PublicSurveyMonkeyFilterSchema,
              PublicSurveyMonkeyValueFilterSchema,
              PublicWebinarFilterSchema,
              PublicEmailEventFilterSchema,
              PublicPrivacyAnalyticsFilterSchema,
              PublicAdsSearchFilterSchema,
              PublicAdsTimeFilterSchema,
              PublicInListFilterSchema,
              PublicUnifiedEventsFilterSchema,
              PublicConstantFilterSchema,
            ]),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description(
          'An array of filters that are applied within this branch. These can include various types of filters such as property filters, event filters, and subscription filters.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      "Represents a logical 'AND' filter branch used in constructing complex filter criteria for lists in the HubSpot ListAppService API. This component is utilized to group multiple filters and sub-branches that must all be true for the branch to be considered true.",
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicAndFilterBranch' }),
)

export type PublicAndFilterBranch = v.InferOutput<typeof PublicAndFilterBranchSchema>

type PublicOrFilterBranchType = {
  filterBranchOperator: string
  filterBranchType: 'OR'
  filterBranches: (
    | PublicOrFilterBranchType
    | v.InferOutput<typeof PublicAndFilterBranchSchema>
    | v.InferOutput<typeof PublicNotAllFilterBranchSchema>
    | v.InferOutput<typeof PublicNotAnyFilterBranchSchema>
    | v.InferOutput<typeof PublicRestrictedFilterBranchSchema>
    | v.InferOutput<typeof PublicUnifiedEventsFilterBranchSchema>
    | v.InferOutput<typeof PublicAssociationFilterBranchSchema>
  )[]
  filters: (
    | v.InferOutput<typeof PublicPropertyFilterSchema>
    | v.InferOutput<typeof PublicAssociationInListFilterSchema>
    | v.InferOutput<typeof PublicPageViewAnalyticsFilterSchema>
    | v.InferOutput<typeof PublicCtaAnalyticsFilterSchema>
    | v.InferOutput<typeof PublicEventAnalyticsFilterSchema>
    | v.InferOutput<typeof PublicFormSubmissionFilterSchema>
    | v.InferOutput<typeof PublicFormSubmissionOnPageFilterSchema>
    | v.InferOutput<typeof PublicIntegrationEventFilterSchema>
    | v.InferOutput<typeof PublicEmailSubscriptionFilterSchema>
    | v.InferOutput<typeof PublicCommunicationSubscriptionFilterSchema>
    | v.InferOutput<typeof PublicSurveyMonkeyFilterSchema>
    | v.InferOutput<typeof PublicSurveyMonkeyValueFilterSchema>
    | v.InferOutput<typeof PublicWebinarFilterSchema>
    | v.InferOutput<typeof PublicEmailEventFilterSchema>
    | v.InferOutput<typeof PublicPrivacyAnalyticsFilterSchema>
    | v.InferOutput<typeof PublicAdsSearchFilterSchema>
    | v.InferOutput<typeof PublicAdsTimeFilterSchema>
    | v.InferOutput<typeof PublicInListFilterSchema>
    | v.InferOutput<typeof PublicUnifiedEventsFilterSchema>
    | v.InferOutput<typeof PublicConstantFilterSchema>
  )[]
}

export const PublicOrFilterBranchSchema: v.GenericSchema<PublicOrFilterBranchType> = v.pipe(
  v.pipe(
    v.object({
      filterBranchOperator: v.pipe(
        v.string(),
        v.description('A string representing the operator used in the filter branch.'),
        v.metadata({ examples: [null] }),
      ),
      filterBranchType: v.pipe(
        v.optional(v.literal('OR'), 'OR'),
        v.description(
          "A string that specifies the type of filter branch, which is 'OR' by default.",
        ),
        v.metadata({ examples: [null] }),
      ),
      filterBranches: v.pipe(
        v.array(
          v.pipe(
            v.union([
              v.lazy(() => PublicOrFilterBranchSchema),
              v.lazy(() => PublicAndFilterBranchSchema),
              v.lazy(() => PublicNotAllFilterBranchSchema),
              v.lazy(() => PublicNotAnyFilterBranchSchema),
              v.lazy(() => PublicRestrictedFilterBranchSchema),
              v.lazy(() => PublicUnifiedEventsFilterBranchSchema),
              v.lazy(() => PublicAssociationFilterBranchSchema),
            ]),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description(
          "An array of filter branches that can include various types of filter branches such as 'OR', 'AND', 'NOT_ALL', 'NOT_ANY', 'RESTRICTED', 'UNIFIED_EVENTS', or 'ASSOCIATION'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      filters: v.pipe(
        v.array(
          v.pipe(
            v.union([
              PublicPropertyFilterSchema,
              PublicAssociationInListFilterSchema,
              PublicPageViewAnalyticsFilterSchema,
              PublicCtaAnalyticsFilterSchema,
              PublicEventAnalyticsFilterSchema,
              PublicFormSubmissionFilterSchema,
              PublicFormSubmissionOnPageFilterSchema,
              PublicIntegrationEventFilterSchema,
              PublicEmailSubscriptionFilterSchema,
              PublicCommunicationSubscriptionFilterSchema,
              PublicSurveyMonkeyFilterSchema,
              PublicSurveyMonkeyValueFilterSchema,
              PublicWebinarFilterSchema,
              PublicEmailEventFilterSchema,
              PublicPrivacyAnalyticsFilterSchema,
              PublicAdsSearchFilterSchema,
              PublicAdsTimeFilterSchema,
              PublicInListFilterSchema,
              PublicUnifiedEventsFilterSchema,
              PublicConstantFilterSchema,
            ]),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description(
          "An array of filters that can include different types of filters such as 'PublicPropertyFilter', 'PublicAssociationInListFilter', 'PublicPageViewAnalyticsFilter', and others.",
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      "The PublicOrFilterBranch component represents a logical 'OR' filter branch used in constructing complex filter criteria within the ListAppService API. It is used to group multiple filters or filter branches, where any of the conditions can be true for the branch to be satisfied.",
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicOrFilterBranch' }),
)

export type PublicOrFilterBranch = v.InferOutput<typeof PublicOrFilterBranchSchema>

type PublicNotAllFilterBranchType = {
  filterBranchOperator: string
  filterBranchType: 'NOT_ALL'
  filterBranches: (
    | v.InferOutput<typeof PublicOrFilterBranchSchema>
    | v.InferOutput<typeof PublicAndFilterBranchSchema>
    | PublicNotAllFilterBranchType
    | v.InferOutput<typeof PublicNotAnyFilterBranchSchema>
    | v.InferOutput<typeof PublicRestrictedFilterBranchSchema>
    | v.InferOutput<typeof PublicUnifiedEventsFilterBranchSchema>
    | v.InferOutput<typeof PublicAssociationFilterBranchSchema>
  )[]
  filters: (
    | v.InferOutput<typeof PublicPropertyFilterSchema>
    | v.InferOutput<typeof PublicAssociationInListFilterSchema>
    | v.InferOutput<typeof PublicPageViewAnalyticsFilterSchema>
    | v.InferOutput<typeof PublicCtaAnalyticsFilterSchema>
    | v.InferOutput<typeof PublicEventAnalyticsFilterSchema>
    | v.InferOutput<typeof PublicFormSubmissionFilterSchema>
    | v.InferOutput<typeof PublicFormSubmissionOnPageFilterSchema>
    | v.InferOutput<typeof PublicIntegrationEventFilterSchema>
    | v.InferOutput<typeof PublicEmailSubscriptionFilterSchema>
    | v.InferOutput<typeof PublicCommunicationSubscriptionFilterSchema>
    | v.InferOutput<typeof PublicSurveyMonkeyFilterSchema>
    | v.InferOutput<typeof PublicSurveyMonkeyValueFilterSchema>
    | v.InferOutput<typeof PublicWebinarFilterSchema>
    | v.InferOutput<typeof PublicEmailEventFilterSchema>
    | v.InferOutput<typeof PublicPrivacyAnalyticsFilterSchema>
    | v.InferOutput<typeof PublicAdsSearchFilterSchema>
    | v.InferOutput<typeof PublicAdsTimeFilterSchema>
    | v.InferOutput<typeof PublicInListFilterSchema>
    | v.InferOutput<typeof PublicUnifiedEventsFilterSchema>
    | v.InferOutput<typeof PublicConstantFilterSchema>
  )[]
}

export const PublicNotAllFilterBranchSchema: v.GenericSchema<PublicNotAllFilterBranchType> = v.pipe(
  v.pipe(
    v.object({
      filterBranchOperator: v.pipe(
        v.string(),
        v.description('A string representing the operator used to combine the filter branches.'),
        v.metadata({ examples: [null] }),
      ),
      filterBranchType: v.pipe(
        v.optional(v.literal('NOT_ALL'), 'NOT_ALL'),
        v.description(
          "A string indicating the type of filter branch, which is 'NOT_ALL' for this component.",
        ),
        v.metadata({ examples: [null] }),
      ),
      filterBranches: v.pipe(
        v.array(
          v.pipe(
            v.union([
              v.lazy(() => PublicOrFilterBranchSchema),
              v.lazy(() => PublicAndFilterBranchSchema),
              v.lazy(() => PublicNotAllFilterBranchSchema),
              v.lazy(() => PublicNotAnyFilterBranchSchema),
              v.lazy(() => PublicRestrictedFilterBranchSchema),
              v.lazy(() => PublicUnifiedEventsFilterBranchSchema),
              v.lazy(() => PublicAssociationFilterBranchSchema),
            ]),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description(
          "An array of filter branches that can include various types of filter branches such as 'OR', 'AND', 'NOT_ALL', etc.",
        ),
        v.metadata({ examples: [null] }),
      ),
      filters: v.pipe(
        v.array(
          v.pipe(
            v.union([
              PublicPropertyFilterSchema,
              PublicAssociationInListFilterSchema,
              PublicPageViewAnalyticsFilterSchema,
              PublicCtaAnalyticsFilterSchema,
              PublicEventAnalyticsFilterSchema,
              PublicFormSubmissionFilterSchema,
              PublicFormSubmissionOnPageFilterSchema,
              PublicIntegrationEventFilterSchema,
              PublicEmailSubscriptionFilterSchema,
              PublicCommunicationSubscriptionFilterSchema,
              PublicSurveyMonkeyFilterSchema,
              PublicSurveyMonkeyValueFilterSchema,
              PublicWebinarFilterSchema,
              PublicEmailEventFilterSchema,
              PublicPrivacyAnalyticsFilterSchema,
              PublicAdsSearchFilterSchema,
              PublicAdsTimeFilterSchema,
              PublicInListFilterSchema,
              PublicUnifiedEventsFilterSchema,
              PublicConstantFilterSchema,
            ]),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description(
          'An array of filters that can include various types of filters such as property filters, association filters, and more.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      "The PublicNotAllFilterBranch component represents a filter branch used in HubSpot's ListAppService API to define complex filtering logic where not all conditions need to be met. It is typically used in scenarios where a combination of filters and filter branches are applied to refine data retrieval.",
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicNotAllFilterBranch' }),
)

export type PublicNotAllFilterBranch = v.InferOutput<typeof PublicNotAllFilterBranchSchema>

type PublicNotAnyFilterBranchType = {
  filterBranchOperator: string
  filterBranchType: 'NOT_ANY'
  filterBranches: (
    | v.InferOutput<typeof PublicOrFilterBranchSchema>
    | v.InferOutput<typeof PublicAndFilterBranchSchema>
    | v.InferOutput<typeof PublicNotAllFilterBranchSchema>
    | PublicNotAnyFilterBranchType
    | v.InferOutput<typeof PublicRestrictedFilterBranchSchema>
    | v.InferOutput<typeof PublicUnifiedEventsFilterBranchSchema>
    | v.InferOutput<typeof PublicAssociationFilterBranchSchema>
  )[]
  filters: (
    | v.InferOutput<typeof PublicPropertyFilterSchema>
    | v.InferOutput<typeof PublicAssociationInListFilterSchema>
    | v.InferOutput<typeof PublicPageViewAnalyticsFilterSchema>
    | v.InferOutput<typeof PublicCtaAnalyticsFilterSchema>
    | v.InferOutput<typeof PublicEventAnalyticsFilterSchema>
    | v.InferOutput<typeof PublicFormSubmissionFilterSchema>
    | v.InferOutput<typeof PublicFormSubmissionOnPageFilterSchema>
    | v.InferOutput<typeof PublicIntegrationEventFilterSchema>
    | v.InferOutput<typeof PublicEmailSubscriptionFilterSchema>
    | v.InferOutput<typeof PublicCommunicationSubscriptionFilterSchema>
    | v.InferOutput<typeof PublicSurveyMonkeyFilterSchema>
    | v.InferOutput<typeof PublicSurveyMonkeyValueFilterSchema>
    | v.InferOutput<typeof PublicWebinarFilterSchema>
    | v.InferOutput<typeof PublicEmailEventFilterSchema>
    | v.InferOutput<typeof PublicPrivacyAnalyticsFilterSchema>
    | v.InferOutput<typeof PublicAdsSearchFilterSchema>
    | v.InferOutput<typeof PublicAdsTimeFilterSchema>
    | v.InferOutput<typeof PublicInListFilterSchema>
    | v.InferOutput<typeof PublicUnifiedEventsFilterSchema>
    | v.InferOutput<typeof PublicConstantFilterSchema>
  )[]
}

export const PublicNotAnyFilterBranchSchema: v.GenericSchema<PublicNotAnyFilterBranchType> = v.pipe(
  v.pipe(
    v.object({
      filterBranchOperator: v.pipe(
        v.string(),
        v.description('A string representing the logical operator used within the filter branch.'),
        v.metadata({ examples: [null] }),
      ),
      filterBranchType: v.pipe(
        v.optional(v.literal('NOT_ANY'), 'NOT_ANY'),
        v.description(
          "A string indicating the type of filter branch, which is 'NOT_ANY' for this component.",
        ),
        v.metadata({ examples: [null] }),
      ),
      filterBranches: v.pipe(
        v.array(
          v.pipe(
            v.union([
              v.lazy(() => PublicOrFilterBranchSchema),
              v.lazy(() => PublicAndFilterBranchSchema),
              v.lazy(() => PublicNotAllFilterBranchSchema),
              v.lazy(() => PublicNotAnyFilterBranchSchema),
              v.lazy(() => PublicRestrictedFilterBranchSchema),
              v.lazy(() => PublicUnifiedEventsFilterBranchSchema),
              v.lazy(() => PublicAssociationFilterBranchSchema),
            ]),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description(
          "An array of nested filter branches, each of which can be of various types including 'OR', 'AND', 'NOT_ALL', 'NOT_ANY', 'RESTRICTED', 'UNIFIED_EVENTS', and 'ASSOCIATION'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      filters: v.pipe(
        v.array(
          v.pipe(
            v.union([
              PublicPropertyFilterSchema,
              PublicAssociationInListFilterSchema,
              PublicPageViewAnalyticsFilterSchema,
              PublicCtaAnalyticsFilterSchema,
              PublicEventAnalyticsFilterSchema,
              PublicFormSubmissionFilterSchema,
              PublicFormSubmissionOnPageFilterSchema,
              PublicIntegrationEventFilterSchema,
              PublicEmailSubscriptionFilterSchema,
              PublicCommunicationSubscriptionFilterSchema,
              PublicSurveyMonkeyFilterSchema,
              PublicSurveyMonkeyValueFilterSchema,
              PublicWebinarFilterSchema,
              PublicEmailEventFilterSchema,
              PublicPrivacyAnalyticsFilterSchema,
              PublicAdsSearchFilterSchema,
              PublicAdsTimeFilterSchema,
              PublicInListFilterSchema,
              PublicUnifiedEventsFilterSchema,
              PublicConstantFilterSchema,
            ]),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description(
          'An array of filters that can include different types such as property filters, association filters, and various analytics filters.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'Represents a filter branch in a list operation that excludes any filters or branches that match the specified criteria. It is used within the context of defining complex filter logic for lists in the ListAppService API.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicNotAnyFilterBranch' }),
)

export type PublicNotAnyFilterBranch = v.InferOutput<typeof PublicNotAnyFilterBranchSchema>

type PublicRestrictedFilterBranchType = {
  filterBranchOperator: string
  filterBranchType: 'RESTRICTED'
  filterBranches: (
    | v.InferOutput<typeof PublicOrFilterBranchSchema>
    | v.InferOutput<typeof PublicAndFilterBranchSchema>
    | v.InferOutput<typeof PublicNotAllFilterBranchSchema>
    | v.InferOutput<typeof PublicNotAnyFilterBranchSchema>
    | PublicRestrictedFilterBranchType
    | v.InferOutput<typeof PublicUnifiedEventsFilterBranchSchema>
    | v.InferOutput<typeof PublicAssociationFilterBranchSchema>
  )[]
  filters: (
    | v.InferOutput<typeof PublicPropertyFilterSchema>
    | v.InferOutput<typeof PublicAssociationInListFilterSchema>
    | v.InferOutput<typeof PublicPageViewAnalyticsFilterSchema>
    | v.InferOutput<typeof PublicCtaAnalyticsFilterSchema>
    | v.InferOutput<typeof PublicEventAnalyticsFilterSchema>
    | v.InferOutput<typeof PublicFormSubmissionFilterSchema>
    | v.InferOutput<typeof PublicFormSubmissionOnPageFilterSchema>
    | v.InferOutput<typeof PublicIntegrationEventFilterSchema>
    | v.InferOutput<typeof PublicEmailSubscriptionFilterSchema>
    | v.InferOutput<typeof PublicCommunicationSubscriptionFilterSchema>
    | v.InferOutput<typeof PublicSurveyMonkeyFilterSchema>
    | v.InferOutput<typeof PublicSurveyMonkeyValueFilterSchema>
    | v.InferOutput<typeof PublicWebinarFilterSchema>
    | v.InferOutput<typeof PublicEmailEventFilterSchema>
    | v.InferOutput<typeof PublicPrivacyAnalyticsFilterSchema>
    | v.InferOutput<typeof PublicAdsSearchFilterSchema>
    | v.InferOutput<typeof PublicAdsTimeFilterSchema>
    | v.InferOutput<typeof PublicInListFilterSchema>
    | v.InferOutput<typeof PublicUnifiedEventsFilterSchema>
    | v.InferOutput<typeof PublicConstantFilterSchema>
  )[]
}

export const PublicRestrictedFilterBranchSchema: v.GenericSchema<PublicRestrictedFilterBranchType> =
  v.pipe(
    v.pipe(
      v.object({
        filterBranchOperator: v.pipe(
          v.string(),
          v.description('A string representing the operator used within the filter branch.'),
          v.metadata({ examples: [null] }),
        ),
        filterBranchType: v.pipe(
          v.optional(v.literal('RESTRICTED'), 'RESTRICTED'),
          v.description(
            "A string indicating the type of the filter branch. Defaults to 'RESTRICTED'.",
          ),
          v.metadata({ examples: [null] }),
        ),
        filterBranches: v.pipe(
          v.array(
            v.pipe(
              v.union([
                v.lazy(() => PublicOrFilterBranchSchema),
                v.lazy(() => PublicAndFilterBranchSchema),
                v.lazy(() => PublicNotAllFilterBranchSchema),
                v.lazy(() => PublicNotAnyFilterBranchSchema),
                v.lazy(() => PublicRestrictedFilterBranchSchema),
                v.lazy(() => PublicUnifiedEventsFilterBranchSchema),
                v.lazy(() => PublicAssociationFilterBranchSchema),
              ]),
              v.metadata({ examples: [null] }),
            ),
          ),
          v.description(
            "An array of nested filter branches. Each item can be one of several types, including 'PublicOrFilterBranch', 'PublicAndFilterBranch', 'PublicNotAllFilterBranch', 'PublicNotAnyFilterBranch', 'PublicRestrictedFilterBranch', 'PublicUnifiedEventsFilterBranch', or 'PublicAssociationFilterBranch'.",
          ),
          v.metadata({ examples: [null] }),
        ),
        filters: v.pipe(
          v.array(
            v.pipe(
              v.union([
                PublicPropertyFilterSchema,
                PublicAssociationInListFilterSchema,
                PublicPageViewAnalyticsFilterSchema,
                PublicCtaAnalyticsFilterSchema,
                PublicEventAnalyticsFilterSchema,
                PublicFormSubmissionFilterSchema,
                PublicFormSubmissionOnPageFilterSchema,
                PublicIntegrationEventFilterSchema,
                PublicEmailSubscriptionFilterSchema,
                PublicCommunicationSubscriptionFilterSchema,
                PublicSurveyMonkeyFilterSchema,
                PublicSurveyMonkeyValueFilterSchema,
                PublicWebinarFilterSchema,
                PublicEmailEventFilterSchema,
                PublicPrivacyAnalyticsFilterSchema,
                PublicAdsSearchFilterSchema,
                PublicAdsTimeFilterSchema,
                PublicInListFilterSchema,
                PublicUnifiedEventsFilterSchema,
                PublicConstantFilterSchema,
              ]),
              v.metadata({ examples: [null] }),
            ),
          ),
          v.description(
            "An array of filters applied within this branch. Each filter can be one of several types, such as 'PublicPropertyFilter', 'PublicAssociationInListFilter', 'PublicPageViewAnalyticsFilter', 'PublicCtaAnalyticsFilter', 'PublicEventAnalyticsFilter', 'PublicFormSubmissionFilter', 'PublicFormSubmissionOnPageFilter', 'PublicIntegrationEventFilter', 'PublicEmailSubscriptionFilter', 'PublicCommunicationSubscriptionFilter', 'PublicSurveyMonkeyFilter', 'PublicSurveyMonkeyValueFilter', 'PublicWebinarFilter', 'PublicEmailEventFilter', 'PublicPrivacyAnalyticsFilter', 'PublicAdsSearchFilter', 'PublicAdsTimeFilter', 'PublicInListFilter', 'PublicUnifiedEventsFilter', or 'PublicConstantFilter'.",
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
      v.description(
        'The PublicRestrictedFilterBranch component represents a specific type of filter branch used within the ListAppService API. It is utilized to apply restrictions on filter branches and filters, allowing for complex query operations within lists.',
      ),
      v.metadata({ examples: [null] }),
    ),
    v.metadata({ ref: 'PublicRestrictedFilterBranch' }),
  )

export type PublicRestrictedFilterBranch = v.InferOutput<typeof PublicRestrictedFilterBranchSchema>

type PublicUnifiedEventsFilterBranchType = {
  coalescingRefineBy?:
    | (
        | v.InferOutput<typeof PublicNumOccurrencesRefineBySchema>
        | v.InferOutput<typeof PublicSetOccurrencesRefineBySchema>
        | v.InferOutput<typeof PublicRelativeComparativeTimestampRefineBySchema>
        | v.InferOutput<typeof PublicRelativeRangedTimestampRefineBySchema>
        | v.InferOutput<typeof PublicAbsoluteComparativeTimestampRefineBySchema>
        | v.InferOutput<typeof PublicAbsoluteRangedTimestampRefineBySchema>
        | v.InferOutput<typeof PublicAllHistoryRefineBySchema>
        | v.InferOutput<typeof PublicTimePointOperationSchema>
        | v.InferOutput<typeof PublicRangedTimeOperationSchema>
      )
    | undefined
  eventTypeId: string
  filterBranchOperator: string
  filterBranchType: 'UNIFIED_EVENTS'
  filterBranches: (
    | v.InferOutput<typeof PublicOrFilterBranchSchema>
    | v.InferOutput<typeof PublicAndFilterBranchSchema>
    | v.InferOutput<typeof PublicNotAllFilterBranchSchema>
    | v.InferOutput<typeof PublicNotAnyFilterBranchSchema>
    | v.InferOutput<typeof PublicRestrictedFilterBranchSchema>
    | PublicUnifiedEventsFilterBranchType
    | v.InferOutput<typeof PublicAssociationFilterBranchSchema>
  )[]
  filters: (
    | v.InferOutput<typeof PublicPropertyFilterSchema>
    | v.InferOutput<typeof PublicAssociationInListFilterSchema>
    | v.InferOutput<typeof PublicPageViewAnalyticsFilterSchema>
    | v.InferOutput<typeof PublicCtaAnalyticsFilterSchema>
    | v.InferOutput<typeof PublicEventAnalyticsFilterSchema>
    | v.InferOutput<typeof PublicFormSubmissionFilterSchema>
    | v.InferOutput<typeof PublicFormSubmissionOnPageFilterSchema>
    | v.InferOutput<typeof PublicIntegrationEventFilterSchema>
    | v.InferOutput<typeof PublicEmailSubscriptionFilterSchema>
    | v.InferOutput<typeof PublicCommunicationSubscriptionFilterSchema>
    | v.InferOutput<typeof PublicSurveyMonkeyFilterSchema>
    | v.InferOutput<typeof PublicSurveyMonkeyValueFilterSchema>
    | v.InferOutput<typeof PublicWebinarFilterSchema>
    | v.InferOutput<typeof PublicEmailEventFilterSchema>
    | v.InferOutput<typeof PublicPrivacyAnalyticsFilterSchema>
    | v.InferOutput<typeof PublicAdsSearchFilterSchema>
    | v.InferOutput<typeof PublicAdsTimeFilterSchema>
    | v.InferOutput<typeof PublicInListFilterSchema>
    | v.InferOutput<typeof PublicUnifiedEventsFilterSchema>
    | v.InferOutput<typeof PublicConstantFilterSchema>
  )[]
  operator: 'HAS_COMPLETED' | 'HAS_NOT_COMPLETED'
  pruningRefineBy?:
    | (
        | v.InferOutput<typeof PublicNumOccurrencesRefineBySchema>
        | v.InferOutput<typeof PublicSetOccurrencesRefineBySchema>
        | v.InferOutput<typeof PublicRelativeComparativeTimestampRefineBySchema>
        | v.InferOutput<typeof PublicRelativeRangedTimestampRefineBySchema>
        | v.InferOutput<typeof PublicAbsoluteComparativeTimestampRefineBySchema>
        | v.InferOutput<typeof PublicAbsoluteRangedTimestampRefineBySchema>
        | v.InferOutput<typeof PublicAllHistoryRefineBySchema>
        | v.InferOutput<typeof PublicTimePointOperationSchema>
        | v.InferOutput<typeof PublicRangedTimeOperationSchema>
      )
    | undefined
}

export const PublicUnifiedEventsFilterBranchSchema: v.GenericSchema<PublicUnifiedEventsFilterBranchType> =
  v.pipe(
    v.pipe(
      v.object({
        coalescingRefineBy: v.optional(
          v.pipe(
            v.union([
              PublicNumOccurrencesRefineBySchema,
              PublicSetOccurrencesRefineBySchema,
              PublicRelativeComparativeTimestampRefineBySchema,
              PublicRelativeRangedTimestampRefineBySchema,
              PublicAbsoluteComparativeTimestampRefineBySchema,
              PublicAbsoluteRangedTimestampRefineBySchema,
              PublicAllHistoryRefineBySchema,
              PublicTimePointOperationSchema,
              PublicRangedTimeOperationSchema,
            ]),
            v.description(
              'An optional refinement criterion that allows for additional filtering based on coalescing logic. This can be one of several predefined refinement schemas.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        eventTypeId: v.pipe(
          v.string(),
          v.description(
            'A string representing the unique identifier for the event type that this filter branch is targeting.',
          ),
          v.metadata({ examples: [null] }),
        ),
        filterBranchOperator: v.pipe(
          v.string(),
          v.description(
            'A string that specifies the operator used to combine multiple filter branches within this component.',
          ),
          v.metadata({ examples: [null] }),
        ),
        filterBranchType: v.pipe(
          v.optional(v.literal('UNIFIED_EVENTS'), 'UNIFIED_EVENTS'),
          v.description(
            "A string indicating the type of filter branch, which is 'UNIFIED_EVENTS' for this component.",
          ),
          v.metadata({ examples: [null] }),
        ),
        filterBranches: v.pipe(
          v.array(
            v.pipe(
              v.union([
                v.lazy(() => PublicOrFilterBranchSchema),
                v.lazy(() => PublicAndFilterBranchSchema),
                v.lazy(() => PublicNotAllFilterBranchSchema),
                v.lazy(() => PublicNotAnyFilterBranchSchema),
                v.lazy(() => PublicRestrictedFilterBranchSchema),
                v.lazy(() => PublicUnifiedEventsFilterBranchSchema),
                v.lazy(() => PublicAssociationFilterBranchSchema),
              ]),
              v.metadata({ examples: [null] }),
            ),
          ),
          v.description(
            'An array of nested filter branches, each of which can be a complex filter structure involving various logical operators.',
          ),
          v.metadata({ examples: [null] }),
        ),
        filters: v.pipe(
          v.array(
            v.pipe(
              v.union([
                PublicPropertyFilterSchema,
                PublicAssociationInListFilterSchema,
                PublicPageViewAnalyticsFilterSchema,
                PublicCtaAnalyticsFilterSchema,
                PublicEventAnalyticsFilterSchema,
                PublicFormSubmissionFilterSchema,
                PublicFormSubmissionOnPageFilterSchema,
                PublicIntegrationEventFilterSchema,
                PublicEmailSubscriptionFilterSchema,
                PublicCommunicationSubscriptionFilterSchema,
                PublicSurveyMonkeyFilterSchema,
                PublicSurveyMonkeyValueFilterSchema,
                PublicWebinarFilterSchema,
                PublicEmailEventFilterSchema,
                PublicPrivacyAnalyticsFilterSchema,
                PublicAdsSearchFilterSchema,
                PublicAdsTimeFilterSchema,
                PublicInListFilterSchema,
                PublicUnifiedEventsFilterSchema,
                PublicConstantFilterSchema,
              ]),
              v.metadata({ examples: [null] }),
            ),
          ),
          v.description(
            'An array of filters that apply specific conditions to the unified events. Each filter can be one of several types, such as property filters or event analytics filters.',
          ),
          v.metadata({ examples: [null] }),
        ),
        operator: v.pipe(
          v.picklist(['HAS_COMPLETED', 'HAS_NOT_COMPLETED']),
          v.description(
            "A string that specifies the logical operator for the filter branch, with valid values including 'HAS_COMPLETED' and 'HAS_NOT_COMPLETED'.",
          ),
          v.metadata({ examples: [null] }),
        ),
        pruningRefineBy: v.optional(
          v.pipe(
            v.union([
              PublicNumOccurrencesRefineBySchema,
              PublicSetOccurrencesRefineBySchema,
              PublicRelativeComparativeTimestampRefineBySchema,
              PublicRelativeRangedTimestampRefineBySchema,
              PublicAbsoluteComparativeTimestampRefineBySchema,
              PublicAbsoluteRangedTimestampRefineBySchema,
              PublicAllHistoryRefineBySchema,
              PublicTimePointOperationSchema,
              PublicRangedTimeOperationSchema,
            ]),
            v.description(
              'An optional refinement criterion that allows for additional filtering based on pruning logic. This can be one of several predefined refinement schemas.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
      v.description(
        "The PublicUnifiedEventsFilterBranch component represents a filter branch specifically for unified events within HubSpot's API. It is used to define criteria for filtering events based on specific conditions and is typically utilized in constructing complex filter logic for event data.",
      ),
      v.metadata({ examples: [null] }),
    ),
    v.metadata({ ref: 'PublicUnifiedEventsFilterBranch' }),
  )

export type PublicUnifiedEventsFilterBranch = v.InferOutput<
  typeof PublicUnifiedEventsFilterBranchSchema
>

type PublicAssociationFilterBranchType = {
  associationCategory: string
  associationTypeId: number
  filterBranchOperator: string
  filterBranchType: 'ASSOCIATION'
  filterBranches: (
    | v.InferOutput<typeof PublicOrFilterBranchSchema>
    | v.InferOutput<typeof PublicAndFilterBranchSchema>
    | v.InferOutput<typeof PublicNotAllFilterBranchSchema>
    | v.InferOutput<typeof PublicNotAnyFilterBranchSchema>
    | v.InferOutput<typeof PublicRestrictedFilterBranchSchema>
    | v.InferOutput<typeof PublicUnifiedEventsFilterBranchSchema>
    | PublicAssociationFilterBranchType
  )[]
  filters: (
    | v.InferOutput<typeof PublicPropertyFilterSchema>
    | v.InferOutput<typeof PublicAssociationInListFilterSchema>
    | v.InferOutput<typeof PublicPageViewAnalyticsFilterSchema>
    | v.InferOutput<typeof PublicCtaAnalyticsFilterSchema>
    | v.InferOutput<typeof PublicEventAnalyticsFilterSchema>
    | v.InferOutput<typeof PublicFormSubmissionFilterSchema>
    | v.InferOutput<typeof PublicFormSubmissionOnPageFilterSchema>
    | v.InferOutput<typeof PublicIntegrationEventFilterSchema>
    | v.InferOutput<typeof PublicEmailSubscriptionFilterSchema>
    | v.InferOutput<typeof PublicCommunicationSubscriptionFilterSchema>
    | v.InferOutput<typeof PublicSurveyMonkeyFilterSchema>
    | v.InferOutput<typeof PublicSurveyMonkeyValueFilterSchema>
    | v.InferOutput<typeof PublicWebinarFilterSchema>
    | v.InferOutput<typeof PublicEmailEventFilterSchema>
    | v.InferOutput<typeof PublicPrivacyAnalyticsFilterSchema>
    | v.InferOutput<typeof PublicAdsSearchFilterSchema>
    | v.InferOutput<typeof PublicAdsTimeFilterSchema>
    | v.InferOutput<typeof PublicInListFilterSchema>
    | v.InferOutput<typeof PublicUnifiedEventsFilterSchema>
    | v.InferOutput<typeof PublicConstantFilterSchema>
  )[]
  objectTypeId: string
  operator: string
}

export const PublicAssociationFilterBranchSchema: v.GenericSchema<PublicAssociationFilterBranchType> =
  v.pipe(
    v.pipe(
      v.object({
        associationCategory: v.pipe(
          v.string(),
          v.description('A string indicating the category of the association.'),
          v.metadata({ examples: [null] }),
        ),
        associationTypeId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the ID of the association type.'),
          v.metadata({ examples: [null] }),
        ),
        filterBranchOperator: v.pipe(
          v.string(),
          v.description('A string representing the operator used to combine the filter branches.'),
          v.metadata({ examples: [null] }),
        ),
        filterBranchType: v.pipe(
          v.optional(v.literal('ASSOCIATION'), 'ASSOCIATION'),
          v.description(
            "A string indicating the type of filter branch, which is 'ASSOCIATION' by default.",
          ),
          v.metadata({ examples: [null] }),
        ),
        filterBranches: v.pipe(
          v.array(
            v.pipe(
              v.union([
                v.lazy(() => PublicOrFilterBranchSchema),
                v.lazy(() => PublicAndFilterBranchSchema),
                v.lazy(() => PublicNotAllFilterBranchSchema),
                v.lazy(() => PublicNotAnyFilterBranchSchema),
                v.lazy(() => PublicRestrictedFilterBranchSchema),
                v.lazy(() => PublicUnifiedEventsFilterBranchSchema),
                v.lazy(() => PublicAssociationFilterBranchSchema),
              ]),
              v.metadata({ examples: [null] }),
            ),
          ),
          v.description(
            'An array of filter branches that can include various types of branches such as OR, AND, NOT_ALL, NOT_ANY, RESTRICTED, UNIFIED_EVENTS, and ASSOCIATION.',
          ),
          v.metadata({ examples: [null] }),
        ),
        filters: v.pipe(
          v.array(
            v.pipe(
              v.union([
                PublicPropertyFilterSchema,
                PublicAssociationInListFilterSchema,
                PublicPageViewAnalyticsFilterSchema,
                PublicCtaAnalyticsFilterSchema,
                PublicEventAnalyticsFilterSchema,
                PublicFormSubmissionFilterSchema,
                PublicFormSubmissionOnPageFilterSchema,
                PublicIntegrationEventFilterSchema,
                PublicEmailSubscriptionFilterSchema,
                PublicCommunicationSubscriptionFilterSchema,
                PublicSurveyMonkeyFilterSchema,
                PublicSurveyMonkeyValueFilterSchema,
                PublicWebinarFilterSchema,
                PublicEmailEventFilterSchema,
                PublicPrivacyAnalyticsFilterSchema,
                PublicAdsSearchFilterSchema,
                PublicAdsTimeFilterSchema,
                PublicInListFilterSchema,
                PublicUnifiedEventsFilterSchema,
                PublicConstantFilterSchema,
              ]),
              v.metadata({ examples: [null] }),
            ),
          ),
          v.description(
            'An array of filters that can include different types of filters such as property filters, association filters, and various analytics filters.',
          ),
          v.metadata({ examples: [null] }),
        ),
        objectTypeId: v.pipe(
          v.string(),
          v.description(
            'A string representing the ID of the object type involved in the association.',
          ),
          v.metadata({ examples: [null] }),
        ),
        operator: v.pipe(
          v.string(),
          v.description('A string representing the operator used in the filter branch.'),
          v.metadata({ examples: [null] }),
        ),
      }),
      v.description(
        'Represents a branch of filters specifically for associations in the HubSpot API. This component is used to define complex filtering logic involving associations between objects, typically in the context of search or list operations.',
      ),
      v.metadata({ examples: [null] }),
    ),
    v.metadata({ ref: 'PublicAssociationFilterBranch' }),
  )

export type PublicAssociationFilterBranch = v.InferOutput<
  typeof PublicAssociationFilterBranchSchema
>

export const PublicApprovalStageRuleSchema = v.pipe(
  v.pipe(
    v.object({
      approvalComment: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A string that allows for an optional comment or note regarding the approval process.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      approvalMode: v.pipe(
        v.picklist(['ALL', 'ANY']),
        v.description(
          "Specifies the mode of approval required. It can be either 'ALL', meaning all approvers must approve, or 'ANY', meaning any one approver can approve. It is a string.",
        ),
        v.metadata({ examples: [null] }),
      ),
      approverUserIds: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An array of user IDs representing the users who are designated as approvers for this stage. Each user ID is a string.',
        ),
        v.metadata({ examples: [null] }),
      ),
      conditionalApprovalFilterBranch: v.optional(
        v.pipe(
          v.union([
            PublicOrFilterBranchSchema,
            PublicAndFilterBranchSchema,
            PublicNotAllFilterBranchSchema,
            PublicNotAnyFilterBranchSchema,
            PublicRestrictedFilterBranchSchema,
            PublicUnifiedEventsFilterBranchSchema,
            PublicAssociationFilterBranchSchema,
          ]),
          v.description(
            'Defines the conditions under which the approval is required. It can be one of several filter branch types, such as PublicOrFilterBranch or PublicAndFilterBranch, which determine the logical conditions for approval.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      pipelineStageId: v.pipe(
        v.string(),
        v.description(
          'The unique identifier for the pipeline stage that this approval rule applies to. It is a string.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicApprovalStageRule' }),
)

export type PublicApprovalStageRule = v.InferOutput<typeof PublicApprovalStageRuleSchema>

export const PublicApprovalStageRuleRequestSchema = v.pipe(
  v.pipe(
    v.object({
      approvalComment: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A string that allows an optional comment to be added to the approval rule.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      approvalMode: v.pipe(
        v.picklist(['ALL', 'ANY']),
        v.description(
          "Specifies the mode of approval required. It can be either 'ALL', meaning all specified users must approve, or 'ANY', meaning any one of the specified users can approve.",
        ),
        v.metadata({ examples: [null] }),
      ),
      approverUserIds: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An array of user IDs representing the users who are authorized to approve the stage transition. Each ID is a string.',
        ),
        v.metadata({ examples: [null] }),
      ),
      conditionalApprovalFilterBranch: v.optional(
        v.pipe(
          v.union([
            PublicOrFilterBranchSchema,
            PublicAndFilterBranchSchema,
            PublicNotAllFilterBranchSchema,
            PublicNotAnyFilterBranchSchema,
            PublicRestrictedFilterBranchSchema,
            PublicUnifiedEventsFilterBranchSchema,
            PublicAssociationFilterBranchSchema,
          ]),
          v.description(
            'Defines conditional logic for the approval process using a filter branch. It can be one of several types, such as PublicOrFilterBranch or PublicAndFilterBranch, to specify complex approval conditions.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      pipelineStageId: v.pipe(
        v.string(),
        v.description(
          'The unique identifier for the pipeline stage that the approval rule applies to. It is a string.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicApprovalStageRuleRequest' }),
)

export type PublicApprovalStageRuleRequest = v.InferOutput<
  typeof PublicApprovalStageRuleRequestSchema
>

export const PublicCreateApprovalRequestSchema = v.pipe(
  v.pipe(
    v.object({
      objectId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The unique identifier of the object for which the approval request is being created. It is an integer formatted as int64.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicCreateApprovalRequest' }),
)

export type PublicCreateApprovalRequest = v.InferOutput<typeof PublicCreateApprovalRequestSchema>

export const PublicSequenceValidationRuleSchema = v.pipe(
  v.pipe(
    v.object({
      enabledForAllStages: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether the validation rule is enabled for all stages in the pipeline.',
        ),
        v.metadata({ examples: [null] }),
      ),
      pipelineStageIds: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An array of strings representing the specific pipeline stage IDs for which the validation rule is applicable.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicSequenceValidationRule' }),
)

export type PublicSequenceValidationRule = v.InferOutput<typeof PublicSequenceValidationRuleSchema>

export const PublicObjectCreationRuleSchema = v.pipe(
  v.pipe(
    v.object({
      pipelineStageIds: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An array of strings representing the IDs of pipeline stages where objects can be created.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicObjectCreationRule' }),
)

export type PublicObjectCreationRule = v.InferOutput<typeof PublicObjectCreationRuleSchema>

export const PublicGovernanceValidationRulesSchema = v.pipe(
  v.pipe(
    v.object({
      noBackwardsMovementRule: PublicSequenceValidationRuleSchema,
      noSkippingStagesRule: PublicSequenceValidationRuleSchema,
      objectCreationRule: PublicObjectCreationRuleSchema,
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicGovernanceValidationRules' }),
)

export type PublicGovernanceValidationRules = v.InferOutput<
  typeof PublicGovernanceValidationRulesSchema
>

export const PublicObjectApprovalStatusSchema = v.pipe(
  v.pipe(
    v.object({
      approvalId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The unique identifier for the approval process instance associated with this object.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      approvalStatus: v.pipe(
        v.picklist(['APPROVED', 'NO_APPROVAL_NEEDED', 'NOT_APPLICABLE', 'PENDING', 'REJECTED']),
        v.description(
          'The current approval status of the object. This indicates whether the object is approved, pending approval, or rejected.',
        ),
        v.metadata({ examples: [null] }),
      ),
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when this approval status record was created, in ISO 8601 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for this approval status object.'),
        v.metadata({ examples: [null] }),
      ),
      objectId: v.pipe(
        v.string(),
        v.description(
          'The unique identifier of the object whose approval status is being tracked.',
        ),
        v.metadata({ examples: [null] }),
      ),
      objectTypeId: v.pipe(
        v.string(),
        v.description(
          'The type identifier of the object, indicating what kind of object is being approved.',
        ),
        v.metadata({ examples: [null] }),
      ),
      pipelineId: v.pipe(
        v.string(),
        v.description('The unique identifier of the pipeline in which the object is located.'),
        v.metadata({ examples: [null] }),
      ),
      pipelineStageId: v.pipe(
        v.string(),
        v.description(
          'The unique identifier of the pipeline stage where the object currently resides.',
        ),
        v.metadata({ examples: [null] }),
      ),
      updatedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when this approval status record was last updated, in ISO 8601 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicObjectApprovalStatus' }),
)

export type PublicObjectApprovalStatus = v.InferOutput<typeof PublicObjectApprovalStatusSchema>

export const PublicPipelineRulesSchema = v.pipe(
  v.pipe(
    v.object({
      approvalStage: v.optional(PublicApprovalStageRuleSchema),
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when the pipeline rule was created.'),
        v.metadata({ examples: [null] }),
      ),
      governanceValidationRules: PublicGovernanceValidationRulesSchema,
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the pipeline rule.'),
        v.metadata({ examples: [null] }),
      ),
      objectTypeId: v.pipe(
        v.string(),
        v.description(
          'The identifier for the type of object the pipeline rule is associated with.',
        ),
        v.metadata({ examples: [null] }),
      ),
      pipelineId: v.pipe(
        v.string(),
        v.description('The unique identifier for the pipeline to which the rule applies.'),
        v.metadata({ examples: [null] }),
      ),
      updatedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when the pipeline rule was last updated.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicPipelineRules' }),
)

export type PublicPipelineRules = v.InferOutput<typeof PublicPipelineRulesSchema>

export const PublicPipelineRulesPatchRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        approvalStage: v.pipe(
          v.partial(v.object({})),
          v.description(
            'A rule that defines the approval process for a specific pipeline stage. It is defined using the PublicApprovalStageRuleRequest schema.',
          ),
          v.metadata({ examples: [null] }),
        ),
        noBackwardsMovementRule: v.pipe(
          v.partial(v.object({})),
          v.description(
            'A rule that prevents moving backwards in the pipeline stages. It is defined using the PublicSequenceValidationRule schema.',
          ),
          v.metadata({ examples: [null] }),
        ),
        noSkippingStagesRule: v.pipe(
          v.partial(v.object({})),
          v.description(
            'A rule that prevents skipping stages in the pipeline. It is defined using the PublicSequenceValidationRule schema.',
          ),
          v.metadata({ examples: [null] }),
        ),
        objectCreationRule: v.pipe(
          v.partial(v.object({})),
          v.description(
            'A rule that specifies conditions for object creation within the pipeline. It is defined using the PublicObjectCreationRule schema.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicPipelineRulesPatchRequest' }),
)

export type PublicPipelineRulesPatchRequest = v.InferOutput<
  typeof PublicPipelineRulesPatchRequestSchema
>

export const PublicPipelineRulesUpdateRequestSchema = v.pipe(
  v.pipe(
    v.object({
      approvalStage: v.optional(PublicApprovalStageRuleRequestSchema),
      governanceValidationRules: PublicGovernanceValidationRulesSchema,
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicPipelineRulesUpdateRequest' }),
)

export type PublicPipelineRulesUpdateRequest = v.InferOutput<
  typeof PublicPipelineRulesUpdateRequestSchema
>

export const PublicStagePermissionSchema = v.pipe(
  v.pipe(
    v.object({
      label: v.pipe(
        v.string(),
        v.description(
          "A descriptive label for the stage, used for display purposes. It is a string that helps identify the stage's purpose or function.",
        ),
        v.metadata({ examples: [null] }),
      ),
      permissionMode: v.pipe(
        v.picklist(['OPEN', 'RESTRICTED']),
        v.description(
          "Defines the mode of permission for the stage. It is a string that can be either 'OPEN' or 'RESTRICTED', indicating whether the stage is accessible to all users or restricted to certain users or teams.",
        ),
        v.metadata({ examples: [null] }),
      ),
      pipelineStageId: v.pipe(
        v.string(),
        v.description(
          'The unique identifier for the pipeline stage. It is a string that distinguishes this stage from others within the pipeline.',
        ),
        v.metadata({ examples: [null] }),
      ),
      superAdmin: v.pipe(
        v.boolean(),
        v.description(
          'A boolean value indicating whether super administrators have access to this stage. If true, super admins can access the stage regardless of other permissions.',
        ),
        v.metadata({ examples: [null] }),
      ),
      teamIds: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An array of strings representing the IDs of teams that have access to this stage. This property is used to specify which teams are allowed to interact with the stage.',
        ),
        v.metadata({ examples: [null] }),
      ),
      userIds: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An array of strings representing the IDs of individual users who have access to this stage. This property allows for specifying user-level access control.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicStagePermission' }),
)

export type PublicStagePermission = v.InferOutput<typeof PublicStagePermissionSchema>

export const PublicPipelineStagePermissionsSchema = v.pipe(
  v.pipe(
    v.object({
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when these permissions were created, in ISO 8601 format.'),
        v.metadata({ examples: [null] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for this set of pipeline stage permissions.'),
        v.metadata({ examples: [null] }),
      ),
      objectTypeId: v.pipe(
        v.string(),
        v.description('The identifier for the type of object associated with these permissions.'),
        v.metadata({ examples: [null] }),
      ),
      pipelineId: v.pipe(
        v.string(),
        v.description(
          'The unique identifier for the pipeline to which these stage permissions apply.',
        ),
        v.metadata({ examples: [null] }),
      ),
      stages: v.pipe(
        v.array(PublicStagePermissionSchema),
        v.description(
          'An array of stage permissions, each defining access rules for a specific stage within the pipeline.',
        ),
        v.metadata({ examples: [null] }),
      ),
      updatedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when these permissions were last updated, in ISO 8601 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicPipelineStagePermissions' }),
)

export type PublicPipelineStagePermissions = v.InferOutput<
  typeof PublicPipelineStagePermissionsSchema
>

export const PublicStagePermissionRequestSchema = v.pipe(
  v.pipe(
    v.object({
      permissionMode: v.pipe(
        v.picklist(['OPEN', 'RESTRICTED']),
        v.description(
          "The mode of permission for the stage. It is a string that can be either 'OPEN' or 'RESTRICTED', indicating the level of access allowed.",
        ),
        v.metadata({ examples: [null] }),
      ),
      pipelineStageId: v.pipe(
        v.string(),
        v.description(
          'The unique identifier for the pipeline stage. It is a string that specifies which stage the permissions apply to.',
        ),
        v.metadata({ examples: [null] }),
      ),
      superAdmin: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether super admin users have permission to edit the stage.',
        ),
        v.metadata({ examples: [null] }),
      ),
      teamIds: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An array of strings representing the IDs of teams that have permission to edit the stage.',
        ),
        v.metadata({ examples: [null] }),
      ),
      userIds: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An array of strings representing the IDs of individual users who have permission to edit the stage.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicStagePermissionRequest' }),
)

export type PublicStagePermissionRequest = v.InferOutput<typeof PublicStagePermissionRequestSchema>

export const PublicPipelineStagePermissionsUpdateRequestSchema = v.pipe(
  v.pipe(
    v.object({
      stages: v.pipe(
        v.array(PublicStagePermissionRequestSchema),
        v.description(
          'An array of stage permission requests, each defined by the PublicStagePermissionRequest schema. This property specifies the permissions to be updated for each stage in the pipeline.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicPipelineStagePermissionsUpdateRequest' }),
)

export type PublicPipelineStagePermissionsUpdateRequest = v.InferOutput<
  typeof PublicPipelineStagePermissionsUpdateRequestSchema
>

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: {
        'crm.pipelines.approval.read': '',
        'crm.pipelines.governance.read': '',
        'crm.pipelines.governance.write': '',
        'crm.pipelines.stage_permissions.read': '',
        'crm.pipelines.stage_permissions.write': '',
      },
    },
  },
  'x-hubspot-app-availability': {
    'crm.pipelines.approval.read': { portal: ['public', 'private'], developer: false },
    'crm.pipelines.governance.read': { portal: ['public', 'private'], developer: false },
    'crm.pipelines.governance.write': { portal: ['public', 'private'], developer: false },
    'crm.pipelines.stage_permissions.read': { portal: ['public', 'private'], developer: false },
    'crm.pipelines.stage_permissions.write': { portal: ['public', 'private'], developer: false },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: resolver(ErrorSchema), example: null } },
}
