import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const AbsoluteComparativeTimestampRefineBySchema = Type.Object(
  {
    comparison: Type.Union([Type.Literal('AFTER'), Type.Literal('BEFORE')], {
      description:
        "A string indicating the type of comparison to be made with the timestamp. Valid values are 'BEFORE' and 'AFTER'.",
      examples: [null],
    }),
    timestamp: Type.Integer({
      description:
        'An integer representing the specific timestamp to be used in the comparison, formatted as an int64.',
      examples: [null],
    }),
    type: Type.Optional(
      Type.Literal('AbsoluteComparativeTimestampRefineBy', {
        description:
          "A string that specifies the type of refinement, with a default value of 'AbsoluteComparativeTimestampRefineBy'.",
        examples: [null],
        default: 'AbsoluteComparativeTimestampRefineBy',
      }),
    ),
  },
  { ref: 'AbsoluteComparativeTimestampRefineBy', examples: [null] },
)

export type AbsoluteComparativeTimestampRefineBy = Static<
  typeof AbsoluteComparativeTimestampRefineBySchema
>

export const AbsoluteRangedTimestampRefineBySchema = Type.Object(
  {
    lowerTimestamp: Type.Integer({
      description:
        'An integer representing the lower bound of the timestamp range, in milliseconds since the Unix epoch.',
      examples: [null],
    }),
    rangeType: Type.Union([Type.Literal('BETWEEN'), Type.Literal('NOT_BETWEEN')], {
      description:
        "A string that indicates the type of range comparison. Valid values are 'BETWEEN' and 'NOT_BETWEEN'.",
      examples: [null],
    }),
    type: Type.Optional(
      Type.Literal('AbsoluteRangedTimestampRefineBy', {
        description:
          "A string that specifies the type of the component, which is 'AbsoluteRangedTimestampRefineBy'.",
        examples: [null],
        default: 'AbsoluteRangedTimestampRefineBy',
      }),
    ),
    upperTimestamp: Type.Integer({
      description:
        'An integer representing the upper bound of the timestamp range, in milliseconds since the Unix epoch.',
      examples: [null],
    }),
  },
  { ref: 'AbsoluteRangedTimestampRefineBy', examples: [null] },
)

export type AbsoluteRangedTimestampRefineBy = Static<typeof AbsoluteRangedTimestampRefineBySchema>

export const AllHistoryRefineBySchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('AllHistoryRefineBy', {
        description:
          "A string that specifies the type of refinement. The default value is 'AllHistoryRefineBy', and it is the only valid value for this property.",
        examples: [null],
        default: 'AllHistoryRefineBy',
      }),
    ),
  },
  { ref: 'AllHistoryRefineBy', examples: [null] },
)

export type AllHistoryRefineBy = Static<typeof AllHistoryRefineBySchema>

export const NumOccurrencesRefineBySchema = Type.Object(
  {
    maxOccurrences: Type.Optional(
      Type.Integer({
        description: 'An integer indicating the maximum number of times an event can occur.',
        examples: [null],
      }),
    ),
    minOccurrences: Type.Optional(
      Type.Integer({
        description: 'An integer indicating the minimum number of times an event must occur.',
        examples: [null],
      }),
    ),
    type: Type.Optional(
      Type.Literal('NumOccurrencesRefineBy', {
        description:
          "A string that specifies the type of refinement, which is 'NumOccurrencesRefineBy'.",
        examples: [null],
        default: 'NumOccurrencesRefineBy',
      }),
    ),
  },
  { ref: 'NumOccurrencesRefineBy', examples: [null] },
)

export type NumOccurrencesRefineBy = Static<typeof NumOccurrencesRefineBySchema>

export const SetOccurrencesRefineBySchema = Type.Object(
  {
    setType: Type.Union(
      [
        Type.Literal('ALL'),
        Type.Literal('ALL_INCLUDE_EMPTY'),
        Type.Literal('ANY'),
        Type.Literal('ANY_INCLUDE_EMPTY'),
        Type.Literal('NONE'),
        Type.Literal('NONE_EXCLUDE_EMPTY'),
      ],
      {
        description:
          "A string that indicates the set type for the refinement operation. Valid values include 'ALL', 'ALL_INCLUDE_EMPTY', 'ANY', 'NONE', 'NONE_EXCLUDE_EMPTY', and 'ANY_INCLUDE_EMPTY'.",
        examples: [null],
      },
    ),
    type: Type.Optional(
      Type.Literal('SetOccurrencesRefineBy', {
        description:
          "A string that specifies the type of refinement operation. The default value is 'SetOccurrencesRefineBy'.",
        examples: [null],
        default: 'SetOccurrencesRefineBy',
      }),
    ),
  },
  { ref: 'SetOccurrencesRefineBy', examples: [null] },
)

export type SetOccurrencesRefineBy = Static<typeof SetOccurrencesRefineBySchema>

export const TimeOffsetSchema = Type.Object(
  {
    amount: Type.Integer({
      description:
        'An integer specifying the amount of time to offset, measured in the unit defined by the timeUnit property.',
      examples: [null],
    }),
    offsetDirection: Type.Union([Type.Literal('FUTURE'), Type.Literal('PAST')], {
      description:
        "A string indicating the direction of the time offset. Valid values are 'PAST' and 'FUTURE'.",
      examples: [null],
    }),
    timeUnit: Type.Union(
      [Type.Literal('DAYS'), Type.Literal('HOURS'), Type.Literal('MINUTES'), Type.Literal('WEEKS')],
      {
        description:
          "A string representing the unit of time for the offset. Valid values include 'WEEKS', 'DAYS', 'HOURS', and 'MINUTES'.",
        examples: [null],
      },
    ),
  },
  { ref: 'TimeOffset', examples: [null] },
)

export type TimeOffset = Static<typeof TimeOffsetSchema>

export const RelativeComparativeTimestampRefineBySchema = Type.Object(
  {
    comparison: Type.Union([Type.Literal('AFTER'), Type.Literal('BEFORE')], {
      description:
        "A string indicating the type of comparison to be made, with valid values being 'BEFORE' or 'AFTER'.",
      examples: [null],
    }),
    timeOffset: TimeOffsetSchema,
    type: Type.Optional(
      Type.Literal('RelativeComparativeTimestampRefineBy', {
        description:
          "A string indicating the type of refinement operation, which is 'RelativeComparativeTimestampRefineBy'.",
        examples: [null],
        default: 'RelativeComparativeTimestampRefineBy',
      }),
    ),
  },
  { ref: 'RelativeComparativeTimestampRefineBy', examples: [null] },
)

export type RelativeComparativeTimestampRefineBy = Static<
  typeof RelativeComparativeTimestampRefineBySchema
>

export const RelativeRangedTimestampRefineBySchema = Type.Object(
  {
    lowerBoundOffset: TimeOffsetSchema,
    rangeType: Type.Union([Type.Literal('BETWEEN'), Type.Literal('NOT_BETWEEN')], {
      description:
        "A string indicating the type of range operation, with valid values 'BETWEEN' and 'NOT_BETWEEN'.",
      examples: [null],
    }),
    type: Type.Optional(
      Type.Literal('RelativeRangedTimestampRefineBy', {
        description:
          "A string indicating the type of refinement, with a default value of 'RelativeRangedTimestampRefineBy'.",
        examples: [null],
        default: 'RelativeRangedTimestampRefineBy',
      }),
    ),
    upperBoundOffset: TimeOffsetSchema,
  },
  { ref: 'RelativeRangedTimestampRefineBy', examples: [null] },
)

export type RelativeRangedTimestampRefineBy = Static<typeof RelativeRangedTimestampRefineBySchema>

export const DatePointSchema = Type.Object(
  {
    day: Type.Integer({
      description: 'An integer representing the day component of the date.',
      examples: [null],
    }),
    hour: Type.Optional(
      Type.Integer({
        description: 'An integer representing the hour component of the time.',
        examples: [null],
      }),
    ),
    millisecond: Type.Optional(
      Type.Integer({
        description: 'An integer representing the millisecond component of the time.',
        examples: [null],
      }),
    ),
    minute: Type.Optional(
      Type.Integer({
        description: 'An integer representing the minute component of the time.',
        examples: [null],
      }),
    ),
    month: Type.Integer({
      description: 'An integer representing the month component of the date.',
      examples: [null],
    }),
    second: Type.Optional(
      Type.Integer({
        description: 'An integer representing the second component of the time.',
        examples: [null],
      }),
    ),
    timeType: Type.Optional(
      Type.Literal('DATE', {
        description:
          "A string indicating the type of time representation, with a default value of 'DATE'.",
        examples: [null],
        default: 'DATE',
      }),
    ),
    timezoneSource: Type.Union(
      [Type.Literal('CUSTOM'), Type.Literal('PORTAL'), Type.Literal('USER')],
      {
        description:
          "A string specifying the source of the timezone information. Valid values include 'CUSTOM', 'USER', and 'PORTAL'.",
        examples: [null],
      },
    ),
    year: Type.Integer({
      description: 'An integer representing the year component of the date.',
      examples: [null],
    }),
    zoneId: Type.String({
      description: 'A string representing the identifier for the timezone.',
      examples: [null],
    }),
  },
  { ref: 'DatePoint', examples: [null] },
)

export type DatePoint = Static<typeof DatePointSchema>

export const NowReferenceSchema = Type.Object(
  {
    hour: Type.Optional(
      Type.Integer({
        description: 'An integer representing the hour of the current time.',
        examples: [null],
      }),
    ),
    millisecond: Type.Optional(
      Type.Integer({
        description: 'An integer representing the millisecond of the current time.',
        examples: [null],
      }),
    ),
    minute: Type.Optional(
      Type.Integer({
        description: 'An integer representing the minute of the current time.',
        examples: [null],
      }),
    ),
    referenceType: Type.Optional(
      Type.Literal('NOW', {
        description:
          "A string indicating the type of reference, which is always 'NOW' for this component.",
        examples: [null],
        default: 'NOW',
      }),
    ),
    second: Type.Optional(
      Type.Integer({
        description: 'An integer representing the second of the current time.',
        examples: [null],
      }),
    ),
  },
  { ref: 'NowReference', examples: [null] },
)

export type NowReference = Static<typeof NowReferenceSchema>

export const TodayReferenceSchema = Type.Object(
  {
    hour: Type.Optional(
      Type.Integer({
        description: 'An integer representing the hour of the day.',
        examples: [null],
      }),
    ),
    millisecond: Type.Optional(
      Type.Integer({
        description: 'An integer representing the millisecond within the second.',
        examples: [null],
      }),
    ),
    minute: Type.Optional(
      Type.Integer({
        description: 'An integer representing the minute within the hour.',
        examples: [null],
      }),
    ),
    referenceType: Type.Optional(
      Type.Literal('TODAY', {
        description: "A string indicating the type of reference, which is always 'TODAY'.",
        examples: [null],
        default: 'TODAY',
      }),
    ),
    second: Type.Optional(
      Type.Integer({
        description: 'An integer representing the second within the minute.',
        examples: [null],
      }),
    ),
  },
  { ref: 'TodayReference', examples: [null] },
)

export type TodayReference = Static<typeof TodayReferenceSchema>

export const WeekReferenceSchema = Type.Object(
  {
    dayOfWeek: Type.Union(
      [
        Type.Literal('FRIDAY'),
        Type.Literal('MONDAY'),
        Type.Literal('SATURDAY'),
        Type.Literal('SUNDAY'),
        Type.Literal('THURSDAY'),
        Type.Literal('TUESDAY'),
        Type.Literal('WEDNESDAY'),
      ],
      {
        description:
          "A string representing the day of the week. Valid values include 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', and 'SUNDAY'.",
        examples: [null],
      },
    ),
    hour: Type.Optional(
      Type.Integer({
        description: 'An integer representing the hour of the day.',
        examples: [null],
      }),
    ),
    millisecond: Type.Optional(
      Type.Integer({
        description: 'An integer representing the millisecond within the second.',
        examples: [null],
      }),
    ),
    minute: Type.Optional(
      Type.Integer({
        description: 'An integer representing the minute within the hour.',
        examples: [null],
      }),
    ),
    referenceType: Type.Optional(
      Type.Literal('WEEK', {
        description: "A string indicating the type of reference, which is 'WEEK' by default.",
        examples: [null],
        default: 'WEEK',
      }),
    ),
    second: Type.Optional(
      Type.Integer({
        description: 'An integer representing the second within the minute.',
        examples: [null],
      }),
    ),
  },
  { ref: 'WeekReference', examples: [null] },
)

export type WeekReference = Static<typeof WeekReferenceSchema>

export const MonthReferenceSchema = Type.Object(
  {
    day: Type.Integer({
      description: 'An integer representing the day of the month.',
      examples: [null],
    }),
    hour: Type.Optional(
      Type.Integer({
        description: 'An integer representing the hour of the day.',
        examples: [null],
      }),
    ),
    millisecond: Type.Optional(
      Type.Integer({
        description: 'An integer representing the millisecond within the second.',
        examples: [null],
      }),
    ),
    minute: Type.Optional(
      Type.Integer({
        description: 'An integer representing the minute within the hour.',
        examples: [null],
      }),
    ),
    referenceType: Type.Optional(
      Type.Literal('MONTH', {
        description:
          "A string that specifies the type of reference, which is 'MONTH' for this component.",
        examples: [null],
        default: 'MONTH',
      }),
    ),
    second: Type.Optional(
      Type.Integer({
        description: 'An integer representing the second within the minute.',
        examples: [null],
      }),
    ),
  },
  { ref: 'MonthReference', examples: [null] },
)

export type MonthReference = Static<typeof MonthReferenceSchema>

export const QuarterReferenceSchema = Type.Object(
  {
    day: Type.Integer({
      description: 'An integer representing the day of the month.',
      examples: [null],
    }),
    hour: Type.Optional(
      Type.Integer({
        description: 'An integer representing the hour of the day.',
        examples: [null],
      }),
    ),
    millisecond: Type.Optional(
      Type.Integer({
        description: 'An integer representing the millisecond of the second.',
        examples: [null],
      }),
    ),
    minute: Type.Optional(
      Type.Integer({
        description: 'An integer representing the minute of the hour.',
        examples: [null],
      }),
    ),
    month: Type.Integer({
      description: 'An integer representing the month of the quarter.',
      examples: [null],
    }),
    referenceType: Type.Optional(
      Type.Literal('QUARTER', {
        description:
          "A string that specifies the type of reference. The default value is 'QUARTER'.",
        examples: [null],
        default: 'QUARTER',
      }),
    ),
    second: Type.Optional(
      Type.Integer({
        description: 'An integer representing the second of the minute.',
        examples: [null],
      }),
    ),
  },
  { ref: 'QuarterReference', examples: [null] },
)

export type QuarterReference = Static<typeof QuarterReferenceSchema>

