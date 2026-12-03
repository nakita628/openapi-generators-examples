import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceInUseExceptionSchema,
  DeleteOrganizationConfigRuleRequestSchema,
  NoSuchOrganizationConfigRuleExceptionSchema,
  OrganizationAccessDeniedExceptionSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceDeleteOrganizationConfigRuleHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DeleteOrganizationConfigRule',
  describeRoute({
    operationId: 'DeleteOrganizationConfigRule',
    description:
      '<p>Deletes the specified organization Config rule and all of its evaluation results from all member accounts in that organization. </p> <p>Only a management account and a delegated administrator account can delete an organization Config rule. When calling this API with a delegated administrator, you must ensure Organizations <code>ListDelegatedAdministrator</code> permissions are added.</p> <p>Config sets the state of a rule to DELETE_IN_PROGRESS until the deletion is complete. You cannot update a rule while it is in this state.</p>',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'NoSuchOrganizationConfigRuleException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(NoSuchOrganizationConfigRuleExceptionSchema),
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
        'x-amz-target': Schema.Literal('StarlingDoveService.DeleteOrganizationConfigRule'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteOrganizationConfigRuleRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
