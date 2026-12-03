import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { GetProvisionedProductOutputsInputSchema } from '../components'

export const xAmzTargetAws242ServiceCatalogServiceGetProvisionedProductOutputsHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.GetProvisionedProductOutputs',
    sValidator('query', v.partial(v.object({ PageSize: v.string(), PageToken: v.string() }))),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-target': v.literal('AWS242ServiceCatalogService.GetProvisionedProductOutputs'),
      }),
    ),
    sValidator('json', GetProvisionedProductOutputsInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