export const FiscalQuarterSchema = Type.Object(
  {
    day: Type.Integer({
      description: 'An integer representing the day of the fiscal quarter.',
      examples: [null],
    }),
    hour: Type.Optional(
      Type.Integer({
        description: 'An integer representing the hour of the day.',
        examples: [null],
      }),
    ),
    millisecond: Type.Optional(
      Type.Integer({
        description: 'An integer representing the millisecond within the second.',
        examples: [null],
      }),
    ),
    minute: Type.Optional(
      Type.Integer({
        description: 'An integer representing the minute within the hour.',
        examples: [null],
      }),
    ),
    month: Type.Integer({
      description: 'An integer representing the month of the fiscal quarter.',
      examples: [null],
    }),
    referenceType: Type.Optional(
      Type.Literal('FISCAL_QUARTER', {
        description:
          "A string that indicates the type of reference, which is 'FISCAL_QUARTER' for this component.",
        examples: [null],
        default: 'FISCAL_QUARTER',
      }),
    ),
    second: Type.Optional(
      Type.Integer({
        description: 'An integer representing the second within the minute.',
        examples: [null],
      }),
    ),
  },
  { ref: 'FiscalQuarter', examples: [null] },
)

export type FiscalQuarter = Static<typeof FiscalQuarterSchema>

export const YearReferenceSchema = Type.Object(
  {
    day: Type.Integer({
      description: 'An integer representing the day of the month.',
      examples: [null],
    }),
    hour: Type.Optional(
      Type.Integer({
        description: 'An integer representing the hour of the day.',
        examples: [null],
      }),
    ),
    millisecond: Type.Optional(
      Type.Integer({
        description: 'An integer representing the millisecond within the second.',
        examples: [null],
      }),
    ),
    minute: Type.Optional(
      Type.Integer({
        description: 'An integer representing the minute within the hour.',
        examples: [null],
      }),
    ),
    month: Type.Integer({
      description: 'An integer representing the month of the year.',
      examples: [null],
    }),
    referenceType: Type.Optional(
      Type.Literal('YEAR', {
        description: "A string indicating the type of reference, which is 'YEAR' by default.",
        examples: [null],
        default: 'YEAR',
      }),
    ),
    second: Type.Optional(
      Type.Integer({
        description: 'An integer representing the second within the minute.',
        examples: [null],
      }),
    ),
  },
  { ref: 'YearReference', examples: [null] },
)

export type YearReference = Static<typeof YearReferenceSchema>

export const FiscalYearSchema = Type.Object(
  {
    day: Type.Integer({
      description: 'An integer representing the day of the fiscal year.',
      examples: [null],
    }),
    hour: Type.Optional(
      Type.Integer({
        description: 'An integer representing the hour component of the time.',
        examples: [null],
      }),
    ),
    millisecond: Type.Optional(
      Type.Integer({
        description: 'An integer representing the millisecond component of the time.',
        examples: [null],
      }),
    ),
    minute: Type.Optional(
      Type.Integer({
        description: 'An integer representing the minute component of the time.',
        examples: [null],
      }),
    ),
    month: Type.Integer({
      description: 'An integer representing the month of the fiscal year.',
      examples: [null],
    }),
    referenceType: Type.Optional(
      Type.Literal('FISCAL_YEAR', {
        description: "A string indicating the type of reference, defaulting to 'FISCAL_YEAR'.",
        examples: [null],
        default: 'FISCAL_YEAR',
      }),
    ),
    second: Type.Optional(
      Type.Integer({
        description: 'An integer representing the second component of the time.',
        examples: [null],
      }),
    ),
  },
  { ref: 'FiscalYear', examples: [null] },
)

export type FiscalYear = Static<typeof FiscalYearSchema>

export const IndexOffsetSchema = Type.Object(
  {
    days: Type.Optional(
      Type.Integer({
        description: 'An integer representing the number of days for the time offset.',
        examples: [null],
      }),
    ),
    hours: Type.Optional(
      Type.Integer({
        description: 'An integer representing the number of hours for the time offset.',
        examples: [null],
      }),
    ),
    milliseconds: Type.Optional(
      Type.Integer({
        description: 'An integer representing the number of milliseconds for the time offset.',
        examples: [null],
      }),
    ),
    minutes: Type.Optional(
      Type.Integer({
        description: 'An integer representing the number of minutes for the time offset.',
        examples: [null],
      }),
    ),
    months: Type.Optional(
      Type.Integer({
        description: 'An integer representing the number of months for the time offset.',
        examples: [null],
      }),
    ),
    quarters: Type.Optional(
      Type.Integer({
        description: 'An integer representing the number of quarters for the time offset.',
        examples: [null],
      }),
    ),
    seconds: Type.Optional(
      Type.Integer({
        description: 'An integer representing the number of seconds for the time offset.',
        examples: [null],
      }),
    ),
    weeks: Type.Optional(
      Type.Integer({
        description: 'An integer representing the number of weeks for the time offset.',
        examples: [null],
      }),
    ),
    years: Type.Optional(
      Type.Integer({
        description: 'An integer representing the number of years for the time offset.',
        examples: [null],
      }),
    ),
  },
  { ref: 'IndexOffset', examples: [null] },
)

export type IndexOffset = Static<typeof IndexOffsetSchema>

export const IndexedTimePointSchema = Type.Object(
  {
    indexReference: Type.Union(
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
        description:
          'An object that serves as the reference point for the indexed time, which can be one of several types such as NowReference, TodayReference, WeekReference, MonthReference, QuarterReference, FiscalQuarter, YearReference, or FiscalYear.',
        examples: [null],
      },
    ),
    offset: Type.Optional(IndexOffsetSchema),
    shouldGenerateRefreshTime: Type.Optional(
      Type.Boolean({
        description: 'A boolean indicating whether a refresh time should be generated.',
        examples: [null],
      }),
    ),
    timeType: Type.Optional(
      Type.Literal('INDEXED', {
        description: "A string indicating the type of time point, defaulting to 'INDEXED'.",
        examples: [null],
        default: 'INDEXED',
      }),
    ),
    timezoneSource: Type.Union(
      [Type.Literal('CUSTOM'), Type.Literal('PORTAL'), Type.Literal('USER')],
      {
        description:
          "A string specifying the source of the timezone, with possible values including 'CUSTOM', 'USER', and 'PORTAL'.",
        examples: [null],
      },
    ),
    zoneId: Type.String({
      description: 'A string representing the identifier of the timezone.',
      examples: [null],
    }),
  },
  { ref: 'IndexedTimePoint', examples: [null] },
)

export type IndexedTimePoint = Static<typeof IndexedTimePointSchema>

export const PropertyReferencedTimeSchema = Type.Object(
  {
    property: Type.String({
      description: 'A string that indicates the property name used for referencing the time.',
      examples: [null],
    }),
    referenceType: Type.Union(
      [
        Type.Literal('ANNIVERSARY'),
        Type.Literal('ANNIVERSARY_WITH_ZONE_SAME_LOCAL_CONVERSION'),
        Type.Literal('UPDATED_AT'),
        Type.Literal('VALUE'),
        Type.Literal('VALUE_WITH_ZONE_SAME_LOCAL_CONVERSION'),
      ],
      {
        description:
          "A string that defines the type of reference, with valid values including 'VALUE', 'UPDATED_AT', 'ANNIVERSARY', 'VALUE_WITH_ZONE_SAME_LOCAL_CONVERSION', and 'ANNIVERSARY_WITH_ZONE_SAME_LOCAL_CONVERSION'.",
        examples: [null],
      },
    ),
    timeType: Type.Optional(
      Type.Literal('PROPERTY_REFERENCED', {
        description:
          "A string indicating the type of time reference, with a default value of 'PROPERTY_REFERENCED'.",
        examples: [null],
        default: 'PROPERTY_REFERENCED',
      }),
    ),
    timezoneSource: Type.Union(
      [Type.Literal('CUSTOM'), Type.Literal('PORTAL'), Type.Literal('USER')],
      {
        description:
          "A string specifying the source of the timezone, which can be 'CUSTOM', 'USER', or 'PORTAL'.",
        examples: [null],
      },
    ),
    zoneId: Type.String({
      description: 'A string representing the identifier of the timezone.',
      examples: [null],
    }),
  },
  { ref: 'PropertyReferencedTime', examples: [null] },
)

export type PropertyReferencedTime = Static<typeof PropertyReferencedTimeSchema>

export const TimePointOperationSchema = Type.Object(
  {
    defaultValue: Type.Optional(
      Type.String({
        description: 'A string indicating the default value used in the operation.',
        examples: [null],
      }),
    ),
    endpointBehavior: Type.Union([Type.Literal('EXCLUSIVE'), Type.Literal('INCLUSIVE')], {
      description:
        "A string indicating the endpoint behavior, with possible values 'INCLUSIVE' and 'EXCLUSIVE'.",
      examples: [null],
    }),
    includeObjectsWithNoValueSet: Type.Boolean({
      description: 'A boolean indicating whether to include objects with no value set.',
      examples: [null],
    }),
    operationType: Type.String({
      description: 'A string indicating the type of operation.',
      examples: [null],
    }),
    operator: Type.Union([Type.Literal('IS_AFTER'), Type.Literal('IS_BEFORE')], {
      description:
        "A string specifying the operator used in the operation, with possible values 'IS_BEFORE' and 'IS_AFTER'.",
      examples: [null],
    }),
    operatorName: Type.String({
      description: 'A string representing the name of the operator.',
      examples: [null],
    }),
    propertyParser: Type.Union(
      [
        Type.Literal('ANNIVERSARY'),
        Type.Literal('ANNIVERSARY_WITH_ZONE_SAME_LOCAL_CONVERSION'),
        Type.Literal('UPDATED_AT'),
        Type.Literal('VALUE'),
        Type.Literal('VALUE_WITH_ZONE_SAME_LOCAL_CONVERSION'),
      ],
      {
        description:
          "A string specifying the property parser, with possible values 'VALUE', 'UPDATED_AT', 'ANNIVERSARY', 'VALUE_WITH_ZONE_SAME_LOCAL_CONVERSION', and 'ANNIVERSARY_WITH_ZONE_SAME_LOCAL_CONVERSION'.",
        examples: [null],
      },
    ),
    propertyType: Type.Optional(
      Type.Literal('timepoint', {
        description: "A string indicating the type of property, defaulting to 'timepoint'.",
        examples: [null],
        default: 'timepoint',
      }),
    ),
    renderSpec: Type.Optional(
      Type.String({
        description: 'A string representing the rendering specification.',
        examples: [null],
      }),
    ),
    timePoint: Type.Union([DatePointSchema, IndexedTimePointSchema, PropertyReferencedTimeSchema], {
      description:
        'A reference to a time point, which can be a DatePoint, IndexedTimePoint, or PropertyReferencedTime.',
      examples: [null],
    }),
    type: Type.String({
      description: 'A string representing the type of the operation.',
      examples: [null],
    }),
  },
  { ref: 'TimePointOperation', examples: [null] },
)

export type TimePointOperation = Static<typeof TimePointOperationSchema>

export const RangedTimeOperationSchema = Type.Object(
  {
    defaultValue: Type.Optional(
      Type.String({
        description: 'A string representing the default value for the operation.',
        examples: [null],
      }),
    ),
    includeObjectsWithNoValueSet: Type.Boolean({
      description: 'A boolean indicating whether to include objects that have no value set.',
      examples: [null],
    }),
    lowerBoundEndpointBehavior: Type.Union([Type.Literal('EXCLUSIVE'), Type.Literal('INCLUSIVE')], {
      description:
        "A string indicating the behavior of the lower bound endpoint, with valid values 'INCLUSIVE' and 'EXCLUSIVE'.",
      examples: [null],
    }),
    lowerBoundTimePoint: Type.Union(
      [DatePointSchema, IndexedTimePointSchema, PropertyReferencedTimeSchema],
      {
        description:
          'The lower bound time point for the operation, which can be a DatePoint, IndexedTimePoint, or PropertyReferencedTime.',
        examples: [null],
      },
    ),
    operationType: Type.String({
      description: 'A string indicating the type of operation being performed.',
      examples: [null],
    }),
    operator: Type.Union([Type.Literal('IS_BETWEEN'), Type.Literal('IS_NOT_BETWEEN')], {
      description:
        "A string representing the operator used in the operation. Valid values include 'IS_BETWEEN' and 'IS_NOT_BETWEEN'.",
      examples: [null],
    }),
    operatorName: Type.String({
      description: 'A string representing the name of the operator used in the operation.',
      examples: [null],
    }),
    propertyParser: Type.Union(
      [
        Type.Literal('ANNIVERSARY'),
        Type.Literal('ANNIVERSARY_WITH_ZONE_SAME_LOCAL_CONVERSION'),
        Type.Literal('UPDATED_AT'),
        Type.Literal('VALUE'),
        Type.Literal('VALUE_WITH_ZONE_SAME_LOCAL_CONVERSION'),
      ],
      {
        description:
          "A string that specifies the parser for the property. Valid values include 'VALUE', 'UPDATED_AT', 'ANNIVERSARY', 'VALUE_WITH_ZONE_SAME_LOCAL_CONVERSION', and 'ANNIVERSARY_WITH_ZONE_SAME_LOCAL_CONVERSION'.",
        examples: [null],
      },
    ),
    propertyType: Type.Optional(
      Type.Literal('rangedtime', {
        description:
          "A string that specifies the type of property, with a default value of 'rangedtime'.",
        examples: [null],
        default: 'rangedtime',
      }),
    ),
    renderSpec: Type.Optional(
      Type.String({
        description: 'A string that provides specifications for rendering.',
        examples: [null],
      }),
    ),
    type: Type.String({
      description: 'A string indicating the type of the operation.',
      examples: [null],
    }),
    upperBoundEndpointBehavior: Type.Union([Type.Literal('EXCLUSIVE'), Type.Literal('INCLUSIVE')], {
      description:
        "A string indicating the behavior of the upper bound endpoint, with valid values 'INCLUSIVE' and 'EXCLUSIVE'.",
      examples: [null],
    }),
    upperBoundTimePoint: Type.Union(
      [DatePointSchema, IndexedTimePointSchema, PropertyReferencedTimeSchema],
      {
        description:
          'The upper bound time point for the operation, which can be a DatePoint, IndexedTimePoint, or PropertyReferencedTime.',
        examples: [null],
      },
    ),
  },
  { ref: 'RangedTimeOperation', examples: [null] },
)

export type RangedTimeOperation = Static<typeof RangedTimeOperationSchema>

