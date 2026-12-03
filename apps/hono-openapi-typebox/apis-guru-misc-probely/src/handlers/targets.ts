import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  APIKeySchema,
  AssetSchema,
  FindingBulkIdsSchema,
  FindingBulkRetestSchema,
  FindingBulkUpdateSchema,
  FindingUpdateSchema,
  JiraFindingSchema,
  JiraScopeSchema,
  SiteSchema,
  SlackSchema,
  TargetSchema,
  WebhookSchema,
  FindingSeveritySchema,
  FindingStateSchema,
  IdSchema,
  RecurrenceSchema,
  ScanDateTimeSchema,
  ScanStatusSchema,
  TargetIdsSchema,
  VerificationTypeSchema,
  APIKeyResponse,
  APIKeyListResponse,
  ActivityResponse,
  AssetResponse,
  AssetListResponse,
  AverageFixTimeResponse,
  BadRequestErrorResponse,
  BadRequestErrorMessageResponse,
  DatePageResponse,
  EndpointCSVResponse,
  EventResponse,
  EventListResponse,
  FindingResponse,
  FindingListResponse,
  ForbiddenErrorResponse,
  IntegrationsTargetResponse,
  InternalServerErrorResponse,
  JiraCloudFindingResponse,
  JiraCloudScopeResponse,
  JiraServerFindingResponse,
  JiraServerScopeResponse,
  NeedsAttentionPieResponse,
  NeedsAttentionTopResponse,
  NoContentResponse,
  NotFoundErrorResponse,
  ReportResponse,
  RiskTrendResponse,
  ScanResponse,
  ScanDatesResponse,
  ScanListResponse,
  ScheduledResponse,
  ScheduledArrayResponse,
  ScheduledListResponse,
  SeverityTrendResponse,
  SiteResponse,
  SlackResponse,
  SuccessResponse,
  SuccessMessageResponse,
  TargetResponse,
  TargetIdsResponse,
  TargetListResponse,
  TopVulnsResponse,
  UnauthorizedErrorResponse,
  WebhookResponse,
  WebhookListResponse,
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

