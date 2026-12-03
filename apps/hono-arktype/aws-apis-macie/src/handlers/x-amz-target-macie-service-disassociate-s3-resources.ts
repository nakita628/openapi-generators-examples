import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DisassociateS3ResourcesRequestSchema } from '../components'

export const xAmzTargetMacieServiceDisassociateS3ResourcesHandler = new Hono().post(
  '/#X-Amz-Target=MacieService.DisassociateS3Resources',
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
      'x-amz-target': "'MacieService.DisassociateS3Resources'",
    }),
  ),
  sValidator('json', DisassociateS3ResourcesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
