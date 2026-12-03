import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateLocationFsxWindowsRequestSchema } from '../components'

export const xAmzTargetFmrsServiceCreateLocationFsxWindowsHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.CreateLocationFsxWindows',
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
      'x-amz-target': "'FmrsService.CreateLocationFsxWindows'",
    }),
  ),
  sValidator('json', CreateLocationFsxWindowsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
