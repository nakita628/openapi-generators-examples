import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetFaceLivenessSessionResultsRequestSchema } from '../components'

export const xAmzTargetRekognitionServiceGetFaceLivenessSessionResultsHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.GetFaceLivenessSessionResults',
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
      'x-amz-target': "'RekognitionService.GetFaceLivenessSessionResults'",
    }),
  ),
  sValidator('json', GetFaceLivenessSessionResultsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
