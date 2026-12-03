import { t, type UnwrapSchema } from 'elysia'
import { AttemptErrorCodesSchema, OperatorsSchema } from '../../components/schemas'

export const IssuesModel = {
  getIssuesQuery: t.Object({
    id: t.Optional(
      t.Union(
        [
          t.String({ maxLength: 255, example: 'iss_YXKv5OdJXCiVwkPhGy' }),
          t.Array(t.String({ maxLength: 255, example: 'iss_YXKv5OdJXCiVwkPhGy' })),
        ],
        { description: 'Filter by Issue IDs' },
      ),
    ),
    issue_trigger_id: t.Optional(
      t.Union(
        [
          t.String({
            maxLength: 255,
            example: 'it_BXKv5OdJXCiVwkPhGy',
            description: 'Issue trigger ID',
          }),
          t.Array(
            t.String({
              maxLength: 255,
              example: 'it_BXKv5OdJXCiVwkPhGy',
              description: 'Issue trigger ID',
            }),
          ),
        ],
        { description: 'Filter by Issue trigger IDs' },
      ),
    ),
    type: t.Optional(
      t.Union(
        [
          t.UnionEnum(['delivery', 'transformation', 'backpressure'], {
            example: 'delivery',
            description: 'Issue type',
            default: undefined,
          }),
          t.Array(
            t.UnionEnum(['delivery', 'transformation', 'backpressure'], {
              example: 'delivery',
              description: 'Issue type',
              default: undefined,
            }),
          ),
        ],
        { description: 'Filter by Issue types' },
      ),
    ),
    status: t.Optional(
      t.Union(
        [
          t.UnionEnum(['OPENED', 'IGNORED', 'ACKNOWLEDGED', 'RESOLVED'], {
            example: 'OPENED',
            description: 'Issue status',
            default: undefined,
          }),
          t.Array(
            t.UnionEnum(['OPENED', 'IGNORED', 'ACKNOWLEDGED', 'RESOLVED'], {
              example: 'OPENED',
              description: 'Issue status',
              default: undefined,
            }),
          ),
        ],
        { description: 'Filter by Issue statuses' },
      ),
    ),
    merged_with: t.Optional(
      t.Union(
        [
          t.String({ example: 'iss_AXKv3OdJXCiKlkPhDz', description: 'Issue ID' }),
          t.Array(t.String({ example: 'iss_AXKv3OdJXCiKlkPhDz', description: 'Issue ID' })),
        ],
        { description: 'Filter by Merged Issue IDs' },
      ),
    ),
    aggregation_keys: t.Optional(
      t.ObjectString(
        {
          webhook_id: t.Optional(t.Union([t.String(), t.Array(t.String())])),
          response_status: t.Optional(
            t.Union([t.Number({ format: 'float' }), t.Array(t.Number({ format: 'float' }))]),
          ),
          error_code: t.Optional(
            t.Union([AttemptErrorCodesSchema, t.Array(AttemptErrorCodesSchema)]),
          ),
        },
        { additionalProperties: false, description: 'Filter by aggregation keys' },
      ),
    ),
    created_at: t.Optional(
      t.Union([t.Union([t.Date(), t.Null()]), OperatorsSchema], {
        description: 'Filter by created dates',
      }),
    ),
    first_seen_at: t.Optional(
      t.Union([t.Union([t.Date(), t.Null()]), OperatorsSchema], {
        description: 'Filter by first seen dates',
      }),
    ),
    last_seen_at: t.Optional(
      t.Union([t.Union([t.Date(), t.Null()]), OperatorsSchema], {
        description: 'Filter by last seen dates',
      }),
    ),
    dismissed_at: t.Optional(
      t.Union([t.Union([t.Date(), t.Null()]), OperatorsSchema], {
        description: 'Filter by dismissed dates',
      }),
    ),
    order_by: t.Optional(
      t.Union(
        [
          t.UnionEnum(['created_at', 'first_seen_at', 'last_seen_at', 'opened_at', 'status'], {
            default: undefined,
          }),
          t.Array(
            t.UnionEnum(['created_at', 'first_seen_at', 'last_seen_at', 'opened_at', 'status'], {
              default: undefined,
            }),
            { minItems: 2, maxItems: 2 },
          ),
        ],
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
  getIssueCountQuery: t.Object({
    id: t.Optional(
      t.Union(
        [
          t.String({ maxLength: 255, example: 'iss_YXKv5OdJXCiVwkPhGy' }),
          t.Array(t.String({ maxLength: 255, example: 'iss_YXKv5OdJXCiVwkPhGy' })),
        ],
        { description: 'Filter by Issue IDs' },
      ),
    ),
    issue_trigger_id: t.Optional(
      t.Union(
        [
          t.String({
            maxLength: 255,
            example: 'it_BXKv5OdJXCiVwkPhGy',
            description: 'Issue trigger ID',
          }),
          t.Array(
            t.String({
              maxLength: 255,
              example: 'it_BXKv5OdJXCiVwkPhGy',
              description: 'Issue trigger ID',
            }),
          ),
        ],
        { description: 'Filter by Issue trigger IDs' },
      ),
    ),
    type: t.Optional(
      t.Union(
        [
          t.UnionEnum(['delivery', 'transformation', 'backpressure'], {
            example: 'delivery',
            description: 'Issue type',
            default: undefined,
          }),
          t.Array(
            t.UnionEnum(['delivery', 'transformation', 'backpressure'], {
              example: 'delivery',
              description: 'Issue type',
              default: undefined,
            }),
          ),
        ],
        { description: 'Filter by Issue types' },
      ),
    ),
    status: t.Optional(
      t.Union(
        [
          t.UnionEnum(['OPENED', 'IGNORED', 'ACKNOWLEDGED', 'RESOLVED'], {
            example: 'OPENED',
            description: 'Issue status',
            default: undefined,
          }),
          t.Array(
            t.UnionEnum(['OPENED', 'IGNORED', 'ACKNOWLEDGED', 'RESOLVED'], {
              example: 'OPENED',
              description: 'Issue status',
              default: undefined,
            }),
          ),
        ],
        { description: 'Filter by Issue statuses' },
      ),
    ),
    merged_with: t.Optional(
      t.Union(
        [
          t.String({ example: 'iss_AXKv3OdJXCiKlkPhDz', description: 'Issue ID' }),
          t.Array(t.String({ example: 'iss_AXKv3OdJXCiKlkPhDz', description: 'Issue ID' })),
        ],
        { description: 'Filter by Merged Issue IDs' },
      ),
    ),
    aggregation_keys: t.Optional(
      t.ObjectString(
        {
          webhook_id: t.Optional(t.Union([t.String(), t.Array(t.String())])),
          response_status: t.Optional(
            t.Union([t.Number({ format: 'float' }), t.Array(t.Number({ format: 'float' }))]),
          ),
          error_code: t.Optional(
            t.Union([AttemptErrorCodesSchema, t.Array(AttemptErrorCodesSchema)]),
          ),
        },
        { additionalProperties: false, description: 'Filter by aggregation keys' },
      ),
    ),
    created_at: t.Optional(
      t.Union([t.Union([t.Date(), t.Null()]), OperatorsSchema], {
        description: 'Filter by created dates',
      }),
    ),
    first_seen_at: t.Optional(
      t.Union([t.Union([t.Date(), t.Null()]), OperatorsSchema], {
        description: 'Filter by first seen dates',
      }),
    ),
    last_seen_at: t.Optional(
      t.Union([t.Union([t.Date(), t.Null()]), OperatorsSchema], {
        description: 'Filter by last seen dates',
      }),
    ),
    dismissed_at: t.Optional(
      t.Union([t.Union([t.Date(), t.Null()]), OperatorsSchema], {
        description: 'Filter by dismissed dates',
      }),
    ),
    order_by: t.Optional(
      t.Union(
        [
          t.UnionEnum(['created_at', 'first_seen_at', 'last_seen_at', 'opened_at', 'status'], {
            default: undefined,
          }),
          t.Array(
            t.UnionEnum(['created_at', 'first_seen_at', 'last_seen_at', 'opened_at', 'status'], {
              default: undefined,
            }),
            { minItems: 2, maxItems: 2 },
          ),
        ],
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
  getIssueParams: t.Object({ id: t.String({ description: 'Issue ID' }) }),
  updateIssueParams: t.Object({ id: t.String({ description: 'Issue ID' }) }),
  updateIssueBody: t.Object(
    {
      status: t.UnionEnum(['OPENED', 'IGNORED', 'ACKNOWLEDGED', 'RESOLVED'], {
        description: 'New status',
        default: undefined,
      }),
    },
    { additionalProperties: false },
  ),
  dismissIssueParams: t.Object({ id: t.String({ description: 'Issue ID' }) }),
} as const

export type IssuesModel = { [k in keyof typeof IssuesModel]: UnwrapSchema<(typeof IssuesModel)[k]> }
