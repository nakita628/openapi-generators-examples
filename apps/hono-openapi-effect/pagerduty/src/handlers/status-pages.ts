import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  PaginationSchema,
  StatusPageSchema,
  StatusPageImpactSchema,
  StatusPagePostSchema,
  StatusPagePostPostRequestSchema,
  StatusPagePostPutRequestSchema,
  StatusPagePostUpdateSchema,
  StatusPagePostUpdateRequestSchema,
  StatusPagePostmortemSchema,
  StatusPagePostmortemRequestSchema,
  StatusPageServiceSchema,
  StatusPageSeveritySchema,
  StatusPageSubscriptionSchema,
  StatusPageStatusSchema,
  ArgumentErrorResponse,
  ForbiddenResponse,
  NotFoundResponse,
  TooManyRequestsResponse,
  UnauthorizedResponse,
} from '../components'

export const statusPagesHandler = new Hono()
  .get(
    '/status_pages',
    describeRoute({
      tags: ['Status Pages'],
      operationId: 'listStatusPages',
      description: 'List Status Pages.\n\nScoped OAuth requires: `status_pages.read`\n',
      summary: 'List Status Pages',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = PaginationSchema
                    const M1 = Schema.Struct({
                      status_pages: Schema.optionalKey(Schema.Array(StatusPageSchema)),
                    })
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    limit: 100,
                    more: false,
                    offset: 0,
                    status_pages: [
                      {
                        id: 'PT4KHLK',
                        name: 'My brand Status Page',
                        published_at: '2017-09-13T10:11:12.000Z',
                        status_page_type: 'private',
                        type: 'status_page',
                        url: 'https://status.mybrand.example',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status_page_type: Schema.optionalKey(
            Schema.Literals(['public', 'private', 'audience_specific']),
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          total: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_pages/:id/impacts',
    describeRoute({
      tags: ['Status Pages'],
      operationId: 'listStatusPageImpacts',
      description:
        'List Impacts for a Status Page by Status Page ID.\n\nScoped OAuth requires: `status_pages.read`\n',
      summary: 'List Status Page Impacts',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = PaginationSchema
                    const M1 = Schema.Struct({
                      impacts: Schema.optionalKey(Schema.Array(StatusPageImpactSchema)),
                    })
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    impacts: [
                      {
                        description: 'operational',
                        id: 'PIJ90N7',
                        post_type: 'incident',
                        self: 'https://api.pagerduty.com/status_pages/PQ8W0D0/impacts/PIJ90N7',
                        status_page: { id: 'PQ8W0D0', type: 'status_page' },
                        type: 'status_page_impact',
                      },
                      {
                        description: 'partial outage',
                        id: 'PF9KMXH',
                        post_type: 'incident',
                        self: 'https://api.pagerduty.com/status_pages/PQ8W0D0/impacts/PF9KMXH',
                        status_page: { id: 'PQ8W0D0', type: 'status_page' },
                        type: 'status_page_impact',
                      },
                      {
                        description: 'outage',
                        id: 'PBAZLIU',
                        post_type: 'incident',
                        self: 'https://api.pagerduty.com/status_pages/PQ8W0D0/impacts/PBAZLIU',
                        status_page: { id: 'PQ8W0D0', type: 'status_page' },
                        type: 'status_page_impact',
                      },
                    ],
                    limit: 100,
                    more: false,
                    offset: 0,
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          post_type: Schema.optionalKey(Schema.Literals(['incident', 'maintenance'])),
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          total: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_pages/:id/impacts/:impact_id',
    describeRoute({
      tags: ['Status Pages'],
      operationId: 'getStatusPageImpact',
      description:
        'Get an Impact for a Status Page by Status Page ID and Impact ID.\n\nScoped OAuth requires: `status_pages.read`\n',
      summary: 'Get a Status Page Impact',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ impact: Schema.optionalKey(StatusPageImpactSchema) }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    impact: {
                      description: 'operational',
                      id: 'PIJ90N7',
                      post_type: 'incident',
                      self: 'https://api.pagerduty.com/status_pages/PQ8W0D0/impacts/PIJ90N7',
                      status_page: { id: 'PQ8W0D0', type: 'status_page' },
                      type: 'status_page_impact',
                    },
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, impact_id: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_pages/:id/services',
    describeRoute({
      tags: ['Status Pages'],
      operationId: 'listStatusPageServices',
      description:
        'List Services for a Status Page by Status Page ID.\n\nScoped OAuth requires: `status_pages.read`\n',
      summary: 'List Status Page Services',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = PaginationSchema
                    const M1 = Schema.Struct({
                      services: Schema.optionalKey(Schema.Array(StatusPageServiceSchema)),
                    })
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    limit: 100,
                    more: false,
                    offset: 0,
                    services: [
                      {
                        business_service: {
                          id: 'P32NFFO',
                          self: 'https://api.pagerduty.com/business_services/P32NFFO',
                          type: 'business_service',
                        },
                        id: 'PEYSGVF',
                        name: 'Events API (US)',
                        status_page: { id: 'PIJ90N7', type: 'status_page' },
                        type: 'status_page_service',
                      },
                    ],
                    total: 1,
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          total: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_pages/:id/services/:service_id',
    describeRoute({
      tags: ['Status Pages'],
      operationId: 'getStatusPageService',
      description:
        'Get a Service for a Status Page by Status Page ID and Service ID.\n\nScoped OAuth requires: `status_pages.read`\n',
      summary: 'Get a Status Page Service',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ service: Schema.optionalKey(StatusPageServiceSchema) }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    service: {
                      business_service: {
                        id: 'P32NFFO',
                        self: 'https://api.pagerduty.com/business_services/P32NFFO',
                        type: 'business_service',
                      },
                      id: 'PEYSGVF',
                      name: 'Events API (US)',
                      status_page: { id: 'PIJ90N7', type: 'status_page' },
                      type: 'status_page_service',
                    },
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, service_id: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_pages/:id/severities',
    describeRoute({
      tags: ['Status Pages'],
      operationId: 'listStatusPageSeverities',
      description:
        'List Severities for a Status Page by Status Page ID.\n\nScoped OAuth requires: `status_pages.read`\n',
      summary: 'List Status Page Severities',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = PaginationSchema
                    const M1 = Schema.Struct({
                      severities: Schema.optionalKey(Schema.Array(StatusPageSeveritySchema)),
                    })
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    limit: 100,
                    more: false,
                    offset: 0,
                    severities: [
                      {
                        description: 'all good',
                        id: 'PIJ90N7',
                        post_type: 'incident',
                        self: 'https://api.pagerduty.com/status_pages/PQ8W0D0/severities/PIJ90N7',
                        status_page: { id: 'PQ8W0D0', type: 'status_page' },
                        type: 'status_page_severity',
                      },
                      {
                        description: 'minor',
                        id: 'PF9KMXH',
                        post_type: 'incident',
                        self: 'https://api.pagerduty.com/status_pages/PQ8W0D0/severities/PF9KMXH',
                        status_page: { id: 'PQ8W0D0', type: 'status_page' },
                        type: 'status_page_severity',
                      },
                      {
                        description: 'major',
                        id: 'PBAZLIU',
                        post_type: 'incident',
                        self: 'https://api.pagerduty.com/status_pages/PQ8W0D0/severities/PBAZLIU',
                        status_page: { id: 'PQ8W0D0', type: 'status_page' },
                        type: 'status_page_severity',
                      },
                    ],
                    total: 3,
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          post_type: Schema.optionalKey(Schema.Literals(['incident', 'maintenance'])),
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          total: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_pages/:id/severities/:severity_id',
    describeRoute({
      tags: ['Status Pages'],
      operationId: 'getStatusPageSeverity',
      description:
        'Get a Severity for a Status Page by Status Page ID and Severity ID.\n\nScoped OAuth requires: `status_pages.read`\n',
      summary: 'Get a Status Page Severity',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ severity: Schema.optionalKey(StatusPageSeveritySchema) }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    severity: {
                      description: 'all good',
                      id: 'PIJ90N7',
                      post_type: 'incident',
                      status_page: { id: 'PQ8W0D0', type: 'status_page' },
                      type: 'status_page_severity',
                    },
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, severity_id: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_pages/:id/statuses',
    describeRoute({
      tags: ['Status Pages'],
      operationId: 'listStatusPageStatuses',
      description:
        'List Statuses for a Status Page by Status Page ID.\n\nScoped OAuth requires: `status_pages.read`\n',
      summary: 'List Status Page Statuses',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = PaginationSchema
                    const M1 = Schema.Struct({
                      statuses: Schema.optionalKey(Schema.Array(StatusPageStatusSchema)),
                    })
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    limit: 100,
                    more: false,
                    offset: 0,
                    statuses: [
                      {
                        description: 'investigating',
                        id: 'PIJ90N7',
                        post_type: 'incident',
                        self: 'https://api.pagerduty.com/status_pages/PQ8W0D0/statuses/PIJ90N7',
                        status_page: { id: 'PQ8W0D0', type: 'status_page' },
                        type: 'status_page_status',
                      },
                      {
                        description: 'detected',
                        id: 'PF9KMXH',
                        post_type: 'incident',
                        self: 'https://api.pagerduty.com/status_pages/PQ8W0D0/statuses/PF9KMXH',
                        status_page: { id: 'PQ8W0D0', type: 'status_page' },
                        type: 'status_page_status',
                      },
                      {
                        description: 'resolved',
                        id: 'PF9KMXH',
                        post_type: 'incident',
                        self: 'https://api.pagerduty.com/status_pages/PQ8W0D0/statuses/PF9KMXH',
                        status_page: { id: 'PQ8W0D0', type: 'status_page' },
                        type: 'status_page_status',
                      },
                    ],
                    total: 3,
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          post_type: Schema.optionalKey(Schema.Literals(['incident', 'maintenance'])),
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          total: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_pages/:id/statuses/:status_id',
    describeRoute({
      tags: ['Status Pages'],
      operationId: 'getStatusPageStatus',
      description:
        'Get a Status for a Status Page by Status Page ID and Status ID.\n\nScoped OAuth requires: `status_pages.read`\n',
      summary: 'Get a Status Page Status',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ status: Schema.optionalKey(StatusPageStatusSchema) }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    status: {
                      description: 'investigating',
                      id: 'PIJ90N7',
                      post_type: 'incident',
                      self: 'https://api.pagerduty.com/status_pages/PQ8W0D0/statuses/PIJ90N7',
                      status_page: { id: 'PQ8W0D0', type: 'status_page' },
                      type: 'status_page_status',
                    },
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, status_id: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_pages/:id/posts',
    describeRoute({
      tags: ['Status Pages'],
      operationId: 'listStatusPagePosts',
      description:
        'List Posts for a Status Page by Status Page ID.\n\nScoped OAuth requires: `status_pages.read`\n',
      summary: 'List Status Page Posts',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = PaginationSchema
                    const M1 = Schema.Struct({
                      posts: Schema.optionalKey(Schema.Array(StatusPagePostSchema)),
                    })
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    limit: 100,
                    more: false,
                    offset: 0,
                    posts: [
                      {
                        ends_at: '2023-12-12T11:00:00.000Z',
                        id: 'PIJ90N7',
                        post_type: 'maintenance',
                        postmortem: {
                          id: 'PWZ0PTR',
                          self: 'https://api.pagerduty.com/status_pages/PR5LMML/posts/PIJ90N7/postmortem',
                          type: 'status_page_postmortem',
                        },
                        self: 'https://api.pagerduty.com/status_pages/PR5LMML/posts/PIJ90N7',
                        starts_at: '2023-12-12T11:00:00.000Z',
                        status_page: { id: 'PR5LMML', type: 'status_page' },
                        title: 'maintenance window for database upgrade',
                        type: 'status_page_post',
                        updates: [
                          {
                            id: 'P7HUBBZ',
                            self: 'https://api.pagerduty.com/status_pages/PR5LMML/posts/PIJ90N7/post_updates/P7HUBBZ',
                            type: 'status_page_post_update',
                          },
                        ],
                      },
                    ],
                    total: 3,
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          post_type: Schema.optionalKey(Schema.Literals(['incident', 'maintenance'])),
          reviewed_status: Schema.optionalKey(Schema.Literals(['approved', 'not_reviewed'])),
          'status[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          total: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/status_pages/:id/posts',
    describeRoute({
      tags: ['Status Pages'],
      operationId: 'createStatusPagePost',
      description:
        'Create a Post for a Status Page by Status Page ID.\n\nScoped OAuth requires: `status_pages.write`\n',
      summary: 'Create a Status Page Post',
      responses: {
        '201': {
          description: 'Created',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ post: Schema.optionalKey(StatusPagePostSchema) }),
                ),
              ),
              example: {
                post: {
                  ends_at: '2023-12-12T11:00:00.000Z',
                  id: 'PIJ90N7',
                  post_type: 'maintenance',
                  postmortem: {
                    id: 'PWZ0PTR',
                    self: 'https://api.pagerduty.com/status_pages/PR5LMML/posts/PIJ90N7/postmortem',
                    type: 'status_page_postmortem',
                  },
                  self: 'https://api.pagerduty.com/status_pages/PR5LMML/posts/PIJ90N7',
                  starts_at: '2023-12-12T11:00:00.000Z',
                  status_page: { id: 'PR5LMML', type: 'status_page' },
                  title: 'maintenance window for database upgrade',
                  type: 'status_page_post',
                  updates: [
                    {
                      id: 'P7HUBBZ',
                      self: 'https://api.pagerduty.com/status_pages/PR5LMML/posts/PIJ90N7/post_updates/P7HUBBZ',
                      type: 'status_page_post_update',
                    },
                  ],
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ post: StatusPagePostPostRequestSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_pages/:id/posts/:post_id',
    describeRoute({
      tags: ['Status Pages'],
      operationId: 'getStatusPagePost',
      description:
        'Get a Post for a Status Page by Status Page ID and Post ID.\n\nScoped OAuth requires: `status_pages.read`\n',
      summary: 'Get a Status Page Post',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ post: Schema.optionalKey(StatusPagePostSchema) }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    post: {
                      ends_at: '2023-12-12T11:00:00.000Z',
                      id: 'PIJ90N7',
                      post_type: 'maintenance',
                      postmortem: {
                        id: 'PWZ0PTR',
                        self: 'https://api.pagerduty.com/status_pages/PR5LMML/posts/PIJ90N7/postmortem',
                        type: 'status_page_postmortem',
                      },
                      self: 'https://api.pagerduty.com/status_pages/PR5LMML/posts/PIJ90N7',
                      starts_at: '2023-12-12T11:00:00.000Z',
                      status_page: { id: 'PR5LMML', type: 'status_page' },
                      title: 'maintenance window for database upgrade',
                      type: 'status_page_post',
                      updates: [
                        {
                          id: 'P7HUBBZ',
                          self: 'https://api.pagerduty.com/status_pages/PR5LMML/posts/PIJ90N7/post_updates/P7HUBBZ',
                          type: 'status_page_post_update',
                        },
                      ],
                    },
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, post_id: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'include[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('status_page_post_update'))),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/status_pages/:id/posts/:post_id',
    describeRoute({
      tags: ['Status Pages'],
      operationId: 'updateStatusPagePost',
      description:
        'Update a Post for a Status Page by Status Page ID.\n\nScoped OAuth requires: `status_pages.write`\n',
      summary: 'Update a Status Page Post',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ post: Schema.optionalKey(StatusPagePostSchema) }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    post: {
                      ends_at: '2023-12-12T11:00:00.000Z',
                      post_type: 'maintenance',
                      starts_at: '2023-12-12T11:00:00.000Z',
                      status_page: { id: 'PR5LMML', type: 'status_page' },
                      title: 'maintenance window for database upgrade',
                      type: 'status_page_post',
                      updates: [
                        {
                          impacted_services: [
                            {
                              impact: { id: 'PY5OM08', type: 'status_page_impact' },
                              service: { id: 'PYHMEI3', type: 'status_page_service' },
                            },
                          ],
                          message: '<p>Message</p>',
                          update_frequency_ms: null,
                          notify_subscribers: false,
                          severity: { id: 'PY5OM08', type: 'status_page_severity' },
                          status: { id: 'P0400H4', type: 'status_page_status' },
                          type: 'status_page_post_update',
                        },
                      ],
                    },
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, post_id: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ post: StatusPagePostPutRequestSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/status_pages/:id/posts/:post_id',
    describeRoute({
      tags: ['Status Pages'],
      operationId: 'deleteStatusPagePost',
      description:
        'Delete a Post for a Status Page by Status Page ID and Post ID.\n\nScoped OAuth requires: `status_pages.write`\n',
      summary: 'Delete a Status Page Post',
      responses: {
        '204': { description: 'No Content' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, post_id: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_pages/:id/posts/:post_id/post_updates',
    describeRoute({
      tags: ['Status Pages'],
      operationId: 'listStatusPagePostUpdates',
      description:
        'List Post Updates for a Status Page by Status Page ID and Post ID.\n\nScoped OAuth requires: `status_pages.read`\n',
      summary: 'List Status Page Post Updates',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = PaginationSchema
                    const M1 = Schema.Struct({
                      post_updates: Schema.optionalKey(Schema.Array(StatusPagePostUpdateSchema)),
                    })
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    limit: 100,
                    more: false,
                    offset: 0,
                    post_updates: [
                      {
                        id: 'PXSOCH0',
                        impacted_services: [
                          {
                            impact: {
                              id: 'PY5OM08',
                              self: 'https://api.pagerduty.com/status_pages/PR5LMML/impacts/PY5OM08',
                              type: 'status_page_impact',
                            },
                            service: {
                              id: 'PYHMEI3',
                              self: 'https://api.pagerduty.com/status_pages/PR5LMML/services/PYHMEI3',
                              type: 'status_page_service',
                            },
                          },
                        ],
                        message:
                          '<p>We will be undergoing schedule maitenance at this date and time</p>',
                        notify_subscribers: false,
                        post: {
                          id: 'P6F2CJ3',
                          self: 'https://api.pagerduty.com/status_pages/PR5LMML/posts/P6F2CJ3',
                          type: 'status_page_post',
                        },
                        reported_at: '2023-12-12T10:08:19.000Z',
                        reviewed_status: 'approved',
                        self: 'https://api.pagerduty.com/status_pages/PR5LMML/posts/P6F2CJ3/post_updates/PXSOCH0',
                        severity: {
                          id: 'PY5OM08',
                          self: 'https://api.pagerduty.com/status_pages/PR5LMML/severities/PY5OM08',
                          type: 'status_page_severity',
                        },
                        status: {
                          id: 'P0400H4',
                          self: 'https://api.pagerduty.com/status_pages/PR5LMML/statuses/P0400H4',
                          type: 'status_page_status',
                        },
                        type: 'status_page_post_update',
                      },
                    ],
                    total: 1,
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, post_id: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reviewed_status: Schema.optionalKey(Schema.Literals(['approved', 'not_reviewed'])),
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          total: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/status_pages/:id/posts/:post_id/post_updates',
    describeRoute({
      tags: ['Status Pages'],
      operationId: 'createStatusPagePostUpdate',
      description:
        'Create a Post Update for a Post by Post ID.\n\nScoped OAuth requires: `status_pages.write`\n',
      summary: 'Create a Status Page Post Update',
      responses: {
        '201': {
          description: 'Created',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ post_update: Schema.optionalKey(StatusPagePostUpdateSchema) }),
                ),
              ),
              example: {
                post_update: {
                  id: 'PXSOCH0',
                  impacted_services: [
                    {
                      impact: {
                        id: 'PY5OM08',
                        self: 'https://api.pagerduty.com/status_pages/PR5LMML/impacts/PY5OM08',
                        type: 'status_page_impact',
                      },
                      service: {
                        id: 'PYHMEI3',
                        self: 'https://api.pagerduty.com/status_pages/PR5LMML/services/PYHMEI3',
                        type: 'status_page_service',
                      },
                    },
                  ],
                  message: '<p>We will be undergoing schedule maitenance at this date and time</p>',
                  notify_subscribers: false,
                  post: {
                    id: 'P6F2CJ3',
                    self: 'https://api.pagerduty.com/status_pages/PR5LMML/posts/P6F2CJ3',
                    type: 'status_page_post',
                  },
                  reported_at: '2023-12-12T10:08:19.000Z',
                  self: 'https://api.pagerduty.com/status_pages/PR5LMML/posts/P6F2CJ3/post_updates/PXSOCH0',
                  severity: {
                    id: 'P6F2CJ4',
                    self: 'https://api.pagerduty.com/status_pages/PR5LMML/severities/P6F2CJ4',
                    type: 'status_page_severity',
                  },
                  status: {
                    id: 'P6F2CJ3',
                    self: 'https://api.pagerduty.com/status_pages/PR5LMML/statuses/P6F2CJ3',
                    type: 'status_page_status',
                  },
                  type: 'status_page_post_update',
                  update_frequency_ms: 300000,
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, post_id: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ post_update: StatusPagePostUpdateRequestSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_pages/:id/posts/:post_id/post_updates/:post_update_id',
    describeRoute({
      tags: ['Status Pages'],
      operationId: 'getPostUpdate',
      description:
        'Get a Post Update for a Post by Post ID and Post Update ID.\n\nScoped OAuth requires: `status_pages.read`\n',
      summary: 'Get a Status Page Post Update',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ post_update: Schema.optionalKey(StatusPagePostUpdateSchema) }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    post_update: {
                      id: 'PXSOCH0',
                      impacted_services: [
                        {
                          impact: {
                            id: 'PY5OM08',
                            self: 'https://api.pagerduty.com/status_pages/PR5LMML/impacts/PY5OM08',
                            type: 'status_page_impact',
                          },
                          service: {
                            id: 'PYHMEI3',
                            self: 'https://api.pagerduty.com/status_pages/PR5LMML/services/PYHMEI3',
                            type: 'status_page_service',
                          },
                        },
                      ],
                      message:
                        '<p>We will be undergoing schedule maitenance at this date and time</p>',
                      notify_subscribers: false,
                      post: {
                        id: 'P6F2CJ3',
                        self: 'https://api.pagerduty.com/status_pages/PR5LMML/posts/P6F2CJ3',
                        type: 'status_page_post',
                      },
                      reported_at: '2023-12-12T10:08:19.000Z',
                      self: 'https://api.pagerduty.com/status_pages/PR5LMML/posts/P6F2CJ3/post_updates/PXSOCH0',
                      severity: {
                        id: 'P6F2CJ4',
                        self: 'https://api.pagerduty.com/status_pages/PR5LMML/severities/P6F2CJ4',
                        type: 'status_page_severity',
                      },
                      status: {
                        id: 'P6F2CJ3',
                        self: 'https://api.pagerduty.com/status_pages/PR5LMML/statuses/P6F2CJ3',
                        type: 'status_page_status',
                      },
                      type: 'status_page_post_update',
                      update_frequency_ms: 300000,
                    },
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, post_id: Schema.String, post_update_id: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/status_pages/:id/posts/:post_id/post_updates/:post_update_id',
    describeRoute({
      tags: ['Status Pages'],
      operationId: 'updateStatusPagePostUpdate',
      description:
        'Update a Post Update for a Post by Post ID and Post Update ID.\n\nScoped OAuth requires: `status_pages.write`\n',
      summary: 'Update a Status Page Post Update',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ post_update: Schema.optionalKey(StatusPagePostUpdateSchema) }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    post_update: {
                      id: 'PXSOCH0',
                      impacted_services: [
                        {
                          impact: {
                            id: 'PY5OM08',
                            self: 'https://api.pagerduty.com/status_pages/PR5LMML/impacts/PY5OM08',
                            type: 'status_page_impact',
                          },
                          service: {
                            id: 'PYHMEI3',
                            self: 'https://api.pagerduty.com/status_pages/PR5LMML/services/PYHMEI3',
                            type: 'status_page_service',
                          },
                        },
                      ],
                      message:
                        '<p>We will be undergoing schedule maitenance at this date and time</p>',
                      notify_subscribers: false,
                      post: {
                        id: 'P6F2CJ3',
                        self: 'https://api.pagerduty.com/status_pages/PR5LMML/posts/P6F2CJ3',
                        type: 'status_page_post',
                      },
                      reported_at: '2023-12-12T10:08:19.000Z',
                      self: 'https://api.pagerduty.com/status_pages/PR5LMML/posts/P6F2CJ3/post_updates/PXSOCH0',
                      severity: {
                        id: 'P6F2CJ4',
                        self: 'https://api.pagerduty.com/status_pages/PR5LMML/severities/P6F2CJ4',
                        type: 'status_page_severity',
                      },
                      status: {
                        id: 'P6F2CJ3',
                        self: 'https://api.pagerduty.com/status_pages/PR5LMML/statuses/P6F2CJ3',
                        type: 'status_page_status',
                      },
                      type: 'status_page_post_update',
                      update_frequency_ms: 300000,
                    },
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, post_id: Schema.String, post_update_id: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ post_update: StatusPagePostUpdateRequestSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/status_pages/:id/posts/:post_id/post_updates/:post_update_id',
    describeRoute({
      tags: ['Status Pages'],
      operationId: 'deleteStatusPagePostUpdate',
      description:
        'Delete a Post Update for a Post by Post ID and Post Update ID.\n\nScoped OAuth requires: `status_pages.write`\n',
      summary: 'Delete a Status Page Post Update',
      responses: {
        '204': { description: 'No Content' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, post_id: Schema.String, post_update_id: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_pages/:id/posts/:post_id/postmortem',
    describeRoute({
      tags: ['Status Pages'],
      operationId: 'getPostmortem',
      description:
        'Get a Postmortem for a Post by Post ID.\n\nScoped OAuth requires: `status_pages.read`\n',
      summary: 'Get a Post Postmortem',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ postmortem: Schema.optionalKey(StatusPagePostmortemSchema) }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    postmortem: {
                      id: 'PIJ90N7',
                      message: '<p>Something wrong happened and this is a postmortem.<p>',
                      notify_subscribers: true,
                      post: {
                        id: 'P6F2CJ3',
                        self: 'https://api.pagerduty.com/status_pages/PR5LMML/posts/P6F2CJ3',
                        type: 'status_page_post',
                      },
                      reported_at: '2023-09-13T10:34:04.000Z',
                      self: 'https://api.pagerduty.com/status_pages/PR5LMML/posts/P6F2CJ3/postmortem',
                      type: 'status_page_post_postmortem',
                    },
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, post_id: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/status_pages/:id/posts/:post_id/postmortem',
    describeRoute({
      tags: ['Status Pages'],
      operationId: 'createOrUpdateStatusPagePostmortem',
      description:
        'Create or Update a Postmortem for a Post by Post ID.\n\nScoped OAuth requires: `status_pages.write`\n',
      summary: 'Create or Update a Post Postmortem',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ postmortem: Schema.optionalKey(StatusPagePostmortemSchema) }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    postmortem: {
                      id: 'PIJ90N7',
                      message: '<p>Something wrong happened and this is a postmortem.<p>',
                      notify_subscribers: true,
                      post: {
                        id: 'P6F2CJ3',
                        self: 'https://api.pagerduty.com/status_pages/PR5LMML/posts/P6F2CJ3',
                        type: 'status_page_post',
                      },
                      reported_at: '2023-09-13T10:34:04.000Z',
                      self: 'https://api.pagerduty.com/status_pages/PR5LMML/posts/P6F2CJ3/postmortem',
                      type: 'status_page_post_postmortem',
                    },
                  },
                },
              },
            },
          },
        },
        '201': {
          description: 'Created',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ postmortem: Schema.optionalKey(StatusPagePostmortemSchema) }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    postmortem: {
                      id: 'PIJ90N7',
                      message: '<p>Something wrong happened and this is a postmortem.<p>',
                      notify_subscribers: true,
                      post: {
                        id: 'P6F2CJ3',
                        self: 'https://api.pagerduty.com/status_pages/PR5LMML/posts/P6F2CJ3',
                        type: 'status_page_post',
                      },
                      reported_at: '2023-09-13T10:34:04.000Z',
                      self: 'https://api.pagerduty.com/status_pages/PR5LMML/posts/P6F2CJ3/postmortem',
                      type: 'status_page_post_postmortem',
                    },
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, post_id: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ postmortem: StatusPagePostmortemRequestSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/status_pages/:id/posts/:post_id/postmortem',
    describeRoute({
      tags: ['Status Pages'],
      operationId: 'deleteStatusPagePostmortem',
      description:
        'Delete a Postmortem for a Post by Post ID.\n\nScoped OAuth requires: `status_pages.write`\n',
      summary: 'Delete a Post Postmortem',
      responses: {
        '204': { description: 'No Content' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, post_id: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_pages/:id/subscriptions',
    describeRoute({
      tags: ['Status Pages'],
      operationId: 'listStatusPageSubscriptions',
      description:
        'List Subscriptions for a Status Page by Status Page ID.\n\nScoped OAuth requires: `status_pages.read`\n',
      summary: 'List Status Page Subscriptions',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = PaginationSchema
                    const M1 = Schema.Struct({
                      subscriptions: Schema.optionalKey(Schema.Array(StatusPageSubscriptionSchema)),
                    })
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    limit: 100,
                    more: false,
                    offset: 0,
                    subscriptions: [
                      {
                        channel: 'email',
                        contact: 'address@email.example',
                        id: 'PWZ0PTR',
                        self: 'https://api.pagerduty.com/status_pages/PIJ90N7/subscriptions/PWZ0PTR',
                        status: 'active',
                        status_page: { id: 'PIJ90N7', type: 'status_page' },
                        subscribable_object: { id: 'PIJ90N7', type: 'status_page' },
                        type: 'status_page_susbcription',
                      },
                    ],
                    total: 1,
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(Schema.Literals(['active', 'pending', 'suspended'])),
          channel: Schema.optionalKey(Schema.Literals(['webhook', 'email', 'slack'])),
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          total: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/status_pages/:id/subscriptions',
    describeRoute({
      tags: ['Status Pages'],
      operationId: 'createStatusPageSubscription',
      description:
        'Create a Subscription for a Status Page by Status Page ID.\n\nScoped OAuth requires: `status_pages.write`\n',
      summary: 'Create a Status Page Subscription',
      responses: {
        '201': {
          description: 'Created',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ subscription: Schema.optionalKey(StatusPageSubscriptionSchema) }),
                ),
              ),
              example: {
                subscription: {
                  channel: 'email',
                  contact: 'address@email.example',
                  id: 'PWZ0PTR',
                  self: 'https://api.pagerduty.com/status_pages/PIJ90N7/subscriptions/PWZ0PTR',
                  status: 'active',
                  status_page: { id: 'PIJ90N7', type: 'status_page' },
                  subscribable_object: { id: 'PSX4LJI', type: 'status_page_service' },
                  type: 'status_page_subscription',
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription: Schema.Struct({
            channel: Schema.Literals(['webhook', 'email']).annotate({
              description: 'The channel of the Subscription.',
            }),
            contact: Schema.String.annotate({
              description: "The subscriber's contact - email address or webhook URL.",
            }),
            status_page: Schema.Struct({
              id: Schema.String.annotate({ description: 'The id of the status page.' }),
              type: Schema.String.annotate({
                description: 'A string that determines the schema of the object.',
              }),
            }).annotate({ description: 'Status Page' }),
            subscribable_object: Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The ID of the subscribed entity for a given subscription.',
                }),
              ),
              type: Schema.optionalKey(
                Schema.Literals([
                  'status_page',
                  'status_page_service',
                  'status_page_post',
                ]).annotate({
                  description: 'The type of the subscribed entity for a given subscription.',
                }),
              ),
            }).annotate({ description: 'The subscribed entity for a given subscription.' }),
            type: Schema.String.annotate({
              description: 'A string that determines the schema of the object.',
            }),
          }).annotate({ description: 'Request schema for creating a StatusPageSubscription.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_pages/:id/subscriptions/:subscription_id',
    describeRoute({
      tags: ['Status Pages'],
      operationId: 'getStatusPageSubscription',
      description:
        'Get a Subscription for a Status Page by Status Page ID and Subscription ID.\n\nScoped OAuth requires: `status_pages.read`\n',
      summary: 'Get a Status Page Subscription',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ subscription: Schema.optionalKey(StatusPageSubscriptionSchema) }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    subscription: {
                      channel: 'email',
                      contact: 'address@email.example',
                      id: 'PWZ0PTR',
                      self: 'https://api.pagerduty.com/status_pages/PIJ90N7/subscriptions/PWZ0PTR',
                      status: 'active',
                      status_page: { id: 'PIJ90N7', type: 'status_page' },
                      subscribable_object: { id: 'PSX4LJI', type: 'status_page_service' },
                      type: 'status_page_subscription',
                    },
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, subscription_id: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/status_pages/:id/subscriptions/:subscription_id',
    describeRoute({
      tags: ['Status Pages'],
      operationId: 'deleteStatusPageSubscription',
      description:
        'Delete a Subscription for a Status Page by Status Page ID and Subscription ID.\n\nScoped OAuth requires: `status_pages.write`\n',
      summary: 'Delete a Status Page Subscription',
      responses: {
        '204': { description: 'No Content' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, subscription_id: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
