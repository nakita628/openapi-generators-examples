import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  OperationNotPermittedFaultSchema,
  LimitExceededFaultSchema,
  RegisterDomainInputSchema,
  DomainAlreadyExistsFaultSchema,
  TooManyTagsFaultSchema,
} from '../components'

export const xAmzTargetSimpleWorkflowServiceRegisterDomainHandler = new Hono().post(
  '/#X-Amz-Target=SimpleWorkflowService.RegisterDomain',
  describeRoute({
    operationId: 'RegisterDomain',
    description:
      "<p>Registers a new domain.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this action's access to Amazon SWF resources as follows:</p> <ul> <li> <p>You cannot use an IAM policy to control domain access for this action. The name of the domain being registered is available as the resource of this action.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>You cannot use an IAM policy to constrain this action's parameters.</p> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'DomainAlreadyExistsFault',
        content: { 'application/json': { schema: resolver(DomainAlreadyExistsFaultSchema) } },
      },
      '481': {
        description: 'LimitExceededFault',
        content: { 'application/json': { schema: resolver(LimitExceededFaultSchema) } },
      },
      '482': {
        description: 'OperationNotPermittedFault',
        content: { 'application/json': { schema: resolver(OperationNotPermittedFaultSchema) } },
      },
      '483': {
        description: 'TooManyTagsFault',
        content: { 'application/json': { schema: resolver(TooManyTagsFaultSchema) } },
      },
    },
  }),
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
      'x-amz-target': z.literal('SimpleWorkflowService.RegisterDomain'),
    }),
  ),
  validator('json', RegisterDomainInputSchema),
  (c) => { throw new Error('Not implemented') },
)
