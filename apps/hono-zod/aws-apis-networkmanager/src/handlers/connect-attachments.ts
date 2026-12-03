import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TunnelProtocolSchema, TagSchema } from '../components'

export const connectAttachmentsHandler = new Hono()
  .post(
    '/connect-attachments',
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
        CoreNetworkId: z
          .string()
          .regex(/^core-network-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50)
          .meta({
            description: 'The ID of a core network where you want to create the attachment. ',
          }),
        EdgeLocation: z
          .string()
          .regex(/[\s\S]*/)
          .min(1)
          .max(63)
          .meta({ description: 'The Region where the edge is located.' }),
        TransportAttachmentId: z
          .string()
          .regex(/^attachment-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50)
          .meta({ description: 'The ID of the attachment between the two connections.' }),
        Options: z
          .object({
            Protocol: z
              .intersection(
                TunnelProtocolSchema,
                z.any().meta({ description: 'The protocol used for the attachment connection.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes a core network Connect attachment options.' }),
        Tags: z
          .array(TagSchema)
          .meta({ description: 'The list of key-value tags associated with the request.' })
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
    '/connect-attachments/:attachmentId',
    sValidator(
      'param',
      z.object({
        attachmentId: z
          .string()
          .regex(/^attachment-([0-9a-f]{8,17})$/)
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
