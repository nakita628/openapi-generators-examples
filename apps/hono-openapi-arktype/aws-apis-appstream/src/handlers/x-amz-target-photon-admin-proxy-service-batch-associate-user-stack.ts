import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PhotonAdminProxyService.BatchAssociateUserStack'",
    }),
  ),
  validator('json', BatchAssociateUserStackRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
