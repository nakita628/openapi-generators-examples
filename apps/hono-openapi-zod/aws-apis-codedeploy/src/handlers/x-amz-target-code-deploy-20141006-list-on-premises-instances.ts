import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('CodeDeploy_20141006.ListOnPremisesInstances'),
    }),
  ),
  validator('json', ListOnPremisesInstancesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
