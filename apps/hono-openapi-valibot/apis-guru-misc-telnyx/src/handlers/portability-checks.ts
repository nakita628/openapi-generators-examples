import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import { PortabilityCheckResponseResponse } from '../components'

export const portabilityChecksHandler = new Hono().post(
  '/portability_checks',
  describeRoute({
    description: 'Runs a portability check, returning the results immediately.',
    operationId: 'postPortabilityCheck',
    responses: {
      '201': PortabilityCheckResponseResponse,
      '401': { description: 'Unauthorized' },
      '422': { description: 'Unprocessable entity. Check message field in response for details.' },
    },
    summary: 'Run a portability check',
    tags: ['Phone Number Porting'],
  }),
  validator(
    'json',
    v.partial(
      v.object({
        phone_numbers: v.pipe(
          v.array(v.string()),
          v.description('The list of +E.164 formatted phone numbers to check for portability'),
          v.metadata({ examples: [['+13035550000', '+13035550001', '+13035550002']] }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
