import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  AiPlanningLevelRequestSchema,
  PlanningLevelReRunRequestSchema,
  PlanningLevelRequestSchema,
} from '../components'

export const forecastHandler = new Hono()
  .post(
    '/forecast',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PlanningLevelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/forecast/AI',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AiPlanningLevelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/forecast/AI/history-and-forecast',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AiPlanningLevelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/forecast/file-to-forecast',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DiscardData: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          ErrorType: Schema.optionalKey(
            Schema.Literals([
              'MeanAbsolutePercentageError',
              'MeanSquaredError',
              'MeanAbsoluteError',
              'MedianAbsoluteDeviation',
              'None',
            ]),
          ),
          File: Schema.instanceOf(File),
          HoldOutPeriod: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          Method: Schema.Literals([
            'AutoBestPick',
            'BoxJenkins',
            'Croston',
            'DoubleExponentialSmoothing',
            'HoltWinters',
            'SingleExponentialSmoothing',
            'iCUE1',
            'SimpleMovingAverage',
          ]).annotate({ jsonSchemaExamples: ['iCUE1'] }),
          NoFcst: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          OutlierDetection: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          Periodicity: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/forecast/forecast-bottom-up',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PlanningLevelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/forecast/forecast-top-down',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PlanningLevelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/forecast/full-detail',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PlanningLevelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/forecast/history-and-forecast',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PlanningLevelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/forecast/optimal-parameter',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PlanningLevelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/forecast/rerun',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PlanningLevelReRunRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/forecast/result/:jobId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/forecast/status/:jobId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