export const AllPropertyTypesOperationSchema = Type.Object(
  {
    coalescingRefineBy: Type.Union([NumOccurrencesRefineBySchema, SetOccurrencesRefineBySchema], {
      description:
        'An object used to refine the operation by coalescing, which can be one of several types such as NumOccurrencesRefineBy or SetOccurrencesRefineBy.',
      examples: [null],
    }),
    defaultValue: Type.Optional(
      Type.String({
        description: 'A string specifying the default value for the operation.',
        examples: [null],
      }),
    ),
    includeObjectsWithNoValueSet: Type.Boolean({
      description:
        'A boolean indicating whether objects with no value set should be included in the operation.',
      examples: [null],
    }),
    operationType: Type.String({
      description: 'A string indicating the type of operation being performed.',
      examples: [null],
    }),
    operator: Type.Union(
      [
        Type.Literal('IS_BLANK'),
        Type.Literal('IS_KNOWN'),
        Type.Literal('IS_NOT_BLANK'),
        Type.Literal('IS_UNKNOWN'),
      ],
      {
        description:
          "A string representing the operation to be performed, with valid values including 'IS_KNOWN', 'IS_UNKNOWN', 'IS_BLANK', and 'IS_NOT_BLANK'.",
        examples: [null],
      },
    ),
    operatorName: Type.String({
      description: 'A string representing the name of the operator used in the operation.',
      examples: [null],
    }),
    propertyType: Type.Optional(
      Type.Literal('alltypes', {
        description:
          "A string indicating the type of property, with a default value of 'alltypes'.",
        examples: [null],
        default: 'alltypes',
      }),
    ),
    pruningRefineBy: Type.Optional(
      Type.Union(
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
          description:
            'An object used to refine the operation by pruning, which can be one of several types such as RelativeComparativeTimestampRefineBy or AbsoluteRangedTimestampRefineBy.',
          examples: [null],
        },
      ),
    ),
    renderSpec: Type.Optional(
      Type.String({
        description: 'A string providing specifications for rendering the operation.',
        examples: [null],
      }),
    ),
  },
  { ref: 'AllPropertyTypesOperation', examples: [null] },
)

export type AllPropertyTypesOperation = Static<typeof AllPropertyTypesOperationSchema>

export const AssociationDefinitionSchema = Type.Object(
  {
    allowsCustomLabels: Type.Boolean({
      description: 'A boolean indicating if custom labels are allowed for this association.',
      examples: [null],
    }),
    cardinality: Type.Union([Type.Literal('ONE_TO_MANY'), Type.Literal('ONE_TO_ONE')], {
      description:
        "The nature of the association in terms of cardinality, which can be 'ONE_TO_ONE' or 'ONE_TO_MANY'.",
      examples: [null],
    }),
    category: Type.Union(
      [
        Type.Literal('HUBSPOT_DEFINED'),
        Type.Literal('INTEGRATOR_DEFINED'),
        Type.Literal('USER_DEFINED'),
        Type.Literal('WORK'),
      ],
      {
        description:
          "The category of the association, indicating whether it is defined by HubSpot, the user, an integrator, or for work purposes. Valid values include 'HUBSPOT_DEFINED', 'USER_DEFINED', 'INTEGRATOR_DEFINED', and 'WORK'.",
        examples: [null],
      },
    ),
    fromObjectType: Type.Optional(
      Type.Union(
        [
          Type.Literal('ABANDONED_CART'),
          Type.Literal('ACCEPTANCE_TEST'),
          Type.Literal('AD'),
          Type.Literal('AD_ACCOUNT'),
          Type.Literal('AD_CAMPAIGN'),
          Type.Literal('AD_GROUP'),
          Type.Literal('AI_FORECAST'),
          Type.Literal('ALL_PAGES'),
          Type.Literal('APPROVAL'),
          Type.Literal('APPROVAL_STEP'),
          Type.Literal('ATTRIBUTION'),
          Type.Literal('AUDIENCE'),
          Type.Literal('AUTOMATION_JOURNEY'),
          Type.Literal('AUTOMATION_PLATFORM_FLOW'),
          Type.Literal('AUTOMATION_PLATFORM_FLOW_ACTION'),
          Type.Literal('BET_ALERT'),
          Type.Literal('BET_DELIVERABLE_SERVICE'),
          Type.Literal('BLOG_LISTING_PAGE'),
          Type.Literal('BLOG_POST'),
          Type.Literal('CALL'),
          Type.Literal('CAMPAIGN'),
          Type.Literal('CAMPAIGN_BUDGET_ITEM'),
          Type.Literal('CAMPAIGN_SPEND_ITEM'),
          Type.Literal('CAMPAIGN_STEP'),
          Type.Literal('CAMPAIGN_TEMPLATE'),
          Type.Literal('CAMPAIGN_TEMPLATE_STEP'),
          Type.Literal('CART'),
          Type.Literal('CASE_STUDY'),
          Type.Literal('CHATFLOW'),
          Type.Literal('CLIP'),
          Type.Literal('CMS_URL'),
          Type.Literal('COMBO_EVENT_CONFIGURATION'),
          Type.Literal('COMMERCE_PAYMENT'),
          Type.Literal('COMMUNICATION'),
          Type.Literal('COMPANY'),
          Type.Literal('CONTACT'),
          Type.Literal('CONTACT_CREATE_ATTRIBUTION'),
          Type.Literal('CONTENT'),
          Type.Literal('CONTENT_AUDIT'),
          Type.Literal('CONTENT_AUDIT_PAGE'),
          Type.Literal('CONVERSATION'),
          Type.Literal('CONVERSATION_INBOX'),
          Type.Literal('CONVERSATION_SESSION'),
          Type.Literal('CRM_OBJECTS_DUMMY_TYPE'),
          Type.Literal('CRM_PIPELINES_DUMMY_TYPE'),
          Type.Literal('CTA'),
          Type.Literal('CTA_VARIANT'),
          Type.Literal('DATA_PRIVACY_CONSENT'),
          Type.Literal('DATA_SYNC_STATE'),
          Type.Literal('DEAL'),
          Type.Literal('DEAL_CREATE_ATTRIBUTION'),
          Type.Literal('DEAL_REGISTRATION'),
          Type.Literal('DEAL_SPLIT'),
          Type.Literal('DISCOUNT'),
          Type.Literal('DISCOUNT_CODE'),
          Type.Literal('DISCOUNT_TEMPLATE'),
          Type.Literal('EMAIL'),
          Type.Literal('ENGAGEMENT'),
          Type.Literal('EXPORT'),
          Type.Literal('EXTERNAL_WEB_URL'),
          Type.Literal('FEE'),
          Type.Literal('FEEDBACK_SUBMISSION'),
          Type.Literal('FEEDBACK_SURVEY'),
          Type.Literal('FILE_MANAGER_FILE'),
          Type.Literal('FILE_MANAGER_FOLDER'),
          Type.Literal('FOLDER'),
          Type.Literal('FORECAST'),
          Type.Literal('FORM'),
          Type.Literal('FORM_SUBMISSION_INBOUNDDB'),
          Type.Literal('GOAL_TARGET'),
          Type.Literal('GOAL_TARGET_GROUP'),
          Type.Literal('GOAL_TEMPLATE'),
          Type.Literal('GSC_PROPERTY'),
          Type.Literal('HUB'),
          Type.Literal('IMPORT'),
          Type.Literal('INVOICE'),
          Type.Literal('KEYWORD'),
          Type.Literal('KNOWLEDGE_ARTICLE'),
          Type.Literal('LANDING_PAGE'),
          Type.Literal('LEAD'),
          Type.Literal('LINE_ITEM'),
          Type.Literal('MARKETING_CALENDAR'),
          Type.Literal('MARKETING_CAMPAIGN_UTM'),
          Type.Literal('MARKETING_EMAIL'),
          Type.Literal('MARKETING_EVENT'),
          Type.Literal('MARKETING_EVENT_ATTENDANCE'),
          Type.Literal('MARKETING_SMS'),
          Type.Literal('MEDIA_BRIDGE'),
          Type.Literal('MEETING_EVENT'),
          Type.Literal('MIC'),
          Type.Literal('NOTE'),
          Type.Literal('OBJECT_LIST'),
          Type.Literal('ORDER'),
          Type.Literal('OWNER'),
          Type.Literal('PARTNER_ACCOUNT'),
          Type.Literal('PARTNER_CLIENT'),
          Type.Literal('PARTNER_CLIENT_REVENUE'),
          Type.Literal('PARTNER_SERVICE'),
          Type.Literal('PAYMENT_LINK'),
          Type.Literal('PAYMENT_SCHEDULE'),
          Type.Literal('PAYMENT_SCHEDULE_INSTALLMENT'),
          Type.Literal('PERMISSIONS_TESTING'),
          Type.Literal('PLAYBOOK'),
          Type.Literal('PLAYBOOK_QUESTION'),
          Type.Literal('PLAYBOOK_SUBMISSION'),
          Type.Literal('PLAYBOOK_SUBMISSION_ANSWER'),
          Type.Literal('PLAYLIST'),
          Type.Literal('PLAYLIST_FOLDER'),
          Type.Literal('PODCAST_EPISODE'),
          Type.Literal('PORTAL'),
          Type.Literal('PORTAL_OBJECT_SYNC_MESSAGE'),
          Type.Literal('POSTAL_MAIL'),
          Type.Literal('PRIVACY_SCANNER_COOKIE'),
          Type.Literal('PRODUCT'),
          Type.Literal('PRODUCT_OR_FOLDER'),
          Type.Literal('PROPERTY_INFO'),
          Type.Literal('PROSPECTING_AGENT_CONTACT_ASSIGNMENT'),
          Type.Literal('PUBLISHING_TASK'),
          Type.Literal('QUARANTINED_SUBMISSION'),
          Type.Literal('QUOTA'),
          Type.Literal('QUOTE'),
          Type.Literal('QUOTE_FIELD'),
          Type.Literal('QUOTE_MODULE'),
          Type.Literal('QUOTE_MODULE_FIELD'),
          Type.Literal('QUOTE_TEMPLATE'),
          Type.Literal('RESTORABLE_CRM_OBJECT'),
          Type.Literal('ROSTER'),
          Type.Literal('ROSTER_MEMBER'),
          Type.Literal('SALES_DOCUMENT'),
          Type.Literal('SALES_TASK'),
          Type.Literal('SALES_WORKLOAD'),
          Type.Literal('SALESFORCE_SYNC_ERROR'),
          Type.Literal('SCHEDULING_PAGE'),
          Type.Literal('SCHEMAS_BACKEND_TEST'),
          Type.Literal('SCORE_CONFIGURATION'),
          Type.Literal('SEQUENCE'),
          Type.Literal('SEQUENCE_ENROLLMENT'),
          Type.Literal('SEQUENCE_STEP'),
          Type.Literal('SEQUENCE_STEP_ENROLLMENT'),
          Type.Literal('SERVICE'),
          Type.Literal('SITE_PAGE'),
          Type.Literal('SNIPPET'),
          Type.Literal('SOCIAL_BROADCAST'),
          Type.Literal('SOCIAL_CHANNEL'),
          Type.Literal('SOCIAL_POST'),
          Type.Literal('SOCIAL_PROFILE'),
          Type.Literal('SOX_PROTECTED_DUMMY_TYPE'),
          Type.Literal('SOX_PROTECTED_TEST_TYPE'),
          Type.Literal('SUBMISSION_TAG'),
          Type.Literal('SUBSCRIPTION'),
          Type.Literal('TASK'),
          Type.Literal('TASK_TEMPLATE'),
          Type.Literal('TAX'),
          Type.Literal('TEMPLATE'),
          Type.Literal('TICKET'),
          Type.Literal('UNKNOWN'),
          Type.Literal('UNSUBSCRIBE'),
          Type.Literal('USER'),
          Type.Literal('VIEW'),
          Type.Literal('VIEW_BLOCK'),
          Type.Literal('WEB_INTERACTIVE'),
        ],
        {
          description:
            "The type of object from which the association originates. Valid values include various HubSpot object types such as 'CONTACT', 'COMPANY', 'DEAL', etc.",
          examples: [null],
        },
      ),
    ),
    fromObjectTypeId: Type.String({
      description: 'The object type ID from which the association originates.',
      examples: [null],
    }),
    hasAllAssociatedObjects: Type.Boolean({
      description:
        'A boolean indicating if all associated objects are included in the association.',
      examples: [null],
    }),
    hasCascadingDeletes: Type.Boolean({
      description: 'A boolean indicating if cascading deletes are enabled for this association.',
      examples: [null],
    }),
    hasUserEnforcedMaxFromObjectIds: Type.Boolean({
      description:
        "A boolean indicating if there is a user-enforced maximum on the number of 'from' object IDs.",
      examples: [null],
    }),
    hasUserEnforcedMaxToObjectIds: Type.Boolean({
      description:
        "A boolean indicating if there is a user-enforced maximum on the number of 'to' object IDs.",
      examples: [null],
    }),
    hidden: Type.Boolean({
      description: 'A boolean indicating if the association is hidden.',
      examples: [null],
    }),
    hiddenReason: Type.Optional(
      Type.Union(
        [Type.Literal('DEFAULT'), Type.Literal('INTERNAL'), Type.Literal('USER_CONFIGURED')],
        {
          description:
            "The reason why the association is hidden, if applicable. Valid values include 'DEFAULT', 'INTERNAL', and 'USER_CONFIGURED'.",
          examples: [null],
        },
      ),
    ),
    id: Type.Integer({
      description: 'The unique identifier for this association definition.',
      examples: [null],
    }),
    inverseAllowsCustomLabels: Type.Boolean({
      description: 'A boolean indicating if custom labels are allowed for the inverse association.',
      examples: [null],
    }),
    inverseCardinality: Type.Union([Type.Literal('ONE_TO_MANY'), Type.Literal('ONE_TO_ONE')], {
      description:
        "The cardinality of the inverse association, which can also be 'ONE_TO_ONE' or 'ONE_TO_MANY'.",
      examples: [null],
    }),
    inverseHasAllAssociatedObjects: Type.Boolean({
      description:
        'A boolean indicating if all associated objects are included in the inverse association.',
      examples: [null],
    }),
    inverseId: Type.Integer({
      description: 'The unique identifier for the inverse of this association definition.',
      examples: [null],
    }),
    inverseLabel: Type.Optional(
      Type.String({
        description: 'A human-readable label for the inverse association.',
        examples: [null],
      }),
    ),
    inverseName: Type.String({
      description: 'The name of the inverse association.',
      examples: [null],
    }),
    isDefault: Type.Boolean({
      description: 'A boolean indicating if this association is the default association.',
      examples: [null],
    }),
    isInversePrimary: Type.Boolean({
      description: 'A boolean indicating if the inverse association is the primary association.',
      examples: [null],
    }),
    isPrimary: Type.Boolean({
      description: 'A boolean indicating if this association is the primary association.',
      examples: [null],
    }),
    label: Type.Optional(
      Type.String({ description: 'A human-readable label for the association.', examples: [null] }),
    ),
    maxFromObjectIds: Type.Integer({
      description:
        "The maximum number of object IDs that can be associated in the 'from' direction.",
      examples: [null],
    }),
    maxToObjectIds: Type.Integer({
      description: "The maximum number of object IDs that can be associated in the 'to' direction.",
      examples: [null],
    }),
    name: Type.String({ description: 'The name of the association.', examples: [null] }),
    portalUniqueIdentifier: Type.String({
      description: 'A unique identifier for the association within the portal.',
      examples: [null],
    }),
    readOnly: Type.Boolean({
      description: 'A boolean indicating if the association is read-only.',
      examples: [null],
    }),
    toObjectType: Type.Optional(
      Type.Union(
        [
          Type.Literal('ABANDONED_CART'),
          Type.Literal('ACCEPTANCE_TEST'),
          Type.Literal('AD'),
          Type.Literal('AD_ACCOUNT'),
          Type.Literal('AD_CAMPAIGN'),
          Type.Literal('AD_GROUP'),
          Type.Literal('AI_FORECAST'),
          Type.Literal('ALL_PAGES'),
          Type.Literal('APPROVAL'),
          Type.Literal('APPROVAL_STEP'),
          Type.Literal('ATTRIBUTION'),
          Type.Literal('AUDIENCE'),
          Type.Literal('AUTOMATION_JOURNEY'),
          Type.Literal('AUTOMATION_PLATFORM_FLOW'),
          Type.Literal('AUTOMATION_PLATFORM_FLOW_ACTION'),
          Type.Literal('BET_ALERT'),
          Type.Literal('BET_DELIVERABLE_SERVICE'),
          Type.Literal('BLOG_LISTING_PAGE'),
          Type.Literal('BLOG_POST'),
          Type.Literal('CALL'),
          Type.Literal('CAMPAIGN'),
          Type.Literal('CAMPAIGN_BUDGET_ITEM'),
          Type.Literal('CAMPAIGN_SPEND_ITEM'),
          Type.Literal('CAMPAIGN_STEP'),
          Type.Literal('CAMPAIGN_TEMPLATE'),
          Type.Literal('CAMPAIGN_TEMPLATE_STEP'),
          Type.Literal('CART'),
          Type.Literal('CASE_STUDY'),
          Type.Literal('CHATFLOW'),
          Type.Literal('CLIP'),
          Type.Literal('CMS_URL'),
          Type.Literal('COMBO_EVENT_CONFIGURATION'),
          Type.Literal('COMMERCE_PAYMENT'),
          Type.Literal('COMMUNICATION'),
          Type.Literal('COMPANY'),
          Type.Literal('CONTACT'),
          Type.Literal('CONTACT_CREATE_ATTRIBUTION'),
          Type.Literal('CONTENT'),
          Type.Literal('CONTENT_AUDIT'),
          Type.Literal('CONTENT_AUDIT_PAGE'),
          Type.Literal('CONVERSATION'),
          Type.Literal('CONVERSATION_INBOX'),
          Type.Literal('CONVERSATION_SESSION'),
          Type.Literal('CRM_OBJECTS_DUMMY_TYPE'),
          Type.Literal('CRM_PIPELINES_DUMMY_TYPE'),
          Type.Literal('CTA'),
          Type.Literal('CTA_VARIANT'),
          Type.Literal('DATA_PRIVACY_CONSENT'),
          Type.Literal('DATA_SYNC_STATE'),
          Type.Literal('DEAL'),
          Type.Literal('DEAL_CREATE_ATTRIBUTION'),
          Type.Literal('DEAL_REGISTRATION'),
          Type.Literal('DEAL_SPLIT'),
          Type.Literal('DISCOUNT'),
          Type.Literal('DISCOUNT_CODE'),
          Type.Literal('DISCOUNT_TEMPLATE'),
          Type.Literal('EMAIL'),
          Type.Literal('ENGAGEMENT'),
          Type.Literal('EXPORT'),
          Type.Literal('EXTERNAL_WEB_URL'),
          Type.Literal('FEE'),
          Type.Literal('FEEDBACK_SUBMISSION'),
          Type.Literal('FEEDBACK_SURVEY'),
          Type.Literal('FILE_MANAGER_FILE'),
          Type.Literal('FILE_MANAGER_FOLDER'),
          Type.Literal('FOLDER'),
          Type.Literal('FORECAST'),
          Type.Literal('FORM'),
          Type.Literal('FORM_SUBMISSION_INBOUNDDB'),
          Type.Literal('GOAL_TARGET'),
          Type.Literal('GOAL_TARGET_GROUP'),
          Type.Literal('GOAL_TEMPLATE'),
          Type.Literal('GSC_PROPERTY'),
          Type.Literal('HUB'),
          Type.Literal('IMPORT'),
          Type.Literal('INVOICE'),
          Type.Literal('KEYWORD'),
          Type.Literal('KNOWLEDGE_ARTICLE'),
          Type.Literal('LANDING_PAGE'),
          Type.Literal('LEAD'),
          Type.Literal('LINE_ITEM'),
          Type.Literal('MARKETING_CALENDAR'),
          Type.Literal('MARKETING_CAMPAIGN_UTM'),
          Type.Literal('MARKETING_EMAIL'),
          Type.Literal('MARKETING_EVENT'),
          Type.Literal('MARKETING_EVENT_ATTENDANCE'),
          Type.Literal('MARKETING_SMS'),
          Type.Literal('MEDIA_BRIDGE'),
          Type.Literal('MEETING_EVENT'),
          Type.Literal('MIC'),
          Type.Literal('NOTE'),
          Type.Literal('OBJECT_LIST'),
          Type.Literal('ORDER'),
          Type.Literal('OWNER'),
          Type.Literal('PARTNER_ACCOUNT'),
          Type.Literal('PARTNER_CLIENT'),
          Type.Literal('PARTNER_CLIENT_REVENUE'),
          Type.Literal('PARTNER_SERVICE'),
          Type.Literal('PAYMENT_LINK'),
          Type.Literal('PAYMENT_SCHEDULE'),
          Type.Literal('PAYMENT_SCHEDULE_INSTALLMENT'),
          Type.Literal('PERMISSIONS_TESTING'),
          Type.Literal('PLAYBOOK'),
          Type.Literal('PLAYBOOK_QUESTION'),
          Type.Literal('PLAYBOOK_SUBMISSION'),
          Type.Literal('PLAYBOOK_SUBMISSION_ANSWER'),
          Type.Literal('PLAYLIST'),
          Type.Literal('PLAYLIST_FOLDER'),
          Type.Literal('PODCAST_EPISODE'),
          Type.Literal('PORTAL'),
          Type.Literal('PORTAL_OBJECT_SYNC_MESSAGE'),
          Type.Literal('POSTAL_MAIL'),
          Type.Literal('PRIVACY_SCANNER_COOKIE'),
          Type.Literal('PRODUCT'),
          Type.Literal('PRODUCT_OR_FOLDER'),
          Type.Literal('PROPERTY_INFO'),
          Type.Literal('PROSPECTING_AGENT_CONTACT_ASSIGNMENT'),
          Type.Literal('PUBLISHING_TASK'),
          Type.Literal('QUARANTINED_SUBMISSION'),
          Type.Literal('QUOTA'),
          Type.Literal('QUOTE'),
          Type.Literal('QUOTE_FIELD'),
          Type.Literal('QUOTE_MODULE'),
          Type.Literal('QUOTE_MODULE_FIELD'),
          Type.Literal('QUOTE_TEMPLATE'),
          Type.Literal('RESTORABLE_CRM_OBJECT'),
          Type.Literal('ROSTER'),
          Type.Literal('ROSTER_MEMBER'),
          Type.Literal('SALES_DOCUMENT'),
          Type.Literal('SALES_TASK'),
          Type.Literal('SALES_WORKLOAD'),
          Type.Literal('SALESFORCE_SYNC_ERROR'),
          Type.Literal('SCHEDULING_PAGE'),
          Type.Literal('SCHEMAS_BACKEND_TEST'),
          Type.Literal('SCORE_CONFIGURATION'),
          Type.Literal('SEQUENCE'),
          Type.Literal('SEQUENCE_ENROLLMENT'),
          Type.Literal('SEQUENCE_STEP'),
          Type.Literal('SEQUENCE_STEP_ENROLLMENT'),
          Type.Literal('SERVICE'),
          Type.Literal('SITE_PAGE'),
          Type.Literal('SNIPPET'),
          Type.Literal('SOCIAL_BROADCAST'),
          Type.Literal('SOCIAL_CHANNEL'),
          Type.Literal('SOCIAL_POST'),
          Type.Literal('SOCIAL_PROFILE'),
          Type.Literal('SOX_PROTECTED_DUMMY_TYPE'),
          Type.Literal('SOX_PROTECTED_TEST_TYPE'),
          Type.Literal('SUBMISSION_TAG'),
          Type.Literal('SUBSCRIPTION'),
          Type.Literal('TASK'),
          Type.Literal('TASK_TEMPLATE'),
          Type.Literal('TAX'),
          Type.Literal('TEMPLATE'),
          Type.Literal('TICKET'),
          Type.Literal('UNKNOWN'),
          Type.Literal('UNSUBSCRIBE'),
          Type.Literal('USER'),
          Type.Literal('VIEW'),
          Type.Literal('VIEW_BLOCK'),
          Type.Literal('WEB_INTERACTIVE'),
        ],
        {
          description:
            "The type of object to which the association points. Valid values include various HubSpot object types such as 'CONTACT', 'COMPANY', 'DEAL', etc.",
          examples: [null],
        },
      ),
    ),
    toObjectTypeId: Type.String({
      description: 'The object type ID to which the association points.',
      examples: [null],
    }),
  },
  {
    ref: 'AssociationDefinition',
    description: 'The definition of an association',
    examples: [null],
  },
)

