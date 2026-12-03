import { t, type UnwrapSchema } from 'elysia'
import { ChangeSchema, TagSchema } from '../../components/schemas'

export const StartchangesetModel = {
  StartChangeSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartChangeSetBody: t.Object({
    Catalog: t.String({
      pattern: '^[a-zA-Z]+$',
      minLength: 1,
      maxLength: 64,
      description: 'The catalog related to the request. Fixed value: <code>AWSMarketplace</code> ',
    }),
    ChangeSet: t.Array(ChangeSchema, {
      minItems: 1,
      maxItems: 20,
      description: 'Array of <code>change</code> object.',
    }),
    ChangeSetName: t.Optional(
      t.String({
        pattern: '^[\\w\\s+=.:@-]+$',
        minLength: 1,
        maxLength: 100,
        description:
          'Optional case sensitive string of up to 100 ASCII characters. The change set name can be used to filter the list of change sets. ',
      }),
    ),
    ClientRequestToken: t.Optional(
      t.String({
        pattern: '^[!-~]+$',
        minLength: 1,
        maxLength: 64,
        description: 'A unique token to identify the request to ensure idempotency.',
      }),
    ),
    ChangeSetTags: t.Optional(
      t.Array(TagSchema, {
        minItems: 1,
        maxItems: 200,
        description:
          'A list of objects specifying each key name and value for the <code>ChangeSetTags</code> property.',
      }),
    ),
  }),
} as const

export type StartchangesetModel = {
  [k in keyof typeof StartchangesetModel]: UnwrapSchema<(typeof StartchangesetModel)[k]>
}
