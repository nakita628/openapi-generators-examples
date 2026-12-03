import { t } from 'elysia'

export const AbsoluteComparativeTimestampRefineBySchema = t.Object(
  {
    comparison: t.UnionEnum(['AFTER', 'BEFORE'], {
      example: null,
      description:
        "A string indicating the type of comparison to be made with the timestamp. Valid values are 'BEFORE' and 'AFTER'.",
      default: undefined,
    }),
    timestamp: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'An integer representing the specific timestamp to be used in the comparison, formatted as an int64.',
    }),
    type: t.Literal('AbsoluteComparativeTimestampRefineBy', {
      example: null,
      description:
        "A string that specifies the type of refinement, with a default value of 'AbsoluteComparativeTimestampRefineBy'.",
      default: 'AbsoluteComparativeTimestampRefineBy',
    }),
  },
  { example: null, title: 'AbsoluteComparativeTimestampRefineBy' },
)

export const AbsoluteRangedTimestampRefineBySchema = t.Object(
  {
    lowerTimestamp: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'An integer representing the lower bound of the timestamp range, in milliseconds since the Unix epoch.',
    }),
    rangeType: t.UnionEnum(['BETWEEN', 'NOT_BETWEEN'], {
      example: null,
      description:
        "A string that indicates the type of range comparison. Valid values are 'BETWEEN' and 'NOT_BETWEEN'.",
      default: undefined,
    }),
    type: t.Literal('AbsoluteRangedTimestampRefineBy', {
      example: null,
      description:
        "A string that specifies the type of the component, which is 'AbsoluteRangedTimestampRefineBy'.",
      default: 'AbsoluteRangedTimestampRefineBy',
    }),
    upperTimestamp: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'An integer representing the upper bound of the timestamp range, in milliseconds since the Unix epoch.',
    }),
  },
  { example: null, title: 'AbsoluteRangedTimestampRefineBy' },
)

export const AllHistoryRefineBySchema = t.Object(
  {
    type: t.Literal('AllHistoryRefineBy', {
      example: null,
      description:
        "A string that specifies the type of refinement. The default value is 'AllHistoryRefineBy', and it is the only valid value for this property.",
      default: 'AllHistoryRefineBy',
    }),
  },
  { example: null, title: 'AllHistoryRefineBy' },
)

export const NumOccurrencesRefineBySchema = t.Object(
  {
    maxOccurrences: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer indicating the maximum number of times an event can occur.',
      }),
    ),
    minOccurrences: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer indicating the minimum number of times an event must occur.',
      }),
    ),
    type: t.Literal('NumOccurrencesRefineBy', {
      example: null,
      description:
        "A string that specifies the type of refinement, which is 'NumOccurrencesRefineBy'.",
      default: 'NumOccurrencesRefineBy',
    }),
  },
  { example: null, title: 'NumOccurrencesRefineBy' },
)

export const SetOccurrencesRefineBySchema = t.Object(
  {
    setType: t.UnionEnum(
      ['ALL', 'ALL_INCLUDE_EMPTY', 'ANY', 'ANY_INCLUDE_EMPTY', 'NONE', 'NONE_EXCLUDE_EMPTY'],
      {
        example: null,
        description:
          "A string that indicates the set type for the refinement operation. Valid values include 'ALL', 'ALL_INCLUDE_EMPTY', 'ANY', 'NONE', 'NONE_EXCLUDE_EMPTY', and 'ANY_INCLUDE_EMPTY'.",
        default: undefined,
      },
    ),
    type: t.Literal('SetOccurrencesRefineBy', {
      example: null,
      description:
        "A string that specifies the type of refinement operation. The default value is 'SetOccurrencesRefineBy'.",
      default: 'SetOccurrencesRefineBy',
    }),
  },
  { example: null, title: 'SetOccurrencesRefineBy' },
)

export const TimeOffsetSchema = t.Object(
  {
    amount: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'An integer specifying the amount of time to offset, measured in the unit defined by the timeUnit property.',
    }),
    offsetDirection: t.UnionEnum(['FUTURE', 'PAST'], {
      example: null,
      description:
        "A string indicating the direction of the time offset. Valid values are 'PAST' and 'FUTURE'.",
      default: undefined,
    }),
    timeUnit: t.UnionEnum(['DAYS', 'HOURS', 'MINUTES', 'WEEKS'], {
      example: null,
      description:
        "A string representing the unit of time for the offset. Valid values include 'WEEKS', 'DAYS', 'HOURS', and 'MINUTES'.",
      default: undefined,
    }),
  },
  { example: null },
)

export const RelativeComparativeTimestampRefineBySchema = t.Object(
  {
    comparison: t.UnionEnum(['AFTER', 'BEFORE'], {
      example: null,
      description:
        "A string indicating the type of comparison to be made, with valid values being 'BEFORE' or 'AFTER'.",
      default: undefined,
    }),
    timeOffset: TimeOffsetSchema,
    type: t.Literal('RelativeComparativeTimestampRefineBy', {
      example: null,
      description:
        "A string indicating the type of refinement operation, which is 'RelativeComparativeTimestampRefineBy'.",
      default: 'RelativeComparativeTimestampRefineBy',
    }),
  },
  { example: null, title: 'RelativeComparativeTimestampRefineBy' },
)

export const RelativeRangedTimestampRefineBySchema = t.Object(
  {
    lowerBoundOffset: TimeOffsetSchema,
    rangeType: t.UnionEnum(['BETWEEN', 'NOT_BETWEEN'], {
      example: null,
      description:
        "A string indicating the type of range operation, with valid values 'BETWEEN' and 'NOT_BETWEEN'.",
      default: undefined,
    }),
    type: t.Literal('RelativeRangedTimestampRefineBy', {
      example: null,
      description:
        "A string indicating the type of refinement, with a default value of 'RelativeRangedTimestampRefineBy'.",
      default: 'RelativeRangedTimestampRefineBy',
    }),
    upperBoundOffset: TimeOffsetSchema,
  },
  { example: null, title: 'RelativeRangedTimestampRefineBy' },
)

export const DatePointSchema = t.Object(
  {
    day: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer representing the day component of the date.',
    }),
    hour: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the hour component of the time.',
      }),
    ),
    millisecond: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the millisecond component of the time.',
      }),
    ),
    minute: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the minute component of the time.',
      }),
    ),
    month: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer representing the month component of the date.',
    }),
    second: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the second component of the time.',
      }),
    ),
    timeType: t.Literal('DATE', {
      example: null,
      description:
        "A string indicating the type of time representation, with a default value of 'DATE'.",
      default: 'DATE',
    }),
    timezoneSource: t.UnionEnum(['CUSTOM', 'PORTAL', 'USER'], {
      example: null,
      description:
        "A string specifying the source of the timezone information. Valid values include 'CUSTOM', 'USER', and 'PORTAL'.",
      default: undefined,
    }),
    year: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer representing the year component of the date.',
    }),
    zoneId: t.String({
      example: null,
      description: 'A string representing the identifier for the timezone.',
    }),
  },
  { example: null, title: 'DATE' },
)

export const NowReferenceSchema = t.Object(
  {
    hour: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the hour of the current time.',
      }),
    ),
    millisecond: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the millisecond of the current time.',
      }),
    ),
    minute: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the minute of the current time.',
      }),
    ),
    referenceType: t.Literal('NOW', {
      example: null,
      description:
        "A string indicating the type of reference, which is always 'NOW' for this component.",
      default: 'NOW',
    }),
    second: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the second of the current time.',
      }),
    ),
  },
  { example: null, title: 'NOW' },
)

export const TodayReferenceSchema = t.Object(
  {
    hour: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the hour of the day.',
      }),
    ),
    millisecond: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the millisecond within the second.',
      }),
    ),
    minute: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the minute within the hour.',
      }),
    ),
    referenceType: t.Literal('TODAY', {
      example: null,
      description: "A string indicating the type of reference, which is always 'TODAY'.",
      default: 'TODAY',
    }),
    second: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the second within the minute.',
      }),
    ),
  },
  { example: null, title: 'TODAY' },
)

export const WeekReferenceSchema = t.Object(
  {
    dayOfWeek: t.UnionEnum(
      ['FRIDAY', 'MONDAY', 'SATURDAY', 'SUNDAY', 'THURSDAY', 'TUESDAY', 'WEDNESDAY'],
      {
        example: null,
        description:
          "A string representing the day of the week. Valid values include 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', and 'SUNDAY'.",
        default: undefined,
      },
    ),
    hour: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the hour of the day.',
      }),
    ),
    millisecond: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the millisecond within the second.',
      }),
    ),
    minute: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the minute within the hour.',
      }),
    ),
    referenceType: t.Literal('WEEK', {
      example: null,
      description: "A string indicating the type of reference, which is 'WEEK' by default.",
      default: 'WEEK',
    }),
    second: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the second within the minute.',
      }),
    ),
  },
  { example: null, title: 'WEEK' },
)

export const MonthReferenceSchema = t.Object(
  {
    day: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer representing the day of the month.',
    }),
    hour: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the hour of the day.',
      }),
    ),
    millisecond: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the millisecond within the second.',
      }),
    ),
    minute: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the minute within the hour.',
      }),
    ),
    referenceType: t.Literal('MONTH', {
      example: null,
      description:
        "A string that specifies the type of reference, which is 'MONTH' for this component.",
      default: 'MONTH',
    }),
    second: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the second within the minute.',
      }),
    ),
  },
  { example: null, title: 'MONTH' },
)

export const QuarterReferenceSchema = t.Object(
  {
    day: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer representing the day of the month.',
    }),
    hour: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the hour of the day.',
      }),
    ),
    millisecond: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the millisecond of the second.',
      }),
    ),
    minute: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the minute of the hour.',
      }),
    ),
    month: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer representing the month of the quarter.',
    }),
    referenceType: t.Literal('QUARTER', {
      example: null,
      description: "A string that specifies the type of reference. The default value is 'QUARTER'.",
      default: 'QUARTER',
    }),
    second: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the second of the minute.',
      }),
    ),
  },
  { example: null, title: 'QUARTER' },
)

export const FiscalQuarterSchema = t.Object(
  {
    day: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer representing the day of the fiscal quarter.',
    }),
    hour: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the hour of the day.',
      }),
    ),
    millisecond: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the millisecond within the second.',
      }),
    ),
    minute: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the minute within the hour.',
      }),
    ),
    month: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer representing the month of the fiscal quarter.',
    }),
    referenceType: t.Literal('FISCAL_QUARTER', {
      example: null,
      description:
        "A string that indicates the type of reference, which is 'FISCAL_QUARTER' for this component.",
      default: 'FISCAL_QUARTER',
    }),
    second: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the second within the minute.',
      }),
    ),
  },
  { example: null, title: 'FISCAL_QUARTER' },
)

export const YearReferenceSchema = t.Object(
  {
    day: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer representing the day of the month.',
    }),
    hour: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the hour of the day.',
      }),
    ),
    millisecond: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the millisecond within the second.',
      }),
    ),
    minute: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the minute within the hour.',
      }),
    ),
    month: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer representing the month of the year.',
    }),
    referenceType: t.Literal('YEAR', {
      example: null,
      description: "A string indicating the type of reference, which is 'YEAR' by default.",
      default: 'YEAR',
    }),
    second: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the second within the minute.',
      }),
    ),
  },
  { example: null, title: 'YEAR' },
)

