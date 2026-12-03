import { Type, type Static } from 'typebox'

export const PlanningLevelDataDtoSchema = Type.Object(
  {
    historyValues: Type.Optional(Type.Union([Type.Array(Type.Number()), Type.Null()])),
    timeSeriesId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'PlanningLevelDataDto', additionalProperties: false },
)

export type PlanningLevelDataDto = Static<typeof PlanningLevelDataDtoSchema>

export const PlanningLevelInfoRequestSchema = Type.Object(
  {
    discardData: Type.Boolean({ examples: [false] }),
    errorType: Type.Union(
      [
        Type.Literal('MeanAbsolutePercentageError'),
        Type.Literal('MeanSquaredError'),
        Type.Literal('MeanAbsoluteError'),
        Type.Literal('MedianAbsoluteDeviation'),
        Type.Literal('None'),
      ],
      { examples: ['MeanAbsolutePercentageError'] },
    ),
    holdOutPeriod: Type.Integer({ examples: [4] }),
    noFcst: Type.Integer({ examples: [18] }),
    outlierDetection: Type.Boolean({ examples: [true] }),
    periodicity: Type.Integer({ examples: [12] }),
  },
  { ref: 'PlanningLevelInfoRequest', additionalProperties: false },
)

export type PlanningLevelInfoRequest = Static<typeof PlanningLevelInfoRequestSchema>

export const AiPlanningLevelRequestSchema = Type.Object(
  {
    data: Type.Optional(Type.Union([Type.Array(PlanningLevelDataDtoSchema), Type.Null()])),
    method: Type.Union(
      [Type.Literal('icueMLP'), Type.Literal('icueMLO'), Type.Literal('icueMLN')],
      { examples: ['icueMLP | icueMLO'] },
    ),
    params: Type.Optional(PlanningLevelInfoRequestSchema),
    planningLevelId: Type.String(),
    startDate: Type.String({ examples: ['1/16/2016'] }),
  },
  { ref: 'AiPlanningLevelRequest', additionalProperties: false },
)

export type AiPlanningLevelRequest = Static<typeof AiPlanningLevelRequestSchema>

