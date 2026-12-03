import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const listChannelsHandler = new Hono().post(
  '/ListChannels',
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
        filterByName: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-_]*$/), v.minCodePoints(0), v.maxCodePoints(128)),
          v.description('Filters the channel list to match the specified name.'),
        ),
        filterByRecordingConfigurationArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^$|^arn:aws:ivs:[a-z0-9-]+:[0-9]+:recording-configuration\/[a-zA-Z0-9-]+$/),
            v.minCodePoints(0),
            v.maxCodePoints(128),
          ),
          v.description(
            'Filters the channel list to match the specified recording-configuration ARN.',
          ),
        ),
        maxResults: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          v.description('Maximum number of channels to return. Default: 100.'),
        ),
        nextToken: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9+\/=_-]*$/),
            v.minCodePoints(0),
            v.maxCodePoints(1024),
          ),
          v.description(
            'The first channel to retrieve. This is used for pagination; see the <code>nextToken</code> response field.',
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