export type AssociationDefinition = Static<typeof AssociationDefinitionSchema>

export const BehavioralEventHttpCompletionRequestSchema = Type.Object(
  {
    email: Type.Optional(
      Type.String({
        description: 'A string representing the email address associated with the event.',
        examples: [null],
      }),
    ),
    eventName: Type.String({
      description: 'A string representing the name of the event. This is a required property.',
      examples: [null],
    }),
    objectId: Type.Optional(
      Type.String({
        description:
          'A string representing the unique identifier of the object associated with the event.',
        examples: [null],
      }),
    ),
    occurredAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'A string representing the date and time when the event occurred, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    properties: Type.Record(Type.String(), Type.String({ examples: [null] }), {
      description:
        'An object containing key-value pairs of additional properties related to the event. This is a required property.',
      examples: [null],
    }),
    utk: Type.Optional(
      Type.String({
        description: 'A string representing the unique tracking key associated with the event.',
        examples: [null],
      }),
    ),
    uuid: Type.Optional(
      Type.String({
        description: 'A string representing the universally unique identifier for the event.',
        examples: [null],
      }),
    ),
  },
  { ref: 'BehavioralEventHttpCompletionRequest', examples: [null] },
)

export type BehavioralEventHttpCompletionRequest = Static<
  typeof BehavioralEventHttpCompletionRequestSchema
>

export const BatchedBehavioralEventHttpCompletionRequestSchema = Type.Object(
  {
    inputs: Type.Array(BehavioralEventHttpCompletionRequestSchema, {
      description:
        'An array of BehavioralEventHttpCompletionRequest objects, each representing an individual behavioral event completion request to be processed in the batch. This property is required.',
      examples: [null],
    }),
  },
  { ref: 'BatchedBehavioralEventHttpCompletionRequest', examples: [null] },
)

export type BatchedBehavioralEventHttpCompletionRequest = Static<
  typeof BatchedBehavioralEventHttpCompletionRequestSchema
>

export const BehavioralEventTypeDefinitionLabelsSchema = Type.Object(
  {
    plural: Type.Optional(
      Type.String({
        description: 'The plural form of the label for the event type. This is a string.',
        examples: [null],
      }),
    ),
    singular: Type.String({
      description:
        'The singular form of the label for the event type. This is a string and is required.',
      examples: [null],
    }),
  },
  { ref: 'BehavioralEventTypeDefinitionLabels', examples: [null] },
)

export type BehavioralEventTypeDefinitionLabels = Static<
  typeof BehavioralEventTypeDefinitionLabelsSchema
>

export const BoolPropertyOperationSchema = Type.Object(
  {
    defaultValue: Type.Optional(
      Type.String({
        description: 'A string representing the default value for the operation.',
        examples: [null],
      }),
    ),
    includeObjectsWithNoValueSet: Type.Boolean({
      description:
        'A boolean indicating whether to include objects that have no value set for the property.',
      examples: [null],
    }),
    operationType: Type.String({
      description: 'A string indicating the type of operation being performed.',
      examples: [null],
    }),
    operator: Type.Union(
      [
        Type.Literal('HAS_EVER_BEEN_EQUAL_TO'),
        Type.Literal('HAS_NEVER_BEEN_EQUAL_TO'),
        Type.Literal('IS_EQUAL_TO'),
        Type.Literal('IS_NOT_EQUAL_TO'),
      ],
      {
        description:
          "A string representing the operation to be performed, with valid values including 'IS_EQUAL_TO', 'IS_NOT_EQUAL_TO', 'HAS_EVER_BEEN_EQUAL_TO', and 'HAS_NEVER_BEEN_EQUAL_TO'.",
        examples: [null],
      },
    ),
    operatorName: Type.String({
      description: 'A string representing the name of the operator used in the operation.',
      examples: [null],
    }),
    propertyType: Type.Optional(
      Type.Literal('bool', {
        description: "A string indicating the type of property, with a default value of 'bool'.",
        examples: [null],
        default: 'bool',
      }),
    ),
    renderSpec: Type.Optional(
      Type.String({
        description: 'A string specifying the rendering specification for the operation.',
        examples: [null],
      }),
    ),
    value: Type.Boolean({
      description: 'A boolean indicating the value to be used in the operation.',
      examples: [null],
    }),
  },
  { ref: 'BoolPropertyOperation', examples: [null] },
)

export type BoolPropertyOperation = Static<typeof BoolPropertyOperationSchema>

