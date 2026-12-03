import { t, type UnwrapSchema } from 'elysia'
import { DocumentSchema, PolicySchema, SearchResultSchema } from '../../components/schemas'

export const DocumentsAnswerquestionModel = {
  documentsAnswerQuestionBody: t.Object({
    query: t.Optional(t.String({ example: 'What is our holiday policy?' })),
    userId: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'Any documents that have not been edited by the user identifier will be filtered out',
      }),
    ),
    collectionId: t.Optional(
      t.String({ format: 'uuid', description: 'A collection to search within' }),
    ),
    documentId: t.Optional(
      t.String({ format: 'uuid', description: 'A document to search within' }),
    ),
    statusFilter: t.Optional(
      t.UnionEnum(['draft', 'archived', 'published'], {
        description: 'Any documents that are not in the specified status will be filtered out',
        default: undefined,
      }),
    ),
    dateFilter: t.Optional(
      t.UnionEnum(['day', 'week', 'month', 'year'], {
        description:
          'Any documents that have not been updated within the specified period will be filtered out',
        default: undefined,
      }),
    ),
  }),
  documentsAnswerQuestionResponse200: t.Object({
    documents: t.Optional(t.Array(DocumentSchema)),
    policies: t.Optional(t.Array(PolicySchema)),
    search: t.Optional(SearchResultSchema),
  }),
  documentsAnswerQuestionResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type DocumentsAnswerquestionModel = {
  [k in keyof typeof DocumentsAnswerquestionModel]: UnwrapSchema<
    (typeof DocumentsAnswerquestionModel)[k]
  >
}
