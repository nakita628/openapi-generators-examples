import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Object({ data: Type.Array(ReportSchema), meta: PaginatedMetaSchema }),
                ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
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
      toStandardSchemaV1(
        Type.Object({
          after: Type.Optional(Type.String()),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 200,
                () => 'must be <= 200',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order_by: Type.Optional(Type.String({ default: 'id[DESC]' })),
          status: Type.Optional(Type.Array(ReportStatusQueryEnumSchema)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'skip-count': Type.Optional(Type.String()) })),
    ),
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
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: ReportSchema, meta: MetaSchema })),
              ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
      tags: ['Reports'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/reports/create-report',
        description: 'Create a report',
      },
    }),
    validator('json', toStandardSchemaV1(ReportCreateSchema)),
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
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: ReportSchema, meta: MetaSchema })),
              ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
      tags: ['Reports'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/reports/get-report',
        description: 'Get a report',
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ report_id: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(GetReportCsvResponseSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
      tags: ['Reports'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/reports/get-report-csv',
        description: 'Get a CSV file for a report',
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ report_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
