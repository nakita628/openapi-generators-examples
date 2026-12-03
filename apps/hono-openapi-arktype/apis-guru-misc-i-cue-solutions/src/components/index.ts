import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const PlanningLevelDataDtoSchema = type({
  'historyValues?': 'number[] | null',
  'timeSeriesId?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'PlanningLevelDataDto' })

export type PlanningLevelDataDto = typeof PlanningLevelDataDtoSchema.infer

export const PlanningLevelInfoRequestSchema = type({
  discardData: 'boolean',
  errorType:
    "'MeanAbsolutePercentageError' | 'MeanSquaredError' | 'MeanAbsoluteError' | 'MedianAbsoluteDeviation' | 'None'",
  holdOutPeriod: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  noFcst: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  outlierDetection: 'boolean',
  periodicity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'PlanningLevelInfoRequest' })

export type PlanningLevelInfoRequest = typeof PlanningLevelInfoRequestSchema.infer

export const AiPlanningLevelRequestSchema = type({
  'data?': type(type(PlanningLevelDataDtoSchema).array()).or('null'),
  method: "'icueMLP' | 'icueMLO' | 'icueMLN'",
  'params?': PlanningLevelInfoRequestSchema,
  planningLevelId: 'string',
  startDate: 'string',
  '+': 'reject',
}).configure({ ref: 'AiPlanningLevelRequest' })

export type AiPlanningLevelRequest = typeof AiPlanningLevelRequestSchema.infer

export const EntityResponseSchema = type({
  'address?': 'string | null',
  'dbConnection?': 'string | null',
  'email?': 'string | null',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'isActive?': 'boolean',
  'name?': 'string | null',
  'token?': 'string.uuid',
  '+': 'reject',
}).configure({ ref: 'EntityResponse' })

export type EntityResponse = typeof EntityResponseSchema.infer

export const PlanningLevelForecastResultDataSchema = type({
  'date?': 'string | null',
  'value?': 'number',
  '+': 'reject',
}).configure({ ref: 'PlanningLevelForecastResultData' })

export type PlanningLevelForecastResultData = typeof PlanningLevelForecastResultDataSchema.infer

export const ForecastHyperparameterResponseSchema = type({
  'discardData?': 'boolean | null',
  'errorType?':
    "'MeanAbsolutePercentageError' | 'MeanSquaredError' | 'MeanAbsoluteError' | 'MedianAbsoluteDeviation' | 'None'",
  'holdOutPeriod?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'noFcst?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'periodicity?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  '+': 'reject',
}).configure({ ref: 'ForecastHyperparameterResponse' })

export type ForecastHyperparameterResponse = typeof ForecastHyperparameterResponseSchema.infer

export const ForecastBottomUpResponseSchema = type({
  'forecastData?': type(type(PlanningLevelForecastResultDataSchema).array()).or('null'),
  'hyperparameters?': ForecastHyperparameterResponseSchema,
  '+': 'reject',
}).configure({ ref: 'ForecastBottomUpResponse' })

export type ForecastBottomUpResponse = typeof ForecastBottomUpResponseSchema.infer

export const ForecastOptimalParametersResponseSchema = type({
  'alpha?': 'number | null',
  'beta?': 'number | null',
  'gamma?': 'number | null',
  '+': 'reject',
}).configure({ ref: 'ForecastOptimalParametersResponse' })

export type ForecastOptimalParametersResponse = typeof ForecastOptimalParametersResponseSchema.infer

export const ForecastPerformanceDataRequestSchema = type({
  'forecastValues?': 'number[] | null',
  'historyValues?': 'number[] | null',
  'timeSeriesId?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'ForecastPerformanceDataRequest' })

export type ForecastPerformanceDataRequest = typeof ForecastPerformanceDataRequestSchema.infer

export const ForecastPerformanceRequestSchema = type({
  'costOfError?': 'number',
  'data?': type(type(ForecastPerformanceDataRequestSchema).array()).or('null'),
  method: 'string',
  'params?': PlanningLevelInfoRequestSchema,
  planningLevelId: 'string',
  rewindTimeFrame: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  startDate: 'string',
  '+': 'reject',
}).configure({ ref: 'ForecastPerformanceRequest' })

export type ForecastPerformanceRequest = typeof ForecastPerformanceRequestSchema.infer

export const TimeSeriesForecastResponseSchema = type({
  'error?': 'number | null',
  'forecastData?': type(type(PlanningLevelForecastResultDataSchema).array()).or('null'),
  'method?': 'string | null',
  'timeSeriesId?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'TimeSeriesForecastResponse' })

export type TimeSeriesForecastResponse = typeof TimeSeriesForecastResponseSchema.infer

export const ForecastResponseSchema = type({
  'hyperparameters?': ForecastHyperparameterResponseSchema,
  'timeSeries?': type(type(TimeSeriesForecastResponseSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'ForecastResponse' })

export type ForecastResponse = typeof ForecastResponseSchema.infer

export const OutlierResponseSchema = type({
  'index?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'type?': "'Additive' | 'LevelShift' | 'TemporaryChange' | 'Seasonal'",
  'value?': 'number',
  '+': 'reject',
}).configure({ ref: 'OutlierResponse' })

export type OutlierResponse = typeof OutlierResponseSchema.infer

export const TimeSeriesFullDetailsResponseSchema = type({
  'error?': 'number | null',
  'forecastData?': type(type(PlanningLevelForecastResultDataSchema).array()).or('null'),
  'historyData?': type(type(PlanningLevelForecastResultDataSchema).array()).or('null'),
  'method?': 'string | null',
  'optimalParameters?': ForecastOptimalParametersResponseSchema,
  'outliers?': type(type(OutlierResponseSchema).array()).or('null'),
  'timeSeriesId?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'TimeSeriesFullDetailsResponse' })

export type TimeSeriesFullDetailsResponse = typeof TimeSeriesFullDetailsResponseSchema.infer

export const FullDetailsForecastResponseSchema = type({
  'hyperparameters?': ForecastHyperparameterResponseSchema,
  'timeSeries?': type(type(TimeSeriesFullDetailsResponseSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'FullDetailsForecastResponse' })

export type FullDetailsForecastResponse = typeof FullDetailsForecastResponseSchema.infer

export const TimeSeriesHistoryAndForecastResponseSchema = type({
  'error?': 'number | null',
  'forecastData?': type(type(PlanningLevelForecastResultDataSchema).array()).or('null'),
  'historyData?': type(type(PlanningLevelForecastResultDataSchema).array()).or('null'),
  'method?': 'string | null',
  'timeSeriesId?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'TimeSeriesHistoryAndForecastResponse' })

export type TimeSeriesHistoryAndForecastResponse =
  typeof TimeSeriesHistoryAndForecastResponseSchema.infer

export const HistoryAndForecastResponseSchema = type({
  'hyperparameters?': ForecastHyperparameterResponseSchema,
  'timeSeries?': type(type(TimeSeriesHistoryAndForecastResponseSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'HistoryAndForecastResponse' })

export type HistoryAndForecastResponse = typeof HistoryAndForecastResponseSchema.infer

export const HyperparameterModelSchema = type({
  'abcClassificationThresholdA?': 'number | null',
  'abcClassificationThresholdB?': 'number | null',
  'abcClassificationThresholdC?': 'number | null',
  'discardData?': 'boolean | null',
  'errorType?':
    "'MeanAbsolutePercentageError' | 'MeanSquaredError' | 'MeanAbsoluteError' | 'MedianAbsoluteDeviation' | 'None'",
  'holdOutPeriod?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'noFcst?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'outlierDetection?': 'boolean | null',
  'periodicity?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'xyzClassificationThresholdX?': 'number | null',
  'xyzClassificationThresholdY?': 'number | null',
  'xyzClassificationThresholdZ?': 'number | null',
  '+': 'reject',
}).configure({ ref: 'HyperparameterModel' })

export type HyperparameterModel = typeof HyperparameterModelSchema.infer

export const JobResponseSchema = type({
  'jobId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'JobResponse' })

export type JobResponse = typeof JobResponseSchema.infer

export const JsonForecastResponseSchema = type({
  'data?': type(type(PlanningLevelDataDtoSchema).array()).or('null'),
  'planningLevelId?': 'string | null',
  'startDate?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'JsonForecastResponse' })

export type JsonForecastResponse = typeof JsonForecastResponseSchema.infer

export const LifecycleManyToOneRequestSchema = type({
  'data?': type(type(PlanningLevelDataDtoSchema).array()).or('null'),
  planningLevelId: 'string',
  'ratios?': 'number[] | null',
  '+': 'reject',
}).configure({ ref: 'LifecycleManyToOneRequest' })

export type LifecycleManyToOneRequest = typeof LifecycleManyToOneRequestSchema.infer

export const LifecycleOneToOneRequestSchema = type({
  'data?': PlanningLevelDataDtoSchema,
  planningLevelId: 'string',
  'ratio?': 'number',
  '+': 'reject',
}).configure({ ref: 'LifecycleOneToOneRequest' })

export type LifecycleOneToOneRequest = typeof LifecycleOneToOneRequestSchema.infer

export const MethodDtoSchema = type({
  'key?': 'string | null',
  'name?': 'string | null',
  'queue?': 'string | null',
  'replyQueue?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'MethodDto' })

export type MethodDto = typeof MethodDtoSchema.infer

export const NewEntityRequestSchema = type({
  'address?': 'string | null',
  'email?': 'string | null',
  'name?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'NewEntityRequest' })

export type NewEntityRequest = typeof NewEntityRequestSchema.infer

export const NewModelRequestSchema = type({
  'key?': 'string | null',
  'name?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'NewModelRequest' })

export type NewModelRequest = typeof NewModelRequestSchema.infer

export const NewTokenRequestSchema = type({
  'entityToken?': 'string.uuid',
  'expirationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'userToken?': 'string.uuid',
  '+': 'reject',
}).configure({ ref: 'NewTokenRequest' })

export type NewTokenRequest = typeof NewTokenRequestSchema.infer

export const NewUserRequestSchema = type({
  'email?': 'string | null',
  'entityToken?': 'string.uuid',
  'firstname?': 'string | null',
  'isActive?': 'boolean',
  'lastname?': 'string | null',
  'phone?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'NewUserRequest' })

export type NewUserRequest = typeof NewUserRequestSchema.infer

export const TimeSeriesOptimalParametersResponseSchema = type({
  'method?': 'string | null',
  'optimalParameters?': ForecastOptimalParametersResponseSchema,
  'timeSeriesId?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'TimeSeriesOptimalParametersResponse' })

export type TimeSeriesOptimalParametersResponse =
  typeof TimeSeriesOptimalParametersResponseSchema.infer

export const OptimalParameterResponseSchema = type({
  'hyperparameters?': ForecastHyperparameterResponseSchema,
  'timeSeries?': type(type(TimeSeriesOptimalParametersResponseSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'OptimalParameterResponse' })

export type OptimalParameterResponse = typeof OptimalParameterResponseSchema.infer

export const OutliersRequestSchema = type({
  'data?': type(type(PlanningLevelDataDtoSchema).array()).or('null'),
  planningLevelId: 'string',
  startDate: 'string',
  '+': 'reject',
}).configure({ ref: 'OutliersRequest' })

export type OutliersRequest = typeof OutliersRequestSchema.infer

export const PlanningLevelReRunRequestSchema = type({
  method: 'string',
  'params?': PlanningLevelInfoRequestSchema,
  planningLevelId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'PlanningLevelReRunRequest' })

export type PlanningLevelReRunRequest = typeof PlanningLevelReRunRequestSchema.infer

export const PlanningLevelRequestSchema = type({
  'data?': type(type(PlanningLevelDataDtoSchema).array()).or('null'),
  method: 'string',
  'override?': 'boolean',
  'params?': PlanningLevelInfoRequestSchema,
  planningLevelId: 'string',
  startDate: 'string',
  '+': 'reject',
}).configure({ ref: 'PlanningLevelRequest' })

export type PlanningLevelRequest = typeof PlanningLevelRequestSchema.infer

export const PortfolioAbcModelSchema = type({
  'abc12?': 'string',
  'abc12Value?': 'number',
  'abc6?': 'string',
  'abc6Value?': 'number',
  'abc9?': 'string',
  'abc9Value?': 'number',
  'id?': 'string | null',
  'thresholdA?': 'number',
  'thresholdB?': 'number',
  'thresholdC?': 'number',
  '+': 'reject',
}).configure({ ref: 'PortfolioAbcModel' })

export type PortfolioAbcModel = typeof PortfolioAbcModelSchema.infer

export const PortfolioModelSchema = type({
  'abc12?': 'string',
  'abc12Value?': 'number',
  'abc6?': 'string',
  'abc6Value?': 'number',
  'abc9?': 'string',
  'abc9Value?': 'number',
  'id?': 'string | null',
  'thresholdA?': 'number',
  'thresholdB?': 'number',
  'thresholdC?': 'number',
  'thresholdX?': 'number',
  'thresholdY?': 'number',
  'thresholdZ?': 'number',
  'xyz12?': 'string',
  'xyz12Value?': 'number',
  'xyz6?': 'string',
  'xyz6Value?': 'number',
  'xyz9?': 'string',
  'xyz9Value?': 'number',
  '+': 'reject',
}).configure({ ref: 'PortfolioModel' })

export type PortfolioModel = typeof PortfolioModelSchema.infer

export const PortfolioRequestSchema = type({
  'data?': type(type(PlanningLevelDataDtoSchema).array()).or('null'),
  planningLevelId: 'string',
  startDate: 'string',
  '+': 'reject',
}).configure({ ref: 'PortfolioRequest' })

export type PortfolioRequest = typeof PortfolioRequestSchema.infer

export const PortfolioXyzModelSchema = type({
  'id?': 'string | null',
  'thresholdX?': 'number',
  'thresholdY?': 'number',
  'thresholdZ?': 'number',
  'xyz12?': 'string',
  'xyz12Value?': 'number',
  'xyz6?': 'string',
  'xyz6Value?': 'number',
  'xyz9?': 'string',
  'xyz9Value?': 'number',
  '+': 'reject',
}).configure({ ref: 'PortfolioXyzModel' })

export type PortfolioXyzModel = typeof PortfolioXyzModelSchema.infer

export const RewindHyperparameterResponseSchema = type({
  'costOfError?': 'number | null',
  'discardData?': 'boolean | null',
  'errorType?':
    "'MeanAbsolutePercentageError' | 'MeanSquaredError' | 'MeanAbsoluteError' | 'MedianAbsoluteDeviation' | 'None'",
  'holdOutPeriod?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'noFcst?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'periodicity?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'rewindTimeFrame?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'RewindHyperparameterResponse' })

export type RewindHyperparameterResponse = typeof RewindHyperparameterResponseSchema.infer

export const RewindTimeSeriesResponseSchema = type({
  'customerError?': 'number | null',
  'errorDiff?': 'number | null',
  'icueError?': 'number',
  'timeSeries?': 'string | null',
  'totalCost?': 'number | null',
  'useIcue?': 'boolean | null',
  '+': 'reject',
}).configure({ ref: 'RewindTimeSeriesResponse' })

export type RewindTimeSeriesResponse = typeof RewindTimeSeriesResponseSchema.infer

export const RewindResponseSchema = type({
  'hyperparameters?': RewindHyperparameterResponseSchema,
  'timeSeries?': type(type(RewindTimeSeriesResponseSchema).array()).or('null'),
  'totalCost?': 'number',
  '+': 'reject',
}).configure({ ref: 'RewindResponse' })

export type RewindResponse = typeof RewindResponseSchema.infer

export const TimeSeriesOutliersResponseSchema = type({
  'outliers?': type(type(OutlierResponseSchema).array()).or('null'),
  'timeSeriesId?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'TimeSeriesOutliersResponse' })

export type TimeSeriesOutliersResponse = typeof TimeSeriesOutliersResponseSchema.infer

export const ToggleRequestSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'isActive?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'ToggleRequest' })

export type ToggleRequest = typeof ToggleRequestSchema.infer

export const ToggleUserRequestSchema = type({
  'entityId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'isActive?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'ToggleUserRequest' })

export type ToggleUserRequest = typeof ToggleUserRequestSchema.infer