export const CalendarDatePropertyOperationSchema = Type.Object(
  {
    defaultValue: Type.Optional(
      Type.String({
        description: 'A string representing the default value for the operation.',
        examples: [null],
      }),
    ),
    fiscalYearStart: Type.Optional(
      Type.Union(
        [
          Type.Literal('APRIL'),
          Type.Literal('AUGUST'),
          Type.Literal('DECEMBER'),
          Type.Literal('FEBRUARY'),
          Type.Literal('JANUARY'),
          Type.Literal('JULY'),
          Type.Literal('JUNE'),
          Type.Literal('MARCH'),
          Type.Literal('MAY'),
          Type.Literal('NOVEMBER'),
          Type.Literal('OCTOBER'),
          Type.Literal('SEPTEMBER'),
        ],
        {
          description:
            "A string that defines the starting month of the fiscal year, with options such as 'JANUARY', 'FEBRUARY', 'MARCH', etc.",
          examples: [null],
        },
      ),
    ),
    includeObjectsWithNoValueSet: Type.Boolean({
      description:
        'A boolean that determines whether objects with no value set should be included in the operation.',
      examples: [null],
    }),
    operationType: Type.String({
      description: 'A string that specifies the type of operation being performed.',
      examples: [null],
    }),
    operator: Type.Union(
      [
        Type.Literal('IN_LAST_TIME_UNIT'),
        Type.Literal('IN_LAST_TIME_UNIT_SO_FAR'),
        Type.Literal('IN_NEXT_TIME_UNIT'),
        Type.Literal('IN_THIS_TIME_UNIT'),
        Type.Literal('IN_THIS_TIME_UNIT_SO_FAR'),
      ],
      {
        description:
          "A string that indicates the operation to be performed, with possible values including 'IN_THIS_TIME_UNIT', 'IN_THIS_TIME_UNIT_SO_FAR', 'IN_NEXT_TIME_UNIT', 'IN_LAST_TIME_UNIT', and 'IN_LAST_TIME_UNIT_SO_FAR'.",
        examples: [null],
      },
    ),
    operatorName: Type.String({
      description: 'A string representing the name of the operator used in the operation.',
      examples: [null],
    }),
    propertyType: Type.Optional(
      Type.Literal('calendar-date', {
        description:
          "A string that specifies the type of property operation, defaulting to 'calendar-date'.",
        examples: [null],
        default: 'calendar-date',
      }),
    ),
    renderSpec: Type.Optional(
      Type.String({
        description: 'A string specifying the rendering specification for the operation.',
        examples: [null],
      }),
    ),
    timeUnit: Type.Union(
      [
        Type.Literal('DAY'),
        Type.Literal('MONTH'),
        Type.Literal('QUARTER'),
        Type.Literal('WEEK'),
        Type.Literal('YEAR'),
      ],
      {
        description:
          "A string representing the unit of time for the operation, which can be 'DAY', 'WEEK', 'MONTH', 'QUARTER', or 'YEAR'.",
        examples: [null],
      },
    ),
    timeUnitCount: Type.Integer({
      description: 'An integer specifying the number of time units to consider in the operation.',
      examples: [null],
    }),
    useFiscalYear: Type.Boolean({
      description: 'A boolean indicating whether the fiscal year should be used in the operation.',
      examples: [null],
    }),
  },
  { ref: 'CalendarDatePropertyOperation', examples: [null] },
)

export type CalendarDatePropertyOperation = Static<typeof CalendarDatePropertyOperationSchema>

