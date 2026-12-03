import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ResourceARNSchema, MediaStorageConfigurationStatusSchema } from '../components'

export const updateMediaStorageConfigurationHandler = new Hono().post(
  '/updateMediaStorageConfiguration',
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
      ChannelARN: type('string')
        .and(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The Amazon Resource Name (ARN) of the channel.'),
      MediaStorageConfiguration: type({
        'StreamARN?': type(ResourceARNSchema).and(
          type('unknown').describe('The Amazon Resource Name (ARN) of the stream '),
        ),
        'Status?': type(MediaStorageConfigurationStatusSchema).and(
          type('unknown').describe('The status of the media storage configuration.'),
        ),
      }).describe(
        'A structure that encapsulates, or contains, the media storage configuration properties.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
