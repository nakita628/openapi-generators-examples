import { t, type UnwrapSchema } from 'elysia'
import { DocumentSchema, PolicySchema } from '../../components/schemas'

export const DocumentsCreateModel = {
  documentsCreateBody: t.Object({
    id: t.Optional(
      t.String({ format: 'uuid', description: 'Optional identifier for the document' }),
    ),
    title: t.Optional(t.String({ maxLength: 100, example: 'Welcome to Acme Inc' })),
    text: t.Optional(
      t.String({ maxLength: 1536000, description: 'The body of the document in markdown' }),
    ),
    icon: t.Optional(t.String({ description: 'Icon displayed alongside the document title' })),
    color: t.Optional(
      t.Union([t.String({ description: 'Color for the document icon (hex format)' }), t.Null()]),
    ),
    collectionId: t.Optional(
      t.Union([
        t.String({
          description:
            "Identifier for the collection. Required to publish unless parentDocumentId is provided. Pass the literal string `personal` to create the document in the authenticated user's personal collection.",
        }),
        t.Null(),
      ]),
    ),
    parentDocumentId: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Identifier for the parent document. Required to publish unless collectionId is provided',
        }),
        t.Null(),
      ]),
    ),
    templateId: t.Optional(t.String({ format: 'uuid' })),
    publish: t.Optional(
      t.Boolean({
        description:
          'Whether this document should be immediately published and made visible to other workspace members.',
      }),
    ),
    fullWidth: t.Optional(
      t.Boolean({ description: 'Whether the document should be displayed in full width' }),
    ),
    preferences: t.Optional(
      t.Union([
        t.Object(
          {
            headingPrefix: t.Optional(
              t.UnionEnum(['none', 'numeric', 'alphanumeric', 'outline'], {
                description: "Numbering style applied to the document's headings when rendered.",
                default: undefined,
              }),
            ),
          },
          {
            description:
              'Document-level display preferences. Only the fields supplied are updated; existing values for other preferences are preserved. Pass `null` to clear all preferences.',
          },
        ),
        t.Null(),
      ]),
    ),
    createdAt: t.Optional(t.Date({ description: 'Optionally set the created date in the past' })),
    dataAttributes: t.Optional(
      t.Array(
        t.Object({
          dataAttributeId: t.String({
            format: 'uuid',
            description: 'Unique identifier for the data attribute.',
          }),
          value: t.Union([t.String(), t.Boolean(), t.Number()], {
            example: 'In Progress',
            description:
              'The value of the data attribute. Can be a string, boolean, or number depending on the data attribute type.',
          }),
        }),
        { description: 'Data attributes to be included on the document.' },
      ),
    ),
    ownerIds: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        maxItems: 5,
        description:
          'Identifiers of up to 5 users who own the document. Owners are responsible for the document and can manage its access.',
      }),
    ),
  }),
  documentsCreateResponse200: t.Object({
    data: t.Optional(DocumentSchema),
    policies: t.Optional(t.Array(PolicySchema)),
  }),
  documentsCreateResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type DocumentsCreateModel = {
  [k in keyof typeof DocumentsCreateModel]: UnwrapSchema<(typeof DocumentsCreateModel)[k]>
}