export const NextPageSchema = Type.Object(
  {
    after: Type.String({
      description:
        'A string token used as a cursor to fetch the next page of results. This token is typically returned in the response of a paginated API call.',
      examples: [null],
    }),
    link: Type.Optional(
      Type.String({
        description:
          'A URL string that points to the next page of results. Clients can use this link to make a request for the subsequent set of data.',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'NextPage',
    description:
      'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
    examples: [null],
  },
)

export type NextPage = Static<typeof NextPageSchema>

export const PreviousPageSchema = Type.Object(
  {
    before: Type.String({
      description: 'A string token used as a cursor to fetch the previous page of results.',
      examples: [null],
    }),
    link: Type.Optional(
      Type.String({
        description: 'A URL string that provides the link to access the previous page of results.',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'PreviousPage',
    description:
      'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
    examples: [null],
  },
)

export type PreviousPage = Static<typeof PreviousPageSchema>

export const PagingSchema = Type.Object(
  { next: Type.Optional(NextPageSchema), prev: Type.Optional(PreviousPageSchema) },
  {
    ref: 'Paging',
    description:
      'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
    examples: [null],
  },
)

export type Paging = Static<typeof PagingSchema>

export const PropertyFilterContextSchema = Type.Object(
  {
    objectTypeId: Type.String({
      description:
        'A string that uniquely identifies the type of object to which the property filter is applied.',
      examples: [null],
    }),
  },
  { ref: 'PropertyFilterContext', examples: [null] },
)

export type PropertyFilterContext = Static<typeof PropertyFilterContextSchema>

export const NumberPropertyOperationSchema = Type.Object(
  {
    defaultValue: Type.Optional(
      Type.String({
        description: 'A string representing the default value for the operation.',
        examples: [null],
      }),
    ),
    includeObjectsWithNoValueSet: Type.Boolean({
      description:
        'A boolean indicating whether objects with no value set should be included in the operation.',
      examples: [null],
    }),
    operationType: Type.String({
      description: 'A string that specifies the type of operation being performed.',
      examples: [null],
    }),
    operator: Type.Union(
      [
        Type.Literal('HAS_EVER_BEEN_EQUAL_TO'),
        Type.Literal('HAS_NEVER_BEEN_EQUAL_TO'),
        Type.Literal('IS_EQUAL_TO'),
        Type.Literal('IS_GREATER_THAN'),
        Type.Literal('IS_GREATER_THAN_OR_EQUAL_TO'),
        Type.Literal('IS_LESS_THAN'),
        Type.Literal('IS_LESS_THAN_OR_EQUAL_TO'),
        Type.Literal('IS_NOT_EQUAL_TO'),
      ],
      {
        description:
          "A string representing the operation to be performed on the number property. Valid values include 'IS_EQUAL_TO', 'IS_NOT_EQUAL_TO', 'IS_GREATER_THAN', 'IS_GREATER_THAN_OR_EQUAL_TO', 'IS_LESS_THAN', 'IS_LESS_THAN_OR_EQUAL_TO', 'HAS_EVER_BEEN_EQUAL_TO', and 'HAS_NEVER_BEEN_EQUAL_TO'.",
        examples: [null],
      },
    ),
    operatorName: Type.String({
      description: 'A string representing the name of the operator used in the operation.',
      examples: [null],
    }),
    propertyType: Type.Optional(
      Type.Literal('number', {
        description:
          "A string that specifies the type of property operation, with a default value of 'number'.",
        examples: [null],
        default: 'number',
      }),
    ),
    renderSpec: Type.Optional(
      Type.String({
        description: 'A string that provides specifications for rendering the operation.',
        examples: [null],
      }),
    ),
    value: Type.Number({
      description: 'A number that represents the value to be used in the operation.',
      examples: [null],
    }),
  },
  { ref: 'NumberPropertyOperation', examples: [null] },
)

export type NumberPropertyOperation = Static<typeof NumberPropertyOperationSchema>

export const StringPropertyOperationSchema = Type.Object(
  {
    defaultValue: Type.Optional(
      Type.String({
        description: 'A string representing the default value to be used if no other value is set.',
        examples: [null],
      }),
    ),
    includeObjectsWithNoValueSet: Type.Boolean({
      description:
        'A boolean indicating whether objects with no value set should be included in the operation.',
      examples: [null],
    }),
    operationType: Type.String({
      description: 'A string indicating the type of operation being performed.',
      examples: [null],
    }),
    operator: Type.Union(
      [
        Type.Literal('CONTAINS'),
        Type.Literal('DOES_NOT_CONTAIN'),
        Type.Literal('ENDS_WITH'),
        Type.Literal('HAS_EVER_BEEN_EQUAL_TO'),
        Type.Literal('HAS_EVER_CONTAINED'),
        Type.Literal('HAS_NEVER_BEEN_EQUAL_TO'),
        Type.Literal('HAS_NEVER_CONTAINED'),
        Type.Literal('IS_EQUAL_TO'),
        Type.Literal('IS_NOT_EQUAL_TO'),
        Type.Literal('STARTS_WITH'),
      ],
      {
        description:
          "A string representing the operation to be performed, with valid values including 'IS_EQUAL_TO', 'IS_NOT_EQUAL_TO', 'CONTAINS', 'DOES_NOT_CONTAIN', 'STARTS_WITH', 'ENDS_WITH', 'HAS_EVER_BEEN_EQUAL_TO', 'HAS_NEVER_BEEN_EQUAL_TO', 'HAS_EVER_CONTAINED', and 'HAS_NEVER_CONTAINED'.",
        examples: [null],
      },
    ),
    operatorName: Type.String({
      description: 'A string representing the name of the operator.',
      examples: [null],
    }),
    propertyType: Type.Optional(
      Type.Literal('string', {
        description: "A string indicating the type of property, defaulting to 'string'.",
        examples: [null],
        default: 'string',
      }),
    ),
    renderSpec: Type.Optional(
      Type.String({
        description: 'A string that provides specifications for rendering the operation.',
        examples: [null],
      }),
    ),
    value: Type.String({
      description: 'A string that specifies the value to be used in the operation.',
      examples: [null],
    }),
  },
  { ref: 'StringPropertyOperation', examples: [null] },
)

export type StringPropertyOperation = Static<typeof StringPropertyOperationSchema>

export const DateTimePropertyOperationSchema = Type.Object(
  {
    defaultValue: Type.Optional(
      Type.String({
        description: 'A string representing the default value for the operation.',
        examples: [null],
      }),
    ),
    includeObjectsWithNoValueSet: Type.Boolean({
      description:
        'A boolean indicating whether to include objects that have no value set for the property.',
      examples: [null],
    }),
    operationType: Type.String({
      description: 'A string indicating the type of operation being performed.',
      examples: [null],
    }),
    operator: Type.Union(
      [
        Type.Literal('IS_AFTER'),
        Type.Literal('IS_AFTER_DATE'),
        Type.Literal('IS_BEFORE'),
        Type.Literal('IS_BEFORE_DATE'),
        Type.Literal('IS_EQUAL_TO'),
      ],
      {
        description:
          "A string representing the operation to be performed, such as 'IS_BEFORE', 'IS_AFTER', 'IS_EQUAL_TO', 'IS_BEFORE_DATE', or 'IS_AFTER_DATE'.",
        examples: [null],
      },
    ),
    operatorName: Type.String({
      description: 'A string representing the name of the operator used in the operation.',
      examples: [null],
    }),
    propertyType: Type.Optional(
      Type.Literal('datetime', {
        description:
          "A string indicating the type of property, with a default value of 'datetime'.",
        examples: [null],
        default: 'datetime',
      }),
    ),
    renderSpec: Type.Optional(
      Type.String({
        description: 'A string specifying the rendering specification for the operation.',
        examples: [null],
      }),
    ),
    requiresTimeZoneConversion: Type.Boolean({
      description: 'A boolean indicating whether the operation requires time zone conversion.',
      examples: [null],
    }),
    timestamp: Type.Integer({
      description: 'An integer representing the timestamp for the operation, in int64 format.',
      examples: [null],
    }),
  },
  { ref: 'DateTimePropertyOperation', examples: [null] },
)

export type DateTimePropertyOperation = Static<typeof DateTimePropertyOperationSchema>

export const RangedDatePropertyOperationSchema = Type.Object(
  {
    defaultValue: Type.Optional(
      Type.String({
        description: 'A string representing the default value for the operation.',
        examples: [null],
      }),
    ),
    includeObjectsWithNoValueSet: Type.Boolean({
      description:
        'A boolean indicating whether to include objects that have no value set for the property.',
      examples: [null],
    }),
    lowerBoundTimestamp: Type.Integer({
      description:
        'An integer representing the lower bound of the date range as a Unix timestamp in milliseconds.',
      examples: [null],
    }),
    operationType: Type.String({
      description: 'A string representing the type of operation being performed.',
      examples: [null],
    }),
    operator: Type.Union([Type.Literal('IS_BETWEEN'), Type.Literal('IS_NOT_BETWEEN')], {
      description:
        "A string representing the operation to be performed, with valid values including 'IS_BETWEEN' and 'IS_NOT_BETWEEN'.",
      examples: [null],
    }),
    operatorName: Type.String({
      description: 'A string representing the name of the operator used in the operation.',
      examples: [null],
    }),
    propertyType: Type.Optional(
      Type.Literal('datetime-ranged', {
        description: "A string indicating the type of property, defaulting to 'datetime-ranged'.",
        examples: [null],
        default: 'datetime-ranged',
      }),
    ),
    renderSpec: Type.Optional(
      Type.String({
        description: 'A string specifying the rendering specification for the operation.',
        examples: [null],
      }),
    ),
    requiresTimeZoneConversion: Type.Boolean({
      description:
        'A boolean indicating whether time zone conversion is required for this operation.',
      examples: [null],
    }),
    upperBoundTimestamp: Type.Integer({
      description:
        'An integer representing the upper bound of the date range as a Unix timestamp in milliseconds.',
      examples: [null],
    }),
  },
  { ref: 'RangedDatePropertyOperation', examples: [null] },
)

export type RangedDatePropertyOperation = Static<typeof RangedDatePropertyOperationSchema>

export const ComparativeDatePropertyOperationSchema = Type.Object(
  {
    comparisonPropertyName: Type.String({
      description: 'A string specifying the name of the property to be compared against.',
      examples: [null],
    }),
    defaultComparisonValue: Type.Optional(
      Type.String({
        description:
          'A string representing the default value to compare against if the comparison property is not set.',
        examples: [null],
      }),
    ),
    defaultValue: Type.Optional(
      Type.String({
        description:
          'A string representing the default value to use if no specific comparison value is set.',
        examples: [null],
      }),
    ),
    includeObjectsWithNoValueSet: Type.Boolean({
      description:
        'A boolean indicating whether to include objects that do not have a value set for the property being compared.',
      examples: [null],
    }),
    operationType: Type.String({
      description: 'A string indicating the type of operation being performed.',
      examples: [null],
    }),
    operator: Type.Union([Type.Literal('IS_AFTER'), Type.Literal('IS_BEFORE')], {
      description:
        "A string representing the comparison operator used in the operation. Valid values include 'IS_BEFORE' and 'IS_AFTER'.",
      examples: [null],
    }),
    operatorName: Type.String({
      description: 'A string representing the name of the operator used in the operation.',
      examples: [null],
    }),
    propertyType: Type.Optional(
      Type.Literal('datetime-comparative', {
        description:
          "A string indicating the type of property operation, which is 'datetime-comparative' for this component.",
        examples: [null],
        default: 'datetime-comparative',
      }),
    ),
    renderSpec: Type.Optional(
      Type.String({
        description: 'A string providing specifications for rendering the operation.',
        examples: [null],
      }),
    ),
  },
  { ref: 'ComparativeDatePropertyOperation', examples: [null] },
)

export type ComparativeDatePropertyOperation = Static<typeof ComparativeDatePropertyOperationSchema>

export const ComparativeBoolPropertyOperationSchema = Type.Object(
  {
    comparisonPropertyName: Type.String({
      description: 'A string specifying the name of the property to compare against.',
      examples: [null],
    }),
    defaultValue: Type.Optional(
      Type.String({
        description: 'A string representing the default value to use if no value is set.',
        examples: [null],
      }),
    ),
    includeObjectsWithNoValueSet: Type.Boolean({
      description:
        'A boolean indicating whether objects with no value set for the property should be included in the operation.',
      examples: [null],
    }),
    operationType: Type.String({
      description: 'A string specifying the type of operation being performed.',
      examples: [null],
    }),
    operator: Type.Union([Type.Literal('IS_EQUAL_TO'), Type.Literal('IS_NOT_EQUAL_TO')], {
      description:
        "A string representing the comparison operator to be used. Valid values are 'IS_EQUAL_TO' and 'IS_NOT_EQUAL_TO'.",
      examples: [null],
    }),
    operatorName: Type.String({
      description: 'A string representing the name of the operator used in the operation.',
      examples: [null],
    }),
    propertyType: Type.Optional(
      Type.Literal('bool-comparative', {
        description:
          "A string indicating the type of property operation, defaulting to 'bool-comparative'.",
        examples: [null],
        default: 'bool-comparative',
      }),
    ),
    renderSpec: Type.Optional(
      Type.String({
        description:
          'A string that may define how the operation should be rendered, though specifics are not detailed in the spec.',
        examples: [null],
      }),
    ),
  },
  { ref: 'ComparativeBoolPropertyOperation', examples: [null] },
)

export type ComparativeBoolPropertyOperation = Static<typeof ComparativeBoolPropertyOperationSchema>

export const ComparativeNumberPropertyOperationSchema = Type.Object(
  {
    comparisonPropertyName: Type.String({
      description: 'A string representing the name of the property to compare against.',
      examples: [null],
    }),
    defaultValue: Type.Optional(
      Type.String({
        description:
          'A string representing the default value to use if no comparison value is set.',
        examples: [null],
      }),
    ),
    includeObjectsWithNoValueSet: Type.Boolean({
      description:
        'A boolean indicating whether to include objects that have no value set for the property being compared.',
      examples: [null],
    }),
    operationType: Type.String({
      description: 'A string representing the type of operation being performed.',
      examples: [null],
    }),
    operator: Type.Union(
      [
        Type.Literal('IS_EQUAL_TO'),
        Type.Literal('IS_GREATER_THAN'),
        Type.Literal('IS_GREATER_THAN_OR_EQUAL_TO'),
        Type.Literal('IS_LESS_THAN'),
        Type.Literal('IS_LESS_THAN_OR_EQUAL_TO'),
        Type.Literal('IS_NOT_EQUAL_TO'),
      ],
      {
        description:
          "A string representing the comparison operator. Valid values include 'IS_EQUAL_TO', 'IS_NOT_EQUAL_TO', 'IS_GREATER_THAN', 'IS_GREATER_THAN_OR_EQUAL_TO', 'IS_LESS_THAN', and 'IS_LESS_THAN_OR_EQUAL_TO'.",
        examples: [null],
      },
    ),
    operatorName: Type.String({
      description: 'A string representing the name of the operator.',
      examples: [null],
    }),
    propertyType: Type.Optional(
      Type.Literal('number-comparative', {
        description:
          "A string indicating the type of property operation. Defaults to 'number-comparative'.",
        examples: [null],
        default: 'number-comparative',
      }),
    ),
    renderSpec: Type.Optional(
      Type.String({
        description: 'A string that specifies how the operation should be rendered.',
        examples: [null],
      }),
    ),
  },
  { ref: 'ComparativeNumberPropertyOperation', examples: [null] },
)

export type ComparativeNumberPropertyOperation = Static<
  typeof ComparativeNumberPropertyOperationSchema
>

export const ComparativeStringPropertyOperationSchema = Type.Object(
  {
    comparisonPropertyName: Type.String({
      description: 'The name of the property to compare against, represented as a string.',
      examples: [null],
    }),
    defaultValue: Type.Optional(
      Type.String({
        description:
          'A string representing the default value to use in the operation if no value is set.',
        examples: [null],
      }),
    ),
    includeObjectsWithNoValueSet: Type.Boolean({
      description:
        'A boolean indicating whether to include objects that do not have a value set for the property.',
      examples: [null],
    }),
    operationType: Type.String({
      description: 'A string representing the type of operation being performed.',
      examples: [null],
    }),
    operator: Type.Union(
      [
        Type.Literal('CONTAINS'),
        Type.Literal('DOES_NOT_CONTAIN'),
        Type.Literal('ENDS_WITH'),
        Type.Literal('IS_EQUAL_TO'),
        Type.Literal('IS_NOT_EQUAL_TO'),
        Type.Literal('STARTS_WITH'),
      ],
      {
        description:
          "A string representing the comparison operation to perform. Valid values include 'IS_EQUAL_TO', 'IS_NOT_EQUAL_TO', 'CONTAINS', 'DOES_NOT_CONTAIN', 'STARTS_WITH', and 'ENDS_WITH'.",
        examples: [null],
      },
    ),
    operatorName: Type.String({
      description: 'A string representing the name of the operator used in the operation.',
      examples: [null],
    }),
    propertyType: Type.Optional(
      Type.Literal('string-comparative', {
        description:
          "A string indicating the type of property operation, defaulting to 'string-comparative'.",
        examples: [null],
        default: 'string-comparative',
      }),
    ),
    renderSpec: Type.Optional(
      Type.String({
        description: 'A string specifying how the operation should be rendered.',
        examples: [null],
      }),
    ),
  },
  { ref: 'ComparativeStringPropertyOperation', examples: [null] },
)

export type ComparativeStringPropertyOperation = Static<
  typeof ComparativeStringPropertyOperationSchema
>

export const ComparativePropertyUpdatedOperationSchema = Type.Object(
  {
    comparisonPropertyName: Type.String({
      description: 'A string representing the name of the property to compare against.',
      examples: [null],
    }),
    defaultComparisonValue: Type.Optional(
      Type.String({
        description:
          'A string that specifies the default comparison value to use if no comparison value is set.',
        examples: [null],
      }),
    ),
    defaultValue: Type.Optional(
      Type.String({
        description: 'A string that specifies the default value to use if no value is set.',
        examples: [null],
      }),
    ),
    includeObjectsWithNoValueSet: Type.Boolean({
      description:
        'A boolean indicating whether to include objects that have no value set for the property.',
      examples: [null],
    }),
    operationType: Type.String({
      description: 'A string representing the type of operation being performed.',
      examples: [null],
    }),
    operator: Type.Union([Type.Literal('IS_AFTER'), Type.Literal('IS_BEFORE')], {
      description:
        "A string that defines the comparison operator to use, with valid values being 'IS_BEFORE' and 'IS_AFTER'.",
      examples: [null],
    }),
    operatorName: Type.String({
      description: 'A string that provides a human-readable name for the operator.',
      examples: [null],
    }),
    propertyType: Type.Optional(
      Type.Literal('property-updated-comparative', {
        description:
          "A string that specifies the type of property operation, with a default value of 'property-updated-comparative'.",
        examples: [null],
        default: 'property-updated-comparative',
      }),
    ),
    renderSpec: Type.Optional(
      Type.String({
        description: 'A string that defines the rendering specification for the operation.',
        examples: [null],
      }),
    ),
  },
  { ref: 'ComparativePropertyUpdatedOperation', examples: [null] },
)

export type ComparativePropertyUpdatedOperation = Static<
  typeof ComparativePropertyUpdatedOperationSchema
>

export const RollingDateRangePropertyOperationSchema = Type.Object(
  {
    defaultValue: Type.Optional(
      Type.String({
        description: 'A string representing the default value for the operation.',
        examples: [null],
      }),
    ),
    includeObjectsWithNoValueSet: Type.Boolean({
      description:
        'A boolean indicating whether to include objects that have no value set for the property.',
      examples: [null],
    }),
    numberOfDays: Type.Integer({
      description: 'An integer specifying the number of days for the rolling date range operation.',
      examples: [null],
    }),
    operationType: Type.String({
      description: 'A string indicating the type of operation being performed.',
      examples: [null],
    }),
    operator: Type.Union(
      [
        Type.Literal('IS_LESS_THAN_X_DAYS_AGO'),
        Type.Literal('IS_LESS_THAN_X_DAYS_FROM_NOW'),
        Type.Literal('IS_MORE_THAN_X_DAYS_AGO'),
        Type.Literal('IS_MORE_THAN_X_DAYS_FROM_NOW'),
      ],
      {
        description:
          "A string specifying the operation to perform, with valid values including 'IS_LESS_THAN_X_DAYS_AGO', 'IS_MORE_THAN_X_DAYS_AGO', 'IS_LESS_THAN_X_DAYS_FROM_NOW', and 'IS_MORE_THAN_X_DAYS_FROM_NOW'.",
        examples: [null],
      },
    ),
    operatorName: Type.String({
      description: 'A string representing the name of the operator used in the operation.',
      examples: [null],
    }),
    propertyType: Type.Optional(
      Type.Literal('datetime-rolling', {
        description:
          "A string indicating the type of property, with a default value of 'datetime-rolling'.",
        examples: [null],
        default: 'datetime-rolling',
      }),
    ),
    renderSpec: Type.Optional(
      Type.String({
        description: 'A string that specifies the rendering specification for the operation.',
        examples: [null],
      }),
    ),
    requiresTimeZoneConversion: Type.Boolean({
      description: 'A boolean indicating whether the operation requires time zone conversion.',
      examples: [null],
    }),
  },
  { ref: 'RollingDateRangePropertyOperation', examples: [null] },
)

export type RollingDateRangePropertyOperation = Static<
  typeof RollingDateRangePropertyOperationSchema
>

export const RollingPropertyUpdatedOperationSchema = Type.Object(
  {
    defaultValue: Type.Optional(
      Type.String({
        description: 'A string that provides a default value for the operation.',
        examples: [null],
      }),
    ),
    includeObjectsWithNoValueSet: Type.Boolean({
      description:
        'A boolean indicating whether objects with no value set should be included in the operation.',
      examples: [null],
    }),
    numberOfDays: Type.Integer({
      description: 'An integer representing the number of days to consider for the operation.',
      examples: [null],
    }),
    operationType: Type.String({
      description: 'A string that specifies the type of operation being performed.',
      examples: [null],
    }),
    operator: Type.Union(
      [Type.Literal('NOT_UPDATED_IN_LAST_X_DAYS'), Type.Literal('UPDATED_IN_LAST_X_DAYS')],
      {
        description:
          "A string specifying the operation to be performed, with valid values being 'UPDATED_IN_LAST_X_DAYS' and 'NOT_UPDATED_IN_LAST_X_DAYS'.",
        examples: [null],
      },
    ),
    operatorName: Type.String({
      description: 'A string representing the name of the operator used in the operation.',
      examples: [null],
    }),
    propertyType: Type.Optional(
      Type.Literal('rolling-property-updated', {
        description:
          "A string indicating the type of property operation, which is 'rolling-property-updated'.",
        examples: [null],
        default: 'rolling-property-updated',
      }),
    ),
    renderSpec: Type.Optional(
      Type.String({
        description: 'A string that specifies the rendering specification for the operation.',
        examples: [null],
      }),
    ),
  },
  { ref: 'RollingPropertyUpdatedOperation', examples: [null] },
)

export type RollingPropertyUpdatedOperation = Static<typeof RollingPropertyUpdatedOperationSchema>

export const EnumerationPropertyOperationSchema = Type.Object(
  {
    defaultValue: Type.Optional(
      Type.String({
        description: 'A string representing the default value for the operation.',
        examples: [null],
      }),
    ),
    includeObjectsWithNoValueSet: Type.Boolean({
      description:
        'A boolean indicating whether to include objects that have no value set for the property.',
      examples: [null],
    }),
    operationType: Type.String({
      description: 'A string indicating the type of operation being performed.',
      examples: [null],
    }),
    operator: Type.Union(
      [
        Type.Literal('CONTAINS_ALL'),
        Type.Literal('DOES_NOT_CONTAIN_ALL'),
        Type.Literal('HAS_EVER_BEEN_ANY_OF'),
        Type.Literal('HAS_EVER_BEEN_EXACTLY'),
        Type.Literal('HAS_EVER_CONTAINED_ALL'),
        Type.Literal('HAS_NEVER_BEEN_ANY_OF'),
        Type.Literal('HAS_NEVER_BEEN_EXACTLY'),
        Type.Literal('HAS_NEVER_CONTAINED_ALL'),
        Type.Literal('IS_ANY_OF'),
        Type.Literal('IS_EXACTLY'),
        Type.Literal('IS_NONE_OF'),
        Type.Literal('IS_NOT_EXACTLY'),
      ],
      {
        description:
          "A string specifying the operation to perform, with valid values including 'IS_ANY_OF', 'IS_NONE_OF', 'IS_EXACTLY', 'IS_NOT_EXACTLY', 'CONTAINS_ALL', 'DOES_NOT_CONTAIN_ALL', 'HAS_EVER_BEEN_ANY_OF', 'HAS_NEVER_BEEN_ANY_OF', 'HAS_EVER_BEEN_EXACTLY', 'HAS_NEVER_BEEN_EXACTLY', 'HAS_EVER_CONTAINED_ALL', and 'HAS_NEVER_CONTAINED_ALL'.",
        examples: [null],
      },
    ),
    operatorName: Type.String({
      description: 'A string representing the name of the operator used in the operation.',
      examples: [null],
    }),
    propertyType: Type.Optional(
      Type.Literal('enumeration', {
        description:
          "A string indicating the type of property, which is 'enumeration' for this operation.",
        examples: [null],
        default: 'enumeration',
      }),
    ),
    renderSpec: Type.Optional(
      Type.String({
        description: 'A string that specifies the rendering specifications for the operation.',
        examples: [null],
      }),
    ),
    values: Type.Array(Type.String({ examples: [null] }), {
      description: 'An array of strings representing the values to be used in the operation.',
      examples: [null],
    }),
  },
  { ref: 'EnumerationPropertyOperation', examples: [null] },
)

export type EnumerationPropertyOperation = Static<typeof EnumerationPropertyOperationSchema>

export const RangedNumberPropertyOperationSchema = Type.Object(
  {
    defaultValue: Type.Optional(
      Type.String({
        description: 'A string representing the default value for the operation.',
        examples: [null],
      }),
    ),
    includeObjectsWithNoValueSet: Type.Boolean({
      description:
        'A boolean indicating whether objects with no value set should be included in the operation.',
      examples: [null],
    }),
    lowerBound: Type.Number({
      description: 'A number that specifies the lower bound of the range.',
      examples: [null],
    }),
    operationType: Type.String({
      description: 'A string that describes the type of operation being performed.',
      examples: [null],
    }),
    operator: Type.Union([Type.Literal('IS_BETWEEN'), Type.Literal('IS_NOT_BETWEEN')], {
      description:
        "A string that defines the operation to be performed, with valid values including 'IS_BETWEEN' and 'IS_NOT_BETWEEN'.",
      examples: [null],
    }),
    operatorName: Type.String({
      description: 'A string representing the name of the operator used in the operation.',
      examples: [null],
    }),
    propertyType: Type.Optional(
      Type.Literal('number-ranged', {
        description:
          "A string that specifies the type of property operation, with a default value of 'number-ranged'.",
        examples: [null],
        default: 'number-ranged',
      }),
    ),
    renderSpec: Type.Optional(
      Type.String({
        description: 'A string that provides specifications for rendering the operation.',
        examples: [null],
      }),
    ),
    upperBound: Type.Number({
      description: 'A number that specifies the upper bound of the range.',
      examples: [null],
    }),
  },
  { ref: 'RangedNumberPropertyOperation', examples: [null] },
)

export type RangedNumberPropertyOperation = Static<typeof RangedNumberPropertyOperationSchema>

export const MultiStringPropertyOperationSchema = Type.Object(
  {
    coalescingRefineBy: Type.Union([NumOccurrencesRefineBySchema, SetOccurrencesRefineBySchema], {
      description:
        "A refinement option for coalescing operations, which can be either 'NumOccurrencesRefineBy' or 'SetOccurrencesRefineBy'.",
      examples: [null],
    }),
    defaultValue: Type.Optional(
      Type.String({
        description: 'A default value to be used if no other value is set.',
        examples: [null],
      }),
    ),
    includeObjectsWithNoValueSet: Type.Boolean({
      description:
        'A boolean indicating whether objects with no value set should be included in the operation.',
      examples: [null],
    }),
    operationType: Type.String({
      description: 'The type of operation being performed.',
      examples: [null],
    }),
    operator: Type.Union(
      [
        Type.Literal('CONTAINS'),
        Type.Literal('CONTAINS_EXACTLY'),
        Type.Literal('DOES_NOT_CONTAIN'),
        Type.Literal('DOES_NOT_CONTAIN_EXACTLY'),
        Type.Literal('ENDS_WITH'),
        Type.Literal('IS_EQUAL_TO'),
        Type.Literal('IS_NOT_EQUAL_TO'),
        Type.Literal('STARTS_WITH'),
      ],
      {
        description:
          "The operator used in the operation. Valid values include 'IS_EQUAL_TO', 'IS_NOT_EQUAL_TO', 'CONTAINS', 'CONTAINS_EXACTLY', 'DOES_NOT_CONTAIN', 'DOES_NOT_CONTAIN_EXACTLY', 'STARTS_WITH', and 'ENDS_WITH'.",
        examples: [null],
      },
    ),
    operatorName: Type.String({
      description: 'The name of the operator used in the operation.',
      examples: [null],
    }),
    propertyType: Type.Optional(
      Type.Literal('multistring', {
        description:
          "The type of property being operated on, which is 'multistring' for this operation.",
        examples: [null],
        default: 'multistring',
      }),
    ),
    pruningRefineBy: Type.Optional(
      Type.Union(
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
          description:
            "A refinement option that further specifies the operation, which can be one of several types such as 'RelativeComparativeTimestampRefineBy', 'RelativeRangedTimestampRefineBy', 'AbsoluteComparativeTimestampRefineBy', 'AbsoluteRangedTimestampRefineBy', 'AllHistoryRefineBy', 'TimePointOperation', or 'RangedTimeOperation'.",
          examples: [null],
        },
      ),
    ),
    renderSpec: Type.Optional(
      Type.String({
        description: 'A specification for how the operation should be rendered.',
        examples: [null],
      }),
    ),
    values: Type.Array(Type.String({ examples: [null] }), {
      description: 'An array of string values that are involved in the operation.',
      examples: [null],
    }),
  },
  { ref: 'MultiStringPropertyOperation', examples: [null] },
)

export type MultiStringPropertyOperation = Static<typeof MultiStringPropertyOperationSchema>

export const DatePropertyOperationSchema = Type.Object(
  {
    day: Type.Integer({
      description: 'An integer specifying the day component of the date.',
      examples: [null],
    }),
    defaultValue: Type.Optional(
      Type.String({
        description: 'A string representing the default value to use if no specific value is set.',
        examples: [null],
      }),
    ),
    includeObjectsWithNoValueSet: Type.Boolean({
      description:
        'A boolean indicating whether to include objects that have no value set for the property.',
      examples: [null],
    }),
    month: Type.Union(
      [
        Type.Literal('APR'),
        Type.Literal('AUG'),
        Type.Literal('DEC'),
        Type.Literal('FEB'),
        Type.Literal('JAN'),
        Type.Literal('JUL'),
        Type.Literal('JUN'),
        Type.Literal('MAR'),
        Type.Literal('MAY'),
        Type.Literal('NOV'),
        Type.Literal('OCT'),
        Type.Literal('SEP'),
      ],
      { description: 'An integer specifying the month component of the date.', examples: [null] },
    ),
    operationType: Type.String({
      description: 'A string indicating the type of operation being performed.',
      examples: [null],
    }),
    operator: Type.Union([Type.Literal('AFTER'), Type.Literal('BEFORE'), Type.Literal('EQUAL')], {
      description:
        "A string representing the operation to be performed, with valid values including 'IS_BEFORE', 'IS_AFTER', and 'IS_EQUAL_TO'.",
      examples: [null],
    }),
    operatorName: Type.String({
      description: 'A string that provides a human-readable name for the operator.',
      examples: [null],
    }),
    propertyType: Type.Optional(
      Type.Literal('date', {
        description: "A string indicating the type of property, which defaults to 'date'.",
        examples: [null],
        default: 'date',
      }),
    ),
    renderSpec: Type.Optional(
      Type.String({
        description: 'A string that specifies how the operation should be rendered or displayed.',
        examples: [null],
      }),
    ),
    year: Type.Integer({
      description: 'An integer specifying the year component of the date.',
      examples: [null],
    }),
  },
  { ref: 'DatePropertyOperation', examples: [null] },
)

export type DatePropertyOperation = Static<typeof DatePropertyOperationSchema>

export const RegexPropertyOperationSchema = Type.Object(
  {
    caseSensitive: Type.Boolean({
      description: 'A boolean indicating whether the regex matching should be case-sensitive.',
      examples: [null],
    }),
    defaultValue: Type.Optional(
      Type.String({
        description: 'A string specifying the default value to be used if no value is set.',
        examples: [null],
      }),
    ),
    includeObjectsWithNoValueSet: Type.Boolean({
      description:
        'A boolean that determines whether objects with no value set should be included in the operation.',
      examples: [null],
    }),
    operationType: Type.String({
      description: 'A string indicating the type of operation being performed.',
      examples: [null],
    }),
    operator: Type.Union([Type.Literal('DOES_NOT_MATCH_REGEX'), Type.Literal('MATCHES_REGEX')], {
      description:
        "A string specifying the operation to perform, with valid values being 'MATCHES_REGEX' and 'DOES_NOT_MATCH_REGEX'.",
      examples: [null],
    }),
    operatorName: Type.String({
      description: 'A string representing the name of the operator used in the operation.',
      examples: [null],
    }),
    pattern: Type.String({
      description: 'A string representing the regex pattern to be used in the operation.',
      examples: [null],
    }),
    propertyType: Type.Optional(
      Type.Literal('regex', {
        description:
          "A string indicating the type of property operation, which is 'regex' for this component.",
        examples: [null],
        default: 'regex',
      }),
    ),
    renderSpec: Type.Optional(
      Type.String({
        description:
          'A string that may define how the operation is rendered, though its specific use is not detailed.',
        examples: [null],
      }),
    ),
  },
  { ref: 'RegexPropertyOperation', examples: [null] },
)

export type RegexPropertyOperation = Static<typeof RegexPropertyOperationSchema>

export const PropertyFilterSchema = Type.Object(
  {
    context: Type.Optional(PropertyFilterContextSchema),
    filterInsightsId: Type.Optional(
      Type.Integer({
        description: 'An integer representing the ID for insights related to the filter.',
        examples: [null],
      }),
    ),
    filterType: Type.Optional(
      Type.Literal('PROPERTY', {
        description:
          "A string that specifies the type of filter being applied. The default value is 'PROPERTY'.",
        examples: [null],
        default: 'PROPERTY',
      }),
    ),
    frameworkFilterId: Type.Optional(
      Type.Integer({
        description: 'An integer that uniquely identifies the framework filter.',
        examples: [null],
      }),
    ),
    operation: Type.Union(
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
        description:
          'Defines the operation to be performed on the property. It can be one of several types, such as BoolPropertyOperation, NumberPropertyOperation, StringPropertyOperation, etc.',
        examples: [null],
      },
    ),
    property: Type.String({
      description: 'A string representing the name of the property to which the filter is applied.',
      examples: [null],
    }),
  },
  { ref: 'PropertyFilter', examples: [null] },
)

export type PropertyFilter = Static<typeof PropertyFilterSchema>

export const ComboEventRuleSchema = Type.Object(
  {
    count: Type.Integer({
      description:
        'An integer specifying the number of times the event must occur for the rule to be satisfied.',
      examples: [null],
    }),
    eventTypeId: Type.String({
      description: 'The unique identifier for the type of event this rule applies to.',
      examples: [null],
    }),
    lookbackWindowDays: Type.Optional(
      Type.Integer({
        description:
          'An integer representing the number of days to look back when evaluating the rule.',
        examples: [null],
      }),
    ),
    propertyFilters: Type.Array(PropertyFilterSchema, {
      description:
        'An array of property filters that must be satisfied for the rule to apply. Each filter specifies conditions on event properties.',
      examples: [null],
    }),
  },
  { ref: 'ComboEventRule', examples: [null] },
)

export type ComboEventRule = Static<typeof ComboEventRuleSchema>

export const ComboEventRuleBranchSchema = Type.Cyclic(
  {
    ComboEventRuleBranchSchema: Type.Object(
      {
        composingRules: Type.Array(ComboEventRuleSchema, {
          description:
            'An array of ComboEventRule objects that define the individual rules composing this branch.',
          examples: [null],
        }),
        operationType: Type.Union([Type.Literal('AND'), Type.Literal('OR')], {
          description:
            "The type of logical operation applied to the rule branches and composing rules. Valid values are 'AND' and 'OR'.",
          examples: [null],
        }),
        ruleBranches: Type.Array(Type.Ref('ComboEventRuleBranchSchema'), {
          description:
            'An array of nested ComboEventRuleBranch objects, allowing for hierarchical rule definitions.',
          examples: [null],
        }),
      },
      { examples: [null] },
    ),
  },
  'ComboEventRuleBranchSchema',
  { ref: 'ComboEventRuleBranch' },
)

export type ComboEventRuleBranch = Static<typeof ComboEventRuleBranchSchema>

export const ExternalPrimaryObjectResolutionRuleSchema = Type.Object(
  {
    eventPropertyName: Type.String({
      description:
        'The name of the property on the event that is used for resolution. It is a string.',
      examples: [null],
    }),
    targetObjectPropertyName: Type.String({
      description:
        'The name of the property on the target object that is used for resolution. It is a string.',
      examples: [null],
    }),
  },
  { ref: 'ExternalPrimaryObjectResolutionRule', examples: [null] },
)

export type ExternalPrimaryObjectResolutionRule = Static<
  typeof ExternalPrimaryObjectResolutionRuleSchema
>

export const ExternalObjectResolutionMappingResponseSchema = Type.Object(
  { primaryObjectRule: ExternalPrimaryObjectResolutionRuleSchema },
  { ref: 'ExternalObjectResolutionMappingResponse', examples: [null] },
)

export type ExternalObjectResolutionMappingResponse = Static<
  typeof ExternalObjectResolutionMappingResponseSchema
>

export const PropertyModificationMetadataSchema = Type.Object(
  {
    archivable: Type.Boolean({
      description: 'A boolean indicating whether the property can be archived.',
      examples: [null],
    }),
    readOnlyDefinition: Type.Boolean({
      description: 'A boolean indicating whether the definition of the property is read-only.',
      examples: [null],
    }),
    readOnlyOptions: Type.Optional(
      Type.Boolean({
        description: 'A boolean indicating whether the options of the property are read-only.',
        examples: [null],
      }),
    ),
    readOnlyValue: Type.Boolean({
      description: 'A boolean indicating whether the value of the property is read-only.',
      examples: [null],
    }),
  },
  { ref: 'PropertyModificationMetadata', examples: [null] },
)

export type PropertyModificationMetadata = Static<typeof PropertyModificationMetadataSchema>

export const OptionSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'A detailed description of the option, providing additional context.',
        examples: [null],
      }),
    ),
    displayOrder: Type.Optional(
      Type.Integer({
        description:
          'An integer that determines the order in which the option appears relative to other options.',
        examples: [null],
      }),
    ),
    hidden: Type.Boolean({
      description: 'A boolean indicating whether the option is hidden from users.',
      examples: [null],
    }),
    label: Type.String({
      description: 'The display name of the option, shown to users.',
      examples: [null],
    }),
    value: Type.String({
      description: 'The internal value associated with the option, used in data processing.',
      examples: [null],
    }),
  },
  { ref: 'Option', description: 'A HubSpot property option', examples: [null] },
)

