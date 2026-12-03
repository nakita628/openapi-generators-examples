import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  StandardSchema,
  StandardAppliedSchema,
  StandardInclusionExclusionSchema,
  ForbiddenResponse,
  TooManyRequestsResponse,
  UnauthorizedResponse,
  UnprocessableEntityResponse,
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
                toStandardSchemaV1(
                  Type.Object({ standards: Type.Optional(Type.Array(StandardSchema)) }),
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
      toStandardSchemaV1(
        Type.Object({
          active: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          resource_type: Type.Optional(Type.Literal('technical_service')),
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
              schema: resolver(toStandardSchemaV1(StandardSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          active: Type.Optional(Type.Boolean()),
          values: Type.Optional(Type.Object({ regex: Type.Optional(Type.String()) })),
          description: Type.Optional(Type.String()),
          inclusions: Type.Optional(Type.Array(StandardInclusionExclusionSchema)),
          exclusions: Type.Optional(Type.Array(StandardInclusionExclusionSchema)),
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
                toStandardSchemaV1(
                  Type.Object({ resources: Type.Optional(Type.Array(StandardAppliedSchema)) }),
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
      toStandardSchemaV1(Type.Object({ resource_type: Type.Literal('technical_services') })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ ids: Type.Array(Type.String()) }))),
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
              schema: resolver(toStandardSchemaV1(StandardAppliedSchema)),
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
      toStandardSchemaV1(
        Type.Object({ id: Type.String(), resource_type: Type.Literal('technical_services') }),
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
