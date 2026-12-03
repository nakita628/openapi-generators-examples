import { t } from 'elysia'

export const PlanningLevelDataDtoSchema = t.Object(
  {
    historyValues: t.Optional(t.Union([t.Array(t.Number({ format: 'double' })), t.Null()])),
    timeSeriesId: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const PlanningLevelInfoRequestSchema = t.Object(
  {
    discardData: t.Boolean({ example: false }),
    errorType: t.UnionEnum(
      [
        'MeanAbsolutePercentageError',
        'MeanSquaredError',
        'MeanAbsoluteError',
        'MedianAbsoluteDeviation',
        'None',
      ],
      { example: 'MeanAbsolutePercentageError', default: undefined },
    ),
    holdOutPeriod: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 4,
    }),
    noFcst: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 18 }),
    outlierDetection: t.Boolean({ example: true }),
    periodicity: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 12,
    }),
  },
  { additionalProperties: false },
)

export const AiPlanningLevelRequestSchema = t.Object(
  {
    data: t.Optional(t.Union([t.Array(PlanningLevelDataDtoSchema), t.Null()])),
    method: t.UnionEnum(['icueMLP', 'icueMLO', 'icueMLN'], {
      example: 'icueMLP | icueMLO',
      default: undefined,
    }),
    params: t.Optional(PlanningLevelInfoRequestSchema),
    planningLevelId: t.String(),
    startDate: t.String({ example: '1/16/2016' }),
  },
  { additionalProperties: false },
)

export const EntityResponseSchema = t.Object(
  {
    address: t.Optional(t.Union([t.String(), t.Null()])),
    dbConnection: t.Optional(t.Union([t.String(), t.Null()])),
    email: t.Optional(t.Union([t.String(), t.Null()])),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    isActive: t.Optional(t.Boolean()),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    token: t.Optional(t.String({ format: 'uuid' })),
  },
  { additionalProperties: false },
)

export const PlanningLevelForecastResultDataSchema = t.Object(
  {
    date: t.Optional(t.Union([t.String(), t.Null()])),
    value: t.Optional(t.Number({ format: 'double' })),
  },
  { additionalProperties: false },
)

export const ForecastHyperparameterResponseSchema = t.Object(
  {
    discardData: t.Optional(t.Union([t.Boolean({ example: false }), t.Null()])),
    errorType: t.Optional(
      t.UnionEnum(
        [
          'MeanAbsolutePercentageError',
          'MeanSquaredError',
          'MeanAbsoluteError',
          'MedianAbsoluteDeviation',
          'None',
        ],
        { example: 'MeanAbsolutePercentageError', default: undefined },
      ),
    ),
    holdOutPeriod: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 4 }),
        t.Null(),
      ]),
    ),
    noFcst: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 18 }),
        t.Null(),
      ]),
    ),
    periodicity: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 12 }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const ForecastBottomUpResponseSchema = t.Object(
  {
    forecastData: t.Optional(t.Union([t.Array(PlanningLevelForecastResultDataSchema), t.Null()])),
    hyperparameters: t.Optional(ForecastHyperparameterResponseSchema),
  },
  { additionalProperties: false },
)

export const ForecastOptimalParametersResponseSchema = t.Object(
  {
    alpha: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
    beta: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
    gamma: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
  },
  { additionalProperties: false },
)

export const ForecastPerformanceDataRequestSchema = t.Object(
  {
    forecastValues: t.Optional(t.Union([t.Array(t.Number({ format: 'double' })), t.Null()])),
    historyValues: t.Optional(t.Union([t.Array(t.Number({ format: 'double' })), t.Null()])),
    timeSeriesId: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ForecastPerformanceRequestSchema = t.Object(
  {
    costOfError: t.Optional(t.Number({ format: 'double', example: 200 })),
    data: t.Optional(t.Union([t.Array(ForecastPerformanceDataRequestSchema), t.Null()])),
    method: t.String({ example: 'iCUE1' }),
    params: t.Optional(PlanningLevelInfoRequestSchema),
    planningLevelId: t.String(),
    rewindTimeFrame: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 12,
    }),
    startDate: t.String({ example: '1/16/2016' }),
  },
  { additionalProperties: false },
)

