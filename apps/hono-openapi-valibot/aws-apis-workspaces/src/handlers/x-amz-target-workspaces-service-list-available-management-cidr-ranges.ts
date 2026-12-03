import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AccessDeniedExceptionSchema,
  InvalidParameterValuesExceptionSchema,
  ListAvailableManagementCidrRangesResultSchema,
  ListAvailableManagementCidrRangesRequestSchema,
} from '../components'

export const xAmzTargetWorkspacesServiceListAvailableManagementCidrRangesHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.ListAvailableManagementCidrRanges',
  describeRoute({
    operationId: 'ListAvailableManagementCidrRanges',
    description:
      "<p>Retrieves a list of IP address ranges, specified as IPv4 CIDR blocks, that you can use for the network management interface when you enable Bring Your Own License (BYOL). </p> <p>This operation can be run only by Amazon Web Services accounts that are enabled for BYOL. If your account isn't enabled for BYOL, you'll receive an <code>AccessDeniedException</code> error.</p> <p>The management network interface is connected to a secure Amazon WorkSpaces management network. It is used for interactive streaming of the WorkSpace desktop to Amazon WorkSpaces clients, and to allow Amazon WorkSpaces to manage the WorkSpace.</p>",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListAvailableManagementCidrRangesResultSchema) },
        },
      },
      '480': {
        description: 'InvalidParameterValuesException',
        content: {
          'application/json': { schema: resolver(InvalidParameterValuesExceptionSchema) },
        },
      },
      '481': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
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
      'x-amz-target': v.literal('WorkspacesService.ListAvailableManagementCidrRanges'),
    }),
  ),
  validator('json', ListAvailableManagementCidrRangesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
