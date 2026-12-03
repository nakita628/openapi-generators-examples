import { t, type UnwrapSchema } from 'elysia'

export const SearchModel = {
  searchMetricNamesQuery: t.Object({
    'match[]': t.Optional(t.Array(t.String())),
    'search[]': t.Optional(t.Array(t.String())),
    search_expr: t.Optional(t.String()),
    fuzz_threshold: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    fuzz_alg: t.Optional(
      t.UnionEnum(['subsequence', 'jarowinkler'], { example: 'subsequence', default: undefined }),
    ),
    case_sensitive: t.Optional(t.Boolean()),
    sort_by: t.Optional(t.UnionEnum(['alpha', 'score'], { example: 'alpha', default: undefined })),
    sort_dir: t.Optional(t.UnionEnum(['asc', 'dsc'], { example: 'asc', default: undefined })),
    include_score: t.Optional(t.Boolean()),
    cursor: t.Optional(t.String()),
    include_metadata: t.Optional(t.Boolean()),
    start: t.Optional(
      t.Union(
        [
          t.Date({ description: 'RFC3339 timestamp.' }),
          t.Number({ format: 'unixtime', description: 'Unix timestamp in seconds.' }),
        ],
        { description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' },
      ),
    ),
    end: t.Optional(
      t.Union(
        [
          t.Date({ description: 'RFC3339 timestamp.' }),
          t.Number({ format: 'unixtime', description: 'Unix timestamp in seconds.' }),
        ],
        { description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' },
      ),
    ),
    limit: t.Optional(
      t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991, default: 100 }),
    ),
    batch_size: t.Optional(
      t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991, default: 100 }),
    ),
  }),
  searchMetricNamesPostBody: t.Object(
    {
      'match[]': t.Optional(
        t.ArrayQuery(t.String(), {
          example: ['{job="prometheus"}'],
          description: 'Form field: Series selector argument used to scope metric discovery.',
        }),
      ),
      'search[]': t.Optional(
        t.ArrayQuery(t.String(), {
          example: ['http_req'],
          description:
            'Form field: One or more search terms matched against metric names (OR logic).',
        }),
      ),
      search_expr: t.Optional(
        t.String({
          example: 'http AND NOT bucket',
          description:
            'Form field: Boolean search expression matched against metric names. Supports AND, OR, NOT, parentheses and double-quoted terms. Mutually exclusive with search[].',
        }),
      ),
      fuzz_threshold: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 80,
          description:
            'Form field: Fuzzy threshold in the range 0-100. Default is 0, the lowest fuzzy threshold.',
        }),
      ),
      fuzz_alg: t.Optional(
        t.UnionEnum(['subsequence', 'jarowinkler'], {
          example: 'subsequence',
          description:
            'Form field: Fuzzy algorithm. Supported values are subsequence (default) and jarowinkler.',
          default: undefined,
        }),
      ),
      case_sensitive: t.Optional(
        t.BooleanString({ description: 'Form field: Whether matching is case-sensitive.' }),
      ),
      sort_by: t.Optional(
        t.UnionEnum(['alpha', 'score'], {
          example: 'alpha',
          description:
            'Form field: Sort mode. Supported values are alpha and score. If unset, results are returned in natural order.',
          default: undefined,
        }),
      ),
      sort_dir: t.Optional(
        t.UnionEnum(['asc', 'dsc'], {
          example: 'asc',
          description:
            'Form field: Sort direction. Only valid with sort_by=alpha. Supported values are asc and dsc.',
          default: undefined,
        }),
      ),
      include_score: t.Optional(
        t.BooleanString({
          description: 'Form field: Include the relevance score in each result record.',
        }),
      ),
      start: t.Optional(
        t.String({
          example: '2026-01-02T12:37:00.000Z',
          description: 'Form field: The start time of the query.',
        }),
      ),
      end: t.Optional(
        t.String({
          example: '2026-01-02T13:37:00.000Z',
          description: 'Form field: The end time of the query.',
        }),
      ),
      limit: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 20,
          description: 'Form field: The maximum number of results to return.',
          default: 100,
        }),
      ),
      batch_size: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 20,
          description:
            'Form field: Preferred number of results per NDJSON batch. Clamped to 1000 and the effective result limit.',
          default: 100,
        }),
      ),
      cursor: t.Optional(
        t.String({
          description:
            'Form field: The next_cursor from the trailer of the previous page. It must be the only field, and it is only valid for the search that returned it.',
        }),
      ),
      include_metadata: t.Optional(
        t.BooleanString({ description: 'Form field: Include metric metadata in each result.' }),
      ),
    },
    { additionalProperties: false, description: 'POST request body for metric name search.' },
  ),
  searchLabelNamesQuery: t.Object({
    'match[]': t.Optional(t.Array(t.String())),
    'search[]': t.Optional(t.Array(t.String())),
    search_expr: t.Optional(t.String()),
    fuzz_threshold: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    fuzz_alg: t.Optional(
      t.UnionEnum(['subsequence', 'jarowinkler'], { example: 'subsequence', default: undefined }),
    ),
    case_sensitive: t.Optional(t.Boolean()),
    sort_by: t.Optional(t.UnionEnum(['alpha', 'score'], { example: 'alpha', default: undefined })),
    sort_dir: t.Optional(t.UnionEnum(['asc', 'dsc'], { example: 'asc', default: undefined })),
    include_score: t.Optional(t.Boolean()),
    cursor: t.Optional(t.String()),
    start: t.Optional(
      t.Union(
        [
          t.Date({ description: 'RFC3339 timestamp.' }),
          t.Number({ format: 'unixtime', description: 'Unix timestamp in seconds.' }),
        ],
        { description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' },
      ),
    ),
    end: t.Optional(
      t.Union(
        [
          t.Date({ description: 'RFC3339 timestamp.' }),
          t.Number({ format: 'unixtime', description: 'Unix timestamp in seconds.' }),
        ],
        { description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' },
      ),
    ),
    limit: t.Optional(
      t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991, default: 100 }),
    ),
    batch_size: t.Optional(
      t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991, default: 100 }),
    ),
  }),
  searchLabelNamesPostBody: t.Object(
    {
      'match[]': t.Optional(
        t.ArrayQuery(t.String(), {
          example: ['{__name__="up"}'],
          description: 'Form field: Series selector argument used to scope label discovery.',
        }),
      ),
      'search[]': t.Optional(
        t.ArrayQuery(t.String(), {
          example: ['inst'],
          description:
            'Form field: One or more search terms matched against label names (OR logic).',
        }),
      ),
      search_expr: t.Optional(
        t.String({
          example: 'inst OR job',
          description:
            'Form field: Boolean search expression matched against label names. Supports AND, OR, NOT, parentheses and double-quoted terms. Mutually exclusive with search[].',
        }),
      ),
      fuzz_threshold: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 80,
          description:
            'Form field: Fuzzy threshold in the range 0-100. Default is 0, the lowest fuzzy threshold.',
        }),
      ),
      fuzz_alg: t.Optional(
        t.UnionEnum(['subsequence', 'jarowinkler'], {
          example: 'subsequence',
          description:
            'Form field: Fuzzy algorithm. Supported values are subsequence (default) and jarowinkler.',
          default: undefined,
        }),
      ),
      case_sensitive: t.Optional(
        t.BooleanString({ description: 'Form field: Whether matching is case-sensitive.' }),
      ),
      sort_by: t.Optional(
        t.UnionEnum(['alpha', 'score'], {
          example: 'alpha',
          description:
            'Form field: Sort mode. Supported values are alpha and score. If unset, results are returned in natural order.',
          default: undefined,
        }),
      ),
      sort_dir: t.Optional(
        t.UnionEnum(['asc', 'dsc'], {
          example: 'asc',
          description:
            'Form field: Sort direction. Only valid with sort_by=alpha. Supported values are asc and dsc.',
          default: undefined,
        }),
      ),
      include_score: t.Optional(
        t.BooleanString({
          description: 'Form field: Include the relevance score in each result record.',
        }),
      ),
      start: t.Optional(
        t.String({
          example: '2026-01-02T12:37:00.000Z',
          description: 'Form field: The start time of the query.',
        }),
      ),
      end: t.Optional(
        t.String({
          example: '2026-01-02T13:37:00.000Z',
          description: 'Form field: The end time of the query.',
        }),
      ),
      limit: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 20,
          description: 'Form field: The maximum number of results to return.',
          default: 100,
        }),
      ),
      batch_size: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 20,
          description:
            'Form field: Preferred number of results per NDJSON batch. Clamped to 1000 and the effective result limit.',
          default: 100,
        }),
      ),
      cursor: t.Optional(
        t.String({
          description:
            'Form field: The next_cursor from the trailer of the previous page. It must be the only field, and it is only valid for the search that returned it.',
        }),
      ),
    },
    { additionalProperties: false, description: 'POST request body for label name search.' },
  ),
  searchLabelValuesQuery: t.Object({
    label: t.Optional(t.String()),
    'match[]': t.Optional(t.Array(t.String())),
    'search[]': t.Optional(t.Array(t.String())),
    search_expr: t.Optional(t.String()),
    fuzz_threshold: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    fuzz_alg: t.Optional(
      t.UnionEnum(['subsequence', 'jarowinkler'], { example: 'subsequence', default: undefined }),
    ),
    case_sensitive: t.Optional(t.Boolean()),
    sort_by: t.Optional(t.UnionEnum(['alpha', 'score'], { example: 'alpha', default: undefined })),
    sort_dir: t.Optional(t.UnionEnum(['asc', 'dsc'], { example: 'asc', default: undefined })),
    include_score: t.Optional(t.Boolean()),
    cursor: t.Optional(t.String()),
    start: t.Optional(
      t.Union(
        [
          t.Date({ description: 'RFC3339 timestamp.' }),
          t.Number({ format: 'unixtime', description: 'Unix timestamp in seconds.' }),
        ],
        { description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' },
      ),
    ),
    end: t.Optional(
      t.Union(
        [
          t.Date({ description: 'RFC3339 timestamp.' }),
          t.Number({ format: 'unixtime', description: 'Unix timestamp in seconds.' }),
        ],
        { description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' },
      ),
    ),
    limit: t.Optional(
      t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991, default: 100 }),
    ),
    batch_size: t.Optional(
      t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991, default: 100 }),
    ),
  }),
  searchLabelValuesPostBody: t.Object(
    {
      label: t.Optional(
        t.String({
          example: 'instance',
          description:
            'Form field: Label name whose values should be searched. Required unless cursor is set.',
        }),
      ),
      'match[]': t.Optional(
        t.ArrayQuery(t.String(), {
          example: ['up'],
          description: 'Form field: Series selector argument used to scope label value discovery.',
        }),
      ),
      'search[]': t.Optional(
        t.ArrayQuery(t.String(), {
          example: ['909'],
          description:
            'Form field: One or more search terms matched against label values (OR logic).',
        }),
      ),
      search_expr: t.Optional(
        t.String({
          example: '909 AND NOT 9091',
          description:
            'Form field: Boolean search expression matched against label values. Supports AND, OR, NOT, parentheses and double-quoted terms. Mutually exclusive with search[].',
        }),
      ),
      fuzz_threshold: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 80,
          description:
            'Form field: Fuzzy threshold in the range 0-100. Default is 0, the lowest fuzzy threshold.',
        }),
      ),
      fuzz_alg: t.Optional(
        t.UnionEnum(['subsequence', 'jarowinkler'], {
          example: 'subsequence',
          description:
            'Form field: Fuzzy algorithm. Supported values are subsequence (default) and jarowinkler.',
          default: undefined,
        }),
      ),
      case_sensitive: t.Optional(
        t.BooleanString({ description: 'Form field: Whether matching is case-sensitive.' }),
      ),
      sort_by: t.Optional(
        t.UnionEnum(['alpha', 'score'], {
          example: 'alpha',
          description:
            'Form field: Sort mode. Supported values are alpha and score. If unset, results are returned in natural order.',
          default: undefined,
        }),
      ),
      sort_dir: t.Optional(
        t.UnionEnum(['asc', 'dsc'], {
          example: 'asc',
          description:
            'Form field: Sort direction. Only valid with sort_by=alpha. Supported values are asc and dsc.',
          default: undefined,
        }),
      ),
      include_score: t.Optional(
        t.BooleanString({
          description: 'Form field: Include the relevance score in each result record.',
        }),
      ),
      start: t.Optional(
        t.String({
          example: '2026-01-02T12:37:00.000Z',
          description: 'Form field: The start time of the query.',
        }),
      ),
      end: t.Optional(
        t.String({
          example: '2026-01-02T13:37:00.000Z',
          description: 'Form field: The end time of the query.',
        }),
      ),
      limit: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 20,
          description: 'Form field: The maximum number of results to return.',
          default: 100,
        }),
      ),
      batch_size: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 20,
          description:
            'Form field: Preferred number of results per NDJSON batch. Clamped to 1000 and the effective result limit.',
          default: 100,
        }),
      ),
      cursor: t.Optional(
        t.String({
          description:
            'Form field: The next_cursor from the trailer of the previous page. It must be the only field, and it is only valid for the search that returned it.',
        }),
      ),
    },
    { additionalProperties: false, description: 'POST request body for label value search.' },
  ),
} as const

export type SearchModel = { [k in keyof typeof SearchModel]: UnwrapSchema<(typeof SearchModel)[k]> }
