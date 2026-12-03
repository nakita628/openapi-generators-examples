import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const PlanningLevelDataDtoSchema = type({
  'historyValues?': 'number[] | null',
  'timeSeriesId?': 'string | null',
  '+': 'reject',
})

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
})

export type PlanningLevelInfoRequest = typeof PlanningLevelInfoRequestSchema.infer

export const AiPlanningLevelRequestSchema = type({
  'data?': type(type(PlanningLevelDataDtoSchema).array()).or('null'),
  method: "'icueMLP' | 'icueMLO' | 'icueMLN'",
  'params?': PlanningLevelInfoRequestSchema,
  planningLevelId: 'string',
  startDate: 'string',
  '+': 'reject',
})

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
})

export type EntityResponse = typeof EntityResponseSchema.infer

export const PlanningLevelForecastResultDataSchema = type({
  'date?': 'string | null',
  'value?': 'number',
  '+': 'reject',
})

export type PlanningLevelForecastResultData = typeof PlanningLevelForecastResultDataSchema.infer

export const ForecastHyperparameterResponseSchema = type({
  'discardData?': 'boolean | null',
  'errorType?':
    "'MeanAbsolutePercentageError' | 'MeanSquaredError' | 'MeanAbsoluteError' | 'MedianAbsoluteDeviation' | 'None'",
  'holdOutPeriod?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'noFcst?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'periodicity?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  '+': 'reject',
})

export type ForecastHyperparameterResponse = typeof ForecastHyperparameterResponseSchema.infer

export const ForecastBottomUpResponseSchema = type({
  'forecastData?': type(type(PlanningLevelForecastResultDataSchema).array()).or('null'),
  'hyperparameters?': ForecastHyperparameterResponseSchema,
  '+': 'reject',
})

export type ForecastBottomUpResponse = typeof ForecastBottomUpResponseSchema.infer

export const ForecastOptimalParametersResponseSchema = type({
  'alpha?': 'number | null',
  'beta?': 'number | null',
  'gamma?': 'number | null',
  '+': 'reject',
})

export type ForecastOptimalParametersResponse = typeof ForecastOptimalParametersResponseSchema.infer

export const ForecastPerformanceDataRequestSchema = type({
  'forecastValues?': 'number[] | null',
  'historyValues?': 'number[] | null',
  'timeSeriesId?': 'string | null',
  '+': 'reject',
})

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
})

export type ForecastPerformanceRequest = typeof ForecastPerformanceRequestSchema.infer

export const TimeSeriesForecastResponseSchema = type({
  'error?': 'number | null',
  'forecastData?': type(type(PlanningLevelForecastResultDataSchema).array()).or('null'),
  'method?': 'string | null',
  'timeSeriesId?': 'string | null',
  '+': 'reject',
})

export type TimeSeriesForecastResponse = typeof TimeSeriesForecastResponseSchema.infer

export const ForecastResponseSchema = type({
  'hyperparameters?': ForecastHyperparameterResponseSchema,
  'timeSeries?': type(type(TimeSeriesForecastResponseSchema).array()).or('null'),
  '+': 'reject',
})

export type ForecastResponse = typeof ForecastResponseSchema.infer

export const OutlierResponseSchema = type({
  'index?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'type?': "'Additive' | 'LevelShift' | 'TemporaryChange' | 'Seasonal'",
  'value?': 'number',
  '+': 'reject',
})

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
})

export type TimeSeriesFullDetailsResponse = typeof TimeSeriesFullDetailsResponseSchema.infer

export const FullDetailsForecastResponseSchema = type({
  'hyperparameters?': ForecastHyperparameterResponseSchema,
  'timeSeries?': type(type(TimeSeriesFullDetailsResponseSchema).array()).or('null'),
  '+': 'reject',
})

export type FullDetailsForecastResponse = typeof FullDetailsForecastResponseSchema.infer

export const TimeSeriesHistoryAndForecastResponseSchema = type({
  'error?': 'number | null',
  'forecastData?': type(type(PlanningLevelForecastResultDataSchema).array()).or('null'),
  'historyData?': type(type(PlanningLevelForecastResultDataSchema).array()).or('null'),
  'method?': 'string | null',
  'timeSeriesId?': 'string | null',
  '+': 'reject',
})

export type TimeSeriesHistoryAndForecastResponse =
  typeof TimeSeriesHistoryAndForecastResponseSchema.infer

export const HistoryAndForecastResponseSchema = type({
  'hyperparameters?': ForecastHyperparameterResponseSchema,
  'timeSeries?': type(type(TimeSeriesHistoryAndForecastResponseSchema).array()).or('null'),
  '+': 'reject',
})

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
})