export const FiscalYearSchema = t.Object(
  {
    day: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer representing the day of the fiscal year.',
    }),
    hour: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the hour component of the time.',
      }),
    ),
    millisecond: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the millisecond component of the time.',
      }),
    ),
    minute: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the minute component of the time.',
      }),
    ),
    month: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer representing the month of the fiscal year.',
    }),
    referenceType: t.Literal('FISCAL_YEAR', {
      example: null,
      description: "A string indicating the type of reference, defaulting to 'FISCAL_YEAR'.",
      default: 'FISCAL_YEAR',
    }),
    second: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the second component of the time.',
      }),
    ),
  },
  { example: null, title: 'FISCAL_YEAR' },
)

export const IndexOffsetSchema = t.Object(
  {
    days: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the number of days for the time offset.',
      }),
    ),
    hours: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the number of hours for the time offset.',
      }),
    ),
    milliseconds: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the number of milliseconds for the time offset.',
      }),
    ),
    minutes: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the number of minutes for the time offset.',
      }),
    ),
    months: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the number of months for the time offset.',
      }),
    ),
    quarters: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the number of quarters for the time offset.',
      }),
    ),
    seconds: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the number of seconds for the time offset.',
      }),
    ),
    weeks: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the number of weeks for the time offset.',
      }),
    ),
    years: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the number of years for the time offset.',
      }),
    ),
  },
  { example: null },
)

export const IndexedTimePointSchema = t.Object(
  {
    indexReference: t.Union(
      [
        NowReferenceSchema,
        TodayReferenceSchema,
        WeekReferenceSchema,
        MonthReferenceSchema,
        QuarterReferenceSchema,
        FiscalQuarterSchema,
        YearReferenceSchema,
        FiscalYearSchema,
      ],
      {
        example: null,
        description:
          'An object that serves as the reference point for the indexed time, which can be one of several types such as NowReference, TodayReference, WeekReference, MonthReference, QuarterReference, FiscalQuarter, YearReference, or FiscalYear.',
      },
    ),
    offset: t.Optional(IndexOffsetSchema),
    shouldGenerateRefreshTime: t.Optional(
      t.Boolean({
        example: null,
        description: 'A boolean indicating whether a refresh time should be generated.',
      }),
    ),
    timeType: t.Literal('INDEXED', {
      example: null,
      description: "A string indicating the type of time point, defaulting to 'INDEXED'.",
      default: 'INDEXED',
    }),
    timezoneSource: t.UnionEnum(['CUSTOM', 'PORTAL', 'USER'], {
      example: null,
      description:
        "A string specifying the source of the timezone, with possible values including 'CUSTOM', 'USER', and 'PORTAL'.",
      default: undefined,
    }),
    zoneId: t.String({
      example: null,
      description: 'A string representing the identifier of the timezone.',
    }),
  },
  { example: null, title: 'INDEXED' },
)

export const PropertyReferencedTimeSchema = t.Object(
  {
    property: t.String({
      example: null,
      description: 'A string that indicates the property name used for referencing the time.',
    }),
    referenceType: t.UnionEnum(
      [
        'ANNIVERSARY',
        'ANNIVERSARY_WITH_ZONE_SAME_LOCAL_CONVERSION',
        'UPDATED_AT',
        'VALUE',
        'VALUE_WITH_ZONE_SAME_LOCAL_CONVERSION',
      ],
      {
        example: null,
        description:
          "A string that defines the type of reference, with valid values including 'VALUE', 'UPDATED_AT', 'ANNIVERSARY', 'VALUE_WITH_ZONE_SAME_LOCAL_CONVERSION', and 'ANNIVERSARY_WITH_ZONE_SAME_LOCAL_CONVERSION'.",
        default: undefined,
      },
    ),
    timeType: t.Literal('PROPERTY_REFERENCED', {
      example: null,
      description:
        "A string indicating the type of time reference, with a default value of 'PROPERTY_REFERENCED'.",
      default: 'PROPERTY_REFERENCED',
    }),
    timezoneSource: t.UnionEnum(['CUSTOM', 'PORTAL', 'USER'], {
      example: null,
      description:
        "A string specifying the source of the timezone, which can be 'CUSTOM', 'USER', or 'PORTAL'.",
      default: undefined,
    }),
    zoneId: t.String({
      example: null,
      description: 'A string representing the identifier of the timezone.',
    }),
  },
  { example: null, title: 'PROPERTY_REFERENCED' },
)

export const TimePointOperationSchema = t.Object(
  {
    defaultValue: t.Optional(
      t.String({
        example: null,
        description: 'A string indicating the default value used in the operation.',
      }),
    ),
    endpointBehavior: t.UnionEnum(['EXCLUSIVE', 'INCLUSIVE'], {
      example: null,
      description:
        "A string indicating the endpoint behavior, with possible values 'INCLUSIVE' and 'EXCLUSIVE'.",
      default: undefined,
    }),
    includeObjectsWithNoValueSet: t.Boolean({
      example: null,
      description: 'A boolean indicating whether to include objects with no value set.',
    }),
    operationType: t.String({
      example: null,
      description: 'A string indicating the type of operation.',
    }),
    operator: t.UnionEnum(['IS_AFTER', 'IS_BEFORE'], {
      example: null,
      description:
        "A string specifying the operator used in the operation, with possible values 'IS_BEFORE' and 'IS_AFTER'.",
      default: undefined,
    }),
    operatorName: t.String({
      example: null,
      description: 'A string representing the name of the operator.',
    }),
    propertyParser: t.UnionEnum(
      [
        'ANNIVERSARY',
        'ANNIVERSARY_WITH_ZONE_SAME_LOCAL_CONVERSION',
        'UPDATED_AT',
        'VALUE',
        'VALUE_WITH_ZONE_SAME_LOCAL_CONVERSION',
      ],
      {
        example: null,
        description:
          "A string specifying the property parser, with possible values 'VALUE', 'UPDATED_AT', 'ANNIVERSARY', 'VALUE_WITH_ZONE_SAME_LOCAL_CONVERSION', and 'ANNIVERSARY_WITH_ZONE_SAME_LOCAL_CONVERSION'.",
        default: undefined,
      },
    ),
    propertyType: t.Literal('timepoint', {
      example: null,
      description: "A string indicating the type of property, defaulting to 'timepoint'.",
      default: 'timepoint',
    }),
    renderSpec: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the rendering specification.',
      }),
    ),
    timePoint: t.Union([DatePointSchema, IndexedTimePointSchema, PropertyReferencedTimeSchema], {
      example: null,
      description:
        'A reference to a time point, which can be a DatePoint, IndexedTimePoint, or PropertyReferencedTime.',
    }),
    type: t.String({
      example: null,
      description: 'A string representing the type of the operation.',
    }),
  },
  { example: null, title: 'timepoint' },
)

export const RangedTimeOperationSchema = t.Object(
  {
    defaultValue: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the default value for the operation.',
      }),
    ),
    includeObjectsWithNoValueSet: t.Boolean({
      example: null,
      description: 'A boolean indicating whether to include objects that have no value set.',
    }),
    lowerBoundEndpointBehavior: t.UnionEnum(['EXCLUSIVE', 'INCLUSIVE'], {
      example: null,
      description:
        "A string indicating the behavior of the lower bound endpoint, with valid values 'INCLUSIVE' and 'EXCLUSIVE'.",
      default: undefined,
    }),
    lowerBoundTimePoint: t.Union(
      [DatePointSchema, IndexedTimePointSchema, PropertyReferencedTimeSchema],
      {
        example: null,
        description:
          'The lower bound time point for the operation, which can be a DatePoint, IndexedTimePoint, or PropertyReferencedTime.',
      },
    ),
    operationType: t.String({
      example: null,
      description: 'A string indicating the type of operation being performed.',
    }),
    operator: t.UnionEnum(['IS_BETWEEN', 'IS_NOT_BETWEEN'], {
      example: null,
      description:
        "A string representing the operator used in the operation. Valid values include 'IS_BETWEEN' and 'IS_NOT_BETWEEN'.",
      default: undefined,
    }),
    operatorName: t.String({
      example: null,
      description: 'A string representing the name of the operator used in the operation.',
    }),
    propertyParser: t.UnionEnum(
      [
        'ANNIVERSARY',
        'ANNIVERSARY_WITH_ZONE_SAME_LOCAL_CONVERSION',
        'UPDATED_AT',
        'VALUE',
        'VALUE_WITH_ZONE_SAME_LOCAL_CONVERSION',
      ],
      {
        example: null,
        description:
          "A string that specifies the parser for the property. Valid values include 'VALUE', 'UPDATED_AT', 'ANNIVERSARY', 'VALUE_WITH_ZONE_SAME_LOCAL_CONVERSION', and 'ANNIVERSARY_WITH_ZONE_SAME_LOCAL_CONVERSION'.",
        default: undefined,
      },
    ),
    propertyType: t.Literal('rangedtime', {
      example: null,
      description:
        "A string that specifies the type of property, with a default value of 'rangedtime'.",
      default: 'rangedtime',
    }),
    renderSpec: t.Optional(
      t.String({
        example: null,
        description: 'A string that provides specifications for rendering.',
      }),
    ),
    type: t.String({
      example: null,
      description: 'A string indicating the type of the operation.',
    }),
    upperBoundEndpointBehavior: t.UnionEnum(['EXCLUSIVE', 'INCLUSIVE'], {
      example: null,
      description:
        "A string indicating the behavior of the upper bound endpoint, with valid values 'INCLUSIVE' and 'EXCLUSIVE'.",
      default: undefined,
    }),
    upperBoundTimePoint: t.Union(
      [DatePointSchema, IndexedTimePointSchema, PropertyReferencedTimeSchema],
      {
        example: null,
        description:
          'The upper bound time point for the operation, which can be a DatePoint, IndexedTimePoint, or PropertyReferencedTime.',
      },
    ),
  },
  { example: null, title: 'rangedtime' },
)

export const AllPropertyTypesOperationSchema = t.Object(
  {
    coalescingRefineBy: t.Union([NumOccurrencesRefineBySchema, SetOccurrencesRefineBySchema], {
      example: null,
      description:
        'An object used to refine the operation by coalescing, which can be one of several types such as NumOccurrencesRefineBy or SetOccurrencesRefineBy.',
    }),
    defaultValue: t.Optional(
      t.String({
        example: null,
        description: 'A string specifying the default value for the operation.',
      }),
    ),
    includeObjectsWithNoValueSet: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether objects with no value set should be included in the operation.',
    }),
    operationType: t.String({
      example: null,
      description: 'A string indicating the type of operation being performed.',
    }),
    operator: t.UnionEnum(['IS_BLANK', 'IS_KNOWN', 'IS_NOT_BLANK', 'IS_UNKNOWN'], {
      example: null,
      description:
        "A string representing the operation to be performed, with valid values including 'IS_KNOWN', 'IS_UNKNOWN', 'IS_BLANK', and 'IS_NOT_BLANK'.",
      default: undefined,
    }),
    operatorName: t.String({
      example: null,
      description: 'A string representing the name of the operator used in the operation.',
    }),
    propertyType: t.Literal('alltypes', {
      example: null,
      description: "A string indicating the type of property, with a default value of 'alltypes'.",
      default: 'alltypes',
    }),
    pruningRefineBy: t.Optional(
      t.Union(
        [
          RelativeComparativeTimestampRefineBySchema,
          RelativeRangedTimestampRefineBySchema,
          AbsoluteComparativeTimestampRefineBySchema,
          AbsoluteRangedTimestampRefineBySchema,
          AllHistoryRefineBySchema,
          TimePointOperationSchema,
          RangedTimeOperationSchema,
        ],
        {
          example: null,
          description:
            'An object used to refine the operation by pruning, which can be one of several types such as RelativeComparativeTimestampRefineBy or AbsoluteRangedTimestampRefineBy.',
        },
      ),
    ),
    renderSpec: t.Optional(
      t.String({
        example: null,
        description: 'A string providing specifications for rendering the operation.',
      }),
    ),
  },
  { example: null, title: 'alltypes' },
)

