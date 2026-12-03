import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SamplingStatisticsDocumentSchema } from '../components'

export const samplingTargetsHandler = new Hono().post(
  '/SamplingTargets',
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    }),
  ),
  sValidator(
    'json',
    type({
      SamplingStatisticsDocuments: type(type(SamplingStatisticsDocumentSchema).array())
        .and(type('unknown[] <= 25'))
        .describe('Information about rules that the service is using to sample requests.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
