import { t, type UnwrapSchema } from 'elysia'
import { ItemIdentifierSchema, RelatedItemSchema } from '../../components/schemas'

export const UpdaterelateditemsModel = {
  UpdateRelatedItemsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateRelatedItemsBody: t.Object({
    clientToken: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 128,
        description:
          'A token that ensures that a client calls the operation only once with the specified details.',
      }),
    ),
    incidentRecordArn: t.String({
      pattern: '^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$',
      minLength: 0,
      maxLength: 1000,
      description:
        'The Amazon Resource Name (ARN) of the incident record that contains the related items that you update.',
    }),
    relatedItemsUpdate: t.Object(
      {
        itemToAdd: t.Optional(t.Intersect([RelatedItemSchema, t.Unknown()])),
        itemToRemove: t.Optional(t.Intersect([ItemIdentifierSchema, t.Unknown()])),
      },
      { description: "Details about the related item you're adding." },
    ),
  }),
} as const

export type UpdaterelateditemsModel = {
  [k in keyof typeof UpdaterelateditemsModel]: UnwrapSchema<(typeof UpdaterelateditemsModel)[k]>
}
