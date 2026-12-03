import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { IotEventsInputIdentifierSchema, IotSiteWiseInputIdentifierSchema } from '../components'

export const inputRoutingsHandler = new Hono().post(
  '/input-routings',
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
  sValidator(
    'json',
    z.object({
      inputIdentifier: z
        .object({
          iotEventsInputIdentifier: z
            .intersection(
              IotEventsInputIdentifierSchema,
              z
                .any()
                .meta({ description: ' The identifier of the input routed to AWS IoT Events. ' }),
            )
            .exactOptional(),
          iotSiteWiseInputIdentifier: z
            .intersection(
              IotSiteWiseInputIdentifierSchema,
              z
                .any()
                .meta({
                  description: ' The identifer of the input routed from AWS IoT SiteWise. ',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: ' The identifer of the input. ' }),
      maxResults: z
        .int()
        .min(1)
        .max(250)
        .meta({ description: ' The maximum number of results to be returned per request. ' })
        .exactOptional(),
      nextToken: z
        .string()
        .meta({ description: ' The token that you can use to return the next set of results. ' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
