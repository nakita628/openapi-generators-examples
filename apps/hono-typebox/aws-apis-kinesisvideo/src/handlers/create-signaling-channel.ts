import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { MessageTtlSecondsSchema, TagSchema } from '../components'

export const createSignalingChannelHandler = new Hono().post(
  '/createSignalingChannel',
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      ChannelName: Type.String({
        pattern: '[a-zA-Z0-9_.-]+',
        minLength: 1,
        maxLength: 256,
        description:
          'A name for the signaling channel that you are creating. It must be unique for each Amazon Web Services account and Amazon Web Services Region.',
      }),
      ChannelType: Type.Optional(
        Type.Union([Type.Literal('SINGLE_MASTER'), Type.Literal('FULL_MESH')], {
          description:
            'A type of the signaling channel that you are creating. Currently, <code>SINGLE_MASTER</code> is the only supported channel type. ',
        }),
      ),
      SingleMasterConfiguration: Type.Optional(
        Type.Object(
          {
            MessageTtlSeconds: Type.Optional(
              Type.Intersect([
                MessageTtlSecondsSchema,
                Type.Any({
                  description:
                    'The period of time a signaling channel retains undelivered messages before they are discarded.',
                }),
              ]),
            ),
          },
          {
            description:
              'A structure that contains the configuration for the <code>SINGLE_MASTER</code> channel type.',
          },
        ),
      ),
      Tags: Type.Optional(
        Type.Array(TagSchema, {
          minItems: 0,
          maxItems: 50,
          description:
            'A set of tags (key-value pairs) that you want to associate with this channel.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