export const AssociationDefinitionSchema = t.Object(
  {
    allowsCustomLabels: t.Boolean({
      example: null,
      description: 'A boolean indicating if custom labels are allowed for this association.',
    }),
    cardinality: t.UnionEnum(['ONE_TO_MANY', 'ONE_TO_ONE'], {
      example: null,
      description:
        "The nature of the association in terms of cardinality, which can be 'ONE_TO_ONE' or 'ONE_TO_MANY'.",
      default: undefined,
    }),
    category: t.UnionEnum(['HUBSPOT_DEFINED', 'INTEGRATOR_DEFINED', 'USER_DEFINED', 'WORK'], {
      example: null,
      description:
        "The category of the association, indicating whether it is defined by HubSpot, the user, an integrator, or for work purposes. Valid values include 'HUBSPOT_DEFINED', 'USER_DEFINED', 'INTEGRATOR_DEFINED', and 'WORK'.",
      default: undefined,
    }),
    fromObjectType: t.Optional(
      t.UnionEnum(
        [
          'ABANDONED_CART',
          'ACCEPTANCE_TEST',
          'AD',
          'AD_ACCOUNT',
          'AD_CAMPAIGN',
          'AD_GROUP',
          'AI_FORECAST',
          'ALL_PAGES',
          'APPROVAL',
          'APPROVAL_STEP',
          'ATTRIBUTION',
          'AUDIENCE',
          'AUTOMATION_JOURNEY',
          'AUTOMATION_PLATFORM_FLOW',
          'AUTOMATION_PLATFORM_FLOW_ACTION',
          'BET_ALERT',
          'BET_DELIVERABLE_SERVICE',
          'BLOG_LISTING_PAGE',
          'BLOG_POST',
          'CALL',
          'CAMPAIGN',
          'CAMPAIGN_BUDGET_ITEM',
          'CAMPAIGN_SPEND_ITEM',
          'CAMPAIGN_STEP',
          'CAMPAIGN_TEMPLATE',
          'CAMPAIGN_TEMPLATE_STEP',
          'CART',
          'CASE_STUDY',
          'CHATFLOW',
          'CLIP',
          'CMS_URL',
          'COMBO_EVENT_CONFIGURATION',
          'COMMERCE_PAYMENT',
          'COMMUNICATION',
          'COMPANY',
          'CONTACT',
          'CONTACT_CREATE_ATTRIBUTION',
          'CONTENT',
          'CONTENT_AUDIT',
          'CONTENT_AUDIT_PAGE',
          'CONVERSATION',
          'CONVERSATION_INBOX',
          'CONVERSATION_SESSION',
          'CRM_OBJECTS_DUMMY_TYPE',
          'CRM_PIPELINES_DUMMY_TYPE',
          'CTA',
          'CTA_VARIANT',
          'DATA_PRIVACY_CONSENT',
          'DATA_SYNC_STATE',
          'DEAL',
          'DEAL_CREATE_ATTRIBUTION',
          'DEAL_REGISTRATION',
          'DEAL_SPLIT',
          'DISCOUNT',
          'DISCOUNT_CODE',
          'DISCOUNT_TEMPLATE',
          'EMAIL',
          'ENGAGEMENT',
          'EXPORT',
          'EXTERNAL_WEB_URL',
          'FEE',
          'FEEDBACK_SUBMISSION',
          'FEEDBACK_SURVEY',
          'FILE_MANAGER_FILE',
          'FILE_MANAGER_FOLDER',
          'FOLDER',
          'FORECAST',
          'FORM',
          'FORM_SUBMISSION_INBOUNDDB',
          'GOAL_TARGET',
          'GOAL_TARGET_GROUP',
          'GOAL_TEMPLATE',
          'GSC_PROPERTY',
          'HUB',
          'IMPORT',
          'INVOICE',
          'KEYWORD',
          'KNOWLEDGE_ARTICLE',
          'LANDING_PAGE',
          'LEAD',
          'LINE_ITEM',
          'MARKETING_CALENDAR',
          'MARKETING_CAMPAIGN_UTM',
          'MARKETING_EMAIL',
          'MARKETING_EVENT',
          'MARKETING_EVENT_ATTENDANCE',
          'MARKETING_SMS',
          'MEDIA_BRIDGE',
          'MEETING_EVENT',
          'MIC',
          'NOTE',
          'OBJECT_LIST',
          'ORDER',
          'OWNER',
          'PARTNER_ACCOUNT',
          'PARTNER_CLIENT',
          'PARTNER_CLIENT_REVENUE',
          'PARTNER_SERVICE',
          'PAYMENT_LINK',
          'PAYMENT_SCHEDULE',
          'PAYMENT_SCHEDULE_INSTALLMENT',
          'PERMISSIONS_TESTING',
          'PLAYBOOK',
          'PLAYBOOK_QUESTION',
          'PLAYBOOK_SUBMISSION',
          'PLAYBOOK_SUBMISSION_ANSWER',
          'PLAYLIST',
          'PLAYLIST_FOLDER',
          'PODCAST_EPISODE',
          'PORTAL',
          'PORTAL_OBJECT_SYNC_MESSAGE',
          'POSTAL_MAIL',
          'PRIVACY_SCANNER_COOKIE',
          'PRODUCT',
          'PRODUCT_OR_FOLDER',
          'PROPERTY_INFO',
          'PROSPECTING_AGENT_CONTACT_ASSIGNMENT',
          'PUBLISHING_TASK',
          'QUARANTINED_SUBMISSION',
          'QUOTA',
          'QUOTE',
          'QUOTE_FIELD',
          'QUOTE_MODULE',
          'QUOTE_MODULE_FIELD',
          'QUOTE_TEMPLATE',
          'RESTORABLE_CRM_OBJECT',
          'ROSTER',
          'ROSTER_MEMBER',
          'SALES_DOCUMENT',
          'SALES_TASK',
          'SALES_WORKLOAD',
          'SALESFORCE_SYNC_ERROR',
          'SCHEDULING_PAGE',
          'SCHEMAS_BACKEND_TEST',
          'SCORE_CONFIGURATION',
          'SEQUENCE',
          'SEQUENCE_ENROLLMENT',
          'SEQUENCE_STEP',
          'SEQUENCE_STEP_ENROLLMENT',
          'SERVICE',
          'SITE_PAGE',
          'SNIPPET',
          'SOCIAL_BROADCAST',
          'SOCIAL_CHANNEL',
          'SOCIAL_POST',
          'SOCIAL_PROFILE',
          'SOX_PROTECTED_DUMMY_TYPE',
          'SOX_PROTECTED_TEST_TYPE',
          'SUBMISSION_TAG',
          'SUBSCRIPTION',
          'TASK',
          'TASK_TEMPLATE',
          'TAX',
          'TEMPLATE',
          'TICKET',
          'UNKNOWN',
          'UNSUBSCRIBE',
          'USER',
          'VIEW',
          'VIEW_BLOCK',
          'WEB_INTERACTIVE',
        ],
        {
          example: null,
          description:
            "The type of object from which the association originates. Valid values include various HubSpot object types such as 'CONTACT', 'COMPANY', 'DEAL', etc.",
          default: undefined,
        },
      ),
    ),
    fromObjectTypeId: t.String({
      example: null,
      description: 'The object type ID from which the association originates.',
    }),
    hasAllAssociatedObjects: t.Boolean({
      example: null,
      description:
        'A boolean indicating if all associated objects are included in the association.',
    }),
    hasCascadingDeletes: t.Boolean({
      example: null,
      description: 'A boolean indicating if cascading deletes are enabled for this association.',
    }),
    hasUserEnforcedMaxFromObjectIds: t.Boolean({
      example: null,
      description:
        "A boolean indicating if there is a user-enforced maximum on the number of 'from' object IDs.",
    }),
    hasUserEnforcedMaxToObjectIds: t.Boolean({
      example: null,
      description:
        "A boolean indicating if there is a user-enforced maximum on the number of 'to' object IDs.",
    }),
    hidden: t.Boolean({
      example: null,
      description: 'A boolean indicating if the association is hidden.',
    }),
    hiddenReason: t.Optional(
      t.UnionEnum(['DEFAULT', 'INTERNAL', 'USER_CONFIGURED'], {
        example: null,
        description:
          "The reason why the association is hidden, if applicable. Valid values include 'DEFAULT', 'INTERNAL', and 'USER_CONFIGURED'.",
        default: undefined,
      }),
    ),
    id: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'The unique identifier for this association definition.',
    }),
    inverseAllowsCustomLabels: t.Boolean({
      example: null,
      description: 'A boolean indicating if custom labels are allowed for the inverse association.',
    }),
    inverseCardinality: t.UnionEnum(['ONE_TO_MANY', 'ONE_TO_ONE'], {
      example: null,
      description:
        "The cardinality of the inverse association, which can also be 'ONE_TO_ONE' or 'ONE_TO_MANY'.",
      default: undefined,
    }),
    inverseHasAllAssociatedObjects: t.Boolean({
      example: null,
      description:
        'A boolean indicating if all associated objects are included in the inverse association.',
    }),
    inverseId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'The unique identifier for the inverse of this association definition.',
    }),
    inverseLabel: t.Optional(
      t.String({
        example: null,
        description: 'A human-readable label for the inverse association.',
      }),
    ),
    inverseName: t.String({ example: null, description: 'The name of the inverse association.' }),
    isDefault: t.Boolean({
      example: null,
      description: 'A boolean indicating if this association is the default association.',
    }),
    isInversePrimary: t.Boolean({
      example: null,
      description: 'A boolean indicating if the inverse association is the primary association.',
    }),
    isPrimary: t.Boolean({
      example: null,
      description: 'A boolean indicating if this association is the primary association.',
    }),
    label: t.Optional(
      t.String({ example: null, description: 'A human-readable label for the association.' }),
    ),
    maxFromObjectIds: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description:
        "The maximum number of object IDs that can be associated in the 'from' direction.",
    }),
    maxToObjectIds: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: "The maximum number of object IDs that can be associated in the 'to' direction.",
    }),
    name: t.String({ example: null, description: 'The name of the association.' }),
    portalUniqueIdentifier: t.String({
      example: null,
      description: 'A unique identifier for the association within the portal.',
    }),
    readOnly: t.Boolean({
      example: null,
      description: 'A boolean indicating if the association is read-only.',
    }),
    toObjectType: t.Optional(
      t.UnionEnum(
        [
          'ABANDONED_CART',
          'ACCEPTANCE_TEST',
          'AD',
          'AD_ACCOUNT',
          'AD_CAMPAIGN',
          'AD_GROUP',
          'AI_FORECAST',
          'ALL_PAGES',
          'APPROVAL',
          'APPROVAL_STEP',
          'ATTRIBUTION',
          'AUDIENCE',
          'AUTOMATION_JOURNEY',
          'AUTOMATION_PLATFORM_FLOW',
          'AUTOMATION_PLATFORM_FLOW_ACTION',
          'BET_ALERT',
          'BET_DELIVERABLE_SERVICE',
          'BLOG_LISTING_PAGE',
          'BLOG_POST',
          'CALL',
          'CAMPAIGN',
          'CAMPAIGN_BUDGET_ITEM',
          'CAMPAIGN_SPEND_ITEM',
          'CAMPAIGN_STEP',
          'CAMPAIGN_TEMPLATE',
          'CAMPAIGN_TEMPLATE_STEP',
          'CART',
          'CASE_STUDY',
          'CHATFLOW',
          'CLIP',
          'CMS_URL',
          'COMBO_EVENT_CONFIGURATION',
          'COMMERCE_PAYMENT',
          'COMMUNICATION',
          'COMPANY',
          'CONTACT',
          'CONTACT_CREATE_ATTRIBUTION',
          'CONTENT',
          'CONTENT_AUDIT',
          'CONTENT_AUDIT_PAGE',
          'CONVERSATION',
          'CONVERSATION_INBOX',
          'CONVERSATION_SESSION',
          'CRM_OBJECTS_DUMMY_TYPE',
          'CRM_PIPELINES_DUMMY_TYPE',
          'CTA',
          'CTA_VARIANT',
          'DATA_PRIVACY_CONSENT',
          'DATA_SYNC_STATE',
          'DEAL',
          'DEAL_CREATE_ATTRIBUTION',
          'DEAL_REGISTRATION',
          'DEAL_SPLIT',
          'DISCOUNT',
          'DISCOUNT_CODE',
          'DISCOUNT_TEMPLATE',
          'EMAIL',
          'ENGAGEMENT',
          'EXPORT',
          'EXTERNAL_WEB_URL',
          'FEE',
          'FEEDBACK_SUBMISSION',
          'FEEDBACK_SURVEY',
          'FILE_MANAGER_FILE',
          'FILE_MANAGER_FOLDER',
          'FOLDER',
          'FORECAST',
          'FORM',
          'FORM_SUBMISSION_INBOUNDDB',
          'GOAL_TARGET',
          'GOAL_TARGET_GROUP',
          'GOAL_TEMPLATE',
          'GSC_PROPERTY',
          'HUB',
          'IMPORT',
          'INVOICE',
          'KEYWORD',
          'KNOWLEDGE_ARTICLE',
          'LANDING_PAGE',
          'LEAD',
          'LINE_ITEM',
          'MARKETING_CALENDAR',
          'MARKETING_CAMPAIGN_UTM',
          'MARKETING_EMAIL',
          'MARKETING_EVENT',
          'MARKETING_EVENT_ATTENDANCE',
          'MARKETING_SMS',
          'MEDIA_BRIDGE',
          'MEETING_EVENT',
          'MIC',
          'NOTE',
          'OBJECT_LIST',
          'ORDER',
          'OWNER',
          'PARTNER_ACCOUNT',
          'PARTNER_CLIENT',
          'PARTNER_CLIENT_REVENUE',
          'PARTNER_SERVICE',
          'PAYMENT_LINK',
          'PAYMENT_SCHEDULE',
          'PAYMENT_SCHEDULE_INSTALLMENT',
          'PERMISSIONS_TESTING',
          'PLAYBOOK',
          'PLAYBOOK_QUESTION',
          'PLAYBOOK_SUBMISSION',
          'PLAYBOOK_SUBMISSION_ANSWER',
          'PLAYLIST',
          'PLAYLIST_FOLDER',
          'PODCAST_EPISODE',
          'PORTAL',
          'PORTAL_OBJECT_SYNC_MESSAGE',
          'POSTAL_MAIL',
          'PRIVACY_SCANNER_COOKIE',
          'PRODUCT',
          'PRODUCT_OR_FOLDER',
          'PROPERTY_INFO',
          'PROSPECTING_AGENT_CONTACT_ASSIGNMENT',
          'PUBLISHING_TASK',
          'QUARANTINED_SUBMISSION',
          'QUOTA',
          'QUOTE',
          'QUOTE_FIELD',
          'QUOTE_MODULE',
          'QUOTE_MODULE_FIELD',
          'QUOTE_TEMPLATE',
          'RESTORABLE_CRM_OBJECT',
          'ROSTER',
          'ROSTER_MEMBER',
          'SALES_DOCUMENT',
          'SALES_TASK',
          'SALES_WORKLOAD',
          'SALESFORCE_SYNC_ERROR',
          'SCHEDULING_PAGE',
          'SCHEMAS_BACKEND_TEST',
          'SCORE_CONFIGURATION',
          'SEQUENCE',
          'SEQUENCE_ENROLLMENT',
          'SEQUENCE_STEP',
          'SEQUENCE_STEP_ENROLLMENT',
          'SERVICE',
          'SITE_PAGE',
          'SNIPPET',
          'SOCIAL_BROADCAST',
          'SOCIAL_CHANNEL',
          'SOCIAL_POST',
          'SOCIAL_PROFILE',
          'SOX_PROTECTED_DUMMY_TYPE',
          'SOX_PROTECTED_TEST_TYPE',
          'SUBMISSION_TAG',
          'SUBSCRIPTION',
          'TASK',
          'TASK_TEMPLATE',
          'TAX',
          'TEMPLATE',
          'TICKET',
          'UNKNOWN',
          'UNSUBSCRIBE',
          'USER',
          'VIEW',
          'VIEW_BLOCK',
          'WEB_INTERACTIVE',
        ],
        {
          example: null,
          description:
            "The type of object to which the association points. Valid values include various HubSpot object types such as 'CONTACT', 'COMPANY', 'DEAL', etc.",
          default: undefined,
        },
      ),
    ),
    toObjectTypeId: t.String({
      example: null,
      description: 'The object type ID to which the association points.',
    }),
  },
  { example: null, description: 'The definition of an association' },
)