export const EntityResponseSchema = Type.Object(
  {
    address: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    dbConnection: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    email: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    isActive: Type.Optional(Type.Boolean()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    token: Type.Optional(Type.String({ format: 'uuid' })),
  },
  { ref: 'EntityResponse', additionalProperties: false },
)

export type EntityResponse = Static<typeof EntityResponseSchema>

export const PlanningLevelForecastResultDataSchema = Type.Object(
  {
    date: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    value: Type.Optional(Type.Number()),
  },
  { ref: 'PlanningLevelForecastResultData', additionalProperties: false },
)

export type PlanningLevelForecastResultData = Static<typeof PlanningLevelForecastResultDataSchema>

export const ForecastHyperparameterResponseSchema = Type.Object(
  {
    discardData: Type.Optional(Type.Union([Type.Boolean({ examples: [false] }), Type.Null()])),
    errorType: Type.Optional(
      Type.Union(
        [
          Type.Literal('MeanAbsolutePercentageError'),
          Type.Literal('MeanSquaredError'),
          Type.Literal('MeanAbsoluteError'),
          Type.Literal('MedianAbsoluteDeviation'),
          Type.Literal('None'),
        ],
        { examples: ['MeanAbsolutePercentageError'] },
      ),
    ),
    holdOutPeriod: Type.Optional(Type.Union([Type.Integer({ examples: [4] }), Type.Null()])),
    noFcst: Type.Optional(Type.Union([Type.Integer({ examples: [18] }), Type.Null()])),
    periodicity: Type.Optional(Type.Union([Type.Integer({ examples: [12] }), Type.Null()])),
  },
  { ref: 'ForecastHyperparameterResponse', additionalProperties: false },
)

export type ForecastHyperparameterResponse = Static<typeof ForecastHyperparameterResponseSchema>

export const ForecastBottomUpResponseSchema = Type.Object(
  {
    forecastData: Type.Optional(
      Type.Union([Type.Array(PlanningLevelForecastResultDataSchema), Type.Null()]),
    ),
    hyperparameters: Type.Optional(ForecastHyperparameterResponseSchema),
  },
  { ref: 'ForecastBottomUpResponse', additionalProperties: false },
)

export type ForecastBottomUpResponse = Static<typeof ForecastBottomUpResponseSchema>

export const ForecastOptimalParametersResponseSchema = Type.Object(
  {
    alpha: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    beta: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    gamma: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
  },
  { ref: 'ForecastOptimalParametersResponse', additionalProperties: false },
)

export type ForecastOptimalParametersResponse = Static<
  typeof ForecastOptimalParametersResponseSchema
>

export const ForecastPerformanceDataRequestSchema = Type.Object(
  {
    forecastValues: Type.Optional(Type.Union([Type.Array(Type.Number()), Type.Null()])),
    historyValues: Type.Optional(Type.Union([Type.Array(Type.Number()), Type.Null()])),
    timeSeriesId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ForecastPerformanceDataRequest', additionalProperties: false },
)

export type ForecastPerformanceDataRequest = Static<typeof ForecastPerformanceDataRequestSchema>

export const ForecastPerformanceRequestSchema = Type.Object(
  {
    costOfError: Type.Optional(Type.Number({ examples: [200] })),
    data: Type.Optional(
      Type.Union([Type.Array(ForecastPerformanceDataRequestSchema), Type.Null()]),
    ),
    method: Type.String({ examples: ['iCUE1'] }),
    params: Type.Optional(PlanningLevelInfoRequestSchema),
    planningLevelId: Type.String(),
    rewindTimeFrame: Type.Integer({ examples: [12] }),
    startDate: Type.String({ examples: ['1/16/2016'] }),
  },
  { ref: 'ForecastPerformanceRequest', additionalProperties: false },
)

export type ForecastPerformanceRequest = Static<typeof ForecastPerformanceRequestSchema>

export const TimeSeriesForecastResponseSchema = Type.Object(
  {
    error: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    forecastData: Type.Optional(
      Type.Union([Type.Array(PlanningLevelForecastResultDataSchema), Type.Null()]),
    ),
    method: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    timeSeriesId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'TimeSeriesForecastResponse', additionalProperties: false },
)

export type TimeSeriesForecastResponse = Static<typeof TimeSeriesForecastResponseSchema>

export const ForecastResponseSchema = Type.Object(
  {
    hyperparameters: Type.Optional(ForecastHyperparameterResponseSchema),
    timeSeries: Type.Optional(
      Type.Union([Type.Array(TimeSeriesForecastResponseSchema), Type.Null()]),
    ),
  },
  { ref: 'ForecastResponse', additionalProperties: false },
)

export type ForecastResponse = Static<typeof ForecastResponseSchema>

export const OutlierResponseSchema = Type.Object(
  {
    index: Type.Optional(Type.Integer()),
    type: Type.Optional(
      Type.Union([
        Type.Literal('Additive'),
        Type.Literal('LevelShift'),
        Type.Literal('TemporaryChange'),
        Type.Literal('Seasonal'),
      ]),
    ),
    value: Type.Optional(Type.Number()),
  },
  { ref: 'OutlierResponse', additionalProperties: false },
)

export type OutlierResponse = Static<typeof OutlierResponseSchema>

export const TimeSeriesFullDetailsResponseSchema = Type.Object(
  {
    error: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    forecastData: Type.Optional(
      Type.Union([Type.Array(PlanningLevelForecastResultDataSchema), Type.Null()]),
    ),
    historyData: Type.Optional(
      Type.Union([Type.Array(PlanningLevelForecastResultDataSchema), Type.Null()]),
    ),
    method: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    optimalParameters: Type.Optional(ForecastOptimalParametersResponseSchema),
    outliers: Type.Optional(Type.Union([Type.Array(OutlierResponseSchema), Type.Null()])),
    timeSeriesId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'TimeSeriesFullDetailsResponse', additionalProperties: false },
)

export type TimeSeriesFullDetailsResponse = Static<typeof TimeSeriesFullDetailsResponseSchema>

export const FullDetailsForecastResponseSchema = Type.Object(
  {
    hyperparameters: Type.Optional(ForecastHyperparameterResponseSchema),
    timeSeries: Type.Optional(
      Type.Union([Type.Array(TimeSeriesFullDetailsResponseSchema), Type.Null()]),
    ),
  },
  { ref: 'FullDetailsForecastResponse', additionalProperties: false },
)

export type FullDetailsForecastResponse = Static<typeof FullDetailsForecastResponseSchema>

export const TimeSeriesHistoryAndForecastResponseSchema = Type.Object(
  {
    error: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    forecastData: Type.Optional(
      Type.Union([Type.Array(PlanningLevelForecastResultDataSchema), Type.Null()]),
    ),
    historyData: Type.Optional(
      Type.Union([Type.Array(PlanningLevelForecastResultDataSchema), Type.Null()]),
    ),
    method: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    timeSeriesId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'TimeSeriesHistoryAndForecastResponse', additionalProperties: false },
)

export type TimeSeriesHistoryAndForecastResponse = Static<
  typeof TimeSeriesHistoryAndForecastResponseSchema
>

export const HistoryAndForecastResponseSchema = Type.Object(
  {
    hyperparameters: Type.Optional(ForecastHyperparameterResponseSchema),
    timeSeries: Type.Optional(
      Type.Union([Type.Array(TimeSeriesHistoryAndForecastResponseSchema), Type.Null()]),
    ),
  },
  { ref: 'HistoryAndForecastResponse', additionalProperties: false },
)

export type HistoryAndForecastResponse = Static<typeof HistoryAndForecastResponseSchema>

export const HyperparameterModelSchema = Type.Object(
  {
    abcClassificationThresholdA: Type.Optional(
      Type.Union([Type.Number({ examples: [0.8] }), Type.Null()]),
    ),
    abcClassificationThresholdB: Type.Optional(
      Type.Union([Type.Number({ examples: [0.95] }), Type.Null()]),
    ),
    abcClassificationThresholdC: Type.Optional(
      Type.Union([Type.Number({ examples: [0.95] }), Type.Null()]),
    ),
    discardData: Type.Optional(Type.Union([Type.Boolean({ examples: [false] }), Type.Null()])),
    errorType: Type.Optional(
      Type.Union(
        [
          Type.Literal('MeanAbsolutePercentageError'),
          Type.Literal('MeanSquaredError'),
          Type.Literal('MeanAbsoluteError'),
          Type.Literal('MedianAbsoluteDeviation'),
          Type.Literal('None'),
        ],
        { examples: ['MeanAbsolutePercentageError'] },
      ),
    ),
    holdOutPeriod: Type.Optional(Type.Union([Type.Integer({ examples: [4] }), Type.Null()])),
    noFcst: Type.Optional(Type.Union([Type.Integer({ examples: [18] }), Type.Null()])),
    outlierDetection: Type.Optional(Type.Union([Type.Boolean({ examples: [true] }), Type.Null()])),
    periodicity: Type.Optional(Type.Union([Type.Integer({ examples: [12] }), Type.Null()])),
    xyzClassificationThresholdX: Type.Optional(
      Type.Union([Type.Number({ examples: [0.3] }), Type.Null()]),
    ),
    xyzClassificationThresholdY: Type.Optional(
      Type.Union([Type.Number({ examples: [0.6] }), Type.Null()]),
    ),
    xyzClassificationThresholdZ: Type.Optional(
      Type.Union([Type.Number({ examples: [0.6] }), Type.Null()]),
    ),
  },
  { ref: 'HyperparameterModel', additionalProperties: false },
)

export type HyperparameterModel = Static<typeof HyperparameterModelSchema>

export const JobResponseSchema = Type.Object(
  { jobId: Type.Optional(Type.Integer()) },
  { ref: 'JobResponse', additionalProperties: false },
)

export type JobResponse = Static<typeof JobResponseSchema>

export const JsonForecastResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Union([Type.Array(PlanningLevelDataDtoSchema), Type.Null()])),
    planningLevelId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    startDate: Type.Optional(Type.Union([Type.String({ examples: ['1/16/2016'] }), Type.Null()])),
  },
  { ref: 'JsonForecastResponse', additionalProperties: false },
)

