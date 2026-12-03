import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { UpdateStateMachineInputSchema } from '../components'

export const xAmzTargetAwsStepFunctionsUpdateStateMachineHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.UpdateStateMachine',
  sValidator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSStepFunctions.UpdateStateMachine'),
    }),
  ),
  sValidator('json', UpdateStateMachineInputSchema),
  (c) => { throw new Error('Not implemented') },
)
