import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AddInstanceFleetOutputSchema,
  AddInstanceFleetInputSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
} from '../components'

export const xAmzTargetElasticMapReduceAddInstanceFleetHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.AddInstanceFleet',
  describeRoute({
    operationId: 'AddInstanceFleet',
    description:
      '<p>Adds an instance fleet to a running cluster.</p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(AddInstanceFleetOutputSchema) } },
      },
      '480': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '481': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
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
      'x-amz-target': "'ElasticMapReduce.AddInstanceFleet'",
    }),
  ),
  validator('json', AddInstanceFleetInputSchema),
  (c) => { throw new Error('Not implemented') },
)
