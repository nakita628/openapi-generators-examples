import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteApplicationsRequestSchema } from '../components'

export const xAmzTargetAwsPoseidonServiceV20151101DeleteApplicationsHandler = new Hono().post(
  '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DeleteApplications',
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
      'x-amz-target': "'AWSPoseidonService_V2015_11_01.DeleteApplications'",
    }),
  ),
  sValidator('json', DeleteApplicationsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
