import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { MessageTtlSecondsSchema } from '../components'

export const updateSignalingChannelHandler = new Hono().post(
  '/updateSignalingChannel',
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
        v.description(
          'The Amazon Resource Name (ARN) of the signaling channel that you want to update.',
        ),
      ),
      CurrentVersion: v.pipe(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9]+/), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('The current version of the signaling channel that you want to update.'),
      ),
      SingleMasterConfiguration: v.optional(
        v.pipe(
          v.partial(
            v.object({
              MessageTtlSeconds: v.intersect([
                MessageTtlSecondsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The period of time a signaling channel retains undelivered messages before they are discarded.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'A structure that contains the configuration for the <code>SINGLE_MASTER</code> channel type.',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
