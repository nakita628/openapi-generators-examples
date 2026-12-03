import { t, type UnwrapSchema } from 'elysia'
import { TagValueSchema } from '../../components/schemas'

export const TagsModel = {
  ListTagsForResourceParams: t.Object({
    ResourceArn: t.String({
      pattern:
        '^(arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:([a-z\\d-]+)/)[a-z]{2,8}-[a-f0-9]{17}$',
      maxLength: 1011,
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
    ResourceArn: t.String({
      pattern:
        '^(arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:([a-z\\d-]+)/)[a-z]{2,8}-[a-f0-9]{17}$',
      maxLength: 1011,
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
    Tags: t.Record(t.String(), TagValueSchema, {
      minProperties: 1,
      maxProperties: 50,
      description: 'The tags to add to the resource.',
    }),
  }),
} as const

export type TagsModel = { [k in keyof typeof TagsModel]: UnwrapSchema<(typeof TagsModel)[k]> }