export const TimeSeriesForecastResponseSchema = t.Object(
  {
    error: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
    forecastData: t.Optional(t.Union([t.Array(PlanningLevelForecastResultDataSchema), t.Null()])),
    method: t.Optional(t.Union([t.String(), t.Null()])),
    timeSeriesId: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ForecastResponseSchema = t.Object(
  {
    hyperparameters: t.Optional(ForecastHyperparameterResponseSchema),
    timeSeries: t.Optional(t.Union([t.Array(TimeSeriesForecastResponseSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const OutlierResponseSchema = t.Object(
  {
    index: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    type: t.Optional(
      t.UnionEnum(['Additive', 'LevelShift', 'TemporaryChange', 'Seasonal'], {
        default: undefined,
      }),
    ),
    value: t.Optional(t.Number({ format: 'double' })),
  },
  { additionalProperties: false },
)

export const TimeSeriesFullDetailsResponseSchema = t.Object(
  {
    error: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
    forecastData: t.Optional(t.Union([t.Array(PlanningLevelForecastResultDataSchema), t.Null()])),
    historyData: t.Optional(t.Union([t.Array(PlanningLevelForecastResultDataSchema), t.Null()])),
    method: t.Optional(t.Union([t.String(), t.Null()])),
    optimalParameters: t.Optional(ForecastOptimalParametersResponseSchema),
    outliers: t.Optional(t.Union([t.Array(OutlierResponseSchema), t.Null()])),
    timeSeriesId: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const FullDetailsForecastResponseSchema = t.Object(
  {
    hyperparameters: t.Optional(ForecastHyperparameterResponseSchema),
    timeSeries: t.Optional(t.Union([t.Array(TimeSeriesFullDetailsResponseSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const TimeSeriesHistoryAndForecastResponseSchema = t.Object(
  {
    error: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
    forecastData: t.Optional(t.Union([t.Array(PlanningLevelForecastResultDataSchema), t.Null()])),
    historyData: t.Optional(t.Union([t.Array(PlanningLevelForecastResultDataSchema), t.Null()])),
    method: t.Optional(t.Union([t.String(), t.Null()])),
    timeSeriesId: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const HistoryAndForecastResponseSchema = t.Object(
  {
    hyperparameters: t.Optional(ForecastHyperparameterResponseSchema),
    timeSeries: t.Optional(
      t.Union([t.Array(TimeSeriesHistoryAndForecastResponseSchema), t.Null()]),
    ),
  },
  { additionalProperties: false },
)

export const HyperparameterModelSchema = t.Object(
  {
    abcClassificationThresholdA: t.Optional(
      t.Union([t.Number({ format: 'double', example: 0.8 }), t.Null()]),
    ),
    abcClassificationThresholdB: t.Optional(
      t.Union([t.Number({ format: 'double', example: 0.95 }), t.Null()]),
    ),
    abcClassificationThresholdC: t.Optional(
      t.Union([t.Number({ format: 'double', example: 0.95 }), t.Null()]),
    ),
    discardData: t.Optional(t.Union([t.Boolean({ example: false }), t.Null()])),
    errorType: t.Optional(
      t.UnionEnum(
        [
          'MeanAbsolutePercentageError',
          'MeanSquaredError',
          'MeanAbsoluteError',
          'MedianAbsoluteDeviation',
          'None',
        ],
        { example: 'MeanAbsolutePercentageError', default: undefined },
      ),
    ),
    holdOutPeriod: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 4 }),
        t.Null(),
      ]),
    ),
    noFcst: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 18 }),
        t.Null(),
      ]),
    ),
    outlierDetection: t.Optional(t.Union([t.Boolean({ example: true }), t.Null()])),
    periodicity: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 12 }),
        t.Null(),
      ]),
    ),
    xyzClassificationThresholdX: t.Optional(
      t.Union([t.Number({ format: 'double', example: 0.3 }), t.Null()]),
    ),
    xyzClassificationThresholdY: t.Optional(
      t.Union([t.Number({ format: 'double', example: 0.6 }), t.Null()]),
    ),
    xyzClassificationThresholdZ: t.Optional(
      t.Union([t.Number({ format: 'double', example: 0.6 }), t.Null()]),
    ),
  },
  { additionalProperties: false },
)

export const JobResponseSchema = t.Object(
  { jobId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })) },
  { additionalProperties: false },
)

