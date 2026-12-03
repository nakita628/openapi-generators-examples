import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundFaultSchema,
  InvalidResourceStateFaultSchema,
  RunFleetAdvisorLsaAnalysisResponseSchema,
} from '../components'

export const xAmzTargetAmazonDmSv20160101RunFleetAdvisorLsaAnalysisHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.RunFleetAdvisorLsaAnalysis',
  describeRoute({
    operationId: 'RunFleetAdvisorLsaAnalysis',
    description:
      'Runs large-scale assessment (LSA) analysis on every Fleet Advisor collector in your account.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(RunFleetAdvisorLsaAnalysisResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidResourceStateFault',
        content: { 'application/json': { schema: resolver(InvalidResourceStateFaultSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundFault',
        content: { 'application/json': { schema: resolver(ResourceNotFoundFaultSchema) } },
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
      'x-amz-target': "'AmazonDMSv20160101.RunFleetAdvisorLsaAnalysis'",
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
