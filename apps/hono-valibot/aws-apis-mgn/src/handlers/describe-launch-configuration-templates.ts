import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { LaunchConfigurationTemplateIDSchema } from '../components'

export const describeLaunchConfigurationTemplatesHandler = new Hono().post(
  '/DescribeLaunchConfigurationTemplates',
  sValidator('query', v.partial(v.object({ maxResults: v.string(), nextToken: v.string() }))),
  sValidator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  sValidator(
    'json',
    v.partial(
      v.object({
        launchConfigurationTemplateIDs: v.pipe(
          v.pipe(v.array(LaunchConfigurationTemplateIDSchema), v.minLength(0), v.maxLength(200)),
          v.description(
            'Request to filter Launch Configuration Templates list by Launch Configuration Template ID.',
          ),
        ),
        maxResults: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
          v.description('Maximum results to be returned in DescribeLaunchConfigurationTemplates.'),
        ),
        nextToken: v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2048)),
          v.description(
            'Next pagination token returned from DescribeLaunchConfigurationTemplates.',
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
