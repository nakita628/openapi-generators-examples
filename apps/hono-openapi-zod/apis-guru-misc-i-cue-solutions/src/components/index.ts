import * as z from 'zod'

export const PlanningLevelDataDtoSchema = z
  .strictObject({
    historyValues: z.array(z.number()).nullable().exactOptional(),
    timeSeriesId: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'PlanningLevelDataDto' })

export type PlanningLevelDataDto = z.infer<typeof PlanningLevelDataDtoSchema>

export const PlanningLevelInfoRequestSchema = z
  .strictObject({
    discardData: z.boolean().meta({ examples: [false] }),
    errorType: z
      .enum([
        'MeanAbsolutePercentageError',
        'MeanSquaredError',
        'MeanAbsoluteError',
        'MedianAbsoluteDeviation',
        'None',
      ])
      .meta({ examples: ['MeanAbsolutePercentageError'] }),
    holdOutPeriod: z.int32().meta({ examples: [4] }),
    noFcst: z.int32().meta({ examples: [18] }),
    outlierDetection: z.boolean().meta({ examples: [true] }),
    periodicity: z.int32().meta({ examples: [12] }),
  })
  .meta({ ref: 'PlanningLevelInfoRequest' })

export type PlanningLevelInfoRequest = z.infer<typeof PlanningLevelInfoRequestSchema>

export const AiPlanningLevelRequestSchema = z
  .strictObject({
    data: z.array(PlanningLevelDataDtoSchema).nullable().exactOptional(),
    method: z.enum(['icueMLP', 'icueMLO', 'icueMLN']).meta({ examples: ['icueMLP | icueMLO'] }),
    params: PlanningLevelInfoRequestSchema.exactOptional(),
    planningLevelId: z.string(),
    startDate: z.string().meta({ examples: ['1/16/2016'] }),
  })
  .meta({ ref: 'AiPlanningLevelRequest' })

export type AiPlanningLevelRequest = z.infer<typeof AiPlanningLevelRequestSchema>

export const EntityResponseSchema = z
  .strictObject({
    address: z.string().nullable().exactOptional(),
    dbConnection: z.string().nullable().exactOptional(),
    email: z.string().nullable().exactOptional(),
    id: z.int32().exactOptional(),
    isActive: z.boolean().exactOptional(),
    name: z.string().nullable().exactOptional(),
    token: z.uuid().exactOptional(),
  })
  .meta({ ref: 'EntityResponse' })

export type EntityResponse = z.infer<typeof EntityResponseSchema>

export const PlanningLevelForecastResultDataSchema = z
  .strictObject({ date: z.string().nullable().exactOptional(), value: z.number().exactOptional() })
  .meta({ ref: 'PlanningLevelForecastResultData' })

export type PlanningLevelForecastResultData = z.infer<typeof PlanningLevelForecastResultDataSchema>

export const ForecastHyperparameterResponseSchema = z
  .strictObject({
    discardData: z
      .boolean()
      .nullable()
      .meta({ examples: [false] })
      .exactOptional(),
    errorType: z
      .enum([
        'MeanAbsolutePercentageError',
        'MeanSquaredError',
        'MeanAbsoluteError',
        'MedianAbsoluteDeviation',
        'None',
      ])
      .meta({ examples: ['MeanAbsolutePercentageError'] })
      .exactOptional(),
    holdOutPeriod: z
      .int32()
      .nullable()
      .meta({ examples: [4] })
      .exactOptional(),
    noFcst: z
      .int32()
      .nullable()
      .meta({ examples: [18] })
      .exactOptional(),
    periodicity: z
      .int32()
      .nullable()
      .meta({ examples: [12] })
      .exactOptional(),
  })
  .meta({ ref: 'ForecastHyperparameterResponse' })

export type ForecastHyperparameterResponse = z.infer<typeof ForecastHyperparameterResponseSchema>

export const ForecastBottomUpResponseSchema = z
  .strictObject({
    forecastData: z.array(PlanningLevelForecastResultDataSchema).nullable().exactOptional(),
    hyperparameters: ForecastHyperparameterResponseSchema.exactOptional(),
  })
  .meta({ ref: 'ForecastBottomUpResponse' })

export type ForecastBottomUpResponse = z.infer<typeof ForecastBottomUpResponseSchema>

export const ForecastOptimalParametersResponseSchema = z
  .strictObject({
    alpha: z.number().nullable().exactOptional(),
    beta: z.number().nullable().exactOptional(),
    gamma: z.number().nullable().exactOptional(),
  })
  .meta({ ref: 'ForecastOptimalParametersResponse' })

