import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  UnknownResourceFaultSchema,
  OperationNotPermittedFaultSchema,
  WorkflowTypeInfosSchema,
  ListWorkflowTypesInputSchema,
} from '../components'

export const xAmzTargetSimpleWorkflowServiceListWorkflowTypesHandler = new Hono().post(
  '/#X-Amz-Target=SimpleWorkflowService.ListWorkflowTypes',
  describeRoute({
    operationId: 'ListWorkflowTypes',
    description:
      "<p>Returns information about workflow types in the specified domain. The results may be split into multiple pages that can be retrieved by making the call repeatedly.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this action's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>You cannot use an IAM policy to constrain this action's parameters.</p> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(WorkflowTypeInfosSchema) } },
      },
      '480': {
        description: 'OperationNotPermittedFault',
        content: { 'application/json': { schema: resolver(OperationNotPermittedFaultSchema) } },
      },
      '481': {
        description: 'UnknownResourceFault',
        content: { 'application/json': { schema: resolver(UnknownResourceFaultSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({
      maximumPageSize: z.string().exactOptional(),
      nextPageToken: z.string().exactOptional(),
    }),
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
      'x-amz-target': z.literal('SimpleWorkflowService.ListWorkflowTypes'),
    }),
  ),
  validator('json', ListWorkflowTypesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
