import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const PlanningLevelDataDtoSchema = v.partial(
  v.strictObject({
    historyValues: v.nullable(v.array(v.number())),
    timeSeriesId: v.nullable(v.string()),
  }),
)

export type PlanningLevelDataDto = v.InferOutput<typeof PlanningLevelDataDtoSchema>

export const PlanningLevelInfoRequestSchema = v.strictObject({
  discardData: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
  errorType: v.pipe(
    v.picklist([
      'MeanAbsolutePercentageError',
      'MeanSquaredError',
      'MeanAbsoluteError',
      'MedianAbsoluteDeviation',
      'None',
    ]),
    v.metadata({ examples: ['MeanAbsolutePercentageError'] }),
  ),
  holdOutPeriod: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.metadata({ examples: [4] }),
  ),
  noFcst: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.metadata({ examples: [18] }),
  ),
  outlierDetection: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
  periodicity: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.metadata({ examples: [12] }),
  ),
})

export type PlanningLevelInfoRequest = v.InferOutput<typeof PlanningLevelInfoRequestSchema>

export const AiPlanningLevelRequestSchema = v.strictObject({
  data: v.optional(v.nullable(v.array(PlanningLevelDataDtoSchema))),
  method: v.pipe(
    v.picklist(['icueMLP', 'icueMLO', 'icueMLN']),
    v.metadata({ examples: ['icueMLP | icueMLO'] }),
  ),
  params: v.optional(PlanningLevelInfoRequestSchema),
  planningLevelId: v.string(),
  startDate: v.pipe(v.string(), v.metadata({ examples: ['1/16/2016'] })),
})

export type AiPlanningLevelRequest = v.InferOutput<typeof AiPlanningLevelRequestSchema>

export const EntityResponseSchema = v.partial(
  v.strictObject({
    address: v.nullable(v.string()),
    dbConnection: v.nullable(v.string()),
    email: v.nullable(v.string()),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    isActive: v.boolean(),
    name: v.nullable(v.string()),
    token: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
)

export type EntityResponse = v.InferOutput<typeof EntityResponseSchema>

export const PlanningLevelForecastResultDataSchema = v.partial(
  v.strictObject({ date: v.nullable(v.string()), value: v.number() }),
)

export type PlanningLevelForecastResultData = v.InferOutput<
  typeof PlanningLevelForecastResultDataSchema
>

export const ForecastHyperparameterResponseSchema = v.partial(
  v.strictObject({
    discardData: v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [false] })),
    errorType: v.pipe(
      v.picklist([
        'MeanAbsolutePercentageError',
        'MeanSquaredError',
        'MeanAbsoluteError',
        'MedianAbsoluteDeviation',
        'None',
      ]),
      v.metadata({ examples: ['MeanAbsolutePercentageError'] }),
    ),
    holdOutPeriod: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.metadata({ examples: [4] }),
    ),
    noFcst: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.metadata({ examples: [18] }),
    ),
    periodicity: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.metadata({ examples: [12] }),
    ),
  }),
)

export type ForecastHyperparameterResponse = v.InferOutput<
  typeof ForecastHyperparameterResponseSchema
>

export const ForecastBottomUpResponseSchema = v.partial(
  v.strictObject({
    forecastData: v.nullable(v.array(PlanningLevelForecastResultDataSchema)),
    hyperparameters: ForecastHyperparameterResponseSchema,
  }),
)

export type ForecastBottomUpResponse = v.InferOutput<typeof ForecastBottomUpResponseSchema>

export const ForecastOptimalParametersResponseSchema = v.partial(
  v.strictObject({
    alpha: v.nullable(v.number()),
    beta: v.nullable(v.number()),
    gamma: v.nullable(v.number()),
  }),
)

export type ForecastOptimalParametersResponse = v.InferOutput<
  typeof ForecastOptimalParametersResponseSchema
>

export const ForecastPerformanceDataRequestSchema = v.partial(
  v.strictObject({
    forecastValues: v.nullable(v.array(v.number())),
    historyValues: v.nullable(v.array(v.number())),
    timeSeriesId: v.nullable(v.string()),
  }),
)

export type ForecastPerformanceDataRequest = v.InferOutput<
  typeof ForecastPerformanceDataRequestSchema
>