export type ForecastOptimalParametersResponse = z.infer<
  typeof ForecastOptimalParametersResponseSchema
>

export const ForecastPerformanceDataRequestSchema = z
  .strictObject({
    forecastValues: z.array(z.number()).nullable().exactOptional(),
    historyValues: z.array(z.number()).nullable().exactOptional(),
    timeSeriesId: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'ForecastPerformanceDataRequest' })

export type ForecastPerformanceDataRequest = z.infer<typeof ForecastPerformanceDataRequestSchema>

export const ForecastPerformanceRequestSchema = z
  .strictObject({
    costOfError: z
      .number()
      .meta({ examples: [200] })
      .exactOptional(),
    data: z.array(ForecastPerformanceDataRequestSchema).nullable().exactOptional(),
    method: z.string().meta({ examples: ['iCUE1'] }),
    params: PlanningLevelInfoRequestSchema.exactOptional(),
    planningLevelId: z.string(),
    rewindTimeFrame: z.int32().meta({ examples: [12] }),
    startDate: z.string().meta({ examples: ['1/16/2016'] }),
  })
  .meta({ ref: 'ForecastPerformanceRequest' })

export type ForecastPerformanceRequest = z.infer<typeof ForecastPerformanceRequestSchema>

export const TimeSeriesForecastResponseSchema = z
  .strictObject({
    error: z.number().nullable().exactOptional(),
    forecastData: z.array(PlanningLevelForecastResultDataSchema).nullable().exactOptional(),
    method: z.string().nullable().exactOptional(),
    timeSeriesId: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'TimeSeriesForecastResponse' })

export type TimeSeriesForecastResponse = z.infer<typeof TimeSeriesForecastResponseSchema>

