import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateModelQualityJobDefinitionRequestSchema } from '../components'

export const xAmzTargetSageMakerCreateModelQualityJobDefinitionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateModelQualityJobDefinition',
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
      'x-amz-target': z.literal('SageMaker.CreateModelQualityJobDefinition'),
    }),
  ),
  sValidator('json', CreateModelQualityJobDefinitionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
