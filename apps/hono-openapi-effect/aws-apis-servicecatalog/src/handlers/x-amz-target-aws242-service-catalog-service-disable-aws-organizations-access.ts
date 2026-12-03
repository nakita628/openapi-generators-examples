import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceNotFoundExceptionSchema,
  InvalidStateExceptionSchema,
  OperationNotSupportedExceptionSchema,
  DisableAWSOrganizationsAccessOutputSchema,
  DisableAWSOrganizationsAccessInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceDisableAwsOrganizationsAccessHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.DisableAWSOrganizationsAccess',
    describeRoute({
      operationId: 'DisableAWSOrganizationsAccess',
      description:
        '<p>Disable portfolio sharing through the Organizations service. This command will not delete your current shares, but prevents you from creating new shares throughout your organization. Current shares are not kept in sync with your organization structure if the structure changes after calling this API. Only the management account in the organization can call this API.</p> <p>You cannot call this API if there are active delegated administrators in the organization.</p> <p>Note that a delegated administrator is not authorized to invoke <code>DisableAWSOrganizationsAccess</code>.</p> <important> <p>If you share an Service Catalog portfolio in an organization within Organizations, and then disable Organizations access for Service Catalog, the portfolio access permissions will not sync with the latest changes to the organization structure. Specifically, accounts that you removed from the organization after disabling Service Catalog access will retain access to the previously shared portfolio.</p> </important>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(DisableAWSOrganizationsAccessOutputSchema),
              ),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidStateException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidStateExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'OperationNotSupportedException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OperationNotSupportedExceptionSchema)),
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
            'AWS242ServiceCatalogService.DisableAWSOrganizationsAccess',
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DisableAWSOrganizationsAccessInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