export type HyperparameterModel = typeof HyperparameterModelSchema.infer

export const JobResponseSchema = type({
  'jobId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type JobResponse = typeof JobResponseSchema.infer

export const JsonForecastResponseSchema = type({
  'data?': type(type(PlanningLevelDataDtoSchema).array()).or('null'),
  'planningLevelId?': 'string | null',
  'startDate?': 'string | null',
  '+': 'reject',
})

export type JsonForecastResponse = typeof JsonForecastResponseSchema.infer

export const LifecycleManyToOneRequestSchema = type({
  'data?': type(type(PlanningLevelDataDtoSchema).array()).or('null'),
  planningLevelId: 'string',
  'ratios?': 'number[] | null',
  '+': 'reject',
})

export type LifecycleManyToOneRequest = typeof LifecycleManyToOneRequestSchema.infer

export const LifecycleOneToOneRequestSchema = type({
  'data?': PlanningLevelDataDtoSchema,
  planningLevelId: 'string',
  'ratio?': 'number',
  '+': 'reject',
})

export type LifecycleOneToOneRequest = typeof LifecycleOneToOneRequestSchema.infer

export const MethodDtoSchema = type({
  'key?': 'string | null',
  'name?': 'string | null',
  'queue?': 'string | null',
  'replyQueue?': 'string | null',
  '+': 'reject',
})

export type MethodDto = typeof MethodDtoSchema.infer

export const NewEntityRequestSchema = type({
  'address?': 'string | null',
  'email?': 'string | null',
  'name?': 'string | null',
  '+': 'reject',
})

export type NewEntityRequest = typeof NewEntityRequestSchema.infer

export const NewModelRequestSchema = type({
  'key?': 'string | null',
  'name?': 'string | null',
  '+': 'reject',
})

export type NewModelRequest = typeof NewModelRequestSchema.infer

export const NewTokenRequestSchema = type({
  'entityToken?': 'string.uuid',
  'expirationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'userToken?': 'string.uuid',
  '+': 'reject',
})

export type NewTokenRequest = typeof NewTokenRequestSchema.infer

export const NewUserRequestSchema = type({
  'email?': 'string | null',
  'entityToken?': 'string.uuid',
  'firstname?': 'string | null',
  'isActive?': 'boolean',
  'lastname?': 'string | null',
  'phone?': 'string | null',
  '+': 'reject',
})

export type NewUserRequest = typeof NewUserRequestSchema.infer

export const TimeSeriesOptimalParametersResponseSchema = type({
  'method?': 'string | null',
  'optimalParameters?': ForecastOptimalParametersResponseSchema,
  'timeSeriesId?': 'string | null',
  '+': 'reject',
})

export type TimeSeriesOptimalParametersResponse =
  typeof TimeSeriesOptimalParametersResponseSchema.infer

export const OptimalParameterResponseSchema = type({
  'hyperparameters?': ForecastHyperparameterResponseSchema,
  'timeSeries?': type(type(TimeSeriesOptimalParametersResponseSchema).array()).or('null'),
  '+': 'reject',
})

export type OptimalParameterResponse = typeof OptimalParameterResponseSchema.infer

export const OutliersRequestSchema = type({
  'data?': type(type(PlanningLevelDataDtoSchema).array()).or('null'),
  planningLevelId: 'string',
  startDate: 'string',
  '+': 'reject',
})

export type OutliersRequest = typeof OutliersRequestSchema.infer

export const PlanningLevelReRunRequestSchema = type({
  method: 'string',
  'params?': PlanningLevelInfoRequestSchema,
  planningLevelId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type PlanningLevelReRunRequest = typeof PlanningLevelReRunRequestSchema.infer

export const PlanningLevelRequestSchema = type({
  'data?': type(type(PlanningLevelDataDtoSchema).array()).or('null'),
  method: 'string',
  'override?': 'boolean',
  'params?': PlanningLevelInfoRequestSchema,
  planningLevelId: 'string',
  startDate: 'string',
  '+': 'reject',
})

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
})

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
})

export type PortfolioModel = typeof PortfolioModelSchema.infer

export const PortfolioRequestSchema = type({
  'data?': type(type(PlanningLevelDataDtoSchema).array()).or('null'),
  planningLevelId: 'string',
  startDate: 'string',
  '+': 'reject',
})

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
})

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
})

export type RewindHyperparameterResponse = typeof RewindHyperparameterResponseSchema.infer

export const RewindTimeSeriesResponseSchema = type({
  'customerError?': 'number | null',
  'errorDiff?': 'number | null',
  'icueError?': 'number',
  'timeSeries?': 'string | null',
  'totalCost?': 'number | null',
  'useIcue?': 'boolean | null',
  '+': 'reject',
})

