import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ListDeploymentConfigsInputSchema } from '../components'

export const xAmzTargetCodeDeploy20141006ListDeploymentConfigsHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.ListDeploymentConfigs',
  sValidator('query', z.object({ nextToken: z.string().exactOptional() })),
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
      'x-amz-target': z.literal('CodeDeploy_20141006.ListDeploymentConfigs'),
    }),
  ),
  sValidator('json', ListDeploymentConfigsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
