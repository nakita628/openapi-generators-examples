import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { UpdateProvisionedProductPropertiesInputSchema } from '../components'

export const xAmzTargetAws242ServiceCatalogServiceUpdateProvisionedProductPropertiesHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisionedProductProperties',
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
        'x-amz-target': v.literal('AWS242ServiceCatalogService.UpdateProvisionedProductProperties'),
      }),
    ),
    sValidator('json', UpdateProvisionedProductPropertiesInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
