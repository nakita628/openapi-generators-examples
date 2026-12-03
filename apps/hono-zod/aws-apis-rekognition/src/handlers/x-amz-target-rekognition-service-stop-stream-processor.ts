import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { StopStreamProcessorRequestSchema } from '../components'

export const xAmzTargetRekognitionServiceStopStreamProcessorHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.StopStreamProcessor',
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
      'x-amz-target': z.literal('RekognitionService.StopStreamProcessor'),
    }),
  ),
  sValidator('json', StopStreamProcessorRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
