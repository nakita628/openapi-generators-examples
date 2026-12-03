import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TunnelProtocolSchema, TagSchema } from '../components'

export const connectAttachmentsHandler = new Hono()
  .post(
    '/connect-attachments',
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
        CoreNetworkId: Type.String({
          pattern: '^core-network-([0-9a-f]{8,17})$',
          minLength: 0,
          maxLength: 50,
          description: 'The ID of a core network where you want to create the attachment. ',
        }),
        EdgeLocation: Type.String({
          pattern: '[\\s\\S]*',
          minLength: 1,
          maxLength: 63,
          description: 'The Region where the edge is located.',
        }),
        TransportAttachmentId: Type.String({
          pattern: '^attachment-([0-9a-f]{8,17})$',
          minLength: 0,
          maxLength: 50,
          description: 'The ID of the attachment between the two connections.',
        }),
        Options: Type.Object(
          {
            Protocol: Type.Optional(
              Type.Intersect([
                TunnelProtocolSchema,
                Type.Any({ description: 'The protocol used for the attachment connection.' }),
              ]),
            ),
          },
          { description: 'Describes a core network Connect attachment options.' },
        ),
        Tags: Type.Optional(
          Type.Array(TagSchema, {
            description: 'The list of key-value tags associated with the request.',
          }),
        ),
        ClientToken: Type.Optional(
          Type.String({
            pattern: '[\\s\\S]*',
            minLength: 0,
            maxLength: 256,
            description: 'The client token associated with the request.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connect-attachments/:attachmentId',
    tbValidator(
      'param',
      Type.Object({
        attachmentId: Type.String({
          pattern: '^attachment-([0-9a-f]{8,17})$',
          minLength: 0,
          maxLength: 50,
        }),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
