import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidOperationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InternalErrorExceptionSchema,
  ListAdminAccountsForOrganizationResponseSchema,
  ListAdminAccountsForOrganizationRequestSchema,
} from '../components'

export const xAmzTargetAwsfms20180101ListAdminAccountsForOrganizationHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.ListAdminAccountsForOrganization',
  describeRoute({
    operationId: 'ListAdminAccountsForOrganization',
    description:
      "<p>Returns a <code>AdminAccounts</code> object that lists the Firewall Manager administrators within the organization that are onboarded to Firewall Manager by <a>AssociateAdminAccount</a>.</p> <p>This operation can be called only from the organization's management account.</p>",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListAdminAccountsForOrganizationResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidOperationException',
        content: { 'application/json': { schema: resolver(InvalidOperationExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'InternalErrorException',
        content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  ),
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
      'x-amz-target': z.literal('AWSFMS_20180101.ListAdminAccountsForOrganization'),
    }),
  ),
  validator('json', ListAdminAccountsForOrganizationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
