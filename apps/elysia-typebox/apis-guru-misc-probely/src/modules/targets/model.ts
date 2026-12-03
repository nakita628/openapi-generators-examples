import { t, type UnwrapSchema } from 'elysia'
import {
  ActivitySchema,
  AssetSchema,
  EventSchema,
  FindingSchema,
  KeySchema,
  ScanSchema,
  ScheduledSchema,
  TargetSchema,
  WebhookSchema,
  PaginationCountSchema,
  PaginationLengthSchema,
  PaginationPageSchema,
  PaginationPageTotalSchema,
  RecurrenceSchema,
  ScanDateTimeSchema,
  VerificationTypeSchema,
} from '../../components/schemas'

export const TargetsModel = {
  getTargetsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    length: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
    ordering: t.Optional(t.String({ example: '-changed' })),
    search: t.Optional(t.String()),
  }),
  getTargetsResponse200: t.Object({
    length: t.Optional(PaginationLengthSchema),
    page: t.Optional(PaginationPageSchema),
    page_total: t.Optional(PaginationPageTotalSchema),
    pagination_count: t.Optional(PaginationCountSchema),
    results: t.Optional(t.Array(TargetSchema, { description: 'Target objects' })),
  }),
  getTargetsResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  getTargetsResponse404: t.Object({ detail: t.Optional(t.String({ description: 'Not found.' })) }),
  getTargetsResponse500: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Internal server error.' } },
  ),
  postTargetsResponse400: t.Object({
    '<field name>': t.Optional(t.Array(t.String({ description: 'Error message' }))),
    non_field_errors: t.Optional(t.Array(t.String({ description: 'Error message' }))),
  }),
  postTargetsResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  postTargetsResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  postTargetsResponse500: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Internal server error.' } },
  ),
  postTargetsActivateResponse400: t.Object({
    '<field name>': t.Optional(t.Array(t.String({ description: 'Error message' }))),
    non_field_errors: t.Optional(t.Array(t.String({ description: 'Error message' }))),
  }),
  postTargetsActivateResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  postTargetsActivateResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  getTargetsAllAverage_fix_timeResponse200: t.Object({
    results: t.Optional(
      t.Object({
        high: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 2,
            description: 'Average fix time in seconds for high severity findings',
          }),
        ),
        low: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 3,
            description: 'Average fix time in seconds for low severity findings',
          }),
        ),
        medium: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 5,
            description: 'Average fix time in seconds for medium severity findings',
          }),
        ),
      }),
    ),
  }),
  getTargetsAllNeeds_attention_pieResponse200: t.Object({
    '0': t.Optional(
      t.Object(
        {
          '0': t.Optional(
            t.String({ description: 'needing attention', default: 'needing attention' }),
          ),
          '1': t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Number of targets' }),
          ),
          '2': t.Optional(t.String({ description: 'needs_atention', default: 'needs_atention' })),
        },
        {
          description:
            'These are arrays, they are being displayed as objects with numerical indexes due to limitations of the framework.\n',
        },
      ),
    ),
    '1': t.Optional(
      t.Object(
        {
          '0': t.Optional(t.String({ description: 'no issues found', default: 'no issues found' })),
          '1': t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Number of targets' }),
          ),
          '2': t.Optional(t.String({ description: 'no_issues_found', default: 'no_issues_found' })),
        },
        {
          description:
            'These are arrays, they are being displayed as objects with numerical indexes due to limitations of the framework.\n',
        },
      ),
    ),
  }),
  getTargetsAllNeeds_attention_topResponse200: t.Array(
    t.Object({
      highs: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 3,
          description: 'Number of high severity findings',
        }),
      ),
      id: t.Optional(t.String({ example: 'QJxMvgPebu0e', description: 'Target id' })),
      lows: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 4,
          description: 'Number of low severity findings',
        }),
      ),
      mediums: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 8,
          description: 'Number of medium severity findings',
        }),
      ),
      name: t.Optional(t.String({ example: 'Probely', description: 'Name' })),
      url: t.Optional(
        t.String({ example: 'https://probely.com', description: "Target's site URL" }),
      ),
    }),
  ),
  getTargetsAllRisk_trendResponse200: t.Array(
    t.Object({
      '0': t.Optional(t.Date({ description: 'Date time' })),
      '1': t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Risk score' })),
    }),
  ),
  getTargetsAllScansQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    length: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
    ordering: t.Optional(t.String({ example: '-changed' })),
    search: t.Optional(t.String()),
    started: t.Optional(t.Array(t.Date())),
    status: t.Optional(
      t.UnionEnum(
        [
          'queued',
          'started',
          'under_review',
          'completed',
          'completed_with_errors',
          'failed',
          'canceled',
          'canceling',
        ],
        {
          description:
            'Current scan status:\n  * queued - Scan queued to start\n  * started - Scan currently running\n  * under_review - Scan is complete but we need to verify some findings\n  * completed - Scan complete\n  * completed_with_errors - Scan complete with error(s) in non essential modules\n  * failed - Something went seriously wrong during the scan\n  * canceled - Scan was canceled\n  * canceling - Stopping scan\n',
          default: undefined,
        },
      ),
    ),
  }),
  getTargetsAllScansResponse200: t.Object({
    count: t.Optional(PaginationCountSchema),
    length: t.Optional(PaginationLengthSchema),
    page: t.Optional(PaginationPageSchema),
    page_total: t.Optional(PaginationPageTotalSchema),
    results: t.Optional(t.Array(ScanSchema, { description: 'Scan objects' })),
  }),
  getTargetsAllScansResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  getTargetsAllScheduledscansExpandedQuery: t.Object({
    length: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
  }),
  getTargetsAllScheduledscansExpandedResponse200: t.Object({
    results: t.Optional(t.Array(ScheduledSchema, { description: 'Scheduled scan objects' })),
  }),
  getTargetsAllScheduledscansExpandedResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  getTargetsAllSeverity_trendResponse200: t.Object({
    results: t.Optional(
      t.Object({
        high: t.Optional(
          t.Array(
            t.Object({
              '0': t.Optional(t.Date({ description: 'Date time' })),
              '1': t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Risk score' })),
            }),
          ),
        ),
        low: t.Optional(
          t.Array(
            t.Object({
              '0': t.Optional(t.Date({ description: 'Date time' })),
              '1': t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Risk score' })),
            }),
          ),
        ),
        medium: t.Optional(
          t.Array(
            t.Object({
              '0': t.Optional(t.Date({ description: 'Date time' })),
              '1': t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Risk score' })),
            }),
          ),
        ),
      }),
    ),
    step: t.Optional(t.Number({ format: 'float', example: 86400, description: '' })),
  }),
  getTargetsAllTop_vulnsResponse200: t.Array(
    t.Object({
      '0': t.Optional(t.String({ description: 'Vulnerability name' })),
      '1': t.Optional(t.String({ description: 'Vulnerability count' })),
    }),
  ),
  postTargetsArchiveResponse400: t.Object({
    '<field name>': t.Optional(t.Array(t.String({ description: 'Error message' }))),
    non_field_errors: t.Optional(t.Array(t.String({ description: 'Error message' }))),
  }),
  postTargetsArchiveResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  postTargetsArchiveResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  postTargetsArchivedResponse200: t.Object({
    length: t.Optional(PaginationLengthSchema),
    page: t.Optional(PaginationPageSchema),
    page_total: t.Optional(PaginationPageTotalSchema),
    pagination_count: t.Optional(PaginationCountSchema),
    results: t.Optional(t.Array(TargetSchema, { description: 'Target objects' })),
  }),
  postTargetsArchivedResponse400: t.Object({
    '<field name>': t.Optional(t.Array(t.String({ description: 'Error message' }))),
    non_field_errors: t.Optional(t.Array(t.String({ description: 'Error message' }))),
  }),
  postTargetsArchivedResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  postTargetsArchivedResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  getTargetsByTarget_idParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  getTargetsByTarget_idResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  getTargetsByTarget_idResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  getTargetsByTarget_idResponse500: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Internal server error.' } },
  ),
  putTargetsByTarget_idParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  putTargetsByTarget_idResponse400: t.Object({
    '<field name>': t.Optional(t.Array(t.String({ description: 'Error message' }))),
    non_field_errors: t.Optional(t.Array(t.String({ description: 'Error message' }))),
  }),
  putTargetsByTarget_idResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  putTargetsByTarget_idResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  putTargetsByTarget_idResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  deleteTargetsByTarget_idParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  deleteTargetsByTarget_idResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  deleteTargetsByTarget_idResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  deleteTargetsByTarget_idResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  patchTargetsByTarget_idParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  patchTargetsByTarget_idResponse400: t.Object({
    '<field name>': t.Optional(t.Array(t.String({ description: 'Error message' }))),
    non_field_errors: t.Optional(t.Array(t.String({ description: 'Error message' }))),
  }),
  patchTargetsByTarget_idResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  patchTargetsByTarget_idResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  patchTargetsByTarget_idResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  getTargetsByTarget_idAssetsParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  getTargetsByTarget_idAssetsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    length: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
    ordering: t.Optional(t.String({ example: '-changed' })),
    search: t.Optional(t.String()),
  }),
  getTargetsByTarget_idAssetsResponse200: t.Object({
    count: t.Optional(PaginationCountSchema),
    length: t.Optional(PaginationLengthSchema),
    page: t.Optional(PaginationPageSchema),
    page_total: t.Optional(PaginationPageTotalSchema),
    results: t.Optional(t.Array(AssetSchema, { description: 'Asset objects.' })),
  }),
  getTargetsByTarget_idAssetsResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  getTargetsByTarget_idAssetsResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  postTargetsByTarget_idAssetsParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  postTargetsByTarget_idAssetsResponse400: t.Object({
    '<field name>': t.Optional(t.Array(t.String({ description: 'Error message' }))),
    non_field_errors: t.Optional(t.Array(t.String({ description: 'Error message' }))),
  }),
  postTargetsByTarget_idAssetsResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  postTargetsByTarget_idAssetsResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  postTargetsByTarget_idAssetsResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  getTargetsByTarget_idAssetsByIdParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
    id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  getTargetsByTarget_idAssetsByIdResponse400: t.Object({
    '<field name>': t.Optional(t.Array(t.String({ description: 'Error message' }))),
    non_field_errors: t.Optional(t.Array(t.String({ description: 'Error message' }))),
  }),
  getTargetsByTarget_idAssetsByIdResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  getTargetsByTarget_idAssetsByIdResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  putTargetsByTarget_idAssetsByIdParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
    id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  putTargetsByTarget_idAssetsByIdResponse400: t.Object({
    '<field name>': t.Optional(t.Array(t.String({ description: 'Error message' }))),
    non_field_errors: t.Optional(t.Array(t.String({ description: 'Error message' }))),
  }),
  putTargetsByTarget_idAssetsByIdResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  putTargetsByTarget_idAssetsByIdResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  putTargetsByTarget_idAssetsByIdResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  deleteTargetsByTarget_idAssetsByIdParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
    id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  deleteTargetsByTarget_idAssetsByIdResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  deleteTargetsByTarget_idAssetsByIdResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  deleteTargetsByTarget_idAssetsByIdResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  patchTargetsByTarget_idAssetsByIdParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
    id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  patchTargetsByTarget_idAssetsByIdResponse400: t.Object({
    '<field name>': t.Optional(t.Array(t.String({ description: 'Error message' }))),
    non_field_errors: t.Optional(t.Array(t.String({ description: 'Error message' }))),
  }),
  patchTargetsByTarget_idAssetsByIdResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  patchTargetsByTarget_idAssetsByIdResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  patchTargetsByTarget_idAssetsByIdResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  postTargetsByTarget_idAssetsByIdVerifyParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
    id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  postTargetsByTarget_idAssetsByIdVerifyBody: t.Object({ type: VerificationTypeSchema }),
  postTargetsByTarget_idAssetsByIdVerifyResponse200: t.Object({
    message: t.Optional(t.String({ description: 'Message' })),
  }),
  postTargetsByTarget_idAssetsByIdVerifyResponse400: t.Object({
    error: t.Optional(t.String({ description: 'Error message' })),
  }),
  postTargetsByTarget_idAssetsByIdVerifyResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  postTargetsByTarget_idAssetsByIdVerifyResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  postTargetsByTarget_idAssetsByIdVerifyResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  getTargetsByTarget_idAverage_fix_timeParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  getTargetsByTarget_idAverage_fix_timeResponse200: t.Object({
    results: t.Optional(
      t.Object({
        high: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 2,
            description: 'Average fix time in seconds for high severity findings',
          }),
        ),
        low: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 3,
            description: 'Average fix time in seconds for low severity findings',
          }),
        ),
        medium: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 5,
            description: 'Average fix time in seconds for medium severity findings',
          }),
        ),
      }),
    ),
  }),
  getTargetsByTarget_idEventsParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  getTargetsByTarget_idEventsResponse200: t.Object({
    count: t.Optional(PaginationCountSchema),
    length: t.Optional(PaginationLengthSchema),
    page: t.Optional(PaginationPageSchema),
    page_total: t.Optional(PaginationPageTotalSchema),
    results: t.Optional(t.Array(EventSchema, { description: 'Event objects' })),
  }),
  getTargetsByTarget_idEventsResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  getTargetsByTarget_idEventsResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  getTargetsByTarget_idEventsResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  getTargetsByTarget_idEventsByIdParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
    id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  getTargetsByTarget_idEventsByIdResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  getTargetsByTarget_idEventsByIdResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  getTargetsByTarget_idEventsByIdResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  getTargetsByTarget_idFindingsParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  getTargetsByTarget_idFindingsQuery: t.Object({
    scan: t.Optional(t.Array(t.String())),
    severity: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('10'), t.Literal('20'), t.Literal('30')]),
            t.UnionEnum([10, 20, 30], {
              description:
                'Severity, how serious the issue is considered:\n  * 10 - low\n  * 20 - medium\n  * 30 - high\n',
              default: undefined,
            }),
          ]),
        )
        .Decode((v): 10 | 20 | 30 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    state: t.Optional(
      t.UnionEnum(['notfixed', 'invalid', 'accepted', 'fixed'], {
        description:
          'Finding state:\n  * notfixed - Issue can still be exploited\n  * invalid - Issue determined to be a false positive\n  * accepted - Issue will not be solved and the risk was accepted\n  * fixed - No problem here anymore\n',
        default: undefined,
      }),
    ),
    assignee: t.Optional(t.Array(t.String())),
    label: t.Optional(t.Array(t.String())),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    length: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
    ordering: t.Optional(t.String({ example: '-changed' })),
    search: t.Optional(t.String()),
  }),
  getTargetsByTarget_idFindingsResponse200: t.Object({
    count: t.Optional(PaginationCountSchema),
    length: t.Optional(PaginationLengthSchema),
    page: t.Optional(PaginationPageSchema),
    page_total: t.Optional(PaginationPageTotalSchema),
    results: t.Optional(t.Array(FindingSchema, { description: 'Finding objects.' })),
  }),
  getTargetsByTarget_idFindingsResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  getTargetsByTarget_idFindingsResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  postTargetsByTarget_idFindingsBulkReportParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  postTargetsByTarget_idFindingsBulkReportResponse400: t.Object({
    error: t.Optional(t.String({ description: 'Error message' })),
  }),
  postTargetsByTarget_idFindingsBulkReportResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  postTargetsByTarget_idFindingsBulkReportResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  postTargetsByTarget_idFindingsBulkRetestParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  postTargetsByTarget_idFindingsBulkRetestResponse400: t.Object({
    error: t.Optional(t.String({ description: 'Error message' })),
  }),
  postTargetsByTarget_idFindingsBulkRetestResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  postTargetsByTarget_idFindingsBulkRetestResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  patchTargetsByTarget_idFindingsBulkUpdateParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  patchTargetsByTarget_idFindingsBulkUpdateResponse400: t.Object({
    '<field name>': t.Optional(t.Array(t.String({ description: 'Error message' }))),
    non_field_errors: t.Optional(t.Array(t.String({ description: 'Error message' }))),
  }),
  patchTargetsByTarget_idFindingsBulkUpdateResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  patchTargetsByTarget_idFindingsBulkUpdateResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  getTargetsByTarget_idFindingsReportParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  getTargetsByTarget_idFindingsReportQuery: t.Object({ token: t.String() }),
  getTargetsByTarget_idFindingsReportResponse400: t.Object({
    error: t.Optional(t.String({ description: 'Error message' })),
  }),
  getTargetsByTarget_idFindingsReportResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  getTargetsByTarget_idFindingsReportResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  getTargetsByTarget_idFindingsByIdParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
    id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  getTargetsByTarget_idFindingsByIdResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  getTargetsByTarget_idFindingsByIdResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  putTargetsByTarget_idFindingsByIdParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
    id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  putTargetsByTarget_idFindingsByIdResponse400: t.Object({
    '<field name>': t.Optional(t.Array(t.String({ description: 'Error message' }))),
    non_field_errors: t.Optional(t.Array(t.String({ description: 'Error message' }))),
  }),
  putTargetsByTarget_idFindingsByIdResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  putTargetsByTarget_idFindingsByIdResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  putTargetsByTarget_idFindingsByIdResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  patchTargetsByTarget_idFindingsByIdParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
    id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  patchTargetsByTarget_idFindingsByIdResponse400: t.Object({
    '<field name>': t.Optional(t.Array(t.String({ description: 'Error message' }))),
    non_field_errors: t.Optional(t.Array(t.String({ description: 'Error message' }))),
  }),
  patchTargetsByTarget_idFindingsByIdResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  patchTargetsByTarget_idFindingsByIdResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  patchTargetsByTarget_idFindingsByIdResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  getTargetsByTarget_idFindingsByIdIntegrationsJiraCloudParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
    id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  getTargetsByTarget_idFindingsByIdIntegrationsJiraCloudResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  getTargetsByTarget_idFindingsByIdIntegrationsJiraCloudResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  putTargetsByTarget_idFindingsByIdIntegrationsJiraCloudParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
    id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  putTargetsByTarget_idFindingsByIdIntegrationsJiraCloudResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  putTargetsByTarget_idFindingsByIdIntegrationsJiraCloudResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  putTargetsByTarget_idFindingsByIdIntegrationsJiraCloudResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  patchTargetsByTarget_idFindingsByIdIntegrationsJiraCloudParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
    id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  patchTargetsByTarget_idFindingsByIdIntegrationsJiraCloudResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  patchTargetsByTarget_idFindingsByIdIntegrationsJiraCloudResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  patchTargetsByTarget_idFindingsByIdIntegrationsJiraCloudResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  getTargetsByTarget_idFindingsByIdIntegrationsJiraServerParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
    id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  getTargetsByTarget_idFindingsByIdIntegrationsJiraServerResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  getTargetsByTarget_idFindingsByIdIntegrationsJiraServerResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  putTargetsByTarget_idFindingsByIdIntegrationsJiraServerParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
    id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  putTargetsByTarget_idFindingsByIdIntegrationsJiraServerResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  putTargetsByTarget_idFindingsByIdIntegrationsJiraServerResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  putTargetsByTarget_idFindingsByIdIntegrationsJiraServerResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  patchTargetsByTarget_idFindingsByIdIntegrationsJiraServerParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
    id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  patchTargetsByTarget_idFindingsByIdIntegrationsJiraServerResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  patchTargetsByTarget_idFindingsByIdIntegrationsJiraServerResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  patchTargetsByTarget_idFindingsByIdIntegrationsJiraServerResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  getTargetsByTarget_idFindingsByIdLogParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
    id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  getTargetsByTarget_idFindingsByIdLogResponse200: t.Array(ActivitySchema),
  getTargetsByTarget_idFindingsByIdLogResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  getTargetsByTarget_idFindingsByIdLogResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  postTargetsByTarget_idFindingsByIdRetestParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
    id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  postTargetsByTarget_idFindingsByIdRetestResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  postTargetsByTarget_idFindingsByIdRetestResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  postTargetsByTarget_idFindingsByIdRetestResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  getTargetsByTarget_idIntegrationsParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  getTargetsByTarget_idIntegrationsResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  getTargetsByTarget_idIntegrationsResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  getTargetsByTarget_idIntegrationsJiraCloudParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  getTargetsByTarget_idIntegrationsJiraCloudResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  getTargetsByTarget_idIntegrationsJiraCloudResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  putTargetsByTarget_idIntegrationsJiraCloudParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  putTargetsByTarget_idIntegrationsJiraCloudResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  putTargetsByTarget_idIntegrationsJiraCloudResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  putTargetsByTarget_idIntegrationsJiraCloudResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  patchTargetsByTarget_idIntegrationsJiraCloudParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  patchTargetsByTarget_idIntegrationsJiraCloudResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  patchTargetsByTarget_idIntegrationsJiraCloudResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  patchTargetsByTarget_idIntegrationsJiraCloudResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  getTargetsByTarget_idIntegrationsJiraServerParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  getTargetsByTarget_idIntegrationsJiraServerResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  getTargetsByTarget_idIntegrationsJiraServerResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  putTargetsByTarget_idIntegrationsJiraServerParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  putTargetsByTarget_idIntegrationsJiraServerResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  putTargetsByTarget_idIntegrationsJiraServerResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  putTargetsByTarget_idIntegrationsJiraServerResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  patchTargetsByTarget_idIntegrationsJiraServerParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  patchTargetsByTarget_idIntegrationsJiraServerResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  patchTargetsByTarget_idIntegrationsJiraServerResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  patchTargetsByTarget_idIntegrationsJiraServerResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  getTargetsByTarget_idIntegrationsSlackParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  getTargetsByTarget_idIntegrationsSlackResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  getTargetsByTarget_idIntegrationsSlackResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  putTargetsByTarget_idIntegrationsSlackParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  putTargetsByTarget_idIntegrationsSlackResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  putTargetsByTarget_idIntegrationsSlackResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  putTargetsByTarget_idIntegrationsSlackResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  patchTargetsByTarget_idIntegrationsSlackParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  patchTargetsByTarget_idIntegrationsSlackResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  patchTargetsByTarget_idIntegrationsSlackResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  patchTargetsByTarget_idIntegrationsSlackResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  getTargetsByTarget_idKeysParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  getTargetsByTarget_idKeysQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    length: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
    ordering: t.Optional(t.String({ example: '-changed' })),
    search: t.Optional(t.String()),
  }),
  getTargetsByTarget_idKeysResponse200: t.Object({
    count: t.Optional(PaginationCountSchema),
    length: t.Optional(PaginationLengthSchema),
    page: t.Optional(PaginationPageSchema),
    page_total: t.Optional(PaginationPageTotalSchema),
    results: t.Optional(t.Array(KeySchema, { description: 'API key objects' })),
  }),
  getTargetsByTarget_idKeysResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  getTargetsByTarget_idKeysResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  postTargetsByTarget_idKeysParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  postTargetsByTarget_idKeysResponse400: t.Object({
    '<field name>': t.Optional(t.Array(t.String({ description: 'Error message' }))),
    non_field_errors: t.Optional(t.Array(t.String({ description: 'Error message' }))),
  }),
  postTargetsByTarget_idKeysResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  postTargetsByTarget_idKeysResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  postTargetsByTarget_idKeysResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  getTargetsByTarget_idKeysByIdParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
    id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  getTargetsByTarget_idKeysByIdResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  getTargetsByTarget_idKeysByIdResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  deleteTargetsByTarget_idKeysByIdParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
    id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  deleteTargetsByTarget_idKeysByIdResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  deleteTargetsByTarget_idKeysByIdResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  getTargetsByTarget_idRisk_trendParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  getTargetsByTarget_idRisk_trendResponse200: t.Array(
    t.Object({
      '0': t.Optional(t.Date({ description: 'Date time' })),
      '1': t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Risk score' })),
    }),
  ),
  postTargetsByTarget_idScan_nowParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  postTargetsByTarget_idScan_nowBody: t.Object({
    scan_profile: t.Optional(
      t.UnionEnum(['safe', 'normal', 'full', 'lightning'], {
        description: "Override the target's `scan_profile`.\n",
        default: undefined,
      }),
    ),
  }),
  postTargetsByTarget_idScan_nowResponse400: t.Object({
    error: t.Optional(t.String({ description: 'Error message' })),
  }),
  postTargetsByTarget_idScan_nowResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  postTargetsByTarget_idScan_nowResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  postTargetsByTarget_idScan_nowResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  getTargetsByTarget_idScansParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  getTargetsByTarget_idScansQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    length: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
    ordering: t.Optional(t.String({ example: '-changed' })),
    search: t.Optional(t.String()),
    started: t.Optional(t.Array(t.Date())),
    status: t.Optional(
      t.UnionEnum(
        [
          'queued',
          'started',
          'under_review',
          'completed',
          'completed_with_errors',
          'failed',
          'canceled',
          'canceling',
        ],
        {
          description:
            'Current scan status:\n  * queued - Scan queued to start\n  * started - Scan currently running\n  * under_review - Scan is complete but we need to verify some findings\n  * completed - Scan complete\n  * completed_with_errors - Scan complete with error(s) in non essential modules\n  * failed - Something went seriously wrong during the scan\n  * canceled - Scan was canceled\n  * canceling - Stopping scan\n',
          default: undefined,
        },
      ),
    ),
  }),
  getTargetsByTarget_idScansResponse200: t.Object({
    count: t.Optional(PaginationCountSchema),
    length: t.Optional(PaginationLengthSchema),
    page: t.Optional(PaginationPageSchema),
    page_total: t.Optional(PaginationPageTotalSchema),
    results: t.Optional(t.Array(ScanSchema, { description: 'Scan objects' })),
  }),
  getTargetsByTarget_idScansResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  getTargetsByTarget_idScansResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  getTargetsByTarget_idScansDatesParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  getTargetsByTarget_idScansDatesResponse200: t.Array(t.Date(), {
    example: ['2017-06-12', '2017-06-22'],
    description: 'Dates for which there are scans',
  }),
  getTargetsByTarget_idScansDatesResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  getTargetsByTarget_idScansDatesResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  getTargetsByTarget_idScansRetrieve_pageParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  getTargetsByTarget_idScansRetrieve_pageQuery: t.Object({
    length: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
    date: t.Date(),
  }),
  getTargetsByTarget_idScansRetrieve_pageResponse200: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Page number' })),
  }),
  getTargetsByTarget_idScansRetrieve_pageResponse400: t.Object({
    error: t.Optional(t.String({ description: 'Error message' })),
  }),
  getTargetsByTarget_idScansRetrieve_pageResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  getTargetsByTarget_idScansRetrieve_pageResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  getTargetsByTarget_idScansByIdParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
    id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  getTargetsByTarget_idScansByIdResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  getTargetsByTarget_idScansByIdResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  postTargetsByTarget_idScansByIdCancelParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
    id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  postTargetsByTarget_idScansByIdCancelResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  postTargetsByTarget_idScansByIdCancelResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  postTargetsByTarget_idScansByIdCancelResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  getTargetsByTarget_idScansByIdEndpointsParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
    id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  getTargetsByTarget_idScansByIdEndpointsResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  getTargetsByTarget_idScansByIdEndpointsResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  getTargetsByTarget_idScansByIdReportParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
    id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  getTargetsByTarget_idScansByIdReportResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  getTargetsByTarget_idScansByIdReportResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  getTargetsByTarget_idScansByIdReportDefaultParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
    id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  getTargetsByTarget_idScansByIdReportDefaultResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  getTargetsByTarget_idScansByIdReportDefaultResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  getTargetsByTarget_idScansByIdReportOwaspParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
    id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  getTargetsByTarget_idScansByIdReportOwaspResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  getTargetsByTarget_idScansByIdReportOwaspResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  getTargetsByTarget_idScansByIdReportPciParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
    id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  getTargetsByTarget_idScansByIdReportPciResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  getTargetsByTarget_idScansByIdReportPciResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  getTargetsByTarget_idScheduledscansParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  getTargetsByTarget_idScheduledscansQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    length: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
    ordering: t.Optional(t.String({ example: '-changed' })),
    search: t.Optional(t.String()),
  }),
  getTargetsByTarget_idScheduledscansResponse200: t.Object({
    count: t.Optional(PaginationCountSchema),
    length: t.Optional(PaginationLengthSchema),
    page: t.Optional(PaginationPageSchema),
    page_total: t.Optional(PaginationPageTotalSchema),
    results: t.Optional(t.Array(ScheduledSchema, { description: 'Scheduled scan objects' })),
  }),
  getTargetsByTarget_idScheduledscansResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  getTargetsByTarget_idScheduledscansResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  postTargetsByTarget_idScheduledscansParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  postTargetsByTarget_idScheduledscansBody: t.Object({
    date_time: ScanDateTimeSchema,
    recurrence: t.Optional(RecurrenceSchema),
  }),
  postTargetsByTarget_idScheduledscansResponse400: t.Object({
    '<field name>': t.Optional(t.Array(t.String({ description: 'Error message' }))),
    non_field_errors: t.Optional(t.Array(t.String({ description: 'Error message' }))),
  }),
  postTargetsByTarget_idScheduledscansResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  postTargetsByTarget_idScheduledscansResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  postTargetsByTarget_idScheduledscansResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  getTargetsByTarget_idScheduledscansExpandedParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  getTargetsByTarget_idScheduledscansExpandedQuery: t.Object({
    length: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
  }),
  getTargetsByTarget_idScheduledscansExpandedResponse200: t.Object({
    results: t.Optional(t.Array(ScheduledSchema, { description: 'Scheduled scan objects' })),
  }),
  getTargetsByTarget_idScheduledscansExpandedResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  getTargetsByTarget_idScheduledscansByIdParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
    id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  getTargetsByTarget_idScheduledscansByIdResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  getTargetsByTarget_idScheduledscansByIdResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  putTargetsByTarget_idScheduledscansByIdParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
    id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  putTargetsByTarget_idScheduledscansByIdBody: t.Object({
    date_time: ScanDateTimeSchema,
    recurrence: t.Optional(RecurrenceSchema),
  }),
  putTargetsByTarget_idScheduledscansByIdResponse400: t.Object({
    '<field name>': t.Optional(t.Array(t.String({ description: 'Error message' }))),
    non_field_errors: t.Optional(t.Array(t.String({ description: 'Error message' }))),
  }),
  putTargetsByTarget_idScheduledscansByIdResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  putTargetsByTarget_idScheduledscansByIdResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  putTargetsByTarget_idScheduledscansByIdResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  deleteTargetsByTarget_idScheduledscansByIdParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
    id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  deleteTargetsByTarget_idScheduledscansByIdResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  deleteTargetsByTarget_idScheduledscansByIdResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  patchTargetsByTarget_idScheduledscansByIdParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
    id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  patchTargetsByTarget_idScheduledscansByIdBody: t.Object({
    date_time: ScanDateTimeSchema,
    recurrence: t.Optional(RecurrenceSchema),
  }),
  patchTargetsByTarget_idScheduledscansByIdResponse400: t.Object({
    '<field name>': t.Optional(t.Array(t.String({ description: 'Error message' }))),
    non_field_errors: t.Optional(t.Array(t.String({ description: 'Error message' }))),
  }),
  patchTargetsByTarget_idScheduledscansByIdResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  patchTargetsByTarget_idScheduledscansByIdResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  patchTargetsByTarget_idScheduledscansByIdResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  getTargetsByTarget_idSeverity_trendParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  getTargetsByTarget_idSeverity_trendResponse200: t.Object({
    results: t.Optional(
      t.Object({
        high: t.Optional(
          t.Array(
            t.Object({
              '0': t.Optional(t.Date({ description: 'Date time' })),
              '1': t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Risk score' })),
            }),
          ),
        ),
        low: t.Optional(
          t.Array(
            t.Object({
              '0': t.Optional(t.Date({ description: 'Date time' })),
              '1': t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Risk score' })),
            }),
          ),
        ),
        medium: t.Optional(
          t.Array(
            t.Object({
              '0': t.Optional(t.Date({ description: 'Date time' })),
              '1': t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Risk score' })),
            }),
          ),
        ),
      }),
    ),
    step: t.Optional(t.Number({ format: 'float', example: 86400, description: '' })),
  }),
  getTargetsByTarget_idSiteParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  getTargetsByTarget_idSiteResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  getTargetsByTarget_idSiteResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  putTargetsByTarget_idSiteParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  putTargetsByTarget_idSiteResponse400: t.Object({
    '<field name>': t.Optional(t.Array(t.String({ description: 'Error message' }))),
    non_field_errors: t.Optional(t.Array(t.String({ description: 'Error message' }))),
  }),
  putTargetsByTarget_idSiteResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  putTargetsByTarget_idSiteResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  putTargetsByTarget_idSiteResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  patchTargetsByTarget_idSiteParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  patchTargetsByTarget_idSiteResponse400: t.Object({
    '<field name>': t.Optional(t.Array(t.String({ description: 'Error message' }))),
    non_field_errors: t.Optional(t.Array(t.String({ description: 'Error message' }))),
  }),
  patchTargetsByTarget_idSiteResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  patchTargetsByTarget_idSiteResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  patchTargetsByTarget_idSiteResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  postTargetsByTarget_idSiteVerifyParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  postTargetsByTarget_idSiteVerifyBody: t.Object({ type: VerificationTypeSchema }),
  postTargetsByTarget_idSiteVerifyResponse200: t.Object({
    message: t.Optional(t.String({ description: 'Message' })),
  }),
  postTargetsByTarget_idSiteVerifyResponse400: t.Object({
    error: t.Optional(t.String({ description: 'Error message' })),
  }),
  postTargetsByTarget_idSiteVerifyResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  postTargetsByTarget_idSiteVerifyResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  postTargetsByTarget_idSiteVerifyResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  getTargetsByTarget_idTop_vulnsParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  getTargetsByTarget_idTop_vulnsResponse200: t.Array(
    t.Object({
      '0': t.Optional(t.String({ description: 'Vulnerability name' })),
      '1': t.Optional(t.String({ description: 'Vulnerability count' })),
    }),
  ),
  getTargetsByTarget_idWebhooksParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  getTargetsByTarget_idWebhooksResponse200: t.Object({
    count: t.Optional(PaginationCountSchema),
    length: t.Optional(PaginationLengthSchema),
    page: t.Optional(PaginationPageSchema),
    page_total: t.Optional(PaginationPageTotalSchema),
    results: t.Optional(t.Array(WebhookSchema, { description: 'Webhook objects' })),
  }),
  getTargetsByTarget_idWebhooksResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  getTargetsByTarget_idWebhooksResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  postTargetsByTarget_idWebhooksParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  postTargetsByTarget_idWebhooksResponse400: t.Object({
    '<field name>': t.Optional(t.Array(t.String({ description: 'Error message' }))),
    non_field_errors: t.Optional(t.Array(t.String({ description: 'Error message' }))),
  }),
  postTargetsByTarget_idWebhooksResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  postTargetsByTarget_idWebhooksResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  postTargetsByTarget_idWebhooksResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  getTargetsByTarget_idWebhooksByIdParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
    id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  getTargetsByTarget_idWebhooksByIdResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  getTargetsByTarget_idWebhooksByIdResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  putTargetsByTarget_idWebhooksByIdParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
    id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  putTargetsByTarget_idWebhooksByIdResponse400: t.Object({
    '<field name>': t.Optional(t.Array(t.String({ description: 'Error message' }))),
    non_field_errors: t.Optional(t.Array(t.String({ description: 'Error message' }))),
  }),
  putTargetsByTarget_idWebhooksByIdResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  putTargetsByTarget_idWebhooksByIdResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  putTargetsByTarget_idWebhooksByIdResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  deleteTargetsByTarget_idWebhooksByIdParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
    id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  deleteTargetsByTarget_idWebhooksByIdResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  deleteTargetsByTarget_idWebhooksByIdResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  deleteTargetsByTarget_idWebhooksByIdResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  patchTargetsByTarget_idWebhooksByIdParams: t.Object({
    target_id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
    id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  patchTargetsByTarget_idWebhooksByIdResponse400: t.Object({
    '<field name>': t.Optional(t.Array(t.String({ description: 'Error message' }))),
    non_field_errors: t.Optional(t.Array(t.String({ description: 'Error message' }))),
  }),
  patchTargetsByTarget_idWebhooksByIdResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  patchTargetsByTarget_idWebhooksByIdResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  patchTargetsByTarget_idWebhooksByIdResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
} as const

export type TargetsModel = {
  [k in keyof typeof TargetsModel]: UnwrapSchema<(typeof TargetsModel)[k]>
}
