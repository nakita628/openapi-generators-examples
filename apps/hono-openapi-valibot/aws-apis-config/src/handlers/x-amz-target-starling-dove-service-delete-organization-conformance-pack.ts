import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              schema: resolver(NoSuchOrganizationConformancePackExceptionSchema),
            },
          },
        },
        '481': {
          description: 'ResourceInUseException',
          content: { 'application/json': { schema: resolver(ResourceInUseExceptionSchema) } },
        },
        '482': {
          description: 'OrganizationAccessDeniedException',
          content: {
            'application/json': { schema: resolver(OrganizationAccessDeniedExceptionSchema) },
          },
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
        'x-amz-target': v.literal('StarlingDoveService.DeleteOrganizationConformancePack'),
      }),
    ),
    validator('json', DeleteOrganizationConformancePackRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
