import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { TagSchema, LongSchema, ConstrainedStringSchema } from '../components'

export const connectPeersHandler = new Hono()
  .get(
    '/connect-peers',
    tbValidator(
      'query',
      Type.Object({
        coreNetworkId: Type.Optional(
          Type.String({ pattern: '^core-network-([0-9a-f]{8,17})$', minLength: 0, maxLength: 50 }),
        ),
        connectAttachmentId: Type.Optional(
          Type.String({ pattern: '^attachment-([0-9a-f]{8,17})$', minLength: 0, maxLength: 50 }),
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
    '/connect-peers',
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
        ConnectAttachmentId: Type.String({
          pattern: '^attachment-([0-9a-f]{8,17})$',
          minLength: 0,
          maxLength: 50,
          description: 'The ID of the connection attachment.',
        }),
        CoreNetworkAddress: Type.Optional(
          Type.String({
            pattern: '[\\s\\S]*',
            minLength: 1,
            maxLength: 50,
            description: 'A Connect peer core network address.',
          }),
        ),
        PeerAddress: Type.String({
          pattern: '[\\s\\S]*',
          minLength: 1,
          maxLength: 50,
          description: 'The Connect peer address.',
        }),
        BgpOptions: Type.Optional(
          Type.Object(
            {
              PeerAsn: Type.Optional(
                Type.Intersect([LongSchema, Type.Any({ description: 'The Peer ASN of the BGP.' })]),
              ),
            },
            { description: 'Describes the BGP options.' },
          ),
        ),
        InsideCidrBlocks: Type.Array(ConstrainedStringSchema, {
          description: 'The inside IP addresses used for BGP peering.',
        }),
        Tags: Type.Optional(
          Type.Array(TagSchema, { description: 'The tags associated with the peer request.' }),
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
    '/connect-peers/:connectPeerId',
    tbValidator(
      'param',
      Type.Object({
        connectPeerId: Type.String({
          pattern: '^connect-peer-([0-9a-f]{8,17})$',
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
    '/connect-peers/:connectPeerId',
    tbValidator(
      'param',
      Type.Object({
        connectPeerId: Type.String({
          pattern: '^connect-peer-([0-9a-f]{8,17})$',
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
