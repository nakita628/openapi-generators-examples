import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { LaunchConfigurationTemplateIDSchema } from '../components'

export const describeLaunchConfigurationTemplatesHandler = new Hono().post(
  '/DescribeLaunchConfigurationTemplates',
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
      'launchConfigurationTemplateIDs?': type(type(LaunchConfigurationTemplateIDSchema).array())
        .and(type('0 <= unknown[] <= 200'))
        .describe(
          'Request to filter Launch Configuration Templates list by Launch Configuration Template ID.',
        ),
      'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
        'Maximum results to be returned in DescribeLaunchConfigurationTemplates.',
      ),
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('Next pagination token returned from DescribeLaunchConfigurationTemplates.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