export type JsonForecastResponse = Static<typeof JsonForecastResponseSchema>

export const LifecycleManyToOneRequestSchema = Type.Object(
  {
    data: Type.Optional(Type.Union([Type.Array(PlanningLevelDataDtoSchema), Type.Null()])),
    planningLevelId: Type.String(),
    ratios: Type.Optional(Type.Union([Type.Array(Type.Number()), Type.Null()])),
  },
  { ref: 'LifecycleManyToOneRequest', additionalProperties: false },
)

export type LifecycleManyToOneRequest = Static<typeof LifecycleManyToOneRequestSchema>

export const LifecycleOneToOneRequestSchema = Type.Object(
  {
    data: Type.Optional(PlanningLevelDataDtoSchema),
    planningLevelId: Type.String(),
    ratio: Type.Optional(Type.Number({ examples: [15] })),
  },
  { ref: 'LifecycleOneToOneRequest', additionalProperties: false },
)

export type LifecycleOneToOneRequest = Static<typeof LifecycleOneToOneRequestSchema>

export const MethodDtoSchema = Type.Object(
  {
    key: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    queue: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    replyQueue: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'MethodDto', additionalProperties: false },
)

export type MethodDto = Static<typeof MethodDtoSchema>

export const NewEntityRequestSchema = Type.Object(
  {
    address: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    email: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'NewEntityRequest', additionalProperties: false },
)