export const BehavioralEventHttpCompletionRequestSchema = t.Object(
  {
    email: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the email address associated with the event.',
      }),
    ),
    eventName: t.String({
      example: null,
      description: 'A string representing the name of the event. This is a required property.',
    }),
    objectId: t.Optional(
      t.String({
        example: null,
        description:
          'A string representing the unique identifier of the object associated with the event.',
      }),
    ),
    occurredAt: t.Optional(
      t.Date({
        example: null,
        description:
          'A string representing the date and time when the event occurred, in ISO 8601 format.',
      }),
    ),
    properties: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description:
        'An object containing key-value pairs of additional properties related to the event. This is a required property.',
    }),
    utk: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the unique tracking key associated with the event.',
      }),
    ),
    uuid: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the universally unique identifier for the event.',
      }),
    ),
  },
  { example: null },
)

export const BatchedBehavioralEventHttpCompletionRequestSchema = t.Object(
  {
    inputs: t.Array(BehavioralEventHttpCompletionRequestSchema, {
      example: null,
      description:
        'An array of BehavioralEventHttpCompletionRequest objects, each representing an individual behavioral event completion request to be processed in the batch. This property is required.',
    }),
  },
  { example: null },
)

export const BehavioralEventTypeDefinitionLabelsSchema = t.Object(
  {
    plural: t.Optional(
      t.String({
        example: null,
        description: 'The plural form of the label for the event type. This is a string.',
      }),
    ),
    singular: t.String({
      example: null,
      description:
        'The singular form of the label for the event type. This is a string and is required.',
    }),
  },
  { example: null },
)

export const BoolPropertyOperationSchema = t.Object(
  {
    defaultValue: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the default value for the operation.',
      }),
    ),
    includeObjectsWithNoValueSet: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether to include objects that have no value set for the property.',
    }),
    operationType: t.String({
      example: null,
      description: 'A string indicating the type of operation being performed.',
    }),
    operator: t.UnionEnum(
      ['HAS_EVER_BEEN_EQUAL_TO', 'HAS_NEVER_BEEN_EQUAL_TO', 'IS_EQUAL_TO', 'IS_NOT_EQUAL_TO'],
      {
        example: null,
        description:
          "A string representing the operation to be performed, with valid values including 'IS_EQUAL_TO', 'IS_NOT_EQUAL_TO', 'HAS_EVER_BEEN_EQUAL_TO', and 'HAS_NEVER_BEEN_EQUAL_TO'.",
        default: undefined,
      },
    ),
    operatorName: t.String({
      example: null,
      description: 'A string representing the name of the operator used in the operation.',
    }),
    propertyType: t.Literal('bool', {
      example: null,
      description: "A string indicating the type of property, with a default value of 'bool'.",
      default: 'bool',
    }),
    renderSpec: t.Optional(
      t.String({
        example: null,
        description: 'A string specifying the rendering specification for the operation.',
      }),
    ),
    value: t.Boolean({
      example: null,
      description: 'A boolean indicating the value to be used in the operation.',
    }),
  },
  { example: null, title: 'bool' },
)

export const CalendarDatePropertyOperationSchema = t.Object(
  {
    defaultValue: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the default value for the operation.',
      }),
    ),
    fiscalYearStart: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          example: null,
          description:
            "A string that defines the starting month of the fiscal year, with options such as 'JANUARY', 'FEBRUARY', 'MARCH', etc.",
          default: undefined,
        },
      ),
    ),
    includeObjectsWithNoValueSet: t.Boolean({
      example: null,
      description:
        'A boolean that determines whether objects with no value set should be included in the operation.',
    }),
    operationType: t.String({
      example: null,
      description: 'A string that specifies the type of operation being performed.',
    }),
    operator: t.UnionEnum(
      [
        'IN_LAST_TIME_UNIT',
        'IN_LAST_TIME_UNIT_SO_FAR',
        'IN_NEXT_TIME_UNIT',
        'IN_THIS_TIME_UNIT',
        'IN_THIS_TIME_UNIT_SO_FAR',
      ],
      {
        example: null,
        description:
          "A string that indicates the operation to be performed, with possible values including 'IN_THIS_TIME_UNIT', 'IN_THIS_TIME_UNIT_SO_FAR', 'IN_NEXT_TIME_UNIT', 'IN_LAST_TIME_UNIT', and 'IN_LAST_TIME_UNIT_SO_FAR'.",
        default: undefined,
      },
    ),
    operatorName: t.String({
      example: null,
      description: 'A string representing the name of the operator used in the operation.',
    }),
    propertyType: t.Literal('calendar-date', {
      example: null,
      description:
        "A string that specifies the type of property operation, defaulting to 'calendar-date'.",
      default: 'calendar-date',
    }),
    renderSpec: t.Optional(
      t.String({
        example: null,
        description: 'A string specifying the rendering specification for the operation.',
      }),
    ),
    timeUnit: t.UnionEnum(['DAY', 'MONTH', 'QUARTER', 'WEEK', 'YEAR'], {
      example: null,
      description:
        "A string representing the unit of time for the operation, which can be 'DAY', 'WEEK', 'MONTH', 'QUARTER', or 'YEAR'.",
      default: undefined,
    }),
    timeUnitCount: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer specifying the number of time units to consider in the operation.',
    }),
    useFiscalYear: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the fiscal year should be used in the operation.',
    }),
  },
  { example: null, title: 'calendar-date' },
)

export const NextPageSchema = t.Object(
  {
    after: t.String({
      example: null,
      description:
        'A string token used as a cursor to fetch the next page of results. This token is typically returned in the response of a paginated API call.',
    }),
    link: t.Optional(
      t.String({
        example: null,
        description:
          'A URL string that points to the next page of results. Clients can use this link to make a request for the subsequent set of data.',
      }),
    ),
  },
  {
    example: null,
    description:
      'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
  },
)

export const PreviousPageSchema = t.Object(
  {
    before: t.String({
      example: null,
      description: 'A string token used as a cursor to fetch the previous page of results.',
    }),
    link: t.Optional(
      t.String({
        example: null,
        description: 'A URL string that provides the link to access the previous page of results.',
      }),
    ),
  },
  {
    example: null,
    description:
      'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
  },
)

