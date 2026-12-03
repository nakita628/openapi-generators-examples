import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParameterValuesExceptionSchema,
  ResourceLimitExceededExceptionSchema,
  CreateWorkspacesResultSchema,
  CreateWorkspacesRequestSchema,
} from '../components'

export const xAmzTargetWorkspacesServiceCreateWorkspacesHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.CreateWorkspaces',
  describeRoute({
    operationId: 'CreateWorkspaces',
    description:
      '<p>Creates one or more WorkSpaces.</p> <p>This operation is asynchronous and returns before the WorkSpaces are created.</p> <note> <p>The <code>MANUAL</code> running mode value is only supported by Amazon WorkSpaces Core. Contact your account team to be allow-listed to use this value. For more information, see <a href="http://aws.amazon.com/workspaces/core/">Amazon WorkSpaces Core</a>.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateWorkspacesResultSchema) } },
      },
      '480': {
        description: 'ResourceLimitExceededException',
        content: { 'application/json': { schema: resolver(ResourceLimitExceededExceptionSchema) } },
      },
      '481': {
        description: 'InvalidParameterValuesException',
        content: {
          'application/json': { schema: resolver(InvalidParameterValuesExceptionSchema) },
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
      'x-amz-target': v.literal('WorkspacesService.CreateWorkspaces'),
    }),
  ),
  validator('json', CreateWorkspacesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
