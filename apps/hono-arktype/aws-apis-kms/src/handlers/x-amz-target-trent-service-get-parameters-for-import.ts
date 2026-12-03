import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetParametersForImportRequestSchema } from '../components'

export const xAmzTargetTrentServiceGetParametersForImportHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.GetParametersForImport',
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
      'x-amz-target': "'TrentService.GetParametersForImport'",
    }),
  ),
  sValidator('json', GetParametersForImportRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
