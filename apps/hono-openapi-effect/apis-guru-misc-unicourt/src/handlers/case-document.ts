import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
            schema: resolver(Schema.toStandardSchemaV1(CaseDocumentSchema)),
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
            schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
          },
        },
        description: 'Resource Not Found',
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
    summary: 'Gets details for a requested Document ID.',
    tags: ['Case Documents API'],
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        caseDocumentId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 18, {
            expected: 'a string of 18 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['CDOCag3e5eba43b870'] }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