export const ForecastPerformanceRequestSchema = v.strictObject({
  costOfError: v.optional(v.pipe(v.number(), v.metadata({ examples: [200] }))),
  data: v.optional(v.nullable(v.array(ForecastPerformanceDataRequestSchema))),
  method: v.pipe(v.string(), v.metadata({ examples: ['iCUE1'] })),
  params: v.optional(PlanningLevelInfoRequestSchema),
  planningLevelId: v.string(),
  rewindTimeFrame: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.metadata({ examples: [12] }),
  ),
  startDate: v.pipe(v.string(), v.metadata({ examples: ['1/16/2016'] })),
})

export type ForecastPerformanceRequest = v.InferOutput<typeof ForecastPerformanceRequestSchema>

export const TimeSeriesForecastResponseSchema = v.partial(
  v.strictObject({
    error: v.nullable(v.number()),
    forecastData: v.nullable(v.array(PlanningLevelForecastResultDataSchema)),
    method: v.nullable(v.string()),
    timeSeriesId: v.nullable(v.string()),
  }),
)

export type TimeSeriesForecastResponse = v.InferOutput<typeof TimeSeriesForecastResponseSchema>

export const ForecastResponseSchema = v.partial(
  v.strictObject({
    hyperparameters: ForecastHyperparameterResponseSchema,
    timeSeries: v.nullable(v.array(TimeSeriesForecastResponseSchema)),
  }),
)

export type ForecastResponse = v.InferOutput<typeof ForecastResponseSchema>

export const OutlierResponseSchema = v.partial(
  v.strictObject({
    index: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    type: v.picklist(['Additive', 'LevelShift', 'TemporaryChange', 'Seasonal']),
    value: v.number(),
  }),
)

export type OutlierResponse = v.InferOutput<typeof OutlierResponseSchema>

export const TimeSeriesFullDetailsResponseSchema = v.partial(
  v.strictObject({
    error: v.nullable(v.number()),
    forecastData: v.nullable(v.array(PlanningLevelForecastResultDataSchema)),
    historyData: v.nullable(v.array(PlanningLevelForecastResultDataSchema)),
    method: v.nullable(v.string()),
    optimalParameters: ForecastOptimalParametersResponseSchema,
    outliers: v.nullable(v.array(OutlierResponseSchema)),
    timeSeriesId: v.nullable(v.string()),
  }),
)

export type TimeSeriesFullDetailsResponse = v.InferOutput<
  typeof TimeSeriesFullDetailsResponseSchema
>

export const FullDetailsForecastResponseSchema = v.partial(
  v.strictObject({
    hyperparameters: ForecastHyperparameterResponseSchema,
    timeSeries: v.nullable(v.array(TimeSeriesFullDetailsResponseSchema)),
  }),
)

export type FullDetailsForecastResponse = v.InferOutput<typeof FullDetailsForecastResponseSchema>

export const TimeSeriesHistoryAndForecastResponseSchema = v.partial(
  v.strictObject({
    error: v.nullable(v.number()),
    forecastData: v.nullable(v.array(PlanningLevelForecastResultDataSchema)),
    historyData: v.nullable(v.array(PlanningLevelForecastResultDataSchema)),
    method: v.nullable(v.string()),
    timeSeriesId: v.nullable(v.string()),
  }),
)

export type TimeSeriesHistoryAndForecastResponse = v.InferOutput<
  typeof TimeSeriesHistoryAndForecastResponseSchema
>

export const HistoryAndForecastResponseSchema = v.partial(
  v.strictObject({
    hyperparameters: ForecastHyperparameterResponseSchema,
    timeSeries: v.nullable(v.array(TimeSeriesHistoryAndForecastResponseSchema)),
  }),
)

export type HistoryAndForecastResponse = v.InferOutput<typeof HistoryAndForecastResponseSchema>

