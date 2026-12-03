import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
              schema: resolver(
                Schema.toStandardSchemaV1(DisassociateApplicationFromEntitlementResultSchema),
              ),
            },
          },
        },
        '480': {
          description: 'OperationNotPermittedException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OperationNotPermittedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'EntitlementNotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntitlementNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'OperationNotPermittedException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OperationNotPermittedExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          'x-amz-target': Schema.Literal(
            'PhotonAdminProxyService.DisassociateApplicationFromEntitlement',
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(DisassociateApplicationFromEntitlementRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
