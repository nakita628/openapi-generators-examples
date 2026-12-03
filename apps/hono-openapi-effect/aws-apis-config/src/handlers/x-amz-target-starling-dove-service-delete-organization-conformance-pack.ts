import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceInUseExceptionSchema,
  OrganizationAccessDeniedExceptionSchema,
  DeleteOrganizationConformancePackRequestSchema,
  NoSuchOrganizationConformancePackExceptionSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceDeleteOrganizationConformancePackHandler =
  new Hono().post(
    '/#X-Amz-Target=StarlingDoveService.DeleteOrganizationConformancePack',
    describeRoute({
      operationId: 'DeleteOrganizationConformancePack',
      description:
        '<p>Deletes the specified organization conformance pack and all of the Config rules and remediation actions from all member accounts in that organization. </p> <p> Only a management account or a delegated administrator account can delete an organization conformance pack. When calling this API with a delegated administrator, you must ensure Organizations <code>ListDelegatedAdministrator</code> permissions are added.</p> <p>Config sets the state of a conformance pack to DELETE_IN_PROGRESS until the deletion is complete. You cannot update a conformance pack while it is in this state. </p>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'NoSuchOrganizationConformancePackException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(NoSuchOrganizationConformancePackExceptionSchema),
              ),
            },
          },
        },
        '481': {
          description: 'ResourceInUseException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceInUseExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'OrganizationAccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrganizationAccessDeniedExceptionSchema)),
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
          'x-amz-target': Schema.Literal('StarlingDoveService.DeleteOrganizationConformancePack'),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DeleteOrganizationConformancePackRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