export type Option = Static<typeof OptionSchema>

export const PropertySchema = Type.Object(
  {
    archived: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether the property is archived.',
        examples: [null],
      }),
    ),
    archivedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when this property was archived, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    calculated: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether the property is calculated.',
        examples: [null],
      }),
    ),
    calculationFormula: Type.Optional(
      Type.String({
        description: "The formula used to calculate the property's value, if applicable.",
        examples: [null],
      }),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when this property was created, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    createdUserId: Type.Optional(
      Type.String({
        description: 'The ID of the user who created this property.',
        examples: [null],
      }),
    ),
    currencyPropertyName: Type.Optional(
      Type.String({
        description: 'The name of the currency property associated with this property.',
        examples: [null],
      }),
    ),
    dataSensitivity: Type.Optional(
      Type.Union(
        [
          Type.Literal('highly_sensitive'),
          Type.Literal('non_sensitive'),
          Type.Literal('sensitive'),
        ],
        {
          description:
            "The sensitivity level of the data, with valid values including 'non_sensitive', 'sensitive', and 'highly_sensitive'.",
          examples: [null],
        },
      ),
    ),
    dateDisplayHint: Type.Optional(
      Type.Union(
        [
          Type.Literal('absolute'),
          Type.Literal('absolute_with_relative'),
          Type.Literal('time_since'),
          Type.Literal('time_until'),
        ],
        {
          description:
            "A hint for displaying date properties, with valid values including 'absolute', 'absolute_with_relative', 'time_since', and 'time_until'.",
          examples: [null],
        },
      ),
    ),
    description: Type.String({ description: 'A description of the property.', examples: [null] }),
    displayOrder: Type.Optional(
      Type.Integer({
        description: 'The order in which this property is displayed relative to other properties.',
        examples: [null],
      }),
    ),
    externalOptions: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether the property options are external.',
        examples: [null],
      }),
    ),
    fieldType: Type.String({ description: 'The field type of the property.', examples: [null] }),
    formField: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether the property is a form field.',
        examples: [null],
      }),
    ),
    groupName: Type.String({
      description: 'The name of the group to which this property belongs.',
      examples: [null],
    }),
    hasUniqueValue: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether the property has a unique value.',
        examples: [null],
      }),
    ),
    hidden: Type.Optional(
      Type.Boolean({ description: 'Indicates whether the property is hidden.', examples: [false] }),
    ),
    hubspotDefined: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether the property is defined by HubSpot.',
        examples: [null],
      }),
    ),
    label: Type.String({ description: 'The display label for the property.', examples: [null] }),
    modificationMetadata: Type.Optional(PropertyModificationMetadataSchema),
    name: Type.String({ description: 'The unique name of the property.', examples: [null] }),
    numberDisplayHint: Type.Optional(
      Type.Union(
        [
          Type.Literal('currency'),
          Type.Literal('duration'),
          Type.Literal('formatted'),
          Type.Literal('percentage'),
          Type.Literal('probability'),
          Type.Literal('unformatted'),
        ],
        {
          description:
            "A hint for displaying number properties, with valid values including 'unformatted', 'formatted', 'currency', 'percentage', 'duration', and 'probability'.",
          examples: [null],
        },
      ),
    ),
    options: Type.Array(OptionSchema, {
      description:
        'An array of options available for this property, applicable if the property supports multiple values.',
      examples: [null],
    }),
    referencedObjectType: Type.Optional(
      Type.String({
        description: 'The type of object that this property references.',
        examples: [null],
      }),
    ),
    sensitiveDataCategories: Type.Optional(
      Type.Array(Type.String({ examples: [null] }), {
        description: 'An array of categories indicating the sensitivity of the data.',
        examples: [null],
      }),
    ),
    showCurrencySymbol: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether a currency symbol is shown for the property.',
        examples: [null],
      }),
    ),
    textDisplayHint: Type.Optional(
      Type.Union(
        [
          Type.Literal('domain_name'),
          Type.Literal('email'),
          Type.Literal('ip_address'),
          Type.Literal('multi_line'),
          Type.Literal('phone_number'),
          Type.Literal('physical_address'),
          Type.Literal('postal_code'),
          Type.Literal('unformatted_single_line'),
        ],
        {
          description:
            "A hint for displaying text properties, with valid values including 'unformatted_single_line', 'multi_line', 'email', 'phone_number', 'domain_name', 'ip_address', 'physical_address', and 'postal_code'.",
          examples: [null],
        },
      ),
    ),
    type: Type.String({ description: 'The data type of the property.', examples: [null] }),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when this property was last updated, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    updatedUserId: Type.Optional(
      Type.String({
        description: 'The ID of the user who last updated this property.',
        examples: [null],
      }),
    ),
  },
  { ref: 'Property', description: 'A HubSpot property', examples: [null] },
)

