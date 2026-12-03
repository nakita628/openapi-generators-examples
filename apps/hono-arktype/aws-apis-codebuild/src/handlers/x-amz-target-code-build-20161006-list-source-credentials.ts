import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListSourceCredentialsInputSchema } from '../components'

export const xAmzTargetCodeBuild20161006ListSourceCredentialsHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.ListSourceCredentials',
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
      'x-amz-target': "'CodeBuild_20161006.ListSourceCredentials'",
    }),
  ),
  sValidator('json', ListSourceCredentialsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
