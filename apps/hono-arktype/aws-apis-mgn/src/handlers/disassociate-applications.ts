import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ApplicationIDSchema } from '../components'

export const disassociateApplicationsHandler = new Hono().post(
  '/DisassociateApplications',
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
    }),
  ),
  sValidator(
    'json',
    type({
      applicationIDs: type(type(ApplicationIDSchema).array())
        .and(type('1 <= unknown[] <= 50'))
        .describe('Application IDs list.'),
      waveID: type('string')
        .and(/^wave-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 22 || ctx.mustBe('exactly 22 characters'))
        .describe('Wave ID.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