export const PagingSchema = t.Object(
  { next: t.Optional(NextPageSchema), prev: t.Optional(PreviousPageSchema) },
  {
    example: null,
    description:
      'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
  },
)

export const PropertyFilterContextSchema = t.Object(
  {
    objectTypeId: t.String({
      example: null,
      description:
        'A string that uniquely identifies the type of object to which the property filter is applied.',
    }),
  },
  { example: null },
)

export const NumberPropertyOperationSchema = t.Object(
  {
    defaultValue: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the default value for the operation.',
      }),
    ),
    includeObjectsWithNoValueSet: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether objects with no value set should be included in the operation.',
    }),
    operationType: t.String({
      example: null,
      description: 'A string that specifies the type of operation being performed.',
    }),
    operator: t.UnionEnum(
      [
        'HAS_EVER_BEEN_EQUAL_TO',
        'HAS_NEVER_BEEN_EQUAL_TO',
        'IS_EQUAL_TO',
        'IS_GREATER_THAN',
        'IS_GREATER_THAN_OR_EQUAL_TO',
        'IS_LESS_THAN',
        'IS_LESS_THAN_OR_EQUAL_TO',
        'IS_NOT_EQUAL_TO',
      ],
      {
        example: null,
        description:
          "A string representing the operation to be performed on the number property. Valid values include 'IS_EQUAL_TO', 'IS_NOT_EQUAL_TO', 'IS_GREATER_THAN', 'IS_GREATER_THAN_OR_EQUAL_TO', 'IS_LESS_THAN', 'IS_LESS_THAN_OR_EQUAL_TO', 'HAS_EVER_BEEN_EQUAL_TO', and 'HAS_NEVER_BEEN_EQUAL_TO'.",
        default: undefined,
      },
    ),
    operatorName: t.String({
      example: null,
      description: 'A string representing the name of the operator used in the operation.',
    }),
    propertyType: t.Literal('number', {
      example: null,
      description:
        "A string that specifies the type of property operation, with a default value of 'number'.",
      default: 'number',
    }),
    renderSpec: t.Optional(
      t.String({
        example: null,
        description: 'A string that provides specifications for rendering the operation.',
      }),
    ),
    value: t.Number({
      example: null,
      description: 'A number that represents the value to be used in the operation.',
    }),
  },
  { example: null, title: 'number' },
)

export const StringPropertyOperationSchema = t.Object(
  {
    defaultValue: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the default value to be used if no other value is set.',
      }),
    ),
    includeObjectsWithNoValueSet: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether objects with no value set should be included in the operation.',
    }),
    operationType: t.String({
      example: null,
      description: 'A string indicating the type of operation being performed.',
    }),
    operator: t.UnionEnum(
      [
        'CONTAINS',
        'DOES_NOT_CONTAIN',
        'ENDS_WITH',
        'HAS_EVER_BEEN_EQUAL_TO',
        'HAS_EVER_CONTAINED',
        'HAS_NEVER_BEEN_EQUAL_TO',
        'HAS_NEVER_CONTAINED',
        'IS_EQUAL_TO',
        'IS_NOT_EQUAL_TO',
        'STARTS_WITH',
      ],
      {
        example: null,
        description:
          "A string representing the operation to be performed, with valid values including 'IS_EQUAL_TO', 'IS_NOT_EQUAL_TO', 'CONTAINS', 'DOES_NOT_CONTAIN', 'STARTS_WITH', 'ENDS_WITH', 'HAS_EVER_BEEN_EQUAL_TO', 'HAS_NEVER_BEEN_EQUAL_TO', 'HAS_EVER_CONTAINED', and 'HAS_NEVER_CONTAINED'.",
        default: undefined,
      },
    ),
    operatorName: t.String({
      example: null,
      description: 'A string representing the name of the operator.',
    }),
    propertyType: t.Literal('string', {
      example: null,
      description: "A string indicating the type of property, defaulting to 'string'.",
      default: 'string',
    }),
    renderSpec: t.Optional(
      t.String({
        example: null,
        description: 'A string that provides specifications for rendering the operation.',
      }),
    ),
    value: t.String({
      example: null,
      description: 'A string that specifies the value to be used in the operation.',
    }),
  },
  { example: null, title: 'string' },
)

export const DateTimePropertyOperationSchema = t.Object(
  {
    defaultValue: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the default value for the operation.',
      }),
    ),
    includeObjectsWithNoValueSet: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether to include objects that have no value set for the property.',
    }),
    operationType: t.String({
      example: null,
      description: 'A string indicating the type of operation being performed.',
    }),
    operator: t.UnionEnum(
      ['IS_AFTER', 'IS_AFTER_DATE', 'IS_BEFORE', 'IS_BEFORE_DATE', 'IS_EQUAL_TO'],
      {
        example: null,
        description:
          "A string representing the operation to be performed, such as 'IS_BEFORE', 'IS_AFTER', 'IS_EQUAL_TO', 'IS_BEFORE_DATE', or 'IS_AFTER_DATE'.",
        default: undefined,
      },
    ),
    operatorName: t.String({
      example: null,
      description: 'A string representing the name of the operator used in the operation.',
    }),
    propertyType: t.Literal('datetime', {
      example: null,
      description: "A string indicating the type of property, with a default value of 'datetime'.",
      default: 'datetime',
    }),
    renderSpec: t.Optional(
      t.String({
        example: null,
        description: 'A string specifying the rendering specification for the operation.',
      }),
    ),
    requiresTimeZoneConversion: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the operation requires time zone conversion.',
    }),
    timestamp: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'An integer representing the timestamp for the operation, in int64 format.',
    }),
  },
  { example: null, title: 'datetime' },
)

export const RangedDatePropertyOperationSchema = t.Object(
  {
    defaultValue: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the default value for the operation.',
      }),
    ),
    includeObjectsWithNoValueSet: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether to include objects that have no value set for the property.',
    }),
    lowerBoundTimestamp: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'An integer representing the lower bound of the date range as a Unix timestamp in milliseconds.',
    }),
    operationType: t.String({
      example: null,
      description: 'A string representing the type of operation being performed.',
    }),
    operator: t.UnionEnum(['IS_BETWEEN', 'IS_NOT_BETWEEN'], {
      example: null,
      description:
        "A string representing the operation to be performed, with valid values including 'IS_BETWEEN' and 'IS_NOT_BETWEEN'.",
      default: undefined,
    }),
    operatorName: t.String({
      example: null,
      description: 'A string representing the name of the operator used in the operation.',
    }),
    propertyType: t.Literal('datetime-ranged', {
      example: null,
      description: "A string indicating the type of property, defaulting to 'datetime-ranged'.",
      default: 'datetime-ranged',
    }),
    renderSpec: t.Optional(
      t.String({
        example: null,
        description: 'A string specifying the rendering specification for the operation.',
      }),
    ),
    requiresTimeZoneConversion: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether time zone conversion is required for this operation.',
    }),
    upperBoundTimestamp: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'An integer representing the upper bound of the date range as a Unix timestamp in milliseconds.',
    }),
  },
  { example: null, title: 'datetime-ranged' },
)

export const ComparativeDatePropertyOperationSchema = t.Object(
  {
    comparisonPropertyName: t.String({
      example: null,
      description: 'A string specifying the name of the property to be compared against.',
    }),
    defaultComparisonValue: t.Optional(
      t.String({
        example: null,
        description:
          'A string representing the default value to compare against if the comparison property is not set.',
      }),
    ),
    defaultValue: t.Optional(
      t.String({
        example: null,
        description:
          'A string representing the default value to use if no specific comparison value is set.',
      }),
    ),
    includeObjectsWithNoValueSet: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether to include objects that do not have a value set for the property being compared.',
    }),
    operationType: t.String({
      example: null,
      description: 'A string indicating the type of operation being performed.',
    }),
    operator: t.UnionEnum(['IS_AFTER', 'IS_BEFORE'], {
      example: null,
      description:
        "A string representing the comparison operator used in the operation. Valid values include 'IS_BEFORE' and 'IS_AFTER'.",
      default: undefined,
    }),
    operatorName: t.String({
      example: null,
      description: 'A string representing the name of the operator used in the operation.',
    }),
    propertyType: t.Literal('datetime-comparative', {
      example: null,
      description:
        "A string indicating the type of property operation, which is 'datetime-comparative' for this component.",
      default: 'datetime-comparative',
    }),
    renderSpec: t.Optional(
      t.String({
        example: null,
        description: 'A string providing specifications for rendering the operation.',
      }),
    ),
  },
  { example: null, title: 'datetime-comparative' },
)

export const ComparativeBoolPropertyOperationSchema = t.Object(
  {
    comparisonPropertyName: t.String({
      example: null,
      description: 'A string specifying the name of the property to compare against.',
    }),
    defaultValue: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the default value to use if no value is set.',
      }),
    ),
    includeObjectsWithNoValueSet: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether objects with no value set for the property should be included in the operation.',
    }),
    operationType: t.String({
      example: null,
      description: 'A string specifying the type of operation being performed.',
    }),
    operator: t.UnionEnum(['IS_EQUAL_TO', 'IS_NOT_EQUAL_TO'], {
      example: null,
      description:
        "A string representing the comparison operator to be used. Valid values are 'IS_EQUAL_TO' and 'IS_NOT_EQUAL_TO'.",
      default: undefined,
    }),
    operatorName: t.String({
      example: null,
      description: 'A string representing the name of the operator used in the operation.',
    }),
    propertyType: t.Literal('bool-comparative', {
      example: null,
      description:
        "A string indicating the type of property operation, defaulting to 'bool-comparative'.",
      default: 'bool-comparative',
    }),
    renderSpec: t.Optional(
      t.String({
        example: null,
        description:
          'A string that may define how the operation should be rendered, though specifics are not detailed in the spec.',
      }),
    ),
  },
  { example: null, title: 'bool-comparative' },
)

export const ComparativeNumberPropertyOperationSchema = t.Object(
  {
    comparisonPropertyName: t.String({
      example: null,
      description: 'A string representing the name of the property to compare against.',
    }),
    defaultValue: t.Optional(
      t.String({
        example: null,
        description:
          'A string representing the default value to use if no comparison value is set.',
      }),
    ),
    includeObjectsWithNoValueSet: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether to include objects that have no value set for the property being compared.',
    }),
    operationType: t.String({
      example: null,
      description: 'A string representing the type of operation being performed.',
    }),
    operator: t.UnionEnum(
      [
        'IS_EQUAL_TO',
        'IS_GREATER_THAN',
        'IS_GREATER_THAN_OR_EQUAL_TO',
        'IS_LESS_THAN',
        'IS_LESS_THAN_OR_EQUAL_TO',
        'IS_NOT_EQUAL_TO',
      ],
      {
        example: null,
        description:
          "A string representing the comparison operator. Valid values include 'IS_EQUAL_TO', 'IS_NOT_EQUAL_TO', 'IS_GREATER_THAN', 'IS_GREATER_THAN_OR_EQUAL_TO', 'IS_LESS_THAN', and 'IS_LESS_THAN_OR_EQUAL_TO'.",
        default: undefined,
      },
    ),
    operatorName: t.String({
      example: null,
      description: 'A string representing the name of the operator.',
    }),
    propertyType: t.Literal('number-comparative', {
      example: null,
      description:
        "A string indicating the type of property operation. Defaults to 'number-comparative'.",
      default: 'number-comparative',
    }),
    renderSpec: t.Optional(
      t.String({
        example: null,
        description: 'A string that specifies how the operation should be rendered.',
      }),
    ),
  },
  { example: null, title: 'number-comparative' },
)

