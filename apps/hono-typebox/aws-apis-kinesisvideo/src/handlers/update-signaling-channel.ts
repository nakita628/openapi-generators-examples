import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { MessageTtlSecondsSchema } from '../components'

export const updateSignalingChannelHandler = new Hono().post(
  '/updateSignalingChannel',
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
      ChannelARN: Type.String({
        pattern: 'arn:[a-z\\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+/[a-zA-Z0-9_.-]+/[0-9]+',
        minLength: 1,
        maxLength: 1024,
        description:
          'The Amazon Resource Name (ARN) of the signaling channel that you want to update.',
      }),
      CurrentVersion: Type.String({
        pattern: '[a-zA-Z0-9]+',
        minLength: 1,
        maxLength: 64,
        description: 'The current version of the signaling channel that you want to update.',
      }),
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
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