export type NewEntityRequest = Static<typeof NewEntityRequestSchema>

export const NewModelRequestSchema = Type.Object(
  {
    key: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'NewModelRequest', additionalProperties: false },
)

export type NewModelRequest = Static<typeof NewModelRequestSchema>

export const NewTokenRequestSchema = Type.Object(
  {
    entityToken: Type.Optional(Type.String({ format: 'uuid' })),
    expirationDate: Type.Optional(Type.String({ format: 'date-time' })),
    userToken: Type.Optional(Type.String({ format: 'uuid' })),
  },
  { ref: 'NewTokenRequest', additionalProperties: false },
)

export type NewTokenRequest = Static<typeof NewTokenRequestSchema>

export const NewUserRequestSchema = Type.Object(
  {
    email: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    entityToken: Type.Optional(Type.String({ format: 'uuid' })),
    firstname: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    isActive: Type.Optional(Type.Boolean({ readOnly: true })),
    lastname: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    phone: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'NewUserRequest', additionalProperties: false },
)

export type NewUserRequest = Static<typeof NewUserRequestSchema>

export const TimeSeriesOptimalParametersResponseSchema = Type.Object(
  {
    method: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    optimalParameters: Type.Optional(ForecastOptimalParametersResponseSchema),
    timeSeriesId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'TimeSeriesOptimalParametersResponse', additionalProperties: false },
)

export type TimeSeriesOptimalParametersResponse = Static<
  typeof TimeSeriesOptimalParametersResponseSchema
>

export const OptimalParameterResponseSchema = Type.Object(
  {
    hyperparameters: Type.Optional(ForecastHyperparameterResponseSchema),
    timeSeries: Type.Optional(
      Type.Union([Type.Array(TimeSeriesOptimalParametersResponseSchema), Type.Null()]),
    ),
  },
  { ref: 'OptimalParameterResponse', additionalProperties: false },
)

