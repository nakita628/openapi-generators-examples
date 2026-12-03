import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DescribeComponentConfigurationRequestSchema } from '../components'

export const xAmzTargetEc2WindowsBarleyServiceDescribeComponentConfigurationHandler =
  new Hono().post(
    '/#X-Amz-Target=EC2WindowsBarleyService.DescribeComponentConfiguration',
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
        'x-amz-target': z.literal('EC2WindowsBarleyService.DescribeComponentConfiguration'),
      }),
    ),
    sValidator('json', DescribeComponentConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
