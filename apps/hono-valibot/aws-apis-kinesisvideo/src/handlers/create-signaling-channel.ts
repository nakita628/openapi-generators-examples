import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { MessageTtlSecondsSchema, TagSchema } from '../components'

export const createSignalingChannelHandler = new Hono().post(
  '/createSignalingChannel',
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
      ChannelName: v.pipe(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.-]+/), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description(
          'A name for the signaling channel that you are creating. It must be unique for each Amazon Web Services account and Amazon Web Services Region.',
        ),
      ),
      ChannelType: v.optional(
        v.pipe(
          v.picklist(['SINGLE_MASTER', 'FULL_MESH']),
          v.description(
            'A type of the signaling channel that you are creating. Currently, <code>SINGLE_MASTER</code> is the only supported channel type. ',
          ),
        ),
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
      Tags: v.optional(
        v.pipe(
          v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(50)),
          v.description(
            'A set of tags (key-value pairs) that you want to associate with this channel.',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
