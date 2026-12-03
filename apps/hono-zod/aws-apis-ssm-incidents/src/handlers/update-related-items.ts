import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { RelatedItemSchema, ItemIdentifierSchema } from '../components'

export const updateRelatedItemsHandler = new Hono().post(
  '/updateRelatedItems',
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
      clientToken: z
        .string()
        .min(0)
        .max(128)
        .meta({
          description:
            'A token that ensures that a client calls the operation only once with the specified details.',
        })
        .exactOptional(),
      incidentRecordArn: z
        .string()
        .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
        .min(0)
        .max(1000)
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the incident record that contains the related items that you update.',
        }),
      relatedItemsUpdate: z
        .object({
          itemToAdd: z
            .intersection(
              RelatedItemSchema,
              z.any().meta({ description: "Details about the related item you're adding." }),
            )
            .exactOptional(),
          itemToRemove: z
            .intersection(
              ItemIdentifierSchema,
              z.any().meta({ description: "Details about the related item you're deleting." }),
            )
            .exactOptional(),
        })
        .meta({ description: "Details about the related item you're adding." }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
