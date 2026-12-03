import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ResourceARNSchema, MediaStorageConfigurationStatusSchema } from '../components'

export const updateMediaStorageConfigurationHandler = new Hono().post(
  '/updateMediaStorageConfiguration',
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
    v.object({
      ChannelARN: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/),
          v.minCodePoints(1),
          v.maxCodePoints(1024),
        ),
        v.description('The Amazon Resource Name (ARN) of the channel.'),
      ),
      MediaStorageConfiguration: v.pipe(
        v.partial(
          v.object({
            StreamARN: v.intersect([
              ResourceARNSchema,
              v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the stream ')),
            ]),
            Status: v.intersect([
              MediaStorageConfigurationStatusSchema,
              v.pipe(v.any(), v.description('The status of the media storage configuration.')),
            ]),
          }),
        ),
        v.description(
          'A structure that encapsulates, or contains, the media storage configuration properties.',
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
