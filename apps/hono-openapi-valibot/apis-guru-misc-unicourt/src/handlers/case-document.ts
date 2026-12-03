import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { CaseDocumentSchema, ExceptionSchema } from '../components'

export const caseDocumentHandler = new Hono().get(
  '/caseDocument/:caseDocumentId',
  describeRoute({
    description: 'Gets details for a requested Document ID.',
    operationId: 'getDocumentById',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              CaseDocument: { $ref: '#/components/examples/CaseApiCaseDocumentResponse' },
            },
            schema: resolver(CaseDocumentSchema),
          },
        },
        description: 'The request is recieved.',
      },
      '404': {
        content: {
          'application/json': {
            examples: {
              RequestedCaseDocumentIdIsInvalid: {
                $ref: '#/components/examples/FailureInvalidCaseDocumentId',
              },
            },
            schema: resolver(ExceptionSchema),
          },
        },
        description: 'Resource Not Found',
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
    summary: 'Gets details for a requested Document ID.',
    tags: ['Case Documents API'],
  }),
  validator(
    'param',
    v.object({
      caseDocumentId: v.pipe(
        v.pipe(v.string(), v.codePoints(18)),
        v.metadata({ examples: ['CDOCag3e5eba43b870'] }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