export const targetsHandler = new Hono()
  .get(
    '/targets/',
    describeRoute({
      responses: {
        '200': TargetListResponse,
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'List targets',
      tags: ['Targets'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          length: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ordering: Type.Optional(Type.String({ examples: ['-changed'] })),
          search: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/targets/',
    describeRoute({
      responses: {
        '201': TargetResponse,
        '400': BadRequestErrorResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Create target',
      tags: ['Targets'],
    }),
    validator('json', toStandardSchemaV1(TargetSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/targets/activate/',
    describeRoute({
      responses: {
        '200': TargetIdsResponse,
        '400': BadRequestErrorResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
      },
      summary: 'Activate targets',
      tags: ['Archive'],
    }),
    validator('json', toStandardSchemaV1(TargetIdsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/all/average_fix_time/',
    describeRoute({
      responses: { '200': AverageFixTimeResponse },
      summary: 'Average fix time graph data (all targets)',
      tags: ['Statistics'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/all/needs_attention_pie/',
    describeRoute({
      responses: { '200': NeedsAttentionPieResponse },
      summary: 'Targets with open vulnerabilities pie chart data',
      tags: ['Statistics'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/all/needs_attention_top/',
    describeRoute({
      responses: { '200': NeedsAttentionTopResponse },
      summary: 'Targets with open vulnerabilities',
      tags: ['Statistics'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/all/risk_trend/',
    describeRoute({
      responses: { '200': RiskTrendResponse },
      summary: 'Risk trend graph data (all targets)',
      tags: ['Statistics'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/all/scans/',
    describeRoute({
      responses: { '200': ScanListResponse, '401': UnauthorizedErrorResponse },
      summary: 'List scans for all targets',
      tags: ['Scans'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          length: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ordering: Type.Optional(Type.String({ examples: ['-changed'] })),
          search: Type.Optional(Type.String()),
          started: Type.Optional(Type.Array(Type.String({ format: 'date' }))),
          status: Type.Optional(ScanStatusSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/all/scheduledscans/expanded/',
    describeRoute({
      responses: { '200': ScheduledArrayResponse, '404': NotFoundErrorResponse },
      summary: 'List scheduled scans for all targets expanding recurrence',
      tags: ['Scheduled'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          length: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/all/severity_trend/',
    describeRoute({
      responses: { '200': SeverityTrendResponse },
      summary: 'Severity trend graph data (all targets)',
      tags: ['Statistics'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/all/top_vulns/',
    describeRoute({
      responses: { '200': TopVulnsResponse },
      summary: 'Top 5 vulnerabilities (all targets).',
      tags: ['Statistics'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/targets/archive/',
    describeRoute({
      responses: {
        '200': TargetIdsResponse,
        '400': BadRequestErrorResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
      },
      summary: 'Archive targets',
      tags: ['Archive'],
    }),
    validator('json', toStandardSchemaV1(TargetIdsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/targets/archived/',
    describeRoute({
      responses: {
        '200': TargetListResponse,
        '400': BadRequestErrorResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
      },
      summary: 'List archived targets',
      tags: ['Archive'],
    }),
    validator('json', toStandardSchemaV1(TargetIdsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:id/',
    describeRoute({
      responses: {
        '200': TargetResponse,
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Retrieve target',
      tags: ['Targets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/targets/:id/',
    describeRoute({
      responses: {
        '200': TargetResponse,
        '400': BadRequestErrorResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Update target',
      tags: ['Targets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: IdSchema }))),
    validator('json', toStandardSchemaV1(TargetSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/targets/:id/',
    describeRoute({
      responses: {
        '204': NoContentResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Delete target',
      tags: ['Targets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/targets/:id/',
    describeRoute({
      responses: {
        '200': TargetResponse,
        '400': BadRequestErrorResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Partial update target',
      tags: ['Targets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: IdSchema }))),
    validator('json', toStandardSchemaV1(TargetSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/assets/',
    describeRoute({
      responses: {
        '200': AssetListResponse,
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: "List target's assets",
      tags: ['Assets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          length: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ordering: Type.Optional(Type.String({ examples: ['-changed'] })),
          search: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/targets/:target_id/assets/',
    describeRoute({
      responses: {
        '201': AssetResponse,
        '400': BadRequestErrorResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Create new asset',
      tags: ['Assets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema }))),
    validator('json', toStandardSchemaV1(AssetSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/assets/:id/',
    describeRoute({
      responses: {
        '200': AssetResponse,
        '400': BadRequestErrorResponse,
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Retrieve asset',
      tags: ['Assets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema, id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/targets/:target_id/assets/:id/',
    describeRoute({
      responses: {
        '200': AssetResponse,
        '400': BadRequestErrorResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Update asset',
      tags: ['Assets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema, id: IdSchema }))),
    validator('json', toStandardSchemaV1(AssetSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/targets/:target_id/assets/:id/',
    describeRoute({
      responses: {
        '204': NoContentResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Delete asset',
      tags: ['Assets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema, id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/targets/:target_id/assets/:id/',
    describeRoute({
      responses: {
        '200': AssetResponse,
        '400': BadRequestErrorResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Partial update assets',
      tags: ['Assets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema, id: IdSchema }))),
    validator('json', toStandardSchemaV1(AssetSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/targets/:target_id/assets/:id/verify/',
    describeRoute({
      responses: {
        '200': SuccessMessageResponse,
        '400': BadRequestErrorMessageResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Verify asset ownership',
      tags: ['Assets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema, id: IdSchema }))),
    validator('json', toStandardSchemaV1(Type.Object({ type: VerificationTypeSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/average_fix_time/',
    describeRoute({
      responses: { '200': AverageFixTimeResponse },
      summary: 'Average vulnerability trend graph data',
      tags: ['Statistics'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/events/',
    describeRoute({
      responses: {
        '200': EventListResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'List target events',
      tags: ['Events'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/events/:id/',
    describeRoute({
      responses: {
        '200': EventResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Retrieve target event',
      tags: ['Events'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema, id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/findings/',
    describeRoute({
      responses: {
        '200': FindingListResponse,
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'List target findings',
      tags: ['Findings'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          scan: Type.Optional(Type.Array(Type.String())),
          severity: Type.Optional(FindingSeveritySchema),
          state: Type.Optional(FindingStateSchema),
          assignee: Type.Optional(Type.Array(Type.String())),
          label: Type.Optional(Type.Array(Type.String())),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          length: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ordering: Type.Optional(Type.String({ examples: ['-changed'] })),
          search: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/targets/:target_id/findings/bulk/report/',
    describeRoute({
      responses: {
        '200': { description: 'Token to retrieve report.\n' },
        '400': BadRequestErrorMessageResponse,
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Finding report',
      tags: ['Findings'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema }))),
    validator('json', toStandardSchemaV1(FindingBulkIdsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/targets/:target_id/findings/bulk/retest/',
    describeRoute({
      responses: {
        '200': { description: 'List of assessment IDs.\n' },
        '400': BadRequestErrorMessageResponse,
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Bulk retest findings',
      tags: ['Findings'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema }))),
    validator('json', toStandardSchemaV1(FindingBulkRetestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/targets/:target_id/findings/bulk/update/',
    describeRoute({
      responses: {
        '200': SuccessResponse,
        '400': BadRequestErrorResponse,
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Bulk update findings',
      tags: ['Findings'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema }))),
    validator('json', toStandardSchemaV1(FindingBulkUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/findings/report/',
    describeRoute({
      responses: {
        '200': ReportResponse,
        '400': BadRequestErrorMessageResponse,
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Retrieve finding report PDF format',
      tags: ['Findings'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema }))),
    validator('query', toStandardSchemaV1(Type.Object({ token: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/findings/:id/',
    describeRoute({
      responses: {
        '200': FindingResponse,
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Retrieve finding',
      tags: ['Findings'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema, id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/targets/:target_id/findings/:id/',
    describeRoute({
      responses: {
        '200': FindingResponse,
        '400': BadRequestErrorResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Update finding',
      tags: ['Findings'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema, id: IdSchema }))),
    validator('json', toStandardSchemaV1(FindingUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/targets/:target_id/findings/:id/',
    describeRoute({
      responses: {
        '200': FindingResponse,
        '400': BadRequestErrorResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Partial update finding',
      tags: ['Findings'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema, id: IdSchema }))),
    validator('json', toStandardSchemaV1(FindingUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/findings/:id/integrations/jira-cloud/',
    describeRoute({
      responses: {
        '200': JiraCloudFindingResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
      },
      summary: 'Retrieve Jira Cloud finding configuration',
      tags: ['Jira Cloud Integration'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema, id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/targets/:target_id/findings/:id/integrations/jira-cloud/',
    describeRoute({
      responses: {
        '200': JiraCloudFindingResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Update Jira Cloud finding configuration',
      tags: ['Jira Cloud Integration'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema, id: IdSchema }))),
    validator('json', toStandardSchemaV1(JiraFindingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/targets/:target_id/findings/:id/integrations/jira-cloud/',
    describeRoute({
      responses: {
        '200': JiraCloudFindingResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Update Jira Cloud finding configuration',
      tags: ['Jira Cloud Integration'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema, id: IdSchema }))),
    validator('json', toStandardSchemaV1(JiraFindingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/findings/:id/integrations/jira-server/',
    describeRoute({
      responses: {
        '200': JiraServerFindingResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
      },
      summary: 'Retrieve Jira Server finding configuration',
      tags: ['Jira Server Integration'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema, id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/targets/:target_id/findings/:id/integrations/jira-server/',
    describeRoute({
      responses: {
        '200': JiraServerFindingResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Update Jira Server finding configuration',
      tags: ['Jira Server Integration'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema, id: IdSchema }))),
    validator('json', toStandardSchemaV1(JiraFindingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/targets/:target_id/findings/:id/integrations/jira-server/',
    describeRoute({
      responses: {
        '200': JiraServerFindingResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Update Jira Server finding configuration',
      tags: ['Jira Server Integration'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema, id: IdSchema }))),
    validator('json', toStandardSchemaV1(JiraFindingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/findings/:id/log/',
    describeRoute({
      description: 'Finding activity log.',
      responses: {
        '200': ActivityResponse,
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Finding activity log.',
      tags: ['Findings'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema, id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/targets/:target_id/findings/:id/retest/',
    describeRoute({
      responses: {
        '201': ScanResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Retest finding',
      tags: ['Findings'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema, id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/integrations/',
    describeRoute({
      responses: {
        '200': IntegrationsTargetResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
      },
      summary: 'Integrations available and installed for the target',
      tags: ['Integrations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/integrations/jira-cloud/',
    describeRoute({
      responses: {
        '200': JiraCloudScopeResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
      },
      summary: 'Retrieve Jira Cloud Target configuration',
      tags: ['Jira Cloud Integration'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/targets/:target_id/integrations/jira-cloud/',
    describeRoute({
      responses: {
        '200': JiraCloudScopeResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Update Jira Cloud target configuration',
      tags: ['Jira Cloud Integration'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema }))),
    validator('json', toStandardSchemaV1(JiraScopeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/targets/:target_id/integrations/jira-cloud/',
    describeRoute({
      responses: {
        '200': JiraCloudScopeResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Update Jira Cloud target configuration',
      tags: ['Jira Cloud Integration'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema }))),
    validator('json', toStandardSchemaV1(JiraScopeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/integrations/jira-server/',
    describeRoute({
      responses: {
        '200': JiraServerScopeResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
      },
      summary: 'Retrieve Jira Server Target configuration',
      tags: ['Jira Server Integration'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/targets/:target_id/integrations/jira-server/',
    describeRoute({
      responses: {
        '200': JiraServerScopeResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Update Jira Server target configuration',
      tags: ['Jira Server Integration'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema }))),
    validator('json', toStandardSchemaV1(JiraScopeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/targets/:target_id/integrations/jira-server/',
    describeRoute({
      responses: {
        '200': JiraServerScopeResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Update Jira Server target configuration',
      tags: ['Jira Server Integration'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema }))),
    validator('json', toStandardSchemaV1(JiraScopeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/integrations/slack/',
    describeRoute({
      responses: {
        '200': SlackResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
      },
      summary: 'Retrieve slack integration data',
      tags: ['Slack Integration'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/targets/:target_id/integrations/slack/',
    describeRoute({
      responses: {
        '200': SlackResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Update slack integration data',
      tags: ['Slack Integration'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema }))),
    validator('json', toStandardSchemaV1(SlackSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/targets/:target_id/integrations/slack/',
    describeRoute({
      responses: {
        '200': SlackResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Update slack integration data',
      tags: ['Slack Integration'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema }))),
    validator('json', toStandardSchemaV1(SlackSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/keys/',
    describeRoute({
      responses: {
        '200': APIKeyListResponse,
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'List target specific API keys',
      tags: ['API Keys'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          length: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ordering: Type.Optional(Type.String({ examples: ['-changed'] })),
          search: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/targets/:target_id/keys/',
    describeRoute({
      responses: {
        '201': APIKeyResponse,
        '400': BadRequestErrorResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Create target API key',
      tags: ['API Keys'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema }))),
    validator('json', toStandardSchemaV1(APIKeySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/keys/:id/',
    describeRoute({
      responses: {
        '200': APIKeyResponse,
        '403': ForbiddenErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Retrieve target API key',
      tags: ['API Keys'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema, id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/targets/:target_id/keys/:id/',
    describeRoute({
      responses: {
        '204': NoContentResponse,
        '403': ForbiddenErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Delete target API key',
      tags: ['API Keys'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema, id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/risk_trend/',
    describeRoute({
      responses: { '200': RiskTrendResponse },
      summary: 'Risk trend graph data',
      tags: ['Statistics'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/targets/:target_id/scan_now/',
    describeRoute({
      responses: {
        '200': ScanResponse,
        '400': BadRequestErrorMessageResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Start a scan on the target',
      tags: ['Scans'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          scan_profile: Type.Optional(
            Type.Union(
              [
                Type.Literal('safe'),
                Type.Literal('normal'),
                Type.Literal('full'),
                Type.Literal('lightning'),
              ],
              { description: "Override the target's `scan_profile`.\n" },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/scans/',
    describeRoute({
      responses: {
        '200': ScanListResponse,
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'List scans',
      tags: ['Scans'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          length: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ordering: Type.Optional(Type.String({ examples: ['-changed'] })),
          search: Type.Optional(Type.String()),
          started: Type.Optional(Type.Array(Type.String({ format: 'date' }))),
          status: Type.Optional(ScanStatusSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/scans/dates/',
    describeRoute({
      responses: {
        '200': ScanDatesResponse,
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Dates where scans have ocurred',
      tags: ['Scans'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/scans/retrieve_page/',
    describeRoute({
      description: 'Given a date return the page number',
      responses: {
        '200': DatePageResponse,
        '400': BadRequestErrorMessageResponse,
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Scan page',
      tags: ['Scans'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          length: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          date: Type.String({ format: 'date' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/scans/:id/',
    describeRoute({
      responses: {
        '200': ScanResponse,
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Retrieve scan',
      tags: ['Scans'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema, id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/targets/:target_id/scans/:id/cancel/',
    describeRoute({
      responses: {
        '200': ScanResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Cancel running scan',
      tags: ['Scans'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema, id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/scans/:id/endpoints/',
    describeRoute({
      responses: {
        '200': EndpointCSVResponse,
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Scan endpoints file',
      tags: ['Scans'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema, id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/scans/:id/report/',
    describeRoute({
      responses: {
        '200': ReportResponse,
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Scan report PDF, using the report type specified for the target',
      tags: ['Scans'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema, id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/scans/:id/report/default/',
    describeRoute({
      responses: {
        '200': ReportResponse,
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Scan report PDF, using the default report type',
      tags: ['Scans'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema, id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/scans/:id/report/owasp/',
    describeRoute({
      responses: {
        '200': ReportResponse,
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Scan report PDF, using the OWASP report type',
      tags: ['Scans'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema, id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/scans/:id/report/pci/',
    describeRoute({
      responses: {
        '200': ReportResponse,
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Scan report PDF, using the PCI report type',
      tags: ['Scans'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema, id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/scheduledscans/',
    describeRoute({
      responses: {
        '200': ScheduledListResponse,
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'List scheduled scans',
      tags: ['Scheduled'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          length: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ordering: Type.Optional(Type.String({ examples: ['-changed'] })),
          search: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/targets/:target_id/scheduledscans/',
    describeRoute({
      responses: {
        '201': ScheduledResponse,
        '400': BadRequestErrorResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Create new scheduled scan',
      tags: ['Scheduled'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ date_time: ScanDateTimeSchema, recurrence: Type.Optional(RecurrenceSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/scheduledscans/expanded/',
    describeRoute({
      responses: { '200': ScheduledArrayResponse, '404': NotFoundErrorResponse },
      summary: 'List scheduled scans expanding recurrence',
      tags: ['Scheduled'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          length: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/scheduledscans/:id/',
    describeRoute({
      responses: {
        '200': ScheduledResponse,
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Retrieve a scheduled scan',
      tags: ['Scheduled'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema, id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/targets/:target_id/scheduledscans/:id/',
    describeRoute({
      responses: {
        '200': ScheduledResponse,
        '400': BadRequestErrorResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Update a scheduled scan',
      tags: ['Scheduled'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema, id: IdSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ date_time: ScanDateTimeSchema, recurrence: Type.Optional(RecurrenceSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/targets/:target_id/scheduledscans/:id/',
    describeRoute({
      responses: {
        '204': NoContentResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
      },
      summary: 'Delete',
      tags: ['Scheduled'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema, id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/targets/:target_id/scheduledscans/:id/',
    describeRoute({
      responses: {
        '200': ScheduledResponse,
        '400': BadRequestErrorResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Partial update',
      tags: ['Scheduled'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema, id: IdSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ date_time: ScanDateTimeSchema, recurrence: Type.Optional(RecurrenceSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/severity_trend/',
    describeRoute({
      responses: { '200': SeverityTrendResponse },
      summary: 'Severity trend graph data.',
      tags: ['Statistics'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/site/',
    describeRoute({
      deprecated: true,
      responses: {
        '200': SiteResponse,
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: "Retrieve target's site",
      tags: ['Site'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/targets/:target_id/site/',
    describeRoute({
      deprecated: true,
      description: 'Note that the URL can only be set once.',
      responses: {
        '200': SiteResponse,
        '400': BadRequestErrorResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: "Update target's site",
      tags: ['Site'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema }))),
    validator('json', toStandardSchemaV1(SiteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/targets/:target_id/site/',
    describeRoute({
      deprecated: true,
      description: 'Note that the URL can only be set once.',
      responses: {
        '200': SiteResponse,
        '400': BadRequestErrorResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: "Partial update target's site",
      tags: ['Site'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema }))),
    validator('json', toStandardSchemaV1(SiteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/targets/:target_id/site/verify/',
    describeRoute({
      deprecated: true,
      responses: {
        '200': SuccessMessageResponse,
        '400': BadRequestErrorMessageResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Verify site ownership',
      tags: ['Site'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema }))),
    validator('json', toStandardSchemaV1(Type.Object({ type: VerificationTypeSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/top_vulns/',
    describeRoute({
      responses: { '200': TopVulnsResponse },
      summary: 'Top 5 vulnerabilities',
      tags: ['Statistics'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/webhooks/',
    describeRoute({
      responses: {
        '200': WebhookListResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
      },
      summary: 'List target webhooks',
      tags: ['Events'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/targets/:target_id/webhooks/',
    describeRoute({
      responses: {
        '201': WebhookResponse,
        '400': BadRequestErrorResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Create new target webhook',
      tags: ['Events'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema }))),
    validator('json', toStandardSchemaV1(WebhookSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/webhooks/:id/',
    describeRoute({
      responses: {
        '200': WebhookResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
      },
      summary: 'Retrieve target webhook',
      tags: ['Events'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema, id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/targets/:target_id/webhooks/:id/',
    describeRoute({
      responses: {
        '200': WebhookResponse,
        '400': BadRequestErrorResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Update target webhook',
      tags: ['Events'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema, id: IdSchema }))),
    validator('json', toStandardSchemaV1(WebhookSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/targets/:target_id/webhooks/:id/',
    describeRoute({
      responses: {
        '204': NoContentResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Delete target webhook',
      tags: ['Events'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema, id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/targets/:target_id/webhooks/:id/',
    describeRoute({
      responses: {
        '200': WebhookResponse,
        '400': BadRequestErrorResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Partial update target webhook',
      tags: ['Events'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target_id: IdSchema, id: IdSchema }))),
    validator('json', toStandardSchemaV1(WebhookSchema)),
    (c) => { throw new Error('Not implemented') },
  )
