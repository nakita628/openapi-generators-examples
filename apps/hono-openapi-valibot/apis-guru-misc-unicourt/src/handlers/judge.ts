import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
            schema: resolver(JudgeSchema),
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
            schema: resolver(ExceptionSchema),
          },
        },
        description: 'Resource Not Found',
      },
      '451': {
        content: {
          'application/json': {
            examples: { SealedCase: { $ref: '#/components/examples/SealedCase' } },
            schema: resolver(ExceptionSchema),
          },
        },
        description: 'Sealed Case',
      },
      '500': {
        content: {
          'application/json': {
            examples: { ServerError: { $ref: '#/components/examples/FailureServerError' } },
            schema: resolver(ExceptionSchema),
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
    v.object({
      judgeId: v.pipe(
        v.pipe(v.string(), v.codePoints(18)),
        v.metadata({ examples: ['JUDGgue04d2894de7a'] }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
