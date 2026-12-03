import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListServiceTemplatesInputSchema } from '../components'

export const xAmzTargetAwsProton20200720ListServiceTemplatesHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.ListServiceTemplates',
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
      'x-amz-target': "'AwsProton20200720.ListServiceTemplates'",
    }),
  ),
  sValidator('json', ListServiceTemplatesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
