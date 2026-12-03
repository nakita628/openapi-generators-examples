import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { SurveyAnswersSchema } from '../components'

export const surveysHandler = new Hono()
  .get(
    '/surveys/:scope/:type',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ scope: Schema.String, type: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attach_answers_for_project: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/surveys/:scope/:type',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ scope: Schema.String, type: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SurveyAnswersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
