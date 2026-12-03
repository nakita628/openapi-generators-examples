import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TagSchema, LongSchema, ConstrainedStringSchema } from '../components'

export const connectPeersHandler = new Hono()
  .get(
    '/connect-peers',
    sValidator(
      'query',
      z.object({
        coreNetworkId: z
          .string()
          .regex(/^core-network-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50)
          .exactOptional(),
        connectAttachmentId: z
          .string()
          .regex(/^attachment-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
        nextToken: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(2048)
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/connect-peers',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        ConnectAttachmentId: z
          .string()
          .regex(/^attachment-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50)
          .meta({ description: 'The ID of the connection attachment.' }),
        CoreNetworkAddress: z
          .string()
          .regex(/[\s\S]*/)
          .min(1)
          .max(50)
          .meta({ description: 'A Connect peer core network address.' })
          .exactOptional(),
        PeerAddress: z
          .string()
          .regex(/[\s\S]*/)
          .min(1)
          .max(50)
          .meta({ description: 'The Connect peer address.' }),
        BgpOptions: z
          .object({
            PeerAsn: z
              .intersection(LongSchema, z.any().meta({ description: 'The Peer ASN of the BGP.' }))
              .exactOptional(),
          })
          .meta({ description: 'Describes the BGP options.' })
          .exactOptional(),
        InsideCidrBlocks: z
          .array(ConstrainedStringSchema)
          .meta({ description: 'The inside IP addresses used for BGP peering.' }),
        Tags: z
          .array(TagSchema)
          .meta({ description: 'The tags associated with the peer request.' })
          .exactOptional(),
        ClientToken: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .meta({ description: 'The client token associated with the request.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connect-peers/:connectPeerId',
    sValidator(
      'param',
      z.object({
        connectPeerId: z
          .string()
          .regex(/^connect-peer-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/connect-peers/:connectPeerId',
    sValidator(
      'param',
      z.object({
        connectPeerId: z
          .string()
          .regex(/^connect-peer-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
