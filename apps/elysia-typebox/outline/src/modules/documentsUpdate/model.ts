import { t, type UnwrapSchema } from 'elysia'
import { DocumentSchema, PolicySchema, TextEditModeSchema } from '../../components/schemas'

export const DocumentsUpdateModel = {
  documentsUpdateBody: t.Object({
    id: t.String({
      example: 'hDYep1TPAM',
      description:
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
    }),
    title: t.Optional(t.String({ maxLength: 100, description: 'The title of the document.' })),
    text: t.Optional(
      t.String({ maxLength: 1536000, description: 'The body of the document in markdown.' }),
    ),
    icon: t.Optional(
      t.Union([t.String({ description: 'Icon displayed alongside the document title' }), t.Null()]),
    ),
    color: t.Optional(
      t.Union([t.String({ description: 'Color for the document icon (hex format)' }), t.Null()]),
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
    templateId: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'Identifier for the template this document is based on',
        }),
        t.Null(),
      ]),
    ),
    collectionId: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'Identifier for the collection to move the document to',
        }),
        t.Null(),
      ]),
    ),
    insightsEnabled: t.Optional(
      t.Boolean({ description: 'Whether insights should be visible on the document' }),
    ),
    editMode: t.Optional(TextEditModeSchema),
    findText: t.Optional(
      t.String({
        description:
          'The text to find within the document when using `patch` editMode. This text will be replaced with the value of `text`. Required when `editMode` is `patch`.',
      }),
    ),
    publish: t.Optional(
      t.Boolean({
        description:
          'Whether this document should be published and made visible to other workspace members, if a draft',
      }),
    ),
    lastRevision: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          "If set, the update is rejected with a 409 response when the document's current revision number does not match this value. Use this for optimistic concurrency control to avoid overwriting changes made since the client last loaded the document.",
      }),
    ),
    dataAttributes: t.Optional(
      t.Union([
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
          {
            description:
              'Data attributes to be updated. Attributes not included will be removed from the document.',
          },
        ),
        t.Null(),
      ]),
    ),
    deprecatedReason: t.Optional(
      t.Union([
        t.String({
          maxLength: 2000,
          description:
            'The reason the document was archived or deleted. Can only be updated on an archived or deleted document.',
        }),
        t.Null(),
      ]),
    ),
    ownerIds: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        maxItems: 5,
        description:
          'Identifiers of up to 5 users who own the document. Owners are responsible for the document and can manage its access. Replaces the existing set of owners.',
      }),
    ),
  }),
  documentsUpdateResponse200: t.Object({
    data: t.Optional(DocumentSchema),
    policies: t.Optional(t.Array(PolicySchema)),
  }),
  documentsUpdateResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type DocumentsUpdateModel = {
  [k in keyof typeof DocumentsUpdateModel]: UnwrapSchema<(typeof DocumentsUpdateModel)[k]>
}
