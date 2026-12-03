import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidParameterCombinationExceptionSchema,
  OperationNotPermittedExceptionSchema,
  BatchDisassociateUserStackResultSchema,
  BatchDisassociateUserStackRequestSchema,
} from '../components'

export const xAmzTargetPhotonAdminProxyServiceBatchDisassociateUserStackHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.BatchDisassociateUserStack',
  describeRoute({
    operationId: 'BatchDisassociateUserStack',
    description: 'Disassociates the specified users from the specified stacks.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(BatchDisassociateUserStackResultSchema) },
        },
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
      'x-amz-target': "'PhotonAdminProxyService.BatchDisassociateUserStack'",
    }),
  ),
  validator('json', BatchDisassociateUserStackRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