export type OptimalParameterResponse = Static<typeof OptimalParameterResponseSchema>

export const OutliersRequestSchema = Type.Object(
  {
    data: Type.Optional(Type.Union([Type.Array(PlanningLevelDataDtoSchema), Type.Null()])),
    planningLevelId: Type.String(),
    startDate: Type.String({ examples: ['1/16/2016'] }),
  },
  { ref: 'OutliersRequest', additionalProperties: false },
)

export type OutliersRequest = Static<typeof OutliersRequestSchema>

export const PlanningLevelReRunRequestSchema = Type.Object(
  {
    method: Type.String({ examples: ['iCUE1'] }),
    params: Type.Optional(PlanningLevelInfoRequestSchema),
    planningLevelId: Type.Integer(),
  },
  { ref: 'PlanningLevelReRunRequest', additionalProperties: false },
)

export type PlanningLevelReRunRequest = Static<typeof PlanningLevelReRunRequestSchema>

export const PlanningLevelRequestSchema = Type.Object(
  {
    data: Type.Optional(Type.Union([Type.Array(PlanningLevelDataDtoSchema), Type.Null()])),
    method: Type.String({ examples: ['iCUE1'] }),
    override: Type.Optional(Type.Boolean({ examples: [false] })),
    params: Type.Optional(PlanningLevelInfoRequestSchema),
    planningLevelId: Type.String(),
    startDate: Type.String({ examples: ['1/16/2016'] }),
  },
  { ref: 'PlanningLevelRequest', additionalProperties: false },
)

export type PlanningLevelRequest = Static<typeof PlanningLevelRequestSchema>

export const PortfolioAbcModelSchema = Type.Object(
  {
    abc12: Type.Optional(Type.String()),
    abc12Value: Type.Optional(Type.Number()),
    abc6: Type.Optional(Type.String()),
    abc6Value: Type.Optional(Type.Number()),
    abc9: Type.Optional(Type.String()),
    abc9Value: Type.Optional(Type.Number()),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    thresholdA: Type.Optional(Type.Number()),
    thresholdB: Type.Optional(Type.Number()),
    thresholdC: Type.Optional(Type.Number()),
  },
  { ref: 'PortfolioAbcModel', additionalProperties: false },
)

export type PortfolioAbcModel = Static<typeof PortfolioAbcModelSchema>

export const PortfolioModelSchema = Type.Object(
  {
    abc12: Type.Optional(Type.String()),
    abc12Value: Type.Optional(Type.Number()),
    abc6: Type.Optional(Type.String()),
    abc6Value: Type.Optional(Type.Number()),
    abc9: Type.Optional(Type.String()),
    abc9Value: Type.Optional(Type.Number()),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    thresholdA: Type.Optional(Type.Number()),
    thresholdB: Type.Optional(Type.Number()),
    thresholdC: Type.Optional(Type.Number()),
    thresholdX: Type.Optional(Type.Number()),
    thresholdY: Type.Optional(Type.Number()),
    thresholdZ: Type.Optional(Type.Number()),
    xyz12: Type.Optional(Type.String()),
    xyz12Value: Type.Optional(Type.Number()),
    xyz6: Type.Optional(Type.String()),
    xyz6Value: Type.Optional(Type.Number()),
    xyz9: Type.Optional(Type.String()),
    xyz9Value: Type.Optional(Type.Number()),
  },
  { ref: 'PortfolioModel', additionalProperties: false },
)

export type PortfolioModel = Static<typeof PortfolioModelSchema>

export const PortfolioRequestSchema = Type.Object(
  {
    data: Type.Optional(Type.Union([Type.Array(PlanningLevelDataDtoSchema), Type.Null()])),
    planningLevelId: Type.String(),
    startDate: Type.String({ examples: ['1/16/2016'] }),
  },
  { ref: 'PortfolioRequest', additionalProperties: false },
)

export type PortfolioRequest = Static<typeof PortfolioRequestSchema>

