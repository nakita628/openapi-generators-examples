import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterCombinationExceptionSchema,
  OperationNotPermittedExceptionSchema,
  BatchAssociateUserStackResultSchema,
  BatchAssociateUserStackRequestSchema,
} from '../components'

export const xAmzTargetPhotonAdminProxyServiceBatchAssociateUserStackHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.BatchAssociateUserStack',
  describeRoute({
    operationId: 'BatchAssociateUserStack',
    description:
      'Associates the specified users with the specified stacks. Users in a user pool cannot be assigned to stacks with fleets that are joined to an Active Directory domain.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(BatchAssociateUserStackResultSchema) } },
      },
      '480': {
        description: 'OperationNotPermittedException',
        content: { 'application/json': { schema: resolver(OperationNotPermittedExceptionSchema) } },
      },
      '481': {
        description: 'InvalidParameterCombinationException',
        content: {
          'application/json': { schema: resolver(InvalidParameterCombinationExceptionSchema) },
        },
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
      'x-amz-target': z.literal('PhotonAdminProxyService.BatchAssociateUserStack'),
    }),
  ),
  validator('json', BatchAssociateUserStackRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
