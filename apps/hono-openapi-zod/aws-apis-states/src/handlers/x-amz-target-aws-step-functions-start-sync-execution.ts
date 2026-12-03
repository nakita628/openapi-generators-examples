import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidNameSchema,
  InvalidArnSchema,
  StateMachineDeletingSchema,
  StateMachineTypeNotSupportedSchema,
  StateMachineDoesNotExistSchema,
  InvalidExecutionInputSchema,
  StartSyncExecutionOutputSchema,
  StartSyncExecutionInputSchema,
} from '../components'

export const xAmzTargetAwsStepFunctionsStartSyncExecutionHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.StartSyncExecution',
  describeRoute({
    operationId: 'StartSyncExecution',
    description:
      "<p>Starts a Synchronous Express state machine execution. <code>StartSyncExecution</code> is not available for <code>STANDARD</code> workflows.</p> <note> <p> <code>StartSyncExecution</code> will return a <code>200 OK</code> response, even if your execution fails, because the status code in the API response doesn't reflect function errors. Error codes are reserved for errors that prevent your execution from running, such as permissions errors, limit errors, or issues with your state machine code and configuration. </p> </note> <note> <p>This API action isn't logged in CloudTrail.</p> </note>",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(StartSyncExecutionOutputSchema) } },
      },
      '480': {
        description: 'InvalidArn',
        content: { 'application/json': { schema: resolver(InvalidArnSchema) } },
      },
      '481': {
        description: 'InvalidExecutionInput',
        content: { 'application/json': { schema: resolver(InvalidExecutionInputSchema) } },
      },
      '482': {
        description: 'InvalidName',
        content: { 'application/json': { schema: resolver(InvalidNameSchema) } },
      },
      '483': {
        description: 'StateMachineDoesNotExist',
        content: { 'application/json': { schema: resolver(StateMachineDoesNotExistSchema) } },
      },
      '484': {
        description: 'StateMachineDeleting',
        content: { 'application/json': { schema: resolver(StateMachineDeletingSchema) } },
      },
      '485': {
        description: 'StateMachineTypeNotSupported',
        content: { 'application/json': { schema: resolver(StateMachineTypeNotSupportedSchema) } },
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
      'x-amz-target': z.literal('AWSStepFunctions.StartSyncExecution'),
    }),
  ),
  validator('json', StartSyncExecutionInputSchema),
  (c) => { throw new Error('Not implemented') },
)
