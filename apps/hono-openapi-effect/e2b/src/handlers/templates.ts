import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TemplateBuildFileUploadSchema)),
            },
          },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          templateID: Schema.String,
          hash: Schema.String.check(Schema.isPattern(/^[0-9a-f]{64}$/)).annotate({
            description: 'Hash of the files (lowercase hex SHA-256)',
          }),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TemplateSchema))),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          teamID: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Identifier of the team, as its UUID or its public project ID (prj_)',
            }),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TemplateWithBuildsSchema)),
            },
          },
        },
        '401': _401Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ templateID: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nextToken: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ templateID: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ templateID: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TemplateUpdateRequestSchema)),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TemplateBuildWithTagsSchema)),
              ),
            },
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ templateID: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nextToken: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          statuses: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(TemplateBuildStatusSchema).check(Schema.isUnique())),
            ),
          ),
          tags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isMaxLength(100))),
            ),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TemplateBuildInfoSchema)),
            },
          },
        },
        '401': _401Response,
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ templateID: Schema.String, buildID: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          logsOffset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          level: Schema.optionalKey(LogLevelSchema),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TemplateBuildLogsResponseSchema)),
            },
          },
        },
        '401': _401Response,
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ templateID: Schema.String, buildID: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            ),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          direction: Schema.optionalKey(LogsDirectionSchema),
          level: Schema.optionalKey(LogLevelSchema),
          source: Schema.optionalKey(LogsSourceSchema),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AssignedTemplateTagsSchema)),
            },
          },
        },
        '400': {
          description: 'Bad request',
          headers: { 'Should-Retry': { $ref: '#/components/headers/ShouldRetry' } },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': {
          description: 'Authentication error',
          headers: { 'Should-Retry': { $ref: '#/components/headers/ShouldRetry' } },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          headers: { 'Should-Retry': { $ref: '#/components/headers/ShouldRetry' } },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'Not found',
          headers: { 'Should-Retry': { $ref: '#/components/headers/ShouldRetry' } },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '408': {
          description: 'Request body read timed out before execution',
          headers: { 'Should-Retry': { $ref: '#/components/headers/ShouldRetry' } },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '409': {
          description:
            'The Idempotency-Key conflicts with a different request (error_code idempotency_request_mismatch), or the matching original request has no recorded response yet and is within its expected response window (error_code idempotency_in_progress); this request was not executed again',
          headers: { 'Should-Retry': { $ref: '#/components/headers/ShouldRetry' } },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '413': {
          description: 'Request body exceeds the size limit',
          headers: { 'Should-Retry': { $ref: '#/components/headers/ShouldRetry' } },
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        },
        '422': {
          description:
            'The matching original request has no recorded response and its expected response deadline has passed or is unknown (error_code idempotency_outcome_unknown); this request was not executed again',
          headers: { 'Should-Retry': { $ref: '#/components/headers/ShouldRetry' } },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '500': {
          description:
            'Server error. A failed commit has an uncertain outcome and omits Should-Retry; with an Idempotency-Key that error is replayed without executing again.',
          headers: { 'Should-Retry': { $ref: '#/components/headers/ShouldRetry' } },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '503': {
          description: 'Idempotency is unavailable; the request was not executed',
          headers: { 'Should-Retry': { $ref: '#/components/headers/ShouldRetry' } },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-z0-9-]+$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AssignTemplateTagsRequestSchema)),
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
    validator('json', Schema.toStandardSchemaV1(DeleteTemplateTagsRequestSchema)),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TemplateTagSchema))),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ templateID: Schema.String }))),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TemplateTagGroupsResponseSchema)),
            },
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ templateID: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assignmentLimit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(25),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(6))),
          tagsLimit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          tagsCursor: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-z0-9._-]*$/),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ),
          ),
          sort: Schema.Literals(['latest_desc', 'latest_asc', 'name_asc', 'name_desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('latest_desc')),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TemplateTagsCountResponseSchema)),
            },
          },
        },
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ templateID: Schema.String }))),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TemplateTagExistsResponseSchema)),
            },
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ templateID: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tag: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TemplateTagAssignmentsResponseSchema)),
            },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          templateID: Schema.String,
          tag: Schema.String.annotate({ description: 'Tag name' }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TemplateAliasResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ alias: Schema.String.annotate({ description: 'Template alias' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
