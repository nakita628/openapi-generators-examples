import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateReportGroupInputSchema } from '../components'

export const xAmzTargetCodeBuild20161006UpdateReportGroupHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.UpdateReportGroup',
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
      'x-amz-target': "'CodeBuild_20161006.UpdateReportGroup'",
    }),
  ),
  sValidator('json', UpdateReportGroupInputSchema),
  (c) => { throw new Error('Not implemented') },
)
