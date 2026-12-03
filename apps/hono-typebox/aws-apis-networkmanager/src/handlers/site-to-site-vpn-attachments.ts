import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TagSchema } from '../components'

export const siteToSiteVpnAttachmentsHandler = new Hono()
  .post(
    '/site-to-site-vpn-attachments',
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
          description:
            "The ID of a core network where you're creating a site-to-site VPN attachment.",
        }),
        VpnConnectionArn: Type.String({
          pattern: '^arn:[^:]{1,63}:ec2:[^:]{0,63}:[^:]{0,63}:vpn-connection\\/vpn-[0-9a-f]{8,17}$',
          minLength: 0,
          maxLength: 500,
          description: 'The ARN identifying the VPN attachment.',
        }),
        Tags: Type.Optional(
          Type.Array(TagSchema, { description: 'The tags associated with the request.' }),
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
    '/site-to-site-vpn-attachments/:attachmentId',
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
