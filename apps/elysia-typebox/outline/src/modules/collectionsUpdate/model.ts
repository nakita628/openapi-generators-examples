import { t, type UnwrapSchema } from 'elysia'
import { CollectionSchema, PermissionSchema, PolicySchema } from '../../components/schemas'

export const CollectionsUpdateModel = {
  collectionsUpdateBody: t.Object({
    id: t.String({ format: 'uuid' }),
    name: t.Optional(t.String({ maxLength: 100, example: 'Human Resources' })),
    description: t.Optional(
      t.String({
        maxLength: 100000,
        example: 'HR documentation is confidential and should be handled with care.',
        description:
          'A brief description of the collection, markdown supported. Only one of `description` or `data` may be provided.',
      }),
    ),
    data: t.Optional(
      t.Object(
        {},
        {
          description:
            'The collection description as a rich-text ProseMirror JSON document. Only one of `description` or `data` may be provided.',
        },
      ),
    ),
    permission: t.Optional(PermissionSchema),
    icon: t.Optional(
      t.String({
        description: 'A string that represents an icon in the outline-icons package or an emoji',
      }),
    ),
    color: t.Optional(
      t.String({ example: '#123123', description: 'A hex color code for the collection icon' }),
    ),
    sharing: t.Optional(
      t.Boolean({ example: false, description: 'Whether public sharing of documents is allowed' }),
    ),
    deprecatedReason: t.Optional(
      t.Union([
        t.String({
          maxLength: 2000,
          description:
            'The reason the collection was archived. Can only be updated on an archived collection.',
        }),
        t.Null(),
      ]),
    ),
    ownerIds: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        maxItems: 5,
        description:
          'Identifiers of up to 5 users who own the collection. Owners are responsible for the collection and can manage its access, and also own every document in the collection. Replaces the existing set of owners.',
      }),
    ),
  }),
  collectionsUpdateResponse200: t.Object({
    data: t.Optional(CollectionSchema),
    policies: t.Optional(t.Array(PolicySchema)),
  }),
  collectionsUpdateResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type CollectionsUpdateModel = {
  [k in keyof typeof CollectionsUpdateModel]: UnwrapSchema<(typeof CollectionsUpdateModel)[k]>
}