export const ComparativeStringPropertyOperationSchema = t.Object(
  {
    comparisonPropertyName: t.String({
      example: null,
      description: 'The name of the property to compare against, represented as a string.',
    }),
    defaultValue: t.Optional(
      t.String({
        example: null,
        description:
          'A string representing the default value to use in the operation if no value is set.',
      }),
    ),
    includeObjectsWithNoValueSet: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether to include objects that do not have a value set for the property.',
    }),
    operationType: t.String({
      example: null,
      description: 'A string representing the type of operation being performed.',
    }),
    operator: t.UnionEnum(
      [
        'CONTAINS',
        'DOES_NOT_CONTAIN',
        'ENDS_WITH',
        'IS_EQUAL_TO',
        'IS_NOT_EQUAL_TO',
        'STARTS_WITH',
      ],
      {
        example: null,
        description:
          "A string representing the comparison operation to perform. Valid values include 'IS_EQUAL_TO', 'IS_NOT_EQUAL_TO', 'CONTAINS', 'DOES_NOT_CONTAIN', 'STARTS_WITH', and 'ENDS_WITH'.",
        default: undefined,
      },
    ),
    operatorName: t.String({
      example: null,
      description: 'A string representing the name of the operator used in the operation.',
    }),
    propertyType: t.Literal('string-comparative', {
      example: null,
      description:
        "A string indicating the type of property operation, defaulting to 'string-comparative'.",
      default: 'string-comparative',
    }),
    renderSpec: t.Optional(
      t.String({
        example: null,
        description: 'A string specifying how the operation should be rendered.',
      }),
    ),
  },
  { example: null, title: 'string-comparative' },
)

export const ComparativePropertyUpdatedOperationSchema = t.Object(
  {
    comparisonPropertyName: t.String({
      example: null,
      description: 'A string representing the name of the property to compare against.',
    }),
    defaultComparisonValue: t.Optional(
      t.String({
        example: null,
        description:
          'A string that specifies the default comparison value to use if no comparison value is set.',
      }),
    ),
    defaultValue: t.Optional(
      t.String({
        example: null,
        description: 'A string that specifies the default value to use if no value is set.',
      }),
    ),
    includeObjectsWithNoValueSet: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether to include objects that have no value set for the property.',
    }),
    operationType: t.String({
      example: null,
      description: 'A string representing the type of operation being performed.',
    }),
    operator: t.UnionEnum(['IS_AFTER', 'IS_BEFORE'], {
      example: null,
      description:
        "A string that defines the comparison operator to use, with valid values being 'IS_BEFORE' and 'IS_AFTER'.",
      default: undefined,
    }),
    operatorName: t.String({
      example: null,
      description: 'A string that provides a human-readable name for the operator.',
    }),
    propertyType: t.Literal('property-updated-comparative', {
      example: null,
      description:
        "A string that specifies the type of property operation, with a default value of 'property-updated-comparative'.",
      default: 'property-updated-comparative',
    }),
    renderSpec: t.Optional(
      t.String({
        example: null,
        description: 'A string that defines the rendering specification for the operation.',
      }),
    ),
  },
  { example: null, title: 'property-updated-comparative' },
)

export const RollingDateRangePropertyOperationSchema = t.Object(
  {
    defaultValue: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the default value for the operation.',
      }),
    ),
    includeObjectsWithNoValueSet: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether to include objects that have no value set for the property.',
    }),
    numberOfDays: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer specifying the number of days for the rolling date range operation.',
    }),
    operationType: t.String({
      example: null,
      description: 'A string indicating the type of operation being performed.',
    }),
    operator: t.UnionEnum(
      [
        'IS_LESS_THAN_X_DAYS_AGO',
        'IS_LESS_THAN_X_DAYS_FROM_NOW',
        'IS_MORE_THAN_X_DAYS_AGO',
        'IS_MORE_THAN_X_DAYS_FROM_NOW',
      ],
      {
        example: null,
        description:
          "A string specifying the operation to perform, with valid values including 'IS_LESS_THAN_X_DAYS_AGO', 'IS_MORE_THAN_X_DAYS_AGO', 'IS_LESS_THAN_X_DAYS_FROM_NOW', and 'IS_MORE_THAN_X_DAYS_FROM_NOW'.",
        default: undefined,
      },
    ),
    operatorName: t.String({
      example: null,
      description: 'A string representing the name of the operator used in the operation.',
    }),
    propertyType: t.Literal('datetime-rolling', {
      example: null,
      description:
        "A string indicating the type of property, with a default value of 'datetime-rolling'.",
      default: 'datetime-rolling',
    }),
    renderSpec: t.Optional(
      t.String({
        example: null,
        description: 'A string that specifies the rendering specification for the operation.',
      }),
    ),
    requiresTimeZoneConversion: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the operation requires time zone conversion.',
    }),
  },
  { example: null, title: 'datetime-rolling' },
)

export const RollingPropertyUpdatedOperationSchema = t.Object(
  {
    defaultValue: t.Optional(
      t.String({
        example: null,
        description: 'A string that provides a default value for the operation.',
      }),
    ),
    includeObjectsWithNoValueSet: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether objects with no value set should be included in the operation.',
    }),
    numberOfDays: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer representing the number of days to consider for the operation.',
    }),
    operationType: t.String({
      example: null,
      description: 'A string that specifies the type of operation being performed.',
    }),
    operator: t.UnionEnum(['NOT_UPDATED_IN_LAST_X_DAYS', 'UPDATED_IN_LAST_X_DAYS'], {
      example: null,
      description:
        "A string specifying the operation to be performed, with valid values being 'UPDATED_IN_LAST_X_DAYS' and 'NOT_UPDATED_IN_LAST_X_DAYS'.",
      default: undefined,
    }),
    operatorName: t.String({
      example: null,
      description: 'A string representing the name of the operator used in the operation.',
    }),
    propertyType: t.Literal('rolling-property-updated', {
      example: null,
      description:
        "A string indicating the type of property operation, which is 'rolling-property-updated'.",
      default: 'rolling-property-updated',
    }),
    renderSpec: t.Optional(
      t.String({
        example: null,
        description: 'A string that specifies the rendering specification for the operation.',
      }),
    ),
  },
  { example: null, title: 'rolling-property-updated' },
)

export const EnumerationPropertyOperationSchema = t.Object(
  {
    defaultValue: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the default value for the operation.',
      }),
    ),
    includeObjectsWithNoValueSet: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether to include objects that have no value set for the property.',
    }),
    operationType: t.String({
      example: null,
      description: 'A string indicating the type of operation being performed.',
    }),
    operator: t.UnionEnum(
      [
        'CONTAINS_ALL',
        'DOES_NOT_CONTAIN_ALL',
        'HAS_EVER_BEEN_ANY_OF',
        'HAS_EVER_BEEN_EXACTLY',
        'HAS_EVER_CONTAINED_ALL',
        'HAS_NEVER_BEEN_ANY_OF',
        'HAS_NEVER_BEEN_EXACTLY',
        'HAS_NEVER_CONTAINED_ALL',
        'IS_ANY_OF',
        'IS_EXACTLY',
        'IS_NONE_OF',
        'IS_NOT_EXACTLY',
      ],
      {
        example: null,
        description:
          "A string specifying the operation to perform, with valid values including 'IS_ANY_OF', 'IS_NONE_OF', 'IS_EXACTLY', 'IS_NOT_EXACTLY', 'CONTAINS_ALL', 'DOES_NOT_CONTAIN_ALL', 'HAS_EVER_BEEN_ANY_OF', 'HAS_NEVER_BEEN_ANY_OF', 'HAS_EVER_BEEN_EXACTLY', 'HAS_NEVER_BEEN_EXACTLY', 'HAS_EVER_CONTAINED_ALL', and 'HAS_NEVER_CONTAINED_ALL'.",
        default: undefined,
      },
    ),
    operatorName: t.String({
      example: null,
      description: 'A string representing the name of the operator used in the operation.',
    }),
    propertyType: t.Literal('enumeration', {
      example: null,
      description:
        "A string indicating the type of property, which is 'enumeration' for this operation.",
      default: 'enumeration',
    }),
    renderSpec: t.Optional(
      t.String({
        example: null,
        description: 'A string that specifies the rendering specifications for the operation.',
      }),
    ),
    values: t.Array(t.String({ example: null }), {
      example: null,
      description: 'An array of strings representing the values to be used in the operation.',
    }),
  },
  { example: null, title: 'enumeration' },
)

export const RangedNumberPropertyOperationSchema = t.Object(
  {
    defaultValue: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the default value for the operation.',
      }),
    ),
    includeObjectsWithNoValueSet: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether objects with no value set should be included in the operation.',
    }),
    lowerBound: t.Number({
      example: null,
      description: 'A number that specifies the lower bound of the range.',
    }),
    operationType: t.String({
      example: null,
      description: 'A string that describes the type of operation being performed.',
    }),
    operator: t.UnionEnum(['IS_BETWEEN', 'IS_NOT_BETWEEN'], {
      example: null,
      description:
        "A string that defines the operation to be performed, with valid values including 'IS_BETWEEN' and 'IS_NOT_BETWEEN'.",
      default: undefined,
    }),
    operatorName: t.String({
      example: null,
      description: 'A string representing the name of the operator used in the operation.',
    }),
    propertyType: t.Literal('number-ranged', {
      example: null,
      description:
        "A string that specifies the type of property operation, with a default value of 'number-ranged'.",
      default: 'number-ranged',
    }),
    renderSpec: t.Optional(
      t.String({
        example: null,
        description: 'A string that provides specifications for rendering the operation.',
      }),
    ),
    upperBound: t.Number({
      example: null,
      description: 'A number that specifies the upper bound of the range.',
    }),
  },
  { example: null, title: 'number-ranged' },
)

export const MultiStringPropertyOperationSchema = t.Object(
  {
    coalescingRefineBy: t.Union([NumOccurrencesRefineBySchema, SetOccurrencesRefineBySchema], {
      example: null,
      description:
        "A refinement option for coalescing operations, which can be either 'NumOccurrencesRefineBy' or 'SetOccurrencesRefineBy'.",
    }),
    defaultValue: t.Optional(
      t.String({
        example: null,
        description: 'A default value to be used if no other value is set.',
      }),
    ),
    includeObjectsWithNoValueSet: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether objects with no value set should be included in the operation.',
    }),
    operationType: t.String({
      example: null,
      description: 'The type of operation being performed.',
    }),
    operator: t.UnionEnum(
      [
        'CONTAINS',
        'CONTAINS_EXACTLY',
        'DOES_NOT_CONTAIN',
        'DOES_NOT_CONTAIN_EXACTLY',
        'ENDS_WITH',
        'IS_EQUAL_TO',
        'IS_NOT_EQUAL_TO',
        'STARTS_WITH',
      ],
      {
        example: null,
        description:
          "The operator used in the operation. Valid values include 'IS_EQUAL_TO', 'IS_NOT_EQUAL_TO', 'CONTAINS', 'CONTAINS_EXACTLY', 'DOES_NOT_CONTAIN', 'DOES_NOT_CONTAIN_EXACTLY', 'STARTS_WITH', and 'ENDS_WITH'.",
        default: undefined,
      },
    ),
    operatorName: t.String({
      example: null,
      description: 'The name of the operator used in the operation.',
    }),
    propertyType: t.Literal('multistring', {
      example: null,
      description:
        "The type of property being operated on, which is 'multistring' for this operation.",
      default: 'multistring',
    }),
    pruningRefineBy: t.Optional(
      t.Union(
        [
          RelativeComparativeTimestampRefineBySchema,
          RelativeRangedTimestampRefineBySchema,
          AbsoluteComparativeTimestampRefineBySchema,
          AbsoluteRangedTimestampRefineBySchema,
          AllHistoryRefineBySchema,
          TimePointOperationSchema,
          RangedTimeOperationSchema,
        ],
        {
          example: null,
          description:
            "A refinement option that further specifies the operation, which can be one of several types such as 'RelativeComparativeTimestampRefineBy', 'RelativeRangedTimestampRefineBy', 'AbsoluteComparativeTimestampRefineBy', 'AbsoluteRangedTimestampRefineBy', 'AllHistoryRefineBy', 'TimePointOperation', or 'RangedTimeOperation'.",
        },
      ),
    ),
    renderSpec: t.Optional(
      t.String({
        example: null,
        description: 'A specification for how the operation should be rendered.',
      }),
    ),
    values: t.Array(t.String({ example: null }), {
      example: null,
      description: 'An array of string values that are involved in the operation.',
    }),
  },
  { example: null, title: 'multistring' },
)

