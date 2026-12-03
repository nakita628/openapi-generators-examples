import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { RelatedItemSchema, ItemIdentifierSchema } from '../components'

export const updateRelatedItemsHandler = new Hono().post(
  '/updateRelatedItems',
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
      clientToken: Type.Optional(
        Type.String({
          minLength: 0,
          maxLength: 128,
          description:
            'A token that ensures that a client calls the operation only once with the specified details.',
        }),
      ),
      incidentRecordArn: Type.String({
        pattern: '^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$',
        minLength: 0,
        maxLength: 1000,
        description:
          'The Amazon Resource Name (ARN) of the incident record that contains the related items that you update.',
      }),
      relatedItemsUpdate: Type.Object(
        {
          itemToAdd: Type.Optional(
            Type.Intersect([
              RelatedItemSchema,
              Type.Any({ description: "Details about the related item you're adding." }),
            ]),
          ),
          itemToRemove: Type.Optional(
            Type.Intersect([
              ItemIdentifierSchema,
              Type.Any({ description: "Details about the related item you're deleting." }),
            ]),
          ),
        },
        { description: "Details about the related item you're adding." },
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
