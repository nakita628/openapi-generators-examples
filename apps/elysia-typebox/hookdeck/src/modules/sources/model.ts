import { t, type UnwrapSchema } from 'elysia'
import {
  OperatorsSchema,
  SourceAllowedHTTPMethodSchema,
  SourceCustomResponseSchema,
  VerificationConfigSchema,
} from '../../components/schemas'

export const SourcesModel = {
  getSourcesQuery: t.Object({
    id: t.Optional(
      t.Union([t.String({ maxLength: 255 }), t.Array(t.String({ maxLength: 255 }))], {
        description: 'Filter by source IDs',
      }),
    ),
    name: t.Optional(
      t.Union(
        [
          t.String({ pattern: '^[A-z0-9-_]+$', maxLength: 155 }),
          OperatorsSchema,
          t.Array(t.String({ pattern: '^[A-z0-9-_]+$', maxLength: 155 })),
        ],
        { description: 'The source name' },
      ),
    ),
    disabled: t.Optional(t.Boolean({ description: 'Include disabled resources in the response' })),
    disabled_at: t.Optional(
      t.Union([t.Union([t.Date(), t.Null()]), OperatorsSchema], {
        description: 'Date the source was disabled',
      }),
    ),
    order_by: t.Optional(
      t.Union(
        [t.Literal('created_at'), t.Array(t.Literal('created_at'), { minItems: 2, maxItems: 2 })],
        { description: 'Sort key(s)' },
      ),
    ),
    dir: t.Optional(
      t.Union(
        [
          t.UnionEnum(['asc', 'desc'], { default: undefined }),
          t.Array(t.UnionEnum(['asc', 'desc'], { default: undefined }), {
            minItems: 2,
            maxItems: 2,
          }),
        ],
        { description: 'Sort direction(s)' },
      ),
    ),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 255, description: 'Result set size' })),
    next: t.Optional(
      t.String({
        maxLength: 255,
        description: 'The ID to provide in the query to get the next set of results',
      }),
    ),
    prev: t.Optional(
      t.String({
        maxLength: 255,
        description: 'The ID to provide in the query to get the previous set of results',
      }),
    ),
  }),
  upsertSourceBody: t.Object(
    {
      name: t.String({
        pattern: '^[A-z0-9-_]+$',
        maxLength: 155,
        description: 'A unique name for the source',
      }),
      description: t.Optional(
        t.Union([
          t.String({ maxLength: 500, description: 'Description for the source' }),
          t.Null(),
        ]),
      ),
      allowed_http_methods: t.Optional(SourceAllowedHTTPMethodSchema),
      custom_response: t.Optional(SourceCustomResponseSchema),
      verification: t.Optional(VerificationConfigSchema),
    },
    { additionalProperties: false },
  ),
  createSourceBody: t.Object(
    {
      name: t.String({
        pattern: '^[A-z0-9-_]+$',
        maxLength: 155,
        description: 'A unique name for the source',
      }),
      description: t.Optional(
        t.Union([
          t.String({ maxLength: 500, description: 'Description for the source' }),
          t.Null(),
        ]),
      ),
      allowed_http_methods: t.Optional(SourceAllowedHTTPMethodSchema),
      custom_response: t.Optional(SourceCustomResponseSchema),
      verification: t.Optional(VerificationConfigSchema),
    },
    { additionalProperties: false },
  ),
  getSourceParams: t.Object({ id: t.String({ description: 'Source ID' }) }),
  getSourceQuery: t.Object({ include: t.Optional(t.Literal('verification.configs')) }),
  updateSourceParams: t.Object({ id: t.String({ description: 'Source ID' }) }),
  updateSourceBody: t.Object(
    {
      name: t.Optional(
        t.String({
          pattern: '^[A-z0-9-_]+$',
          maxLength: 155,
          description: 'A unique name for the source',
        }),
      ),
      description: t.Optional(
        t.Union([
          t.String({ maxLength: 500, description: 'Description for the source' }),
          t.Null(),
        ]),
      ),
      allowed_http_methods: t.Optional(SourceAllowedHTTPMethodSchema),
      custom_response: t.Optional(SourceCustomResponseSchema),
      verification: t.Optional(VerificationConfigSchema),
    },
    { additionalProperties: false },
  ),
  deleteSourceParams: t.Object({ id: t.String() }),
  deleteSourceResponse200: t.Object(
    { id: t.String({ description: 'ID of the source' }) },
    { additionalProperties: false },
  ),
  disableSourceParams: t.Object({ id: t.String({ description: 'Source ID' }) }),
  disableSource_archiveParams: t.Object({ id: t.String({ description: 'Source ID' }) }),
  enableSourceParams: t.Object({ id: t.String({ description: 'Source ID' }) }),
  enableSource_unarchiveParams: t.Object({ id: t.String({ description: 'Source ID' }) }),
} as const

export type SourcesModel = {
  [k in keyof typeof SourcesModel]: UnwrapSchema<(typeof SourcesModel)[k]>
}
