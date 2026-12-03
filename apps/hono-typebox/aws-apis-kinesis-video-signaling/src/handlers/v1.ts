import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const v1Handler = new Hono()
  .post(
    '/v1/get-ice-server-config',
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
          pattern: 'arn:aws:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+/[a-zA-Z0-9_.-]+/[0-9]+',
          minLength: 1,
          maxLength: 1024,
          description:
            'The ARN of the signaling channel to be used for the peer-to-peer connection between configured peers. ',
        }),
        ClientId: Type.Optional(
          Type.String({
            pattern: '[a-zA-Z0-9_.-]+',
            minLength: 1,
            maxLength: 256,
            description:
              'Unique identifier for the viewer. Must be unique within the signaling channel.',
          }),
        ),
        Service: Type.Optional(
          Type.Literal('TURN', {
            description:
              'Specifies the desired service. Currently, <code>TURN</code> is the only valid value.',
          }),
        ),
        Username: Type.Optional(
          Type.String({
            pattern: '[a-zA-Z0-9_.-]+',
            minLength: 1,
            maxLength: 256,
            description: 'An optional user ID to be associated with the credentials.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/send-alexa-offer-to-master',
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
          pattern: 'arn:aws:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+/[a-zA-Z0-9_.-]+/[0-9]+',
          minLength: 1,
          maxLength: 1024,
          description:
            'The ARN of the signaling channel by which Alexa and the master peer communicate.',
        }),
        SenderClientId: Type.String({
          pattern: '[a-zA-Z0-9_.-]+',
          minLength: 1,
          maxLength: 256,
          description: 'The unique identifier for the sender client.',
        }),
        MessagePayload: Type.String({
          pattern: '[a-zA-Z0-9+/=]+',
          minLength: 1,
          maxLength: 10000,
          description: 'The base64-encoded SDP offer content.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
