import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { SamplingStatisticsDocumentSchema } from '../components'

export const samplingTargetsHandler = new Hono().post(
  '/SamplingTargets',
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
      SamplingStatisticsDocuments: v.pipe(
        v.pipe(v.array(SamplingStatisticsDocumentSchema), v.maxLength(25)),
        v.description('Information about rules that the service is using to sample requests.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
