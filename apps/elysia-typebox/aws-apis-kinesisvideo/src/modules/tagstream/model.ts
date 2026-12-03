import { t, type UnwrapSchema } from 'elysia'
import { TagValueSchema } from '../../components/schemas'

export const TagstreamModel = {
  TagStreamHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  TagStreamBody: t.Object({
    StreamARN: t.Optional(
      t.String({
        pattern: 'arn:[a-z\\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+/[a-zA-Z0-9_.-]+/[0-9]+',
        minLength: 1,
        maxLength: 1024,
        description:
          'The Amazon Resource Name (ARN) of the resource that you want to add the tag or tags to.',
      }),
    ),
    StreamName: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9_.-]+',
        minLength: 1,
        maxLength: 256,
        description: 'The name of the stream that you want to add the tag or tags to.',
      }),
    ),
    Tags: t.Record(t.String(), TagValueSchema, {
      minProperties: 1,
      maxProperties: 50,
      description:
        'A list of tags to associate with the specified stream. Each tag is a key-value pair (the value is optional).',
    }),
  }),
} as const

export type TagstreamModel = {
  [k in keyof typeof TagstreamModel]: UnwrapSchema<(typeof TagstreamModel)[k]>
}