export const HyperparameterModelSchema = v.partial(
  v.strictObject({
    abcClassificationThresholdA: v.pipe(v.nullable(v.number()), v.metadata({ examples: [0.8] })),
    abcClassificationThresholdB: v.pipe(v.nullable(v.number()), v.metadata({ examples: [0.95] })),
    abcClassificationThresholdC: v.pipe(v.nullable(v.number()), v.metadata({ examples: [0.95] })),
    discardData: v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [false] })),
    errorType: v.pipe(
      v.picklist([
        'MeanAbsolutePercentageError',
        'MeanSquaredError',
        'MeanAbsoluteError',
        'MedianAbsoluteDeviation',
        'None',
      ]),
      v.metadata({ examples: ['MeanAbsolutePercentageError'] }),
    ),
    holdOutPeriod: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.metadata({ examples: [4] }),
    ),
    noFcst: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.metadata({ examples: [18] }),
    ),
    outlierDetection: v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [true] })),
    periodicity: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.metadata({ examples: [12] }),
    ),
    xyzClassificationThresholdX: v.pipe(v.nullable(v.number()), v.metadata({ examples: [0.3] })),
    xyzClassificationThresholdY: v.pipe(v.nullable(v.number()), v.metadata({ examples: [0.6] })),
    xyzClassificationThresholdZ: v.pipe(v.nullable(v.number()), v.metadata({ examples: [0.6] })),
  }),
)

export type HyperparameterModel = v.InferOutput<typeof HyperparameterModelSchema>

export const JobResponseSchema = v.partial(
  v.strictObject({
    jobId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type JobResponse = v.InferOutput<typeof JobResponseSchema>

export const JsonForecastResponseSchema = v.partial(
  v.strictObject({
    data: v.nullable(v.array(PlanningLevelDataDtoSchema)),
    planningLevelId: v.nullable(v.string()),
    startDate: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['1/16/2016'] })),
  }),
)

export type JsonForecastResponse = v.InferOutput<typeof JsonForecastResponseSchema>

export const LifecycleManyToOneRequestSchema = v.strictObject({
  data: v.optional(v.nullable(v.array(PlanningLevelDataDtoSchema))),
  planningLevelId: v.string(),
  ratios: v.optional(v.nullable(v.array(v.number()))),
})

export type LifecycleManyToOneRequest = v.InferOutput<typeof LifecycleManyToOneRequestSchema>

export const LifecycleOneToOneRequestSchema = v.strictObject({
  data: v.optional(PlanningLevelDataDtoSchema),
  planningLevelId: v.string(),
  ratio: v.optional(v.pipe(v.number(), v.metadata({ examples: [15] }))),
})

export type LifecycleOneToOneRequest = v.InferOutput<typeof LifecycleOneToOneRequestSchema>

export const MethodDtoSchema = v.partial(
  v.strictObject({
    key: v.nullable(v.string()),
    name: v.nullable(v.string()),
    queue: v.nullable(v.string()),
    replyQueue: v.nullable(v.string()),
  }),
)

export type MethodDto = v.InferOutput<typeof MethodDtoSchema>

export const NewEntityRequestSchema = v.partial(
  v.strictObject({
    address: v.nullable(v.string()),
    email: v.nullable(v.string()),
    name: v.nullable(v.string()),
  }),
)

export type NewEntityRequest = v.InferOutput<typeof NewEntityRequestSchema>

export const NewModelRequestSchema = v.partial(
  v.strictObject({ key: v.nullable(v.string()), name: v.nullable(v.string()) }),
)

export type NewModelRequest = v.InferOutput<typeof NewModelRequestSchema>

