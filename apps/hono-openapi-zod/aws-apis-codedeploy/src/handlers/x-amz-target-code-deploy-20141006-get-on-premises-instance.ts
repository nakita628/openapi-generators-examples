import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InstanceNameRequiredExceptionSchema,
  InvalidInstanceNameExceptionSchema,
  InstanceNotRegisteredExceptionSchema,
  GetOnPremisesInstanceOutputSchema,
  GetOnPremisesInstanceInputSchema,
} from '../components'

export const xAmzTargetCodeDeploy20141006GetOnPremisesInstanceHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.GetOnPremisesInstance',
  describeRoute({
    operationId: 'GetOnPremisesInstance',
    description: ' Gets information about an on-premises instance. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetOnPremisesInstanceOutputSchema) } },
      },
      '480': {
        description: 'InstanceNameRequiredException',
        content: { 'application/json': { schema: resolver(InstanceNameRequiredExceptionSchema) } },
      },
      '481': {
        description: 'InstanceNotRegisteredException',
        content: { 'application/json': { schema: resolver(InstanceNotRegisteredExceptionSchema) } },
      },
      '482': {
        description: 'InvalidInstanceNameException',
        content: { 'application/json': { schema: resolver(InvalidInstanceNameExceptionSchema) } },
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
      'x-amz-target': z.literal('CodeDeploy_20141006.GetOnPremisesInstance'),
    }),
  ),
  validator('json', GetOnPremisesInstanceInputSchema),
  (c) => { throw new Error('Not implemented') },
)