export type RewindTimeSeriesResponse = typeof RewindTimeSeriesResponseSchema.infer

export const RewindResponseSchema = type({
  'hyperparameters?': RewindHyperparameterResponseSchema,
  'timeSeries?': type(type(RewindTimeSeriesResponseSchema).array()).or('null'),
  'totalCost?': 'number',
  '+': 'reject',
})

export type RewindResponse = typeof RewindResponseSchema.infer

export const TimeSeriesOutliersResponseSchema = type({
  'outliers?': type(type(OutlierResponseSchema).array()).or('null'),
  'timeSeriesId?': 'string | null',
  '+': 'reject',
})

export type TimeSeriesOutliersResponse = typeof TimeSeriesOutliersResponseSchema.infer

export const ToggleRequestSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'isActive?': 'boolean',
  '+': 'reject',
})

export type ToggleRequest = typeof ToggleRequestSchema.infer

export const ToggleUserRequestSchema = type({
  'entityId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'isActive?': 'boolean',
  '+': 'reject',
})

export type ToggleUserRequest = typeof ToggleUserRequestSchema.infer

export const getAdministrationEntityHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
  response: { '~standard': type(EntityResponseSchema).array()['~standard'] },
})

export const putAdministrationEntityHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
  json: { '~standard': ToggleRequestSchema['~standard'] },
})

export const postAdministrationEntityHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
  json: { '~standard': NewEntityRequestSchema['~standard'] },
  response: { '~standard': type('string.uuid')['~standard'] },
})

export const deleteAdministrationEntityIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
})

export const postAdministrationFileToJsonHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
  form: {
    '~standard': type({
      File: 'File',
      Periodicity: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': JsonForecastResponseSchema['~standard'] },
})

export const getAdministrationModelHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
  response: { '~standard': type(MethodDtoSchema).array()['~standard'] },
})

export const postAdministrationModelHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
  json: { '~standard': NewModelRequestSchema['~standard'] },
  response: { '~standard': MethodDtoSchema['~standard'] },
})

export const getAdministrationModelEntityIdHandler = defineHandler({
  param: {
    '~standard': type({
      entityId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
  response: { '~standard': type(MethodDtoSchema).array()['~standard'] },
})

export const postAdministrationModelEntityIdHandler = defineHandler({
  param: {
    '~standard': type({
      entityId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
  json: { '~standard': NewModelRequestSchema['~standard'] },
  response: { '~standard': MethodDtoSchema['~standard'] },
})

export const postAdministrationPlanningLevelLockHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
})

export const deleteAdministrationPlanningLevelEntityIdIdHandler = defineHandler({
  param: {
    '~standard': type({
      entityId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
})

export const postAdministrationTokenHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
  json: { '~standard': NewTokenRequestSchema['~standard'] },
  response: { '~standard': type('string.uuid')['~standard'] },
})

export const putAdministrationUserHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
})

export const postAdministrationUserHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
  json: { '~standard': NewUserRequestSchema['~standard'] },
  response: { '~standard': type('string.uuid')['~standard'] },
})

export const putAdministrationUserLockHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
  json: { '~standard': ToggleUserRequestSchema['~standard'] },
})

export const getAdministrationUserEntityIdHandler = defineHandler({
  param: {
    '~standard': type({
      entityId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
})

export const deleteAdministrationUserEntityIdIdHandler = defineHandler({
  param: {
    '~standard': type({
      entityId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
})

export const postForecastHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
  json: { '~standard': PlanningLevelRequestSchema['~standard'] },
  response: { '~standard': ForecastResponseSchema['~standard'] },
})

export const postForecastAIHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
  json: { '~standard': AiPlanningLevelRequestSchema['~standard'] },
  response: { '~standard': JobResponseSchema['~standard'] },
})

export const postForecastAIHistoryAndForecastHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
  json: { '~standard': AiPlanningLevelRequestSchema['~standard'] },
  response: { '~standard': JobResponseSchema['~standard'] },
})

export const postForecastFileToForecastHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
  form: {
    '~standard': type({
      'DiscardData?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ErrorType?':
        "'MeanAbsolutePercentageError' | 'MeanSquaredError' | 'MeanAbsoluteError' | 'MedianAbsoluteDeviation' | 'None'",
      File: 'File',
      'HoldOutPeriod?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      Method:
        "'AutoBestPick' | 'BoxJenkins' | 'Croston' | 'DoubleExponentialSmoothing' | 'HoltWinters' | 'SingleExponentialSmoothing' | 'iCUE1' | 'SimpleMovingAverage'",
      'NoFcst?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'OutlierDetection?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'Periodicity?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': JobResponseSchema['~standard'] },
})

export const postForecastForecastBottomUpHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
  json: { '~standard': PlanningLevelRequestSchema['~standard'] },
  response: { '~standard': ForecastBottomUpResponseSchema['~standard'] },
})

export const postForecastForecastTopDownHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
  json: { '~standard': PlanningLevelRequestSchema['~standard'] },
})

export const postForecastFullDetailHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
  json: { '~standard': PlanningLevelRequestSchema['~standard'] },
  response: { '~standard': FullDetailsForecastResponseSchema['~standard'] },
})

export const postForecastHistoryAndForecastHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
  json: { '~standard': PlanningLevelRequestSchema['~standard'] },
  response: { '~standard': HistoryAndForecastResponseSchema['~standard'] },
})

export const postForecastOptimalParameterHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
  json: { '~standard': PlanningLevelRequestSchema['~standard'] },
  response: { '~standard': OptimalParameterResponseSchema['~standard'] },
})

export const postForecastRerunHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
  json: { '~standard': PlanningLevelReRunRequestSchema['~standard'] },
  response: { '~standard': ForecastResponseSchema['~standard'] },
})

export const getForecastResultJobIdHandler = defineHandler({
  param: {
    '~standard': type({
      jobId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
})

export const getForecastStatusJobIdHandler = defineHandler({
  param: {
    '~standard': type({
      jobId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
})

export const getHyperparameterHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
  response: { '~standard': HyperparameterModelSchema['~standard'] },
})

export const postHyperparameterHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
  json: { '~standard': HyperparameterModelSchema['~standard'] },
})

export const postInventoryAmazonIpiHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
})

export const postInventoryCaryyingCostHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
})

export const postInventoryEoqHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
})

export const postInventoryFillRateHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
})

export const postInventoryFinancialImapctForecastAccuracyHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
})

export const postInventoryInventoryTurnoverHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
})

export const postInventoryLtdHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
})

export const postInventoryMoqHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
})

export const postInventoryOptimalServiceLevelHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
})

export const postInventoryReorderPointHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
})

export const postInventorySafetyStockHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
})

export const postInventoryServiceLevelHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
})

export const postInventoryTurnsHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
})

export const postLifecycleManyToOneHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
  json: { '~standard': LifecycleManyToOneRequestSchema['~standard'] },
  response: { '~standard': PlanningLevelDataDtoSchema['~standard'] },
})

export const postLifecycleOneToOneHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
  json: { '~standard': LifecycleOneToOneRequestSchema['~standard'] },
  response: { '~standard': PlanningLevelDataDtoSchema['~standard'] },
})

export const postOutlierHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
  json: { '~standard': OutliersRequestSchema['~standard'] },
  response: { '~standard': type(TimeSeriesOutliersResponseSchema).array()['~standard'] },
})

export const postPortfolioHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
  json: { '~standard': PortfolioRequestSchema['~standard'] },
  response: { '~standard': type(PortfolioModelSchema).array()['~standard'] },
})

export const postPortfolioAbcHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
  json: { '~standard': PortfolioRequestSchema['~standard'] },
  response: { '~standard': type(PortfolioAbcModelSchema).array()['~standard'] },
})

export const postPortfolioFileToPortfolioHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
  form: { '~standard': type({ File: 'File' })['~standard'] },
})

export const postPortfolioForecastPerformanceRewindHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
  json: { '~standard': ForecastPerformanceRequestSchema['~standard'] },
  response: { '~standard': RewindResponseSchema['~standard'] },
})

export const postPortfolioXyzHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
  json: { '~standard': PortfolioRequestSchema['~standard'] },
  response: { '~standard': type(PortfolioXyzModelSchema).array()['~standard'] },
})

export const postPricingBundlePricingHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
})

export const postPricingCompetitivePricingHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
})

export const postPricingCostPlusPricingHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
})

export const postPricingDecoyPricingHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
})

export const postPricingOddPricingHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
})

export const postPricingPenetrationPricingHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
})

export const postPricingPriceElasticityOfDemandHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
})

export const getReportPerformanceSkuRationalizationPlanningLevelIdHandler = defineHandler({
  param: {
    '~standard': type({
      planningLevelId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
  response: { '~standard': type(PortfolioModelSchema).array()['~standard'] },
})

export const getReportPerformancePlanningLevelIdHandler = defineHandler({
  param: { '~standard': type({ planningLevelId: 'string' })['~standard'] },
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
})

export const getReportPlanningLevelOrganizationHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
})

export const getReportPlanningLevelUserHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
})

export const getReportUserHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
})
