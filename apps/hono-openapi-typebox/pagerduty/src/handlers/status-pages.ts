import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
                toStandardSchemaV1(
                  Type.Intersect([
                    PaginationSchema,
                    Type.Object({ status_pages: Type.Optional(Type.Array(StatusPageSchema)) }),
                  ]),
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
      toStandardSchemaV1(
        Type.Object({
          status_page_type: Type.Optional(
            Type.Union([
              Type.Literal('public'),
              Type.Literal('private'),
              Type.Literal('audience_specific'),
            ]),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          total: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    PaginationSchema,
                    Type.Object({ impacts: Type.Optional(Type.Array(StatusPageImpactSchema)) }),
                  ]),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          post_type: Type.Optional(
            Type.Union([Type.Literal('incident'), Type.Literal('maintenance')]),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          total: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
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
                toStandardSchemaV1(Type.Object({ impact: Type.Optional(StatusPageImpactSchema) })),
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
      toStandardSchemaV1(Type.Object({ id: Type.String(), impact_id: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    PaginationSchema,
                    Type.Object({ services: Type.Optional(Type.Array(StatusPageServiceSchema)) }),
                  ]),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          total: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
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
                toStandardSchemaV1(
                  Type.Object({ service: Type.Optional(StatusPageServiceSchema) }),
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
      toStandardSchemaV1(Type.Object({ id: Type.String(), service_id: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    PaginationSchema,
                    Type.Object({
                      severities: Type.Optional(Type.Array(StatusPageSeveritySchema)),
                    }),
                  ]),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          post_type: Type.Optional(
            Type.Union([Type.Literal('incident'), Type.Literal('maintenance')]),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          total: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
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
                toStandardSchemaV1(
                  Type.Object({ severity: Type.Optional(StatusPageSeveritySchema) }),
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
      toStandardSchemaV1(Type.Object({ id: Type.String(), severity_id: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    PaginationSchema,
                    Type.Object({ statuses: Type.Optional(Type.Array(StatusPageStatusSchema)) }),
                  ]),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          post_type: Type.Optional(
            Type.Union([Type.Literal('incident'), Type.Literal('maintenance')]),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          total: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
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
                toStandardSchemaV1(Type.Object({ status: Type.Optional(StatusPageStatusSchema) })),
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
      toStandardSchemaV1(Type.Object({ id: Type.String(), status_id: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    PaginationSchema,
                    Type.Object({ posts: Type.Optional(Type.Array(StatusPagePostSchema)) }),
                  ]),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          post_type: Type.Optional(
            Type.Union([Type.Literal('incident'), Type.Literal('maintenance')]),
          ),
          reviewed_status: Type.Optional(
            Type.Union([Type.Literal('approved'), Type.Literal('not_reviewed')]),
          ),
          'status[]': Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          total: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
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
                toStandardSchemaV1(Type.Object({ post: Type.Optional(StatusPagePostSchema) })),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ post: StatusPagePostPostRequestSchema }))),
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
                toStandardSchemaV1(Type.Object({ post: Type.Optional(StatusPagePostSchema) })),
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
      toStandardSchemaV1(Type.Object({ id: Type.String(), post_id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'include[]': Type.Optional(Type.Array(Type.Literal('status_page_post_update'))),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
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
                toStandardSchemaV1(Type.Object({ post: Type.Optional(StatusPagePostSchema) })),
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
      toStandardSchemaV1(Type.Object({ id: Type.String(), post_id: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ post: StatusPagePostPutRequestSchema }))),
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
      toStandardSchemaV1(Type.Object({ id: Type.String(), post_id: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    PaginationSchema,
                    Type.Object({
                      post_updates: Type.Optional(Type.Array(StatusPagePostUpdateSchema)),
                    }),
                  ]),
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
      toStandardSchemaV1(Type.Object({ id: Type.String(), post_id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          reviewed_status: Type.Optional(
            Type.Union([Type.Literal('approved'), Type.Literal('not_reviewed')]),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          total: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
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
                toStandardSchemaV1(
                  Type.Object({ post_update: Type.Optional(StatusPagePostUpdateSchema) }),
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
      toStandardSchemaV1(Type.Object({ id: Type.String(), post_id: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ post_update: StatusPagePostUpdateRequestSchema })),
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
                toStandardSchemaV1(
                  Type.Object({ post_update: Type.Optional(StatusPagePostUpdateSchema) }),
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
      toStandardSchemaV1(
        Type.Object({ id: Type.String(), post_id: Type.String(), post_update_id: Type.String() }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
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
                toStandardSchemaV1(
                  Type.Object({ post_update: Type.Optional(StatusPagePostUpdateSchema) }),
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
      toStandardSchemaV1(
        Type.Object({ id: Type.String(), post_id: Type.String(), post_update_id: Type.String() }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ post_update: StatusPagePostUpdateRequestSchema })),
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
      toStandardSchemaV1(
        Type.Object({ id: Type.String(), post_id: Type.String(), post_update_id: Type.String() }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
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
                toStandardSchemaV1(
                  Type.Object({ postmortem: Type.Optional(StatusPagePostmortemSchema) }),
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
      toStandardSchemaV1(Type.Object({ id: Type.String(), post_id: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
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
                toStandardSchemaV1(
                  Type.Object({ postmortem: Type.Optional(StatusPagePostmortemSchema) }),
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
                toStandardSchemaV1(
                  Type.Object({ postmortem: Type.Optional(StatusPagePostmortemSchema) }),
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
      toStandardSchemaV1(Type.Object({ id: Type.String(), post_id: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ postmortem: StatusPagePostmortemRequestSchema })),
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
      toStandardSchemaV1(Type.Object({ id: Type.String(), post_id: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    PaginationSchema,
                    Type.Object({
                      subscriptions: Type.Optional(Type.Array(StatusPageSubscriptionSchema)),
                    }),
                  ]),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          status: Type.Optional(
            Type.Union([
              Type.Literal('active'),
              Type.Literal('pending'),
              Type.Literal('suspended'),
            ]),
          ),
          channel: Type.Optional(
            Type.Union([Type.Literal('webhook'), Type.Literal('email'), Type.Literal('slack')]),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          total: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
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
                toStandardSchemaV1(
                  Type.Object({ subscription: Type.Optional(StatusPageSubscriptionSchema) }),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          subscription: Type.Object(
            {
              channel: Type.Union([Type.Literal('webhook'), Type.Literal('email')], {
                description: 'The channel of the Subscription.',
              }),
              contact: Type.String({
                description: "The subscriber's contact - email address or webhook URL.",
              }),
              status_page: Type.Object(
                {
                  id: Type.String({ description: 'The id of the status page.' }),
                  type: Type.String({
                    description: 'A string that determines the schema of the object.',
                  }),
                },
                { description: 'Status Page' },
              ),
              subscribable_object: Type.Object(
                {
                  id: Type.Optional(
                    Type.String({
                      description: 'The ID of the subscribed entity for a given subscription.',
                    }),
                  ),
                  type: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal('status_page'),
                        Type.Literal('status_page_service'),
                        Type.Literal('status_page_post'),
                      ],
                      {
                        description: 'The type of the subscribed entity for a given subscription.',
                      },
                    ),
                  ),
                },
                { description: 'The subscribed entity for a given subscription.' },
              ),
              type: Type.String({
                description: 'A string that determines the schema of the object.',
              }),
            },
            { description: 'Request schema for creating a StatusPageSubscription.' },
          ),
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
                toStandardSchemaV1(
                  Type.Object({ subscription: Type.Optional(StatusPageSubscriptionSchema) }),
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
      toStandardSchemaV1(Type.Object({ id: Type.String(), subscription_id: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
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
      toStandardSchemaV1(Type.Object({ id: Type.String(), subscription_id: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
