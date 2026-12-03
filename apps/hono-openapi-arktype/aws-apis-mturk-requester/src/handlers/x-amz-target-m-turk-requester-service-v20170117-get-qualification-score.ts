import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ServiceFaultSchema,
  RequestErrorSchema,
  GetQualificationScoreResponseSchema,
  GetQualificationScoreRequestSchema,
} from '../components'

export const xAmzTargetMTurkRequesterServiceV20170117GetQualificationScoreHandler = new Hono().post(
  '/#X-Amz-Target=MTurkRequesterServiceV20170117.GetQualificationScore',
  describeRoute({
    operationId: 'GetQualificationScore',
    description:
      "<p> The <code>GetQualificationScore</code> operation returns the value of a Worker's Qualification for a given Qualification type. </p> <p> To get a Worker's Qualification, you must know the Worker's ID. The Worker's ID is included in the assignment data returned by the <code>ListAssignmentsForHIT</code> operation. </p> <p>Only the owner of a Qualification type can query the value of a Worker's Qualification of that type.</p>",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetQualificationScoreResponseSchema) } },
      },
      '480': {
        description: 'ServiceFault',
        content: { 'application/json': { schema: resolver(ServiceFaultSchema) } },
      },
      '481': {
        description: 'RequestError',
        content: { 'application/json': { schema: resolver(RequestErrorSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'MTurkRequesterServiceV20170117.GetQualificationScore'",
    }),
  ),
  validator('json', GetQualificationScoreRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
