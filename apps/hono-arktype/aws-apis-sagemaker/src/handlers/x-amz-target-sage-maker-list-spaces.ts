import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListSpacesRequestSchema } from '../components'

export const xAmzTargetSageMakerListSpacesHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListSpaces',
  sValidator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'SageMaker.ListSpaces'",
    }),
  ),
  sValidator('json', ListSpacesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
