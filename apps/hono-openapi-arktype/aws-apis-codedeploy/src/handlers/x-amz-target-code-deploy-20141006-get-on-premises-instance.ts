import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeDeploy_20141006.GetOnPremisesInstance'",
    }),
  ),
  validator('json', GetOnPremisesInstanceInputSchema),
  (c) => { throw new Error('Not implemented') },
)
