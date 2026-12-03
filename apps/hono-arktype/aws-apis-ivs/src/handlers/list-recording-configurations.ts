import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const listRecordingConfigurationsHandler = new Hono().post(
  '/ListRecordingConfigurations',
  sValidator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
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
      'maxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
        'Maximum number of recording configurations to return. Default: your service quota or 100, whichever is smaller. ',
      ),
      'nextToken?': type('string')
        .and(/^[a-zA-Z0-9+\/=_-]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'The first recording configuration to retrieve. This is used for pagination; see the <code>nextToken</code> response field.',
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
