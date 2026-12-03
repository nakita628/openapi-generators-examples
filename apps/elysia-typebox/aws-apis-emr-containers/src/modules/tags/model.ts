import { t, type UnwrapSchema } from 'elysia'
import { StringEmpty256Schema } from '../../components/schemas'

export const TagsModel = {
  ListTagsForResourceParams: t.Object({
    resourceArn: t.String({
      pattern: '^arn:(aws[a-zA-Z0-9-]*):emr-containers:.+:(\\d{12}):/virtualclusters/.+$',
      minLength: 60,
      maxLength: 500,
    }),
  }),
  ListTagsForResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  TagResourceParams: t.Object({
    resourceArn: t.String({
      pattern: '^arn:(aws[a-zA-Z0-9-]*):emr-containers:.+:(\\d{12}):/virtualclusters/.+$',
      minLength: 60,
      maxLength: 500,
    }),
  }),
  TagResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  TagResourceBody: t.Object({
    tags: t.Record(t.String(), StringEmpty256Schema, {
      minProperties: 0,
      maxProperties: 50,
      description: 'The tags assigned to resources.',
    }),
  }),
} as const

export type TagsModel = { [k in keyof typeof TagsModel]: UnwrapSchema<(typeof TagsModel)[k]> }
