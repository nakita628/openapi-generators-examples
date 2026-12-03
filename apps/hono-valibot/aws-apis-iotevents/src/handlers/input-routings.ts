import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { IotEventsInputIdentifierSchema, IotSiteWiseInputIdentifierSchema } from '../components'

export const inputRoutingsHandler = new Hono().post(
  '/input-routings',
  sValidator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  sValidator(
    'json',
    v.object({
      inputIdentifier: v.pipe(
        v.partial(
          v.object({
            iotEventsInputIdentifier: v.intersect([
              IotEventsInputIdentifierSchema,
              v.pipe(
                v.any(),
                v.description(' The identifier of the input routed to AWS IoT Events. '),
              ),
            ]),
            iotSiteWiseInputIdentifier: v.intersect([
              IotSiteWiseInputIdentifierSchema,
              v.pipe(
                v.any(),
                v.description(' The identifer of the input routed from AWS IoT SiteWise. '),
              ),
            ]),
          }),
        ),
        v.description(' The identifer of the input. '),
      ),
      maxResults: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
          v.description(' The maximum number of results to be returned per request. '),
        ),
      ),
      nextToken: v.optional(
        v.pipe(
          v.string(),
          v.description(' The token that you can use to return the next set of results. '),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