export const NewTokenRequestSchema = v.partial(
  v.strictObject({
    entityToken: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    expirationDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    userToken: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
)

export type NewTokenRequest = v.InferOutput<typeof NewTokenRequestSchema>

export const NewUserRequestSchema = v.partial(
  v.strictObject({
    email: v.nullable(v.string()),
    entityToken: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    firstname: v.nullable(v.string()),
    isActive: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    lastname: v.nullable(v.string()),
    phone: v.nullable(v.string()),
  }),
)

export type NewUserRequest = v.InferOutput<typeof NewUserRequestSchema>

export const TimeSeriesOptimalParametersResponseSchema = v.partial(
  v.strictObject({
    method: v.nullable(v.string()),
    optimalParameters: ForecastOptimalParametersResponseSchema,
    timeSeriesId: v.nullable(v.string()),
  }),
)

export type TimeSeriesOptimalParametersResponse = v.InferOutput<
  typeof TimeSeriesOptimalParametersResponseSchema
>

export const OptimalParameterResponseSchema = v.partial(
  v.strictObject({
    hyperparameters: ForecastHyperparameterResponseSchema,
    timeSeries: v.nullable(v.array(TimeSeriesOptimalParametersResponseSchema)),
  }),
)

export type OptimalParameterResponse = v.InferOutput<typeof OptimalParameterResponseSchema>

export const OutliersRequestSchema = v.strictObject({
  data: v.optional(v.nullable(v.array(PlanningLevelDataDtoSchema))),
  planningLevelId: v.string(),
  startDate: v.pipe(v.string(), v.metadata({ examples: ['1/16/2016'] })),
})

export type OutliersRequest = v.InferOutput<typeof OutliersRequestSchema>

export const PlanningLevelReRunRequestSchema = v.strictObject({
  method: v.pipe(v.string(), v.metadata({ examples: ['iCUE1'] })),
  params: v.optional(PlanningLevelInfoRequestSchema),
  planningLevelId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export type PlanningLevelReRunRequest = v.InferOutput<typeof PlanningLevelReRunRequestSchema>

export const PlanningLevelRequestSchema = v.strictObject({
  data: v.optional(v.nullable(v.array(PlanningLevelDataDtoSchema))),
  method: v.pipe(v.string(), v.metadata({ examples: ['iCUE1'] })),
  override: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
  params: v.optional(PlanningLevelInfoRequestSchema),
  planningLevelId: v.string(),
  startDate: v.pipe(v.string(), v.metadata({ examples: ['1/16/2016'] })),
})

export type PlanningLevelRequest = v.InferOutput<typeof PlanningLevelRequestSchema>

export const PortfolioAbcModelSchema = v.partial(
  v.strictObject({
    abc12: v.string(),
    abc12Value: v.number(),
    abc6: v.string(),
    abc6Value: v.number(),
    abc9: v.string(),
    abc9Value: v.number(),
    id: v.nullable(v.string()),
    thresholdA: v.number(),
    thresholdB: v.number(),
    thresholdC: v.number(),
  }),
)

export type PortfolioAbcModel = v.InferOutput<typeof PortfolioAbcModelSchema>

export const PortfolioModelSchema = v.partial(
  v.strictObject({
    abc12: v.string(),
    abc12Value: v.number(),
    abc6: v.string(),
    abc6Value: v.number(),
    abc9: v.string(),
    abc9Value: v.number(),
    id: v.nullable(v.string()),
    thresholdA: v.number(),
    thresholdB: v.number(),
    thresholdC: v.number(),
    thresholdX: v.number(),
    thresholdY: v.number(),
    thresholdZ: v.number(),
    xyz12: v.string(),
    xyz12Value: v.number(),
    xyz6: v.string(),
    xyz6Value: v.number(),
    xyz9: v.string(),
    xyz9Value: v.number(),
  }),
)

export type PortfolioModel = v.InferOutput<typeof PortfolioModelSchema>

export const PortfolioRequestSchema = v.strictObject({
  data: v.optional(v.nullable(v.array(PlanningLevelDataDtoSchema))),
  planningLevelId: v.string(),
  startDate: v.pipe(v.string(), v.metadata({ examples: ['1/16/2016'] })),
})

export type PortfolioRequest = v.InferOutput<typeof PortfolioRequestSchema>

export const PortfolioXyzModelSchema = v.partial(
  v.strictObject({
    id: v.nullable(v.string()),
    thresholdX: v.number(),
    thresholdY: v.number(),
    thresholdZ: v.number(),
    xyz12: v.string(),
    xyz12Value: v.number(),
    xyz6: v.string(),
    xyz6Value: v.number(),
    xyz9: v.string(),
    xyz9Value: v.number(),
  }),
)

export type PortfolioXyzModel = v.InferOutput<typeof PortfolioXyzModelSchema>

export const RewindHyperparameterResponseSchema = v.partial(
  v.strictObject({
    costOfError: v.pipe(v.nullable(v.number()), v.metadata({ examples: [200] })),
    discardData: v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [false] })),
    errorType: v.pipe(
      v.picklist([
        'MeanAbsolutePercentageError',
        'MeanSquaredError',
        'MeanAbsoluteError',
        'MedianAbsoluteDeviation',
        'None',
      ]),
      v.metadata({ examples: ['MeanAbsolutePercentageError'] }),
    ),
    holdOutPeriod: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.metadata({ examples: [4] }),
    ),
    noFcst: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.metadata({ examples: [18] }),
    ),
    periodicity: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.metadata({ examples: [12] }),
    ),
    rewindTimeFrame: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ examples: [12] }),
    ),
  }),
)

