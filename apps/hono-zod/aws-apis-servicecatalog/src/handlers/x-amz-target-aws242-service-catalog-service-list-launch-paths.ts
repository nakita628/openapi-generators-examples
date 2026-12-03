import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ListLaunchPathsInputSchema } from '../components'

export const xAmzTargetAws242ServiceCatalogServiceListLaunchPathsHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.ListLaunchPaths',
  sValidator(
    'query',
    z.object({ PageSize: z.string().exactOptional(), PageToken: z.string().exactOptional() }),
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
      'x-amz-target': z.literal('AWS242ServiceCatalogService.ListLaunchPaths'),
    }),
  ),
  sValidator('json', ListLaunchPathsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
