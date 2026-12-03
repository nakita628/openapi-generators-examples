import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ExceptionSchema, JudgeSchema } from '../components'

export const judgeHandler = new Hono().get(
  '/judge/:judgeId',
  describeRoute({
    description: 'Retrieve the judge with the specified judgeId value.',
    operationId: 'getJudgeById',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { AllJudgesForACase: { $ref: '#/components/examples/CaseApiJudgeResponse' } },
            schema: resolver(Schema.toStandardSchemaV1(JudgeSchema)),
          },
        },
        description: 'The request is recieved.',
      },
      '404': {
        content: {
          'application/json': {
            examples: {
              RequestedJudgeIdIsInvalid: { $ref: '#/components/examples/FailureInvalidJudgeId' },
            },
            schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
          },
        },
        description: 'Resource Not Found',
      },
      '451': {
        content: {
          'application/json': {
            examples: { SealedCase: { $ref: '#/components/examples/SealedCase' } },
            schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
          },
        },
        description: 'Sealed Case',
      },
      '500': {
        content: {
          'application/json': {
            examples: { ServerError: { $ref: '#/components/examples/FailureServerError' } },
            schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
          },
        },
        description: 'Server Error',
      },
    },
    security: [{ bearerAuth: [] }],
    summary: 'Gets details for a requested Judge ID.',
    tags: ['Case Docket API'],
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        judgeId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 18, {
            expected: 'a string of 18 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['JUDGgue04d2894de7a'] }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
