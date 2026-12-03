import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServerErrorSchema,
  DoesNotExistExceptionSchema,
  GetMaintenanceWindowTaskResultSchema,
  GetMaintenanceWindowTaskRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmGetMaintenanceWindowTaskHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetMaintenanceWindowTask',
  describeRoute({
    operationId: 'GetMaintenanceWindowTask',
    description:
      "<p>Retrieves the details of a maintenance window task.</p> <note> <p>For maintenance window tasks without a specified target, you can't supply values for <code>--max-errors</code> and <code>--max-concurrency</code>. Instead, the system inserts a placeholder value of <code>1</code>, which may be reported in the response to this command. These values don't affect the running of your task and can be ignored.</p> </note> <p>To retrieve a list of tasks in a maintenance window, instead use the <a>DescribeMaintenanceWindowTasks</a> command.</p>",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetMaintenanceWindowTaskResultSchema) } },
      },
      '480': {
        description: 'DoesNotExistException',
        content: { 'application/json': { schema: resolver(DoesNotExistExceptionSchema) } },
      },
      '481': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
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
      'x-amz-target': z.literal('AmazonSSM.GetMaintenanceWindowTask'),
    }),
  ),
  validator('json', GetMaintenanceWindowTaskRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
