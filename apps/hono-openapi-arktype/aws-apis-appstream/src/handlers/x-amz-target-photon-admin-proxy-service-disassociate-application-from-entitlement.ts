import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundExceptionSchema,
  OperationNotPermittedExceptionSchema,
  EntitlementNotFoundExceptionSchema,
  DisassociateApplicationFromEntitlementResultSchema,
  DisassociateApplicationFromEntitlementRequestSchema,
} from '../components'

export const xAmzTargetPhotonAdminProxyServiceDisassociateApplicationFromEntitlementHandler =
  new Hono().post(
    '/#X-Amz-Target=PhotonAdminProxyService.DisassociateApplicationFromEntitlement',
    describeRoute({
      operationId: 'DisassociateApplicationFromEntitlement',
      description: 'Deletes the specified application from the specified entitlement.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(DisassociateApplicationFromEntitlementResultSchema),
            },
          },
        },
        '480': {
          description: 'OperationNotPermittedException',
          content: {
            'application/json': { schema: resolver(OperationNotPermittedExceptionSchema) },
          },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'EntitlementNotFoundException',
          content: { 'application/json': { schema: resolver(EntitlementNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'OperationNotPermittedException',
          content: {
            'application/json': { schema: resolver(OperationNotPermittedExceptionSchema) },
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
        'x-amz-target': "'PhotonAdminProxyService.DisassociateApplicationFromEntitlement'",
      }),
    ),
    validator('json', DisassociateApplicationFromEntitlementRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
