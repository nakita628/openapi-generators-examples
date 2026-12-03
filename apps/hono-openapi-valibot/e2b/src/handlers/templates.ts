import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  TemplateUpdateRequestSchema,
  TemplateSchema,
  TemplateBuildWithTagsSchema,
  TemplateWithBuildsSchema,
  TemplateAliasResponseSchema,
  TemplateBuildFileUploadSchema,
  LogLevelSchema,
  TemplateBuildStatusSchema,
  TemplateBuildInfoSchema,
  TemplateBuildLogsResponseSchema,
  LogsDirectionSchema,
  LogsSourceSchema,
  AssignedTemplateTagsSchema,
  TemplateTagSchema,
  TemplateTagGroupsResponseSchema,
  TemplateTagsCountResponseSchema,
  TemplateTagExistsResponseSchema,
  TemplateTagAssignmentsResponseSchema,
  AssignTemplateTagsRequestSchema,
  DeleteTemplateTagsRequestSchema,
  ErrorSchema,
  _400Response,
  _401Response,
  _403Response,
  _404Response,
  _429Response,
  _500Response,
} from '../components'

export const templatesHandler = new Hono()
  .get(
    '/templates/:templateID/files/:hash',
    describeRoute({
      summary: 'Template build file upload URL',
      description: 'Get an upload link for a tar file containing build layer files',
      tags: ['templates'],
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
      responses: {
        '201': {
          description: 'The upload link where to upload the tar file',
          content: { 'application/json': { schema: resolver(TemplateBuildFileUploadSchema) } },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator(
      'param',
      v.object({
        templateID: v.string(),
        hash: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9a-f]{64}$/)),
          v.description('Hash of the files (lowercase hex SHA-256)'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates',
    describeRoute({
      summary: 'List templates',
      description:
        'List all templates. Returns 400 when the team has more than 5000 templates; use /v2/templates to page through them.',
      deprecated: true,
      tags: ['templates'],
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
      responses: {
        '200': {
          description: 'Successfully returned all templates',
          content: { 'application/json': { schema: resolver(v.array(TemplateSchema)) } },
        },
        '400': _400Response,
        '401': _401Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          teamID: v.pipe(
            v.string(),
            v.description('Identifier of the team, as its UUID or its public project ID (prj_)'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:templateID',
    describeRoute({
      summary: 'List template builds',
      description: 'List all builds for a template',
      tags: ['templates'],
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
      responses: {
        '200': {
          description: 'Successfully returned the template with its builds',
          headers: { 'X-Next-Token': { $ref: '#/components/headers/XNextToken' } },
          content: { 'application/json': { schema: resolver(TemplateWithBuildsSchema) } },
        },
        '401': _401Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', v.object({ templateID: v.string() })),
    validator(
      'query',
      v.object({
        nextToken: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/templates/:templateID',
    describeRoute({
      summary: 'Delete template',
      description: 'Delete a template',
      tags: ['templates'],
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
      responses: {
        '204': { description: 'The template was deleted successfully' },
        '401': _401Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', v.object({ templateID: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/templates/:templateID',
    describeRoute({
      summary: 'Update template',
      description: 'Update template',
      deprecated: true,
      tags: ['templates'],
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
      responses: {
        '200': { description: 'The template was updated successfully' },
        '400': _400Response,
        '401': _401Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', v.object({ templateID: v.string() })),
    validator('json', TemplateUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:templateID/builds',
    describeRoute({
      summary: "List a template's builds",
      description:
        'List the builds of a template, newest first. The template is given by its ID or name. A template named `aliases` is given by its ID or by its name with the team prefix.',
      tags: ['templates'],
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
      responses: {
        '200': {
          description: 'Successfully returned the template builds',
          headers: { 'X-Next-Token': { $ref: '#/components/headers/XNextToken' } },
          content: {
            'application/json': { schema: resolver(v.array(TemplateBuildWithTagsSchema)) },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', v.object({ templateID: v.string() })),
    validator(
      'query',
      v.object({
        nextToken: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        statuses: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TemplateBuildStatusSchema),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.maxLength(100),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:templateID/builds/:buildID/status',
    describeRoute({
      summary: 'Template build status',
      description: 'Get template build info',
      tags: ['templates'],
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
      responses: {
        '200': {
          description: 'Successfully returned the template',
          content: { 'application/json': { schema: resolver(TemplateBuildInfoSchema) } },
        },
        '401': _401Response,
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', v.object({ templateID: v.string(), buildID: v.string() })),
    validator(
      'query',
      v.object({
        logsOffset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        level: v.optional(LogLevelSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:templateID/builds/:buildID/logs',
    describeRoute({
      summary: 'Template build logs',
      description: 'Get template build logs',
      tags: ['templates'],
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
      responses: {
        '200': {
          description: 'Successfully returned the template build logs',
          content: { 'application/json': { schema: resolver(TemplateBuildLogsResponseSchema) } },
        },
        '401': _401Response,
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', v.object({ templateID: v.string(), buildID: v.string() })),
    validator(
      'query',
      v.object({
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        direction: v.optional(LogsDirectionSchema),
        level: v.optional(LogLevelSchema),
        source: v.optional(LogsSourceSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/tags',
    describeRoute({
      summary: 'Assign template tags',
      description: 'Assign tag(s) to a template build.',
      tags: ['tags'],
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
      responses: {
        '201': {
          description: 'Tag assigned successfully',
          content: { 'application/json': { schema: resolver(AssignedTemplateTagsSchema) } },
        },
        '400': {
          description: 'Bad request',
          headers: { 'Should-Retry': { $ref: '#/components/headers/ShouldRetry' } },
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Authentication error',
          headers: { 'Should-Retry': { $ref: '#/components/headers/ShouldRetry' } },
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '403': {
          description: 'Forbidden',
          headers: { 'Should-Retry': { $ref: '#/components/headers/ShouldRetry' } },
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '404': {
          description: 'Not found',
          headers: { 'Should-Retry': { $ref: '#/components/headers/ShouldRetry' } },
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '408': {
          description: 'Request body read timed out before execution',
          headers: { 'Should-Retry': { $ref: '#/components/headers/ShouldRetry' } },
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '409': {
          description:
            'The Idempotency-Key conflicts with a different request (error_code idempotency_request_mismatch), or the matching original request has no recorded response yet and is within its expected response window (error_code idempotency_in_progress); this request was not executed again',
          headers: { 'Should-Retry': { $ref: '#/components/headers/ShouldRetry' } },
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '413': {
          description: 'Request body exceeds the size limit',
          headers: { 'Should-Retry': { $ref: '#/components/headers/ShouldRetry' } },
          content: { 'text/plain': { schema: resolver(v.string()) } },
        },
        '422': {
          description:
            'The matching original request has no recorded response and its expected response deadline has passed or is unknown (error_code idempotency_outcome_unknown); this request was not executed again',
          headers: { 'Should-Retry': { $ref: '#/components/headers/ShouldRetry' } },
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '429': {
          description: 'Too many requests',
          headers: {
            'Should-Retry': { $ref: '#/components/headers/ShouldRetry' },
            'Retry-After': {
              description:
                'When present, the number of seconds to wait before retrying the request.',
              required: false,
              schema: { type: 'integer', minimum: 0 },
              example: 30,
            },
          },
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '500': {
          description:
            'Server error. A failed commit has an uncertain outcome and omits Should-Retry; with an Idempotency-Key that error is replayed without executing again.',
          headers: { 'Should-Retry': { $ref: '#/components/headers/ShouldRetry' } },
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '503': {
          description: 'Idempotency is unavailable; the request was not executed',
          headers: { 'Should-Retry': { $ref: '#/components/headers/ShouldRetry' } },
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.regex(/^[a-z0-9-]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
        }),
      ),
    ),
    validator('json', AssignTemplateTagsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/templates/tags',
    describeRoute({
      summary: 'Delete template tags',
      description: 'Delete multiple tags from templates',
      tags: ['tags'],
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
      responses: {
        '204': { description: 'Tags deleted successfully' },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('json', DeleteTemplateTagsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:templateID/tags',
    describeRoute({
      summary: 'List template tags',
      description: 'List all tags for a template',
      tags: ['tags'],
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
      responses: {
        '200': {
          description: 'Successfully returned the template tags',
          content: { 'application/json': { schema: resolver(v.array(TemplateTagSchema)) } },
        },
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', v.object({ templateID: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:templateID/tags/groups',
    describeRoute({
      summary: 'List template tag groups',
      description:
        "Lists the template's tags that have at least one ready build, each with its most recent ready assignments, paginated over tags with a keyset cursor. Returns 404 when the template does not exist or belongs to another team.\n",
      tags: ['tags'],
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
      responses: {
        '200': {
          description: 'Successfully returned template tag groups',
          content: { 'application/json': { schema: resolver(TemplateTagGroupsResponseSchema) } },
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', v.object({ templateID: v.string() })),
    validator(
      'query',
      v.object({
        assignmentLimit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(25),
            ),
            '6',
          ),
          v.metadata({ default: 6 }),
        ),
        tagsLimit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        tagsCursor: v.optional(v.string()),
        search: v.optional(v.pipe(v.string(), v.regex(/^[a-z0-9._-]*$/), v.maxCodePoints(64))),
        sort: v.optional(
          v.picklist(['latest_desc', 'latest_asc', 'name_asc', 'name_desc']),
          'latest_desc',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:templateID/tags/count',
    describeRoute({
      summary: 'Count template tags',
      description:
        'Returns the number of distinct tags of the template that have at least one ready build. Returns 404 when the template does not exist or belongs to another team.\n',
      tags: ['tags'],
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
      responses: {
        '200': {
          description: 'Successfully returned the tag count',
          content: { 'application/json': { schema: resolver(TemplateTagsCountResponseSchema) } },
        },
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', v.object({ templateID: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:templateID/tags/exists',
    describeRoute({
      summary: 'Check template tag',
      description:
        'Checks whether a tag of the template has at least one ready build. Returns 404 when the template does not exist or belongs to another team.\n',
      tags: ['tags'],
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
      responses: {
        '200': {
          description: 'Successfully checked the tag',
          content: { 'application/json': { schema: resolver(TemplateTagExistsResponseSchema) } },
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', v.object({ templateID: v.string() })),
    validator('query', v.object({ tag: v.pipe(v.string(), v.minCodePoints(1)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:templateID/tags/:tag/assignments',
    describeRoute({
      summary: 'List template tag assignments',
      description:
        'Lists the ready assignments of one tag of the template, newest first, with keyset cursor pagination. Returns 404 when the template does not exist or belongs to another team.\n',
      tags: ['tags'],
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
      responses: {
        '200': {
          description: 'Successfully returned the tag assignments',
          content: {
            'application/json': { schema: resolver(TemplateTagAssignmentsResponseSchema) },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator(
      'param',
      v.object({ templateID: v.string(), tag: v.pipe(v.string(), v.description('Tag name')) }),
    ),
    validator(
      'query',
      v.object({
        cursor: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/aliases/:alias',
    describeRoute({
      summary: 'Check template alias',
      description: 'Check if template with given alias exists',
      tags: ['templates'],
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
      responses: {
        '200': {
          description: 'Successfully queried template by alias',
          content: { 'application/json': { schema: resolver(TemplateAliasResponseSchema) } },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', v.object({ alias: v.pipe(v.string(), v.description('Template alias')) })),
    (c) => { throw new Error('Not implemented') },
  )
