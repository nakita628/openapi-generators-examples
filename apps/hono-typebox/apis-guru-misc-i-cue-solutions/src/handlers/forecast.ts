import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  AiPlanningLevelRequestSchema,
  PlanningLevelReRunRequestSchema,
  PlanningLevelRequestSchema,
} from '../components'

export const forecastHandler = new Hono()
  .post(
    '/forecast',
    tbValidator('header', Type.Object({ token: Type.Optional(Type.String()) })),
    tbValidator('json', PlanningLevelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/forecast/AI',
    tbValidator('header', Type.Object({ token: Type.Optional(Type.String()) })),
    tbValidator('json', AiPlanningLevelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/forecast/AI/history-and-forecast',
    tbValidator('header', Type.Object({ token: Type.Optional(Type.String()) })),
    tbValidator('json', AiPlanningLevelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/forecast/file-to-forecast',
    tbValidator('header', Type.Object({ token: Type.Optional(Type.String()) })),
    tbValidator(
      'form',
      Type.Object({
        DiscardData: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        ErrorType: Type.Optional(
          Type.Union([
            Type.Literal('MeanAbsolutePercentageError'),
            Type.Literal('MeanSquaredError'),
            Type.Literal('MeanAbsoluteError'),
            Type.Literal('MedianAbsoluteDeviation'),
            Type.Literal('None'),
          ]),
        ),
        File: Type.String(),
        HoldOutPeriod: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        Method: Type.Union(
          [
            Type.Literal('AutoBestPick'),
            Type.Literal('BoxJenkins'),
            Type.Literal('Croston'),
            Type.Literal('DoubleExponentialSmoothing'),
            Type.Literal('HoltWinters'),
            Type.Literal('SingleExponentialSmoothing'),
            Type.Literal('iCUE1'),
            Type.Literal('SimpleMovingAverage'),
          ],
          { examples: ['iCUE1'] },
        ),
        NoFcst: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        OutlierDetection: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        Periodicity: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/forecast/forecast-bottom-up',
    tbValidator('header', Type.Object({ token: Type.Optional(Type.String()) })),
    tbValidator('json', PlanningLevelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/forecast/forecast-top-down',
    tbValidator('header', Type.Object({ token: Type.Optional(Type.String()) })),
    tbValidator('json', PlanningLevelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/forecast/full-detail',
    tbValidator('header', Type.Object({ token: Type.Optional(Type.String()) })),
    tbValidator('json', PlanningLevelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/forecast/history-and-forecast',
    tbValidator('header', Type.Object({ token: Type.Optional(Type.String()) })),
    tbValidator('json', PlanningLevelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/forecast/optimal-parameter',
    tbValidator('header', Type.Object({ token: Type.Optional(Type.String()) })),
    tbValidator('json', PlanningLevelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/forecast/rerun',
    tbValidator('header', Type.Object({ token: Type.Optional(Type.String()) })),
    tbValidator('json', PlanningLevelReRunRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/forecast/result/:jobId',
    tbValidator(
      'param',
      Type.Object({
        jobId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ token: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/forecast/status/:jobId',
    tbValidator(
      'param',
      Type.Object({
        jobId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ token: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
