import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DistributionListSchema } from '../components'

export const trafficDistributionHandler = new Hono()
  .get(
    '/traffic-distribution/:Id',
    sValidator(
      'param',
      v.object({
        Id: v.pipe(
          v.string(),
          v.regex(
            /^(arn:(aws|aws-us-gov):connect:[a-z]{2}-[a-z-]+-[0-9]{1}:[0-9]{1,20}:traffic-distribution-group\/)?[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
          ),
        ),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/traffic-distribution/:Id',
    sValidator(
      'param',
      v.object({
        Id: v.pipe(
          v.string(),
          v.regex(
            /^(arn:(aws|aws-us-gov):connect:[a-z]{2}-[a-z-]+-[0-9]{1}:[0-9]{1,20}:traffic-distribution-group\/)?[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
          ),
        ),
      }),
    ),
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
      v.partial(
        v.object({
          TelephonyConfig: v.pipe(
            v.partial(
              v.object({
                Distributions: v.intersect([
                  DistributionListSchema,
                  v.pipe(v.any(), v.description('Information about traffic distributions.')),
                ]),
              }),
            ),
            v.description('The distribution of traffic between the instance and its replicas.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
