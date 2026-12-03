import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InstanceNameRequiredExceptionSchema,
  InvalidInstanceNameExceptionSchema,
  DeregisterOnPremisesInstanceInputSchema,
} from '../components'

export const xAmzTargetCodeDeploy20141006DeregisterOnPremisesInstanceHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.DeregisterOnPremisesInstance',
  describeRoute({
    operationId: 'DeregisterOnPremisesInstance',
    description: 'Deregisters an on-premises instance.',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'InstanceNameRequiredException',
        content: { 'application/json': { schema: resolver(InstanceNameRequiredExceptionSchema) } },
      },
      '481': {
        description: 'InvalidInstanceNameException',
        content: { 'application/json': { schema: resolver(InvalidInstanceNameExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('CodeDeploy_20141006.DeregisterOnPremisesInstance'),
    }),
  ),
  validator('json', DeregisterOnPremisesInstanceInputSchema),
  (c) => { throw new Error('Not implemented') },
)
