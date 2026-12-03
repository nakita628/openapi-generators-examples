import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateLocationFsxLustreRequestSchema } from '../components'

export const xAmzTargetFmrsServiceCreateLocationFsxLustreHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.CreateLocationFsxLustre',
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
      'x-amz-target': "'FmrsService.CreateLocationFsxLustre'",
    }),
  ),
  sValidator('json', CreateLocationFsxLustreRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