export const DatePropertyOperationSchema = t.Object(
  {
    day: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer specifying the day component of the date.',
    }),
    defaultValue: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the default value to use if no specific value is set.',
      }),
    ),
    includeObjectsWithNoValueSet: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether to include objects that have no value set for the property.',
    }),
    month: t.UnionEnum(
      ['APR', 'AUG', 'DEC', 'FEB', 'JAN', 'JUL', 'JUN', 'MAR', 'MAY', 'NOV', 'OCT', 'SEP'],
      {
        example: null,
        description: 'An integer specifying the month component of the date.',
        default: undefined,
      },
    ),
    operationType: t.String({
      example: null,
      description: 'A string indicating the type of operation being performed.',
    }),
    operator: t.UnionEnum(['AFTER', 'BEFORE', 'EQUAL'], {
      example: null,
      description:
        "A string representing the operation to be performed, with valid values including 'IS_BEFORE', 'IS_AFTER', and 'IS_EQUAL_TO'.",
      default: undefined,
    }),
    operatorName: t.String({
      example: null,
      description: 'A string that provides a human-readable name for the operator.',
    }),
    propertyType: t.Literal('date', {
      example: null,
      description: "A string indicating the type of property, which defaults to 'date'.",
      default: 'date',
    }),
    renderSpec: t.Optional(
      t.String({
        example: null,
        description: 'A string that specifies how the operation should be rendered or displayed.',
      }),
    ),
    year: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer specifying the year component of the date.',
    }),
  },
  { example: null, title: 'date' },
)

export const RegexPropertyOperationSchema = t.Object(
  {
    caseSensitive: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the regex matching should be case-sensitive.',
    }),
    defaultValue: t.Optional(
      t.String({
        example: null,
        description: 'A string specifying the default value to be used if no value is set.',
      }),
    ),
    includeObjectsWithNoValueSet: t.Boolean({
      example: null,
      description:
        'A boolean that determines whether objects with no value set should be included in the operation.',
    }),
    operationType: t.String({
      example: null,
      description: 'A string indicating the type of operation being performed.',
    }),
    operator: t.UnionEnum(['DOES_NOT_MATCH_REGEX', 'MATCHES_REGEX'], {
      example: null,
      description:
        "A string specifying the operation to perform, with valid values being 'MATCHES_REGEX' and 'DOES_NOT_MATCH_REGEX'.",
      default: undefined,
    }),
    operatorName: t.String({
      example: null,
      description: 'A string representing the name of the operator used in the operation.',
    }),
    pattern: t.String({
      example: null,
      description: 'A string representing the regex pattern to be used in the operation.',
    }),
    propertyType: t.Literal('regex', {
      example: null,
      description:
        "A string indicating the type of property operation, which is 'regex' for this component.",
      default: 'regex',
    }),
    renderSpec: t.Optional(
      t.String({
        example: null,
        description:
          'A string that may define how the operation is rendered, though its specific use is not detailed.',
      }),
    ),
  },
  { example: null, title: 'regex' },
)

export const PropertyFilterSchema = t.Object(
  {
    context: t.Optional(PropertyFilterContextSchema),
    filterInsightsId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the ID for insights related to the filter.',
      }),
    ),
    filterType: t.Literal('PROPERTY', {
      example: null,
      description:
        "A string that specifies the type of filter being applied. The default value is 'PROPERTY'.",
      default: 'PROPERTY',
    }),
    frameworkFilterId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: null,
        description: 'An integer that uniquely identifies the framework filter.',
      }),
    ),
    operation: t.Union(
      [
        BoolPropertyOperationSchema,
        NumberPropertyOperationSchema,
        StringPropertyOperationSchema,
        DateTimePropertyOperationSchema,
        RangedDatePropertyOperationSchema,
        ComparativeDatePropertyOperationSchema,
        ComparativeBoolPropertyOperationSchema,
        ComparativeNumberPropertyOperationSchema,
        ComparativeStringPropertyOperationSchema,
        ComparativePropertyUpdatedOperationSchema,
        RollingDateRangePropertyOperationSchema,
        RollingPropertyUpdatedOperationSchema,
        EnumerationPropertyOperationSchema,
        AllPropertyTypesOperationSchema,
        RangedNumberPropertyOperationSchema,
        MultiStringPropertyOperationSchema,
        DatePropertyOperationSchema,
        CalendarDatePropertyOperationSchema,
        TimePointOperationSchema,
        RangedTimeOperationSchema,
        RegexPropertyOperationSchema,
      ],
      {
        example: null,
        description:
          'Defines the operation to be performed on the property. It can be one of several types, such as BoolPropertyOperation, NumberPropertyOperation, StringPropertyOperation, etc.',
      },
    ),
    property: t.String({
      example: null,
      description: 'A string representing the name of the property to which the filter is applied.',
    }),
  },
  { example: null, title: 'PROPERTY' },
)

export const ComboEventRuleSchema = t.Object(
  {
    count: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description:
        'An integer specifying the number of times the event must occur for the rule to be satisfied.',
    }),
    eventTypeId: t.String({
      example: null,
      description: 'The unique identifier for the type of event this rule applies to.',
    }),
    lookbackWindowDays: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description:
          'An integer representing the number of days to look back when evaluating the rule.',
      }),
    ),
    propertyFilters: t.Array(PropertyFilterSchema, {
      example: null,
      description:
        'An array of property filters that must be satisfied for the rule to apply. Each filter specifies conditions on event properties.',
    }),
  },
  { example: null },
)

export const ComboEventRuleBranchSchema = t.Recursive((Self) =>
  t.Object(
    {
      composingRules: t.Array(ComboEventRuleSchema, {
        example: null,
        description:
          'An array of ComboEventRule objects that define the individual rules composing this branch.',
      }),
      operationType: t.UnionEnum(['AND', 'OR'], {
        example: null,
        description:
          "The type of logical operation applied to the rule branches and composing rules. Valid values are 'AND' and 'OR'.",
        default: undefined,
      }),
      ruleBranches: t.Array(Self, {
        example: null,
        description:
          'An array of nested ComboEventRuleBranch objects, allowing for hierarchical rule definitions.',
      }),
    },
    { example: null },
  ),
)

export const ExternalPrimaryObjectResolutionRuleSchema = t.Object(
  {
    eventPropertyName: t.String({
      example: null,
      description:
        'The name of the property on the event that is used for resolution. It is a string.',
    }),
    targetObjectPropertyName: t.String({
      example: null,
      description:
        'The name of the property on the target object that is used for resolution. It is a string.',
    }),
  },
  { example: null },
)

export const ExternalObjectResolutionMappingResponseSchema = t.Object(
  { primaryObjectRule: ExternalPrimaryObjectResolutionRuleSchema },
  { example: null },
)

export const PropertyModificationMetadataSchema = t.Object(
  {
    archivable: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the property can be archived.',
    }),
    readOnlyDefinition: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the definition of the property is read-only.',
    }),
    readOnlyOptions: t.Optional(
      t.Boolean({
        example: null,
        description: 'A boolean indicating whether the options of the property are read-only.',
      }),
    ),
    readOnlyValue: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the value of the property is read-only.',
    }),
  },
  { example: null },
)

export const OptionSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        example: null,
        description: 'A detailed description of the option, providing additional context.',
      }),
    ),
    displayOrder: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description:
          'An integer that determines the order in which the option appears relative to other options.',
      }),
    ),
    hidden: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the option is hidden from users.',
    }),
    label: t.String({
      example: null,
      description: 'The display name of the option, shown to users.',
    }),
    value: t.String({
      example: null,
      description: 'The internal value associated with the option, used in data processing.',
    }),
  },
  { example: null, description: 'A HubSpot property option' },
)

export const PropertySchema = t.Object(
  {
    archived: t.Optional(
      t.Boolean({ example: null, description: 'Indicates whether the property is archived.' }),
    ),
    archivedAt: t.Optional(
      t.Date({
        example: null,
        description: 'The date and time when this property was archived, in ISO 8601 format.',
      }),
    ),
    calculated: t.Optional(
      t.Boolean({ example: null, description: 'Indicates whether the property is calculated.' }),
    ),
    calculationFormula: t.Optional(
      t.String({
        example: null,
        description: "The formula used to calculate the property's value, if applicable.",
      }),
    ),
    createdAt: t.Optional(
      t.Date({
        example: null,
        description: 'The date and time when this property was created, in ISO 8601 format.',
      }),
    ),
    createdUserId: t.Optional(
      t.String({ example: null, description: 'The ID of the user who created this property.' }),
    ),
    currencyPropertyName: t.Optional(
      t.String({
        example: null,
        description: 'The name of the currency property associated with this property.',
      }),
    ),
    dataSensitivity: t.Optional(
      t.UnionEnum(['highly_sensitive', 'non_sensitive', 'sensitive'], {
        example: null,
        description:
          "The sensitivity level of the data, with valid values including 'non_sensitive', 'sensitive', and 'highly_sensitive'.",
        default: undefined,
      }),
    ),
    dateDisplayHint: t.Optional(
      t.UnionEnum(['absolute', 'absolute_with_relative', 'time_since', 'time_until'], {
        example: null,
        description:
          "A hint for displaying date properties, with valid values including 'absolute', 'absolute_with_relative', 'time_since', and 'time_until'.",
        default: undefined,
      }),
    ),
    description: t.String({ example: null, description: 'A description of the property.' }),
    displayOrder: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'The order in which this property is displayed relative to other properties.',
      }),
    ),
    externalOptions: t.Optional(
      t.Boolean({
        example: null,
        description: 'Indicates whether the property options are external.',
      }),
    ),
    fieldType: t.String({ example: null, description: 'The field type of the property.' }),
    formField: t.Optional(
      t.Boolean({ example: null, description: 'Indicates whether the property is a form field.' }),
    ),
    groupName: t.String({
      example: null,
      description: 'The name of the group to which this property belongs.',
    }),
    hasUniqueValue: t.Optional(
      t.Boolean({
        example: null,
        description: 'Indicates whether the property has a unique value.',
      }),
    ),
    hidden: t.Optional(
      t.Boolean({ example: false, description: 'Indicates whether the property is hidden.' }),
    ),
    hubspotDefined: t.Optional(
      t.Boolean({
        example: null,
        description: 'Indicates whether the property is defined by HubSpot.',
      }),
    ),
    label: t.String({ example: null, description: 'The display label for the property.' }),
    modificationMetadata: t.Optional(PropertyModificationMetadataSchema),
    name: t.String({ example: null, description: 'The unique name of the property.' }),
    numberDisplayHint: t.Optional(
      t.UnionEnum(
        ['currency', 'duration', 'formatted', 'percentage', 'probability', 'unformatted'],
        {
          example: null,
          description:
            "A hint for displaying number properties, with valid values including 'unformatted', 'formatted', 'currency', 'percentage', 'duration', and 'probability'.",
          default: undefined,
        },
      ),
    ),
    options: t.Array(OptionSchema, {
      example: null,
      description:
        'An array of options available for this property, applicable if the property supports multiple values.',
    }),
    referencedObjectType: t.Optional(
      t.String({ example: null, description: 'The type of object that this property references.' }),
    ),
    sensitiveDataCategories: t.Optional(
      t.Array(t.String({ example: null }), {
        example: null,
        description: 'An array of categories indicating the sensitivity of the data.',
      }),
    ),
    showCurrencySymbol: t.Optional(
      t.Boolean({
        example: null,
        description: 'Indicates whether a currency symbol is shown for the property.',
      }),
    ),
    textDisplayHint: t.Optional(
      t.UnionEnum(
        [
          'domain_name',
          'email',
          'ip_address',
          'multi_line',
          'phone_number',
          'physical_address',
          'postal_code',
          'unformatted_single_line',
        ],
        {
          example: null,
          description:
            "A hint for displaying text properties, with valid values including 'unformatted_single_line', 'multi_line', 'email', 'phone_number', 'domain_name', 'ip_address', 'physical_address', and 'postal_code'.",
          default: undefined,
        },
      ),
    ),
    type: t.String({ example: null, description: 'The data type of the property.' }),
    updatedAt: t.Optional(
      t.Date({
        example: null,
        description: 'The date and time when this property was last updated, in ISO 8601 format.',
      }),
    ),
    updatedUserId: t.Optional(
      t.String({
        example: null,
        description: 'The ID of the user who last updated this property.',
      }),
    ),
  },
  { example: null, description: 'A HubSpot property' },
)

