import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const attachmentsHandler = new Hono()
  .post(
    '/attachments/:attachmentId/accept',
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
  .delete(
    '/attachments/:attachmentId',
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
  .get(
    '/attachments',
    tbValidator(
      'query',
      Type.Object({
        coreNetworkId: Type.Optional(
          Type.String({ pattern: '^core-network-([0-9a-f]{8,17})$', minLength: 0, maxLength: 50 }),
        ),
        attachmentType: Type.Optional(
          Type.Union([
            Type.Literal('CONNECT'),
            Type.Literal('SITE_TO_SITE_VPN'),
            Type.Literal('VPC'),
            Type.Literal('TRANSIT_GATEWAY_ROUTE_TABLE'),
          ]),
        ),
        edgeLocation: Type.Optional(
          Type.String({ pattern: '[\\s\\S]*', minLength: 1, maxLength: 63 }),
        ),
        state: Type.Optional(
          Type.Union([
            Type.Literal('REJECTED'),
            Type.Literal('PENDING_ATTACHMENT_ACCEPTANCE'),
            Type.Literal('CREATING'),
            Type.Literal('FAILED'),
            Type.Literal('AVAILABLE'),
            Type.Literal('UPDATING'),
            Type.Literal('PENDING_NETWORK_UPDATE'),
            Type.Literal('PENDING_TAG_ACCEPTANCE'),
            Type.Literal('DELETING'),
          ]),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(
          Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 2048 }),
        ),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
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
  .post(
    '/attachments/:attachmentId/reject',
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
