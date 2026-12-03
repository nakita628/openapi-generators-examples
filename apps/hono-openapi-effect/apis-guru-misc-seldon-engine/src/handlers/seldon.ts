import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { FeedbackSchema, SeldonMessageSchema } from '../components'

export const seldonHandler = new Hono()
  .post(
    '/seldon/:namespace/:deployment/api/v1.0/feedback',
    describeRoute({
      operationId: 'SendFeedback',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SeldonMessageSchema)),
            },
          },
          description: 'A successful response.',
        },
      },
      security: [{ HTTPBearer: [] }],
      tags: ['External Ambassador API'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String.check(
            Schema.isPattern(/^.{1,2097152}/),
            Schema.makeFilter((input) => [...input].length <= 2097152, {
              expected: 'a string of at most 2097152 characters',
            }),
          ),
          deployment: Schema.String.check(
            Schema.isPattern(/^.{1,2097152}/),
            Schema.makeFilter((input) => [...input].length <= 2097152, {
              expected: 'a string of at most 2097152 characters',
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(FeedbackSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/seldon/:namespace/:deployment/api/v1.0/predictions',
    describeRoute({
      operationId: 'Predict',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SeldonMessageSchema)),
            },
          },
          description: 'A successful response.',
        },
      },
      security: [{ HTTPBearer: [] }],
      tags: ['External Ambassador API'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String.check(
            Schema.isPattern(/^.{1,2097152}/),
            Schema.makeFilter((input) => [...input].length <= 2097152, {
              expected: 'a string of at most 2097152 characters',
            }),
          ),
          deployment: Schema.String.check(
            Schema.isPattern(/^.{1,2097152}/),
            Schema.makeFilter((input) => [...input].length <= 2097152, {
              expected: 'a string of at most 2097152 characters',
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SeldonMessageSchema)),
    (c) => { throw new Error('Not implemented') },
  )
