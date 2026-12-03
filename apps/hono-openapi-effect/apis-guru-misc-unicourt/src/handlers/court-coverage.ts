import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { CourtCoverageSchema, ExceptionSchema } from '../components'

export const courtCoverageHandler = new Hono().get(
  '/courtCoverage/:courtId',
  describeRoute({
    description: 'Gets Court Coverage of all courts.',
    operationId: 'getCourtCoverage',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { CourtCoverageResponse: { $ref: '#/components/examples/CourtCoverage' } },
            schema: resolver(Schema.toStandardSchemaV1(CourtCoverageSchema)),
          },
        },
        description: 'The request is received.',
      },
      '404': {
        content: {
          'application/json': {
            examples: {
              RequestedCourtIdIsInvalid: { $ref: '#/components/examples/FailureInvalidCourtId' },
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
    summary: 'Gets Court Coverage of all courts of specific type.',
    tags: ['Court Availability API'],
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        courtId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 18, {
            expected: 'a string of 18 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['CORTV4vCEaKrhystBz'] }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