export const JsonForecastResponseSchema = t.Object(
  {
    data: t.Optional(t.Union([t.Array(PlanningLevelDataDtoSchema), t.Null()])),
    planningLevelId: t.Optional(t.Union([t.String(), t.Null()])),
    startDate: t.Optional(t.Union([t.String({ example: '1/16/2016' }), t.Null()])),
  },
  { additionalProperties: false },
)

export const LifecycleManyToOneRequestSchema = t.Object(
  {
    data: t.Optional(t.Union([t.Array(PlanningLevelDataDtoSchema), t.Null()])),
    planningLevelId: t.String(),
    ratios: t.Optional(t.Union([t.Array(t.Number({ format: 'double' })), t.Null()])),
  },
  { additionalProperties: false },
)

export const LifecycleOneToOneRequestSchema = t.Object(
  {
    data: t.Optional(PlanningLevelDataDtoSchema),
    planningLevelId: t.String(),
    ratio: t.Optional(t.Number({ format: 'double', example: 15 })),
  },
  { additionalProperties: false },
)

export const MethodDtoSchema = t.Object(
  {
    key: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    queue: t.Optional(t.Union([t.String(), t.Null()])),
    replyQueue: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const NewEntityRequestSchema = t.Object(
  {
    address: t.Optional(t.Union([t.String(), t.Null()])),
    email: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const NewModelRequestSchema = t.Object(
  {
    key: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const NewTokenRequestSchema = t.Object(
  {
    entityToken: t.Optional(t.String({ format: 'uuid' })),
    expirationDate: t.Optional(t.Date()),
    userToken: t.Optional(t.String({ format: 'uuid' })),
  },
  { additionalProperties: false },
)

export const NewUserRequestSchema = t.Object(
  {
    email: t.Optional(t.Union([t.String(), t.Null()])),
    entityToken: t.Optional(t.String({ format: 'uuid' })),
    firstname: t.Optional(t.Union([t.String(), t.Null()])),
    isActive: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    lastname: t.Optional(t.Union([t.String(), t.Null()])),
    phone: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const TimeSeriesOptimalParametersResponseSchema = t.Object(
  {
    method: t.Optional(t.Union([t.String(), t.Null()])),
    optimalParameters: t.Optional(ForecastOptimalParametersResponseSchema),
    timeSeriesId: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const OptimalParameterResponseSchema = t.Object(
  {
    hyperparameters: t.Optional(ForecastHyperparameterResponseSchema),
    timeSeries: t.Optional(t.Union([t.Array(TimeSeriesOptimalParametersResponseSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const OutliersRequestSchema = t.Object(
  {
    data: t.Optional(t.Union([t.Array(PlanningLevelDataDtoSchema), t.Null()])),
    planningLevelId: t.String(),
    startDate: t.String({ example: '1/16/2016' }),
  },
  { additionalProperties: false },
)

export const PlanningLevelReRunRequestSchema = t.Object(
  {
    method: t.String({ example: 'iCUE1' }),
    params: t.Optional(PlanningLevelInfoRequestSchema),
    planningLevelId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  { additionalProperties: false },
)

export const PlanningLevelRequestSchema = t.Object(
  {
    data: t.Optional(t.Union([t.Array(PlanningLevelDataDtoSchema), t.Null()])),
    method: t.String({ example: 'iCUE1' }),
    override: t.Optional(t.Boolean({ example: false })),
    params: t.Optional(PlanningLevelInfoRequestSchema),
    planningLevelId: t.String(),
    startDate: t.String({ example: '1/16/2016' }),
  },
  { additionalProperties: false },
)

export const PortfolioAbcModelSchema = t.Object(
  {
    abc12: t.Optional(t.String()),
    abc12Value: t.Optional(t.Number({ format: 'double' })),
    abc6: t.Optional(t.String()),
    abc6Value: t.Optional(t.Number({ format: 'double' })),
    abc9: t.Optional(t.String()),
    abc9Value: t.Optional(t.Number({ format: 'double' })),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    thresholdA: t.Optional(t.Number({ format: 'double' })),
    thresholdB: t.Optional(t.Number({ format: 'double' })),
    thresholdC: t.Optional(t.Number({ format: 'double' })),
  },
  { additionalProperties: false },
)

export const PortfolioModelSchema = t.Object(
  {
    abc12: t.Optional(t.String()),
    abc12Value: t.Optional(t.Number({ format: 'double' })),
    abc6: t.Optional(t.String()),
    abc6Value: t.Optional(t.Number({ format: 'double' })),
    abc9: t.Optional(t.String()),
    abc9Value: t.Optional(t.Number({ format: 'double' })),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    thresholdA: t.Optional(t.Number({ format: 'double' })),
    thresholdB: t.Optional(t.Number({ format: 'double' })),
    thresholdC: t.Optional(t.Number({ format: 'double' })),
    thresholdX: t.Optional(t.Number({ format: 'double' })),
    thresholdY: t.Optional(t.Number({ format: 'double' })),
    thresholdZ: t.Optional(t.Number({ format: 'double' })),
    xyz12: t.Optional(t.String()),
    xyz12Value: t.Optional(t.Number({ format: 'double' })),
    xyz6: t.Optional(t.String()),
    xyz6Value: t.Optional(t.Number({ format: 'double' })),
    xyz9: t.Optional(t.String()),
    xyz9Value: t.Optional(t.Number({ format: 'double' })),
  },
  { additionalProperties: false },
)

export const PortfolioRequestSchema = t.Object(
  {
    data: t.Optional(t.Union([t.Array(PlanningLevelDataDtoSchema), t.Null()])),
    planningLevelId: t.String(),
    startDate: t.String({ example: '1/16/2016' }),
  },
  { additionalProperties: false },
)

export const PortfolioXyzModelSchema = t.Object(
  {
    id: t.Optional(t.Union([t.String(), t.Null()])),
    thresholdX: t.Optional(t.Number({ format: 'double' })),
    thresholdY: t.Optional(t.Number({ format: 'double' })),
    thresholdZ: t.Optional(t.Number({ format: 'double' })),
    xyz12: t.Optional(t.String()),
    xyz12Value: t.Optional(t.Number({ format: 'double' })),
    xyz6: t.Optional(t.String()),
    xyz6Value: t.Optional(t.Number({ format: 'double' })),
    xyz9: t.Optional(t.String()),
    xyz9Value: t.Optional(t.Number({ format: 'double' })),
  },
  { additionalProperties: false },
)

export const RewindHyperparameterResponseSchema = t.Object(
  {
    costOfError: t.Optional(t.Union([t.Number({ format: 'double', example: 200 }), t.Null()])),
    discardData: t.Optional(t.Union([t.Boolean({ example: false }), t.Null()])),
    errorType: t.Optional(
      t.UnionEnum(
        [
          'MeanAbsolutePercentageError',
          'MeanSquaredError',
          'MeanAbsoluteError',
          'MedianAbsoluteDeviation',
          'None',
        ],
        { example: 'MeanAbsolutePercentageError', default: undefined },
      ),
    ),
    holdOutPeriod: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 4 }),
        t.Null(),
      ]),
    ),
    noFcst: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 18 }),
        t.Null(),
      ]),
    ),
    periodicity: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 12 }),
        t.Null(),
      ]),
    ),
    rewindTimeFrame: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 12 }),
    ),
  },
  { additionalProperties: false },
)

export const RewindTimeSeriesResponseSchema = t.Object(
  {
    customerError: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
    errorDiff: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
    icueError: t.Optional(t.Number({ format: 'double' })),
    timeSeries: t.Optional(t.Union([t.String(), t.Null()])),
    totalCost: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
    useIcue: t.Optional(t.Union([t.Boolean(), t.Null()])),
  },
  { additionalProperties: false },
)

export const RewindResponseSchema = t.Object(
  {
    hyperparameters: t.Optional(RewindHyperparameterResponseSchema),
    timeSeries: t.Optional(t.Union([t.Array(RewindTimeSeriesResponseSchema), t.Null()])),
    totalCost: t.Optional(t.Number({ format: 'double' })),
  },
  { additionalProperties: false },
)

export const TimeSeriesOutliersResponseSchema = t.Object(
  {
    outliers: t.Optional(t.Union([t.Array(OutlierResponseSchema), t.Null()])),
    timeSeriesId: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ToggleRequestSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    isActive: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const ToggleUserRequestSchema = t.Object(
  {
    entityId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    isActive: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)
