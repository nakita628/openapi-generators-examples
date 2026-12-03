import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  StandardSchema,
  StandardAppliedSchema,
  StandardInclusionExclusionSchema,
  ForbiddenResponse,
  TooManyRequestsResponse,
  UnauthorizedResponse,
  UnprocessableEntityResponse,
} from '../components'

export const standardsHandler = new Hono()
  .get(
    '/standards',
    describeRoute({
      tags: ['Standards'],
      operationId: 'listStandards',
      summary: 'List Standards',
      description: 'Get all standards of an account.\n\nScoped OAuth requires: `standards.read`\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ standards: Schema.optionalKey(Schema.Array(StandardSchema)) }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    standards: [
                      {
                        active: true,
                        description:
                          'A description provides critical context about what a service represents or is used for to inform team members and responders. The description should be kept concise and understandable by those without deep knowledge of the service.',
                        exclusions: [],
                        id: '01CXX38Q0U8XKHO4LNKXUJTBFG',
                        inclusions: [{ type: 'technical_service_reference', id: 'P0CPWBO' }],
                        name: 'Service has a description',
                        resource_type: 'technical_service',
                        type: 'has_technical_service_description',
                      },
                      {
                        active: true,
                        description:
                          'Ensure that no incident goes unaddressed, even if the on-call responder on the first level of the escalation policy is unavailable.',
                        exclusions: [],
                        id: '01CXX38Q0Y8D9IYFAEDCH5F53L',
                        inclusions: [],
                        name: 'Service has an escalation policy with 2 or more unique levels',
                        resource_type: 'technical_service',
                        type: 'minimum_escalation_policy_rule_depth',
                      },
                      {
                        active: true,
                        description:
                          'Extensions or add-ons streamline incident response and communication processes by connecting PagerDuty services to other tools that matter to your incident management workflow.',
                        exclusions: [],
                        id: '01CXX38Q11T19P0K1GFKHUZJ35',
                        inclusions: [],
                        name: 'Service has an extension or add-on (e.g. Slack, etc.)',
                        resource_type: 'technical_service',
                        type: 'minimum_outbound_integrations',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          active: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          resource_type: Schema.optionalKey(Schema.Literal('technical_service')),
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
    '/standards/:id',
    describeRoute({
      tags: ['Standards'],
      summary: 'Update a standard',
      operationId: 'updateStandard',
      description: 'Updates a standard\n\nScoped OAuth requires: `standards.write`\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StandardSchema)),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    active: false,
                    description:
                      'A description provides critical context about what a service represents or is used for to inform team members and responders. The description should be kept concise and understandable by those without deep knowledge of the service.',
                    exclusions: [],
                    id: '01CXX38Q0U8XKHO4LNKXUJTBFG',
                    inclusions: [],
                    name: 'Service has a description',
                    resource_type: 'technical_service',
                    type: 'has_technical_service_description',
                  },
                },
              },
            },
          },
        },
        '400': UnprocessableEntityResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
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
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          active: Schema.optionalKey(Schema.Boolean),
          values: Schema.optionalKey(Schema.Struct({ regex: Schema.optionalKey(Schema.String) })),
          description: Schema.optionalKey(Schema.String),
          inclusions: Schema.optionalKey(Schema.Array(StandardInclusionExclusionSchema)),
          exclusions: Schema.optionalKey(Schema.Array(StandardInclusionExclusionSchema)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/standards/scores/:resource_type',
    describeRoute({
      tags: ['Standards'],
      summary: "List resources' standards scores",
      operationId: 'listResourceStandardsManyServices',
      description:
        'List standards applied to a set of resources\n\nScoped OAuth requires: `standards.read`\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    resources: Schema.optionalKey(Schema.Array(StandardAppliedSchema)),
                  }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    resources: [
                      {
                        resource_id: 'P0CPWBO',
                        resource_type: 'technical_service',
                        score: { passing: 1, total: 1 },
                        standards: [
                          {
                            active: true,
                            description:
                              'A description provides critical context about what a service represents or is used for to inform team members and responders. The description should be kept concise and understandable by those without deep knowledge of the service.',
                            id: '01CXX38Q0U8XKHO4LNKXUJTBFG',
                            pass: true,
                            name: 'Service has a description',
                            type: 'has_technical_service_description',
                          },
                        ],
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ resource_type: Schema.Literal('technical_services') }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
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
  .get(
    '/standards/scores/:resource_type/:id',
    describeRoute({
      tags: ['Standards'],
      summary: "List a resource's standards scores",
      operationId: 'listResourceStandards',
      description:
        'List standards applied to a specific resource\n\nScoped OAuth requires: `standards.read`\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StandardAppliedSchema)),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    resource_id: 'P0CPWBO',
                    resource_type: 'technical_service',
                    score: { passing: 1, total: 1 },
                    standards: [
                      {
                        active: true,
                        description:
                          'A description provides critical context about what a service represents or is used for to inform team members and responders. The description should be kept concise and understandable by those without deep knowledge of the service.',
                        id: '01CXX38Q0U8XKHO4LNKXUJTBFG',
                        pass: true,
                        name: 'Service has a description',
                        type: 'has_technical_service_description',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, resource_type: Schema.Literal('technical_services') }),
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