export type Property = Static<typeof PropertySchema>

export const ExternalBehavioralEventTypeDefinitionSchema = Type.Object(
  {
    archived: Type.Boolean({
      description: 'A boolean indicating whether the event type is archived.',
      examples: [null],
    }),
    associations: Type.Array(AssociationDefinitionSchema, {
      description: 'An array of association definitions related to the event type.',
      examples: [null],
    }),
    comboEventRules: Type.Optional(ComboEventRuleBranchSchema),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'A string representing the date and time when the event type was created, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    createdUserId: Type.Optional(
      Type.Integer({
        description: 'An integer representing the ID of the user who created the event type.',
        examples: [null],
      }),
    ),
    customMatchingId: Type.Optional(ExternalObjectResolutionMappingResponseSchema),
    description: Type.Optional(
      Type.String({
        description: 'A string providing a description of the event type.',
        examples: [null],
      }),
    ),
    detailTemplate: Type.Optional(
      Type.String({
        description: 'A string template used for the details of the event.',
        examples: [null],
      }),
    ),
    fullyQualifiedName: Type.String({
      description: 'A string representing the fully qualified name of the event type.',
      examples: [null],
    }),
    headerTemplate: Type.Optional(
      Type.String({
        description: 'A string template used for the header of the event.',
        examples: [null],
      }),
    ),
    id: Type.String({
      description: 'A string representing the unique identifier of the event type.',
      examples: [null],
    }),
    labels: BehavioralEventTypeDefinitionLabelsSchema,
    name: Type.String({
      description: 'A string representing the name of the event type.',
      examples: [null],
    }),
    objectTypeId: Type.String({
      description: 'A string representing the object type ID associated with the event type.',
      examples: [null],
    }),
    primaryObject: Type.Optional(
      Type.String({
        description: 'A string representing the primary object associated with the event type.',
        examples: [null],
      }),
    ),
    primaryObjectId: Type.Optional(
      Type.String({
        description:
          'A string representing the ID of the primary object associated with the event type.',
        examples: [null],
      }),
    ),
    properties: Type.Array(PropertySchema, {
      description: 'An array of property objects associated with the event type.',
      examples: [null],
    }),
    trackingType: Type.Optional(
      Type.Union(
        [
          Type.Literal('APP_EVENT'),
          Type.Literal('AUTOCAPTURE_EVENT'),
          Type.Literal('CLICKED_ELEMENT'),
          Type.Literal('COMBO_EVENT'),
          Type.Literal('CUSTOM_SCRIPT'),
          Type.Literal('CUSTOM_SIGNAL'),
          Type.Literal('IMPORT'),
          Type.Literal('MANUAL'),
          Type.Literal('POLLING'),
          Type.Literal('PROPERTY_CHANGE'),
          Type.Literal('VISITED_URL'),
          Type.Literal('WEBHOOK'),
        ],
        {
          description:
            "A string indicating the tracking type of the event. Valid values include 'VISITED_URL', 'CLICKED_ELEMENT', 'CUSTOM_SCRIPT', 'MANUAL', 'IMPORT', 'PROPERTY_CHANGE', 'COMBO_EVENT', 'WEBHOOK', 'APP_EVENT', 'AUTOCAPTURE_EVENT', 'CUSTOM_SIGNAL', and 'POLLING'.",
          examples: [null],
        },
      ),
    ),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'A string representing the date and time when the event type was last updated, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    updatedUserId: Type.Optional(
      Type.Integer({
        description: 'An integer representing the ID of the user who last updated the event type.',
        examples: [null],
      }),
    ),
  },
  { ref: 'ExternalBehavioralEventTypeDefinition', examples: [null] },
)

export type ExternalBehavioralEventTypeDefinition = Static<
  typeof ExternalBehavioralEventTypeDefinitionSchema
>

export const CollectionResponseWithTotalExternalBehavioralEventTypeDefinitionSchema = Type.Object(
  {
    paging: Type.Optional(PagingSchema),
    results: Type.Array(ExternalBehavioralEventTypeDefinitionSchema, {
      description:
        'An array containing the external behavioral event type definitions returned in the current page.',
      examples: [null],
    }),
    total: Type.Integer({
      description: 'The total number of external behavioral event type definitions available.',
      examples: [null],
    }),
  },
  { ref: 'CollectionResponseWithTotalExternalBehavioralEventTypeDefinition', examples: [null] },
)

export type CollectionResponseWithTotalExternalBehavioralEventTypeDefinition = Static<
  typeof CollectionResponseWithTotalExternalBehavioralEventTypeDefinitionSchema
>

export const ErrorDetailSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({
        description: 'The status code associated with the error detail. This is a string property.',
        examples: [null],
      }),
    ),
    context: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        {
          description:
            'Context about the error condition, represented as an object where each key is a context name and each value is an array of strings providing additional details.',
          examples: ['{missingScopes=[scope1, scope2]}'],
        },
      ),
    ),
    in: Type.Optional(
      Type.String({
        description:
          'The name of the field or parameter in which the error was found. This is a string property.',
        examples: [null],
      }),
    ),
    message: Type.String({
      description:
        'A human readable message describing the error along with remediation steps where appropriate. This is a required string property.',
      examples: [null],
    }),
    subCategory: Type.Optional(
      Type.String({
        description:
          'A specific category that contains more specific detail about the error. This is a string property.',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'ErrorDetail',
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
    examples: [null],
  },
)

export type ErrorDetail = Static<typeof ErrorDetailSchema>

export const ErrorSchema = Type.Object(
  {
    category: Type.String({ description: 'The error category.', examples: [null] }),
    context: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        {
          description:
            'Context about the error condition, represented as an object with additional properties.',
          examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
        },
      ),
    ),
    correlationId: Type.String({
      format: 'uuid',
      description:
        'A unique identifier for the request. Include this value with any error reports or support tickets.',
      examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
    }),
    errors: Type.Optional(
      Type.Array(ErrorDetailSchema, {
        description:
          'Further information about the error, represented as an array of ErrorDetail objects.',
        examples: [null],
      }),
    ),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps.',
        examples: [null],
      }),
    ),
    message: Type.String({
      description:
        'A human readable message describing the error along with remediation steps where appropriate.',
      examples: ['An error occurred'],
    }),
    subCategory: Type.Optional(
      Type.String({
        description: 'A specific category that contains more specific detail about the error.',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'Error',
    description:
      'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
    examples: [
      {
        message: 'Invalid input (details will vary based on the error)',
        correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
        category: 'VALIDATION_ERROR',
        links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
      },
    ],
  },
)

export type Error = Static<typeof ErrorSchema>

export const OptionInputSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'A string providing additional information about the option.',
        examples: [null],
      }),
    ),
    displayOrder: Type.Integer({
      description:
        'An integer indicating the order in which the option should be displayed relative to other options.',
      examples: [null],
    }),
    hidden: Type.Boolean({
      description: 'A boolean indicating whether the option is hidden from view.',
      examples: [null],
    }),
    label: Type.String({
      description: 'A string representing the display label for the option.',
      examples: [null],
    }),
    value: Type.String({
      description: 'A string representing the unique value associated with the option.',
      examples: [null],
    }),
  },
  { ref: 'OptionInput', examples: [null] },
)

export type OptionInput = Static<typeof OptionInputSchema>

export const ExternalBehavioralEventPropertyCreateSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'A string providing additional information about the property.',
        examples: [null],
      }),
    ),
    label: Type.String({
      description:
        'A string representing the display name of the property. This field is required.',
      examples: [null],
    }),
    name: Type.Optional(
      Type.String({
        description: 'A string representing the unique name of the property.',
        examples: [null],
      }),
    ),
    options: Type.Optional(
      Type.Array(OptionInputSchema, {
        description:
          'An array of OptionInput objects that define the possible values for the property.',
        examples: [null],
      }),
    ),
    type: Type.String({
      description: 'A string indicating the data type of the property. This field is required.',
      examples: [null],
    }),
  },
  { ref: 'ExternalBehavioralEventPropertyCreate', examples: [null] },
)

export type ExternalBehavioralEventPropertyCreate = Static<
  typeof ExternalBehavioralEventPropertyCreateSchema
>

export const ExternalBehavioralEventPropertyDefinitionPatchSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'A string providing additional information about the event property.',
        examples: [null],
      }),
    ),
    displayOrder: Type.Optional(Type.Integer({ examples: [null] })),
    hidden: Type.Optional(Type.Boolean({ examples: [null] })),
    label: Type.Optional(
      Type.String({
        description: 'A string representing the display name of the event property.',
        examples: [null],
      }),
    ),
    options: Type.Optional(
      Type.Array(OptionInputSchema, {
        description:
          'An array of OptionInput objects, each defining a selectable option for the event property.',
        examples: [null],
      }),
    ),
  },
  { ref: 'ExternalBehavioralEventPropertyDefinitionPatch', examples: [null] },
)

export type ExternalBehavioralEventPropertyDefinitionPatch = Static<
  typeof ExternalBehavioralEventPropertyDefinitionPatchSchema
>

export const ExternalObjectResolutionMappingRequestSchema = Type.Object(
  { primaryObjectRule: ExternalPrimaryObjectResolutionRuleSchema },
  { ref: 'ExternalObjectResolutionMappingRequest', examples: [null] },
)

export type ExternalObjectResolutionMappingRequest = Static<
  typeof ExternalObjectResolutionMappingRequestSchema
>

export const ExternalBehavioralEventTypeDefinitionEggSchema = Type.Object(
  {
    customMatchingId: Type.Optional(ExternalObjectResolutionMappingRequestSchema),
    description: Type.Optional(
      Type.String({
        description: 'A string providing a description of the event type.',
        examples: [null],
      }),
    ),
    includeDefaultProperties: Type.Boolean({
      description: 'A boolean indicating whether default properties should be included.',
      examples: [null],
    }),
    label: Type.String({
      description: 'A string representing the label of the event type.',
      examples: [null],
    }),
    name: Type.Optional(
      Type.String({
        description: 'A string representing the name of the event type.',
        examples: [null],
      }),
    ),
    primaryObject: Type.Optional(
      Type.String({
        description: 'A string indicating the primary object associated with the event type.',
        examples: [null],
      }),
    ),
    propertyDefinitions: Type.Array(ExternalBehavioralEventPropertyCreateSchema, {
      description:
        'An array of property definitions, each represented by an ExternalBehavioralEventPropertyCreate object.',
      examples: [null],
    }),
  },
  { ref: 'ExternalBehavioralEventTypeDefinitionEgg', examples: [null] },
)

export type ExternalBehavioralEventTypeDefinitionEgg = Static<
  typeof ExternalBehavioralEventTypeDefinitionEggSchema
>

export const PropertyPatchSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'A string providing a detailed description of the property.',
        examples: [null],
      }),
    ),
    displayOrder: Type.Optional(
      Type.Integer({
        description: 'An integer indicating the order in which the property should be displayed.',
        examples: [null],
      }),
    ),
    hidden: Type.Optional(
      Type.Boolean({
        description: 'A boolean indicating whether the property is hidden from view.',
        examples: [null],
      }),
    ),
    label: Type.Optional(
      Type.String({
        description: 'A human-readable label for the property, represented as a string.',
        examples: [null],
      }),
    ),
    name: Type.String({
      description: 'The unique name of the property being modified. It is a required string field.',
      examples: [null],
    }),
    options: Type.Optional(
      Type.Array(OptionInputSchema, {
        description:
          'An array of OptionInput objects, each representing possible options for the property.',
        examples: [null],
      }),
    ),
  },
  { ref: 'PropertyPatch', examples: [null] },
)

export type PropertyPatch = Static<typeof PropertyPatchSchema>

export const ExternalBehavioralEventTypeDefinitionPatchSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'A string providing a description of the event type.',
        examples: [null],
      }),
    ),
    detailTemplate: Type.Optional(
      Type.String({
        description: 'A string specifying the template for the details of the event type.',
        examples: [null],
      }),
    ),
    headerTemplate: Type.Optional(
      Type.String({
        description: 'A string defining the template for the header of the event type.',
        examples: [null],
      }),
    ),
    label: Type.Optional(
      Type.String({
        description: 'A string representing the label of the event type.',
        examples: [null],
      }),
    ),
    propertyOrder: Type.Array(PropertyPatchSchema, {
      description:
        'An array of PropertyPatch objects that specifies the order of properties for the event type.',
      examples: [null],
    }),
  },
  { ref: 'ExternalBehavioralEventTypeDefinitionPatch', examples: [null] },
)

export type ExternalBehavioralEventTypeDefinitionPatch = Static<
  typeof ExternalBehavioralEventTypeDefinitionPatchSchema
>

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: {
        'analytics.behavioral_events.send': '',
        'behavioral_events.event_definitions.read_write': '',
      },
    },
  },
}
export const PrivateAppsSecurityScheme = { type: 'apiKey', name: 'private-app', in: 'header' }
export const PrivateAppsLegacySecurityScheme = {
  type: 'apiKey',
  name: 'private-app-legacy',
  in: 'header',
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)), example: null } },
}
