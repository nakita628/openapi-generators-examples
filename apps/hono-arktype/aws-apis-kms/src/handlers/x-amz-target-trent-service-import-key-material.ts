import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ImportKeyMaterialRequestSchema } from '../components'

export const xAmzTargetTrentServiceImportKeyMaterialHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.ImportKeyMaterial',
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
      'x-amz-target': "'TrentService.ImportKeyMaterial'",
    }),
  ),
  sValidator('json', ImportKeyMaterialRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
