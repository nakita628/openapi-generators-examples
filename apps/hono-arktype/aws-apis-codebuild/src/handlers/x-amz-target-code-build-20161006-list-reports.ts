import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListReportsInputSchema } from '../components'

export const xAmzTargetCodeBuild20161006ListReportsHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.ListReports',
  sValidator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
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
      'x-amz-target': "'CodeBuild_20161006.ListReports'",
    }),
  ),
  sValidator('json', ListReportsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
