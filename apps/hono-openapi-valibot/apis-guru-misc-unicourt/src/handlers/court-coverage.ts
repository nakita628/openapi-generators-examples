import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
            schema: resolver(CourtCoverageSchema),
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
    summary: 'Gets Court Coverage of all courts of specific type.',
    tags: ['Court Availability API'],
  }),
  validator(
    'param',
    v.object({
      courtId: v.pipe(
        v.pipe(v.string(), v.codePoints(18)),
        v.metadata({ examples: ['CORTV4vCEaKrhystBz'] }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