export const PortfolioXyzModelSchema = Type.Object(
  {
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    thresholdX: Type.Optional(Type.Number()),
    thresholdY: Type.Optional(Type.Number()),
    thresholdZ: Type.Optional(Type.Number()),
    xyz12: Type.Optional(Type.String()),
    xyz12Value: Type.Optional(Type.Number()),
    xyz6: Type.Optional(Type.String()),
    xyz6Value: Type.Optional(Type.Number()),
    xyz9: Type.Optional(Type.String()),
    xyz9Value: Type.Optional(Type.Number()),
  },
  { ref: 'PortfolioXyzModel', additionalProperties: false },
)

export type PortfolioXyzModel = Static<typeof PortfolioXyzModelSchema>

export const RewindHyperparameterResponseSchema = Type.Object(
  {
    costOfError: Type.Optional(Type.Union([Type.Number({ examples: [200] }), Type.Null()])),
    discardData: Type.Optional(Type.Union([Type.Boolean({ examples: [false] }), Type.Null()])),
    errorType: Type.Optional(
      Type.Union(
        [
          Type.Literal('MeanAbsolutePercentageError'),
          Type.Literal('MeanSquaredError'),
          Type.Literal('MeanAbsoluteError'),
          Type.Literal('MedianAbsoluteDeviation'),
          Type.Literal('None'),
        ],
        { examples: ['MeanAbsolutePercentageError'] },
      ),
    ),
    holdOutPeriod: Type.Optional(Type.Union([Type.Integer({ examples: [4] }), Type.Null()])),
    noFcst: Type.Optional(Type.Union([Type.Integer({ examples: [18] }), Type.Null()])),
    periodicity: Type.Optional(Type.Union([Type.Integer({ examples: [12] }), Type.Null()])),
    rewindTimeFrame: Type.Optional(Type.Integer({ examples: [12] })),
  },
  { ref: 'RewindHyperparameterResponse', additionalProperties: false },
)

export type RewindHyperparameterResponse = Static<typeof RewindHyperparameterResponseSchema>

export const RewindTimeSeriesResponseSchema = Type.Object(
  {
    customerError: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    errorDiff: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    icueError: Type.Optional(Type.Number()),
    timeSeries: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    totalCost: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    useIcue: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
  },
  { ref: 'RewindTimeSeriesResponse', additionalProperties: false },
)

export type RewindTimeSeriesResponse = Static<typeof RewindTimeSeriesResponseSchema>

export const RewindResponseSchema = Type.Object(
  {
    hyperparameters: Type.Optional(RewindHyperparameterResponseSchema),
    timeSeries: Type.Optional(
      Type.Union([Type.Array(RewindTimeSeriesResponseSchema), Type.Null()]),
    ),
    totalCost: Type.Optional(Type.Number()),
  },
  { ref: 'RewindResponse', additionalProperties: false },
)

export type RewindResponse = Static<typeof RewindResponseSchema>

export const TimeSeriesOutliersResponseSchema = Type.Object(
  {
    outliers: Type.Optional(Type.Union([Type.Array(OutlierResponseSchema), Type.Null()])),
    timeSeriesId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'TimeSeriesOutliersResponse', additionalProperties: false },
)

export type TimeSeriesOutliersResponse = Static<typeof TimeSeriesOutliersResponseSchema>

export const ToggleRequestSchema = Type.Object(
  { id: Type.Optional(Type.Integer()), isActive: Type.Optional(Type.Boolean()) },
  { ref: 'ToggleRequest', additionalProperties: false },
)

export type ToggleRequest = Static<typeof ToggleRequestSchema>

export const ToggleUserRequestSchema = Type.Object(
  {
    entityId: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.Integer()),
    isActive: Type.Optional(Type.Boolean()),
  },
  { ref: 'ToggleUserRequest', additionalProperties: false },
)

export type ToggleUserRequest = Static<typeof ToggleUserRequestSchema>
