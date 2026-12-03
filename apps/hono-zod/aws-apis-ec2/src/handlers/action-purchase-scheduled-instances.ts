import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { StringSchema } from '../components'

export const actionPurchaseScheduledInstancesHandler = new Hono()
  .get(
    '/#Action=PurchaseScheduledInstances',
    sValidator(
      'query',
      z.object({
        ClientToken: z.string().exactOptional(),
        DryRun: z.stringbool().exactOptional(),
        PurchaseRequest: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(
              z.intersection(
                z
                  .object({
                    InstanceCount: z.intersection(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      ),
                      z.any().meta({ description: 'The number of instances.' }),
                    ),
                    PurchaseToken: z.intersection(
                      StringSchema,
                      z.any().meta({ description: 'The purchase token.' }),
                    ),
                  })
                  .meta({ description: 'Describes a request to purchase Scheduled Instances.' }),
                z.any(),
              ),
            )
            .min(1),
        ),
        Action: z.literal('PurchaseScheduledInstances'),
        Version: z.literal('2016-11-15'),
      }),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=PurchaseScheduledInstances',
    sValidator(
      'query',
      z.object({
        Action: z.literal('PurchaseScheduledInstances'),
        Version: z.literal('2016-11-15'),
      }),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
