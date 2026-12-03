import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParameterExceptionSchema,
  ClientExceptionSchema,
  ServiceExceptionSchema,
  ConnectDirectoryResultSchema,
  ConnectDirectoryRequestSchema,
  DirectoryLimitExceededExceptionSchema,
} from '../components'

export const xAmzTargetDirectoryService20150416ConnectDirectoryHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.ConnectDirectory',
  describeRoute({
    operationId: 'ConnectDirectory',
    description:
      '<p>Creates an AD Connector to connect to a self-managed directory.</p> <p>Before you call <code>ConnectDirectory</code>, ensure that all of the required permissions have been explicitly granted through a policy. For details about what permissions are required to run the <code>ConnectDirectory</code> operation, see <a href="http://docs.aws.amazon.com/directoryservice/latest/admin-guide/UsingWithDS_IAM_ResourcePermissions.html">Directory Service API Permissions: Actions, Resources, and Conditions Reference</a>.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ConnectDirectoryResultSchema) } },
      },
      '480': {
        description: 'DirectoryLimitExceededException',
        content: {
          'application/json': { schema: resolver(DirectoryLimitExceededExceptionSchema) },
        },
      },
      '481': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '482': {
        description: 'ClientException',
        content: { 'application/json': { schema: resolver(ClientExceptionSchema) } },
      },
      '483': {
        description: 'ServiceException',
        content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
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
      'x-amz-target': v.literal('DirectoryService_20150416.ConnectDirectory'),
    }),
  ),
  validator('json', ConnectDirectoryRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