export type RewindHyperparameterResponse = v.InferOutput<typeof RewindHyperparameterResponseSchema>

export const RewindTimeSeriesResponseSchema = v.partial(
  v.strictObject({
    customerError: v.nullable(v.number()),
    errorDiff: v.nullable(v.number()),
    icueError: v.number(),
    timeSeries: v.nullable(v.string()),
    totalCost: v.nullable(v.number()),
    useIcue: v.nullable(v.boolean()),
  }),
)

export type RewindTimeSeriesResponse = v.InferOutput<typeof RewindTimeSeriesResponseSchema>

export const RewindResponseSchema = v.partial(
  v.strictObject({
    hyperparameters: RewindHyperparameterResponseSchema,
    timeSeries: v.nullable(v.array(RewindTimeSeriesResponseSchema)),
    totalCost: v.number(),
  }),
)

export type RewindResponse = v.InferOutput<typeof RewindResponseSchema>

export const TimeSeriesOutliersResponseSchema = v.partial(
  v.strictObject({
    outliers: v.nullable(v.array(OutlierResponseSchema)),
    timeSeriesId: v.nullable(v.string()),
  }),
)

export type TimeSeriesOutliersResponse = v.InferOutput<typeof TimeSeriesOutliersResponseSchema>

export const ToggleRequestSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    isActive: v.boolean(),
  }),
)

export type ToggleRequest = v.InferOutput<typeof ToggleRequestSchema>

export const ToggleUserRequestSchema = v.partial(
  v.strictObject({
    entityId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    isActive: v.boolean(),
  }),
)

export type ToggleUserRequest = v.InferOutput<typeof ToggleUserRequestSchema>

export const getAdministrationEntityHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
  response: v.array(EntityResponseSchema),
})

export const putAdministrationEntityHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
  json: ToggleRequestSchema,
})

export const postAdministrationEntityHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
  json: NewEntityRequestSchema,
  response: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export const deleteAdministrationEntityIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  header: v.partial(v.object({ token: v.string() })),
})

export const postAdministrationFileToJsonHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
  form: v.object({
    File: v.file(),
    Periodicity: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: JsonForecastResponseSchema,
})

export const getAdministrationModelHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
  response: v.array(MethodDtoSchema),
})

export const postAdministrationModelHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
  json: NewModelRequestSchema,
  response: MethodDtoSchema,
})

export const getAdministrationModelEntityIdHandler = defineHandler({
  param: v.object({
    entityId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  header: v.partial(v.object({ token: v.string() })),
  response: v.array(MethodDtoSchema),
})

export const postAdministrationModelEntityIdHandler = defineHandler({
  param: v.object({
    entityId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  header: v.partial(v.object({ token: v.string() })),
  json: NewModelRequestSchema,
  response: MethodDtoSchema,
})

export const postAdministrationPlanningLevelLockHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
})

export const deleteAdministrationPlanningLevelEntityIdIdHandler = defineHandler({
  param: v.object({
    entityId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  header: v.partial(v.object({ token: v.string() })),
})

export const postAdministrationTokenHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
  json: NewTokenRequestSchema,
  response: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export const putAdministrationUserHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
})

export const postAdministrationUserHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
  json: NewUserRequestSchema,
  response: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export const putAdministrationUserLockHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
  json: ToggleUserRequestSchema,
})

export const getAdministrationUserEntityIdHandler = defineHandler({
  param: v.object({
    entityId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  header: v.partial(v.object({ token: v.string() })),
})

export const deleteAdministrationUserEntityIdIdHandler = defineHandler({
  param: v.object({
    entityId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  header: v.partial(v.object({ token: v.string() })),
})

export const postForecastHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
  json: PlanningLevelRequestSchema,
  response: ForecastResponseSchema,
})

export const postForecastAIHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
  json: AiPlanningLevelRequestSchema,
  response: JobResponseSchema,
})

export const postForecastAIHistoryAndForecastHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
  json: AiPlanningLevelRequestSchema,
  response: JobResponseSchema,
})