export const ExternalBehavioralEventTypeDefinitionSchema = t.Object(
  {
    archived: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the event type is archived.',
    }),
    associations: t.Array(AssociationDefinitionSchema, {
      example: null,
      description: 'An array of association definitions related to the event type.',
    }),
    comboEventRules: t.Optional(ComboEventRuleBranchSchema),
    createdAt: t.Optional(
      t.Date({
        example: null,
        description:
          'A string representing the date and time when the event type was created, in ISO 8601 format.',
      }),
    ),
    createdUserId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the ID of the user who created the event type.',
      }),
    ),
    customMatchingId: t.Optional(ExternalObjectResolutionMappingResponseSchema),
    description: t.Optional(
      t.String({
        example: null,
        description: 'A string providing a description of the event type.',
      }),
    ),
    detailTemplate: t.Optional(
      t.String({
        example: null,
        description: 'A string template used for the details of the event.',
      }),
    ),
    fullyQualifiedName: t.String({
      example: null,
      description: 'A string representing the fully qualified name of the event type.',
    }),
    headerTemplate: t.Optional(
      t.String({
        example: null,
        description: 'A string template used for the header of the event.',
      }),
    ),
    id: t.String({
      example: null,
      description: 'A string representing the unique identifier of the event type.',
    }),
    labels: BehavioralEventTypeDefinitionLabelsSchema,
    name: t.String({
      example: null,
      description: 'A string representing the name of the event type.',
    }),
    objectTypeId: t.String({
      example: null,
      description: 'A string representing the object type ID associated with the event type.',
    }),
    primaryObject: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the primary object associated with the event type.',
      }),
    ),
    primaryObjectId: t.Optional(
      t.String({
        example: null,
        description:
          'A string representing the ID of the primary object associated with the event type.',
      }),
    ),
    properties: t.Array(PropertySchema, {
      example: null,
      description: 'An array of property objects associated with the event type.',
    }),
    trackingType: t.Optional(
      t.UnionEnum(
        [
          'APP_EVENT',
          'AUTOCAPTURE_EVENT',
          'CLICKED_ELEMENT',
          'COMBO_EVENT',
          'CUSTOM_SCRIPT',
          'CUSTOM_SIGNAL',
          'IMPORT',
          'MANUAL',
          'POLLING',
          'PROPERTY_CHANGE',
          'VISITED_URL',
          'WEBHOOK',
        ],
        {
          example: null,
          description:
            "A string indicating the tracking type of the event. Valid values include 'VISITED_URL', 'CLICKED_ELEMENT', 'CUSTOM_SCRIPT', 'MANUAL', 'IMPORT', 'PROPERTY_CHANGE', 'COMBO_EVENT', 'WEBHOOK', 'APP_EVENT', 'AUTOCAPTURE_EVENT', 'CUSTOM_SIGNAL', and 'POLLING'.",
          default: undefined,
        },
      ),
    ),
    updatedAt: t.Optional(
      t.Date({
        example: null,
        description:
          'A string representing the date and time when the event type was last updated, in ISO 8601 format.',
      }),
    ),
    updatedUserId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the ID of the user who last updated the event type.',
      }),
    ),
  },
  { example: null },
)

export const CollectionResponseWithTotalExternalBehavioralEventTypeDefinitionSchema = t.Object(
  {
    paging: t.Optional(PagingSchema),
    results: t.Array(ExternalBehavioralEventTypeDefinitionSchema, {
      example: null,
      description:
        'An array containing the external behavioral event type definitions returned in the current page.',
    }),
    total: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'The total number of external behavioral event type definitions available.',
    }),
  },
  { example: null },
)

export const ErrorDetailSchema = t.Object(
  {
    code: t.Optional(
      t.String({
        example: null,
        description: 'The status code associated with the error detail. This is a string property.',
      }),
    ),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{missingScopes=[scope1, scope2]}',
        description:
          'Context about the error condition, represented as an object where each key is a context name and each value is an array of strings providing additional details.',
      }),
    ),
    in: t.Optional(
      t.String({
        example: null,
        description:
          'The name of the field or parameter in which the error was found. This is a string property.',
      }),
    ),
    message: t.String({
      example: null,
      description:
        'A human readable message describing the error along with remediation steps where appropriate. This is a required string property.',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description:
          'A specific category that contains more specific detail about the error. This is a string property.',
      }),
    ),
  },
  {
    example: null,
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  },
)

export const ErrorSchema = t.Object(
  {
    category: t.String({ example: null, description: 'The error category.' }),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}',
        description:
          'Context about the error condition, represented as an object with additional properties.',
      }),
    ),
    correlationId: t.String({
      format: 'uuid',
      example: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      description:
        'A unique identifier for the request. Include this value with any error reports or support tickets.',
    }),
    errors: t.Optional(
      t.Array(ErrorDetailSchema, {
        example: null,
        description:
          'Further information about the error, represented as an array of ErrorDetail objects.',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps.',
      }),
    ),
    message: t.String({
      example: 'An error occurred',
      description:
        'A human readable message describing the error along with remediation steps where appropriate.',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description: 'A specific category that contains more specific detail about the error.',
      }),
    ),
  },
  {
    example: {
      message: 'Invalid input (details will vary based on the error)',
      correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      category: 'VALIDATION_ERROR',
      links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
    },
    description:
      'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  },
)

export const OptionInputSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        example: null,
        description: 'A string providing additional information about the option.',
      }),
    ),
    displayOrder: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description:
        'An integer indicating the order in which the option should be displayed relative to other options.',
    }),
    hidden: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the option is hidden from view.',
    }),
    label: t.String({
      example: null,
      description: 'A string representing the display label for the option.',
    }),
    value: t.String({
      example: null,
      description: 'A string representing the unique value associated with the option.',
    }),
  },
  { example: null },
)

export const ExternalBehavioralEventPropertyCreateSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        example: null,
        description: 'A string providing additional information about the property.',
      }),
    ),
    label: t.String({
      example: null,
      description:
        'A string representing the display name of the property. This field is required.',
    }),
    name: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the unique name of the property.',
      }),
    ),
    options: t.Optional(
      t.Array(OptionInputSchema, {
        example: null,
        description:
          'An array of OptionInput objects that define the possible values for the property.',
      }),
    ),
    type: t.String({
      example: null,
      description: 'A string indicating the data type of the property. This field is required.',
    }),
  },
  { example: null },
)

export const ExternalBehavioralEventPropertyDefinitionPatchSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        example: null,
        description: 'A string providing additional information about the event property.',
      }),
    ),
    displayOrder: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
    hidden: t.Optional(t.Boolean({ example: null })),
    label: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the display name of the event property.',
      }),
    ),
    options: t.Optional(
      t.Array(OptionInputSchema, {
        example: null,
        description:
          'An array of OptionInput objects, each defining a selectable option for the event property.',
      }),
    ),
  },
  { example: null },
)

export const ExternalObjectResolutionMappingRequestSchema = t.Object(
  { primaryObjectRule: ExternalPrimaryObjectResolutionRuleSchema },
  { example: null },
)

export const ExternalBehavioralEventTypeDefinitionEggSchema = t.Object(
  {
    customMatchingId: t.Optional(ExternalObjectResolutionMappingRequestSchema),
    description: t.Optional(
      t.String({
        example: null,
        description: 'A string providing a description of the event type.',
      }),
    ),
    includeDefaultProperties: t.Boolean({
      example: null,
      description: 'A boolean indicating whether default properties should be included.',
    }),
    label: t.String({
      example: null,
      description: 'A string representing the label of the event type.',
    }),
    name: t.Optional(
      t.String({ example: null, description: 'A string representing the name of the event type.' }),
    ),
    primaryObject: t.Optional(
      t.String({
        example: null,
        description: 'A string indicating the primary object associated with the event type.',
      }),
    ),
    propertyDefinitions: t.Array(ExternalBehavioralEventPropertyCreateSchema, {
      example: null,
      description:
        'An array of property definitions, each represented by an ExternalBehavioralEventPropertyCreate object.',
    }),
  },
  { example: null },
)

export const PropertyPatchSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        example: null,
        description: 'A string providing a detailed description of the property.',
      }),
    ),
    displayOrder: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer indicating the order in which the property should be displayed.',
      }),
    ),
    hidden: t.Optional(
      t.Boolean({
        example: null,
        description: 'A boolean indicating whether the property is hidden from view.',
      }),
    ),
    label: t.Optional(
      t.String({
        example: null,
        description: 'A human-readable label for the property, represented as a string.',
      }),
    ),
    name: t.String({
      example: null,
      description: 'The unique name of the property being modified. It is a required string field.',
    }),
    options: t.Optional(
      t.Array(OptionInputSchema, {
        example: null,
        description:
          'An array of OptionInput objects, each representing possible options for the property.',
      }),
    ),
  },
  { example: null },
)

export const ExternalBehavioralEventTypeDefinitionPatchSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        example: null,
        description: 'A string providing a description of the event type.',
      }),
    ),
    detailTemplate: t.Optional(
      t.String({
        example: null,
        description: 'A string specifying the template for the details of the event type.',
      }),
    ),
    headerTemplate: t.Optional(
      t.String({
        example: null,
        description: 'A string defining the template for the header of the event type.',
      }),
    ),
    label: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the label of the event type.',
      }),
    ),
    propertyOrder: t.Array(PropertyPatchSchema, {
      example: null,
      description:
        'An array of PropertyPatch objects that specifies the order of properties for the event type.',
    }),
  },
  { example: null },
)
