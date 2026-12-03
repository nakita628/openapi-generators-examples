import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidNextTokenExceptionSchema,
  ListOnPremisesInstancesOutputSchema,
  ListOnPremisesInstancesInputSchema,
  InvalidRegistrationStatusExceptionSchema,
  InvalidTagFilterExceptionSchema,
} from '../components'

export const xAmzTargetCodeDeploy20141006ListOnPremisesInstancesHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.ListOnPremisesInstances',
  describeRoute({
    operationId: 'ListOnPremisesInstances',
    description:
      '<p>Gets a list of names for one or more on-premises instances.</p> <p>Unless otherwise specified, both registered and deregistered on-premises instance names are listed. To list only registered or deregistered on-premises instance names, use the registration status parameter.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListOnPremisesInstancesOutputSchema) } },
      },
      '480': {
        description: 'InvalidRegistrationStatusException',
        content: {
          'application/json': { schema: resolver(InvalidRegistrationStatusExceptionSchema) },
        },
      },
      '481': {
        description: 'InvalidTagFilterException',
        content: { 'application/json': { schema: resolver(InvalidTagFilterExceptionSchema) } },
      },
      '482': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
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
      'x-amz-target': "'CodeDeploy_20141006.ListOnPremisesInstances'",
    }),
  ),
  validator('json', ListOnPremisesInstancesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