export const postForecastFileToForecastHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
  form: v.object({
    DiscardData: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    ErrorType: v.optional(
      v.picklist([
        'MeanAbsolutePercentageError',
        'MeanSquaredError',
        'MeanAbsoluteError',
        'MedianAbsoluteDeviation',
        'None',
      ]),
    ),
    File: v.file(),
    HoldOutPeriod: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    Method: v.pipe(
      v.picklist([
        'AutoBestPick',
        'BoxJenkins',
        'Croston',
        'DoubleExponentialSmoothing',
        'HoltWinters',
        'SingleExponentialSmoothing',
        'iCUE1',
        'SimpleMovingAverage',
      ]),
      v.metadata({ examples: ['iCUE1'] }),
    ),
    NoFcst: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    OutlierDetection: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    Periodicity: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
  }),
  response: JobResponseSchema,
})

export const postForecastForecastBottomUpHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
  json: PlanningLevelRequestSchema,
  response: ForecastBottomUpResponseSchema,
})

export const postForecastForecastTopDownHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
  json: PlanningLevelRequestSchema,
})

export const postForecastFullDetailHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
  json: PlanningLevelRequestSchema,
  response: FullDetailsForecastResponseSchema,
})

export const postForecastHistoryAndForecastHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
  json: PlanningLevelRequestSchema,
  response: HistoryAndForecastResponseSchema,
})

export const postForecastOptimalParameterHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
  json: PlanningLevelRequestSchema,
  response: OptimalParameterResponseSchema,
})

export const postForecastRerunHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
  json: PlanningLevelReRunRequestSchema,
  response: ForecastResponseSchema,
})

export const getForecastResultJobIdHandler = defineHandler({
  param: v.object({
    jobId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  header: v.partial(v.object({ token: v.string() })),
})

export const getForecastStatusJobIdHandler = defineHandler({
  param: v.object({
    jobId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  header: v.partial(v.object({ token: v.string() })),
})

export const getHyperparameterHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
  response: HyperparameterModelSchema,
})

export const postHyperparameterHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
  json: HyperparameterModelSchema,
})

export const postInventoryAmazonIpiHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
})

export const postInventoryCaryyingCostHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
})

export const postInventoryEoqHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
})

export const postInventoryFillRateHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
})

export const postInventoryFinancialImapctForecastAccuracyHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
})

export const postInventoryInventoryTurnoverHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
})

export const postInventoryLtdHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
})

export const postInventoryMoqHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
})

export const postInventoryOptimalServiceLevelHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
})

export const postInventoryReorderPointHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
})

export const postInventorySafetyStockHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
})

export const postInventoryServiceLevelHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
})

export const postInventoryTurnsHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
})

export const postLifecycleManyToOneHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
  json: LifecycleManyToOneRequestSchema,
  response: PlanningLevelDataDtoSchema,
})

export const postLifecycleOneToOneHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
  json: LifecycleOneToOneRequestSchema,
  response: PlanningLevelDataDtoSchema,
})

export const postOutlierHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
  json: OutliersRequestSchema,
  response: v.array(TimeSeriesOutliersResponseSchema),
})

export const postPortfolioHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
  json: PortfolioRequestSchema,
  response: v.array(PortfolioModelSchema),
})

export const postPortfolioAbcHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
  json: PortfolioRequestSchema,
  response: v.array(PortfolioAbcModelSchema),
})

export const postPortfolioFileToPortfolioHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
  form: v.object({ File: v.file() }),
})

export const postPortfolioForecastPerformanceRewindHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
  json: ForecastPerformanceRequestSchema,
  response: RewindResponseSchema,
})

export const postPortfolioXyzHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
  json: PortfolioRequestSchema,
  response: v.array(PortfolioXyzModelSchema),
})

export const postPricingBundlePricingHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
})

export const postPricingCompetitivePricingHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
})

export const postPricingCostPlusPricingHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
})

export const postPricingDecoyPricingHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
})

export const postPricingOddPricingHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
})

export const postPricingPenetrationPricingHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
})

export const postPricingPriceElasticityOfDemandHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
})

export const getReportPerformanceSkuRationalizationPlanningLevelIdHandler = defineHandler({
  param: v.object({
    planningLevelId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  header: v.partial(v.object({ token: v.string() })),
  response: v.array(PortfolioModelSchema),
})

export const getReportPerformancePlanningLevelIdHandler = defineHandler({
  param: v.object({ planningLevelId: v.string() }),
  header: v.partial(v.object({ token: v.string() })),
})

export const getReportPlanningLevelOrganizationHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
})

export const getReportPlanningLevelUserHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
})

export const getReportUserHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
})
