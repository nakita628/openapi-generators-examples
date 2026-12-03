import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  RequestIdSchema,
  MetaSchema,
  ErrorResponseSchema,
  PaginatedMetaSchema,
  ReportStatusQueryEnumSchema,
  ReportSchema,
  ReportCreateSchema,
  GetReportCsvResponseSchema,
} from '../components'

export const reportsHandler = new Hono()
  .get(
    '/reports',
    describeRoute({
      operationId: 'list-reports',
      summary: 'List reports',
      description:
        'Returns a paginated list of reports. Use the query parameters to page through results.\n\nBy default, Paddle returns reports that are `pending` or `ready`. Use the `status` query parameter to return reports that are `failed`, `expired`, or `deleted`.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                v.object({ data: v.array(ReportSchema), meta: PaginatedMetaSchema }),
              ),
              examples: {
                'List reports (200)': {
                  summary: 'List reports (200)',
                  value: {
                    data: [
                      {
                        id: 'rep_01hvgdpayq6kjzyk4hz5m02cpn',
                        type: 'adjustments',
                        rows: 8,
                        status: 'ready',
                        filters: [
                          { name: 'updated_at', value: '2024-04-15', operator: 'lt' },
                          { name: 'updated_at', value: '2024-01-01', operator: 'gte' },
                          {
                            name: 'status',
                            value: ['pending_approval', 'approved'],
                            operator: null,
                          },
                          { name: 'action', value: ['refund', 'chargeback'], operator: null },
                        ],
                        expires_at: '2024-04-29T08:24:13.042686Z',
                        created_at: '2024-04-15T08:24:03.799Z',
                        updated_at: '2024-04-15T08:24:13.042692Z',
                      },
                      {
                        id: 'rep_01hvgdn6hg6wkh5nnr0e4nn1c0',
                        type: 'transaction_line_items',
                        rows: 771,
                        status: 'ready',
                        filters: [
                          { name: 'updated_at', value: '2024-04-15', operator: 'lt' },
                          { name: 'updated_at', value: '2024-04-09', operator: 'gte' },
                        ],
                        expires_at: '2024-04-29T08:23:40.529936Z',
                        created_at: '2024-04-15T08:23:26.512Z',
                        updated_at: '2024-04-15T08:23:40.529941Z',
                      },
                      {
                        id: 'rep_01hvgdhtthn1q35n79dgeqm3pv',
                        type: 'transactions',
                        rows: 27,
                        status: 'ready',
                        filters: [
                          { name: 'collection_mode', value: ['manual'], operator: null },
                          { name: 'updated_at', value: '2024-04-15', operator: 'lt' },
                          { name: 'updated_at', value: '2024-01-01', operator: 'gte' },
                        ],
                        expires_at: '2024-04-29T08:21:44.970769Z',
                        created_at: '2024-04-15T08:21:36.209Z',
                        updated_at: '2024-04-15T08:21:44.970774Z',
                      },
                      {
                        id: 'rep_01hqbc372ban0at6z6ysh7hcht',
                        type: 'discounts',
                        rows: 3,
                        status: 'expired',
                        filters: [
                          { name: 'updated_at', value: '2024-01-23T16:17:09Z', operator: 'gte' },
                        ],
                        expires_at: '2024-03-08T16:17:13.592102Z',
                        created_at: '2024-02-23T16:17:09.195Z',
                        updated_at: '2024-02-23T16:17:13.592106Z',
                      },
                      {
                        id: 'rep_01hqbc2ra43dhda5dfysc9z3m8',
                        type: 'products_prices',
                        rows: 3,
                        status: 'expired',
                        filters: [
                          {
                            name: 'product_updated_at',
                            value: ['2024-01-23T16:16:54Z'],
                            operator: 'gte',
                          },
                          {
                            name: 'price_updated_at',
                            value: ['2024-01-23T16:16:54Z'],
                            operator: 'gte',
                          },
                        ],
                        expires_at: '2024-03-08T16:16:57.93002Z',
                        created_at: '2024-02-23T16:16:54.084Z',
                        updated_at: '2024-02-23T16:16:57.930024Z',
                      },
                    ],
                    meta: {
                      request_id: 'b1a05cb6-c072-4a5f-914b-1a275392196c',
                      pagination: {
                        per_page: 50,
                        next: 'https://api.paddle.com/reports?after=rep_01hqbc2ra43dhda5dfysc9z3m8',
                        has_more: false,
                        estimated_total: 5,
                      },
                    },
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      tags: ['Reports'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/reports/list-reports',
        description: 'List reports',
      },
    }),
    validator(
      'query',
      v.object({
        after: v.optional(v.string()),
        per_page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(200),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        order_by: v.optional(v.string(), 'id[DESC]'),
        status: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ReportStatusQueryEnumSchema),
          ),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ 'skip-count': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reports',
    describeRoute({
      operationId: 'create-report',
      summary: 'Create a report',
      description:
        "Creates a new report.\n\nReports are created as `pending` initially while Paddle generates your report. They move to `ready` when they're ready to download.\n\nYou can download a report when it's ready using the [get a CSV file for a report operation](https://developer.paddle.com/api-reference/reports/get-report-csv).\n\nIf successful, your response includes a copy of the new report entity.",
      responses: {
        '201': {
          description: 'The request has succeeded and a new resource has been created as a result.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(v.object({ data: ReportSchema, meta: MetaSchema })),
              examples: {
                'Create a report (201)': {
                  summary: 'Create a report (201)',
                  value: {
                    data: {
                      id: 'rep_01hvgdhtthn1q35n79dgeqm3pv',
                      type: 'transactions',
                      rows: null,
                      status: 'pending',
                      filters: [
                        { name: 'collection_mode', value: ['manual'], operator: null },
                        { name: 'updated_at', value: '2024-04-15', operator: 'lt' },
                        { name: 'updated_at', value: '2024-01-01', operator: 'gte' },
                      ],
                      expires_at: null,
                      created_at: '2024-04-15T08:21:36.209Z',
                      updated_at: '2024-04-15T08:21:36.209Z',
                    },
                    meta: { request_id: '0774e52b-fcc3-4d7e-8047-b1b1a05a3f27' },
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      tags: ['Reports'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/reports/create-report',
        description: 'Create a report',
      },
    }),
    validator('json', ReportCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/reports/:report_id',
    describeRoute({
      operationId: 'get-report',
      summary: 'Get a report',
      description: 'Returns a report using its ID.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(v.object({ data: ReportSchema, meta: MetaSchema })),
              examples: {
                'Get a report (200)': {
                  summary: 'Get a report (200)',
                  value: {
                    data: {
                      id: 'rep_01hvgdhtthn1q35n79dgeqm3pv',
                      type: 'transactions',
                      rows: 27,
                      status: 'ready',
                      filters: [
                        { name: 'collection_mode', value: ['manual'], operator: null },
                        { name: 'updated_at', value: '2024-04-15', operator: 'lt' },
                        { name: 'updated_at', value: '2024-01-01', operator: 'gte' },
                      ],
                      expires_at: '2024-04-29T08:21:44.970769Z',
                      created_at: '2024-04-15T08:21:36.209Z',
                      updated_at: '2024-04-15T08:21:44.970774Z',
                    },
                    meta: { request_id: '2a174f15-0ae6-4330-bf19-aae16a04d838' },
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      tags: ['Reports'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/reports/get-report',
        description: 'Get a report',
      },
    }),
    validator('param', v.object({ report_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/reports/:report_id/download-url',
    describeRoute({
      operationId: 'get-report-csv',
      summary: 'Get a CSV file for a report',
      description:
        "Returns a link to a CSV file for a report.\n\nOnly returned for reports that are `ready`. This means Paddle has completed processing the report and it's ready to download.\n\nThe link returned is not a permanent link. It expires after 3 minutes.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: {
            Expires: {
              required: true,
              description: 'Date and time when this resource expires.',
              schema: { type: 'string' },
            },
            'Request-Id': { required: true, schema: RequestIdSchema },
          },
          content: {
            'application/json': {
              schema: resolver(GetReportCsvResponseSchema),
              examples: {
                'Get a CSV file for a report (200)': {
                  summary: 'Get a CSV file for a report (200)',
                  value: {
                    data: {
                      url: 'https://reports.paddle.com/transactions-10889-2024-04-15-08-21-37.csv',
                    },
                    meta: { request_id: '91899157-4d2a-432c-aa5b-041bb6266b55' },
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      tags: ['Reports'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/reports/get-report-csv',
        description: 'Get a CSV file for a report',
      },
    }),
    validator('param', v.object({ report_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
