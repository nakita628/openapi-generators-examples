import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ListDatasetLabelsRequestSchema } from '../components'

export const xAmzTargetRekognitionServiceListDatasetLabelsHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.ListDatasetLabels',
  sValidator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  ),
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
      'x-amz-target': z.literal('RekognitionService.ListDatasetLabels'),
    }),
  ),
  sValidator('json', ListDatasetLabelsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