export const ForecastResponseSchema = z
  .strictObject({
    hyperparameters: ForecastHyperparameterResponseSchema.exactOptional(),
    timeSeries: z.array(TimeSeriesForecastResponseSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'ForecastResponse' })

export type ForecastResponse = z.infer<typeof ForecastResponseSchema>

export const OutlierResponseSchema = z
  .strictObject({
    index: z.int32().exactOptional(),
    type: z.enum(['Additive', 'LevelShift', 'TemporaryChange', 'Seasonal']).exactOptional(),
    value: z.number().exactOptional(),
  })
  .meta({ ref: 'OutlierResponse' })

export type OutlierResponse = z.infer<typeof OutlierResponseSchema>

export const TimeSeriesFullDetailsResponseSchema = z
  .strictObject({
    error: z.number().nullable().exactOptional(),
    forecastData: z.array(PlanningLevelForecastResultDataSchema).nullable().exactOptional(),
    historyData: z.array(PlanningLevelForecastResultDataSchema).nullable().exactOptional(),
    method: z.string().nullable().exactOptional(),
    optimalParameters: ForecastOptimalParametersResponseSchema.exactOptional(),
    outliers: z.array(OutlierResponseSchema).nullable().exactOptional(),
    timeSeriesId: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'TimeSeriesFullDetailsResponse' })

export type TimeSeriesFullDetailsResponse = z.infer<typeof TimeSeriesFullDetailsResponseSchema>

export const FullDetailsForecastResponseSchema = z
  .strictObject({
    hyperparameters: ForecastHyperparameterResponseSchema.exactOptional(),
    timeSeries: z.array(TimeSeriesFullDetailsResponseSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'FullDetailsForecastResponse' })

export type FullDetailsForecastResponse = z.infer<typeof FullDetailsForecastResponseSchema>

export const TimeSeriesHistoryAndForecastResponseSchema = z
  .strictObject({
    error: z.number().nullable().exactOptional(),
    forecastData: z.array(PlanningLevelForecastResultDataSchema).nullable().exactOptional(),
    historyData: z.array(PlanningLevelForecastResultDataSchema).nullable().exactOptional(),
    method: z.string().nullable().exactOptional(),
    timeSeriesId: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'TimeSeriesHistoryAndForecastResponse' })

export type TimeSeriesHistoryAndForecastResponse = z.infer<
  typeof TimeSeriesHistoryAndForecastResponseSchema
>

export const HistoryAndForecastResponseSchema = z
  .strictObject({
    hyperparameters: ForecastHyperparameterResponseSchema.exactOptional(),
    timeSeries: z.array(TimeSeriesHistoryAndForecastResponseSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'HistoryAndForecastResponse' })

export type HistoryAndForecastResponse = z.infer<typeof HistoryAndForecastResponseSchema>

export const HyperparameterModelSchema = z
  .strictObject({
    abcClassificationThresholdA: z
      .number()
      .nullable()
      .meta({ examples: [0.8] })
      .exactOptional(),
    abcClassificationThresholdB: z
      .number()
      .nullable()
      .meta({ examples: [0.95] })
      .exactOptional(),
    abcClassificationThresholdC: z
      .number()
      .nullable()
      .meta({ examples: [0.95] })
      .exactOptional(),
    discardData: z
      .boolean()
      .nullable()
      .meta({ examples: [false] })
      .exactOptional(),
    errorType: z
      .enum([
        'MeanAbsolutePercentageError',
        'MeanSquaredError',
        'MeanAbsoluteError',
        'MedianAbsoluteDeviation',
        'None',
      ])
      .meta({ examples: ['MeanAbsolutePercentageError'] })
      .exactOptional(),
    holdOutPeriod: z
      .int32()
      .nullable()
      .meta({ examples: [4] })
      .exactOptional(),
    noFcst: z
      .int32()
      .nullable()
      .meta({ examples: [18] })
      .exactOptional(),
    outlierDetection: z
      .boolean()
      .nullable()
      .meta({ examples: [true] })
      .exactOptional(),
    periodicity: z
      .int32()
      .nullable()
      .meta({ examples: [12] })
      .exactOptional(),
    xyzClassificationThresholdX: z
      .number()
      .nullable()
      .meta({ examples: [0.3] })
      .exactOptional(),
    xyzClassificationThresholdY: z
      .number()
      .nullable()
      .meta({ examples: [0.6] })
      .exactOptional(),
    xyzClassificationThresholdZ: z
      .number()
      .nullable()
      .meta({ examples: [0.6] })
      .exactOptional(),
  })
  .meta({ ref: 'HyperparameterModel' })

export type HyperparameterModel = z.infer<typeof HyperparameterModelSchema>

export const JobResponseSchema = z
  .strictObject({ jobId: z.int32().exactOptional() })
  .meta({ ref: 'JobResponse' })

export type JobResponse = z.infer<typeof JobResponseSchema>

export const JsonForecastResponseSchema = z
  .strictObject({
    data: z.array(PlanningLevelDataDtoSchema).nullable().exactOptional(),
    planningLevelId: z.string().nullable().exactOptional(),
    startDate: z
      .string()
      .nullable()
      .meta({ examples: ['1/16/2016'] })
      .exactOptional(),
  })
  .meta({ ref: 'JsonForecastResponse' })

export type JsonForecastResponse = z.infer<typeof JsonForecastResponseSchema>

export const LifecycleManyToOneRequestSchema = z
  .strictObject({
    data: z.array(PlanningLevelDataDtoSchema).nullable().exactOptional(),
    planningLevelId: z.string(),
    ratios: z.array(z.number()).nullable().exactOptional(),
  })
  .meta({ ref: 'LifecycleManyToOneRequest' })

export type LifecycleManyToOneRequest = z.infer<typeof LifecycleManyToOneRequestSchema>

export const LifecycleOneToOneRequestSchema = z
  .strictObject({
    data: PlanningLevelDataDtoSchema.exactOptional(),
    planningLevelId: z.string(),
    ratio: z
      .number()
      .meta({ examples: [15] })
      .exactOptional(),
  })
  .meta({ ref: 'LifecycleOneToOneRequest' })

export type LifecycleOneToOneRequest = z.infer<typeof LifecycleOneToOneRequestSchema>

export const MethodDtoSchema = z
  .strictObject({
    key: z.string().nullable().exactOptional(),
    name: z.string().nullable().exactOptional(),
    queue: z.string().nullable().exactOptional(),
    replyQueue: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'MethodDto' })

export type MethodDto = z.infer<typeof MethodDtoSchema>

export const NewEntityRequestSchema = z
  .strictObject({
    address: z.string().nullable().exactOptional(),
    email: z.string().nullable().exactOptional(),
    name: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'NewEntityRequest' })

export type NewEntityRequest = z.infer<typeof NewEntityRequestSchema>

export const NewModelRequestSchema = z
  .strictObject({
    key: z.string().nullable().exactOptional(),
    name: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'NewModelRequest' })

export type NewModelRequest = z.infer<typeof NewModelRequestSchema>

export const NewTokenRequestSchema = z
  .strictObject({
    entityToken: z.uuid().exactOptional(),
    expirationDate: z.iso.datetime({ offset: true }).exactOptional(),
    userToken: z.uuid().exactOptional(),
  })
  .meta({ ref: 'NewTokenRequest' })

export type NewTokenRequest = z.infer<typeof NewTokenRequestSchema>

export const NewUserRequestSchema = z
  .strictObject({
    email: z.string().nullable().exactOptional(),
    entityToken: z.uuid().exactOptional(),
    firstname: z.string().nullable().exactOptional(),
    isActive: z.boolean().meta({ readOnly: true }).exactOptional(),
    lastname: z.string().nullable().exactOptional(),
    phone: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'NewUserRequest' })

export type NewUserRequest = z.infer<typeof NewUserRequestSchema>

export const TimeSeriesOptimalParametersResponseSchema = z
  .strictObject({
    method: z.string().nullable().exactOptional(),
    optimalParameters: ForecastOptimalParametersResponseSchema.exactOptional(),
    timeSeriesId: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'TimeSeriesOptimalParametersResponse' })

export type TimeSeriesOptimalParametersResponse = z.infer<
  typeof TimeSeriesOptimalParametersResponseSchema
>

export const OptimalParameterResponseSchema = z
  .strictObject({
    hyperparameters: ForecastHyperparameterResponseSchema.exactOptional(),
    timeSeries: z.array(TimeSeriesOptimalParametersResponseSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'OptimalParameterResponse' })

export type OptimalParameterResponse = z.infer<typeof OptimalParameterResponseSchema>

export const OutliersRequestSchema = z
  .strictObject({
    data: z.array(PlanningLevelDataDtoSchema).nullable().exactOptional(),
    planningLevelId: z.string(),
    startDate: z.string().meta({ examples: ['1/16/2016'] }),
  })
  .meta({ ref: 'OutliersRequest' })

export type OutliersRequest = z.infer<typeof OutliersRequestSchema>

export const PlanningLevelReRunRequestSchema = z
  .strictObject({
    method: z.string().meta({ examples: ['iCUE1'] }),
    params: PlanningLevelInfoRequestSchema.exactOptional(),
    planningLevelId: z.int32(),
  })
  .meta({ ref: 'PlanningLevelReRunRequest' })

export type PlanningLevelReRunRequest = z.infer<typeof PlanningLevelReRunRequestSchema>

export const PlanningLevelRequestSchema = z
  .strictObject({
    data: z.array(PlanningLevelDataDtoSchema).nullable().exactOptional(),
    method: z.string().meta({ examples: ['iCUE1'] }),
    override: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    params: PlanningLevelInfoRequestSchema.exactOptional(),
    planningLevelId: z.string(),
    startDate: z.string().meta({ examples: ['1/16/2016'] }),
  })
  .meta({ ref: 'PlanningLevelRequest' })

export type PlanningLevelRequest = z.infer<typeof PlanningLevelRequestSchema>

export const PortfolioAbcModelSchema = z
  .strictObject({
    abc12: z.string().exactOptional(),
    abc12Value: z.number().exactOptional(),
    abc6: z.string().exactOptional(),
    abc6Value: z.number().exactOptional(),
    abc9: z.string().exactOptional(),
    abc9Value: z.number().exactOptional(),
    id: z.string().nullable().exactOptional(),
    thresholdA: z.number().exactOptional(),
    thresholdB: z.number().exactOptional(),
    thresholdC: z.number().exactOptional(),
  })
  .meta({ ref: 'PortfolioAbcModel' })

export type PortfolioAbcModel = z.infer<typeof PortfolioAbcModelSchema>

export const PortfolioModelSchema = z
  .strictObject({
    abc12: z.string().exactOptional(),
    abc12Value: z.number().exactOptional(),
    abc6: z.string().exactOptional(),
    abc6Value: z.number().exactOptional(),
    abc9: z.string().exactOptional(),
    abc9Value: z.number().exactOptional(),
    id: z.string().nullable().exactOptional(),
    thresholdA: z.number().exactOptional(),
    thresholdB: z.number().exactOptional(),
    thresholdC: z.number().exactOptional(),
    thresholdX: z.number().exactOptional(),
    thresholdY: z.number().exactOptional(),
    thresholdZ: z.number().exactOptional(),
    xyz12: z.string().exactOptional(),
    xyz12Value: z.number().exactOptional(),
    xyz6: z.string().exactOptional(),
    xyz6Value: z.number().exactOptional(),
    xyz9: z.string().exactOptional(),
    xyz9Value: z.number().exactOptional(),
  })
  .meta({ ref: 'PortfolioModel' })

export type PortfolioModel = z.infer<typeof PortfolioModelSchema>

export const PortfolioRequestSchema = z
  .strictObject({
    data: z.array(PlanningLevelDataDtoSchema).nullable().exactOptional(),
    planningLevelId: z.string(),
    startDate: z.string().meta({ examples: ['1/16/2016'] }),
  })
  .meta({ ref: 'PortfolioRequest' })

export type PortfolioRequest = z.infer<typeof PortfolioRequestSchema>

export const PortfolioXyzModelSchema = z
  .strictObject({
    id: z.string().nullable().exactOptional(),
    thresholdX: z.number().exactOptional(),
    thresholdY: z.number().exactOptional(),
    thresholdZ: z.number().exactOptional(),
    xyz12: z.string().exactOptional(),
    xyz12Value: z.number().exactOptional(),
    xyz6: z.string().exactOptional(),
    xyz6Value: z.number().exactOptional(),
    xyz9: z.string().exactOptional(),
    xyz9Value: z.number().exactOptional(),
  })
  .meta({ ref: 'PortfolioXyzModel' })

export type PortfolioXyzModel = z.infer<typeof PortfolioXyzModelSchema>

export const RewindHyperparameterResponseSchema = z
  .strictObject({
    costOfError: z
      .number()
      .nullable()
      .meta({ examples: [200] })
      .exactOptional(),
    discardData: z
      .boolean()
      .nullable()
      .meta({ examples: [false] })
      .exactOptional(),
    errorType: z
      .enum([
        'MeanAbsolutePercentageError',
        'MeanSquaredError',
        'MeanAbsoluteError',
        'MedianAbsoluteDeviation',
        'None',
      ])
      .meta({ examples: ['MeanAbsolutePercentageError'] })
      .exactOptional(),
    holdOutPeriod: z
      .int32()
      .nullable()
      .meta({ examples: [4] })
      .exactOptional(),
    noFcst: z
      .int32()
      .nullable()
      .meta({ examples: [18] })
      .exactOptional(),
    periodicity: z
      .int32()
      .nullable()
      .meta({ examples: [12] })
      .exactOptional(),
    rewindTimeFrame: z
      .int32()
      .meta({ examples: [12] })
      .exactOptional(),
  })
  .meta({ ref: 'RewindHyperparameterResponse' })

export type RewindHyperparameterResponse = z.infer<typeof RewindHyperparameterResponseSchema>

export const RewindTimeSeriesResponseSchema = z
  .strictObject({
    customerError: z.number().nullable().exactOptional(),
    errorDiff: z.number().nullable().exactOptional(),
    icueError: z.number().exactOptional(),
    timeSeries: z.string().nullable().exactOptional(),
    totalCost: z.number().nullable().exactOptional(),
    useIcue: z.boolean().nullable().exactOptional(),
  })
  .meta({ ref: 'RewindTimeSeriesResponse' })

export type RewindTimeSeriesResponse = z.infer<typeof RewindTimeSeriesResponseSchema>

export const RewindResponseSchema = z
  .strictObject({
    hyperparameters: RewindHyperparameterResponseSchema.exactOptional(),
    timeSeries: z.array(RewindTimeSeriesResponseSchema).nullable().exactOptional(),
    totalCost: z.number().exactOptional(),
  })
  .meta({ ref: 'RewindResponse' })

export type RewindResponse = z.infer<typeof RewindResponseSchema>

export const TimeSeriesOutliersResponseSchema = z
  .strictObject({
    outliers: z.array(OutlierResponseSchema).nullable().exactOptional(),
    timeSeriesId: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'TimeSeriesOutliersResponse' })

export type TimeSeriesOutliersResponse = z.infer<typeof TimeSeriesOutliersResponseSchema>

export const ToggleRequestSchema = z
  .strictObject({ id: z.int32().exactOptional(), isActive: z.boolean().exactOptional() })
  .meta({ ref: 'ToggleRequest' })

export type ToggleRequest = z.infer<typeof ToggleRequestSchema>

export const ToggleUserRequestSchema = z
  .strictObject({
    entityId: z.int32().exactOptional(),
    id: z.int32().exactOptional(),
    isActive: z.boolean().exactOptional(),
  })
  .meta({ ref: 'ToggleUserRequest' })

export type ToggleUserRequest = z.infer<typeof ToggleUserRequestSchema>
