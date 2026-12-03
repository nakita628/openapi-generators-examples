import { t, type UnwrapSchema } from 'elysia'

export const ForecastModel = {
  postForecastHeaders: t.Object({ token: t.Optional(t.String()) }),
  postForecastAIHeaders: t.Object({ token: t.Optional(t.String()) }),
  postForecastAIHistoryAndForecastHeaders: t.Object({ token: t.Optional(t.String()) }),
  postForecastFileToForecastHeaders: t.Object({ token: t.Optional(t.String()) }),
  postForecastFileToForecastBody: t.Form({
    DiscardData: t.Optional(t.BooleanString()),
    ErrorType: t.Optional(
      t.UnionEnum(
        [
          'MeanAbsolutePercentageError',
          'MeanSquaredError',
          'MeanAbsoluteError',
          'MedianAbsoluteDeviation',
          'None',
        ],
        { default: undefined },
      ),
    ),
    File: t.File(),
    HoldOutPeriod: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    Method: t.UnionEnum(
      [
        'AutoBestPick',
        'BoxJenkins',
        'Croston',
        'DoubleExponentialSmoothing',
        'HoltWinters',
        'SingleExponentialSmoothing',
        'iCUE1',
        'SimpleMovingAverage',
      ],
      { example: 'iCUE1', default: undefined },
    ),
    NoFcst: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    OutlierDetection: t.Optional(t.BooleanString()),
    Periodicity: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  postForecastForecastBottomUpHeaders: t.Object({ token: t.Optional(t.String()) }),
  postForecastForecastTopDownHeaders: t.Object({ token: t.Optional(t.String()) }),
  postForecastFullDetailHeaders: t.Object({ token: t.Optional(t.String()) }),
  postForecastHistoryAndForecastHeaders: t.Object({ token: t.Optional(t.String()) }),
  postForecastOptimalParameterHeaders: t.Object({ token: t.Optional(t.String()) }),
  postForecastRerunHeaders: t.Object({ token: t.Optional(t.String()) }),
  getForecastResultByJobIdParams: t.Object({
    jobId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getForecastResultByJobIdHeaders: t.Object({ token: t.Optional(t.String()) }),
  getForecastStatusByJobIdParams: t.Object({
    jobId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getForecastStatusByJobIdHeaders: t.Object({ token: t.Optional(t.String()) }),
} as const

export type ForecastModel = {
  [k in keyof typeof ForecastModel]: UnwrapSchema<(typeof ForecastModel)[k]>
}
