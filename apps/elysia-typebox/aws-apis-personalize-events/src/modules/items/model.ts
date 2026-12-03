import { t, type UnwrapSchema } from 'elysia'
import { ItemSchema } from '../../components/schemas'

export const ItemsModel = {
  PutItemsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutItemsBody: t.Object({
    datasetArn: t.String({
      pattern: 'arn:([a-z\\d-]+):personalize:.*:.*:.+',
      maxLength: 256,
      description:
        'The Amazon Resource Name (ARN) of the Items dataset you are adding the item or items to.',
    }),
    items: t.Array(ItemSchema, { minItems: 1, maxItems: 10, description: 'A list of item data.' }),
  }),
} as const

export type ItemsModel = { [k in keyof typeof ItemsModel]: UnwrapSchema<(typeof ItemsModel)[k]> }
