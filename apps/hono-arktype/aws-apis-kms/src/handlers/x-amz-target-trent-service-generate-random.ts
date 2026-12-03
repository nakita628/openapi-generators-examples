import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GenerateRandomRequestSchema } from '../components'

export const xAmzTargetTrentServiceGenerateRandomHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.GenerateRandom',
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
      'x-amz-target': "'TrentService.GenerateRandom'",
    }),
  ),
  sValidator('json', GenerateRandomRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
