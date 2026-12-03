import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              schema: resolver(z.object({ standards: z.array(StandardSchema).exactOptional() })),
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
      z.object({
        active: z.stringbool().exactOptional(),
        resource_type: z.literal('technical_service').exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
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
              schema: resolver(StandardSchema),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    validator(
      'json',
      z.object({
        active: z.boolean().exactOptional(),
        values: z.object({ regex: z.string().exactOptional() }).exactOptional(),
        description: z.string().exactOptional(),
        inclusions: z.array(StandardInclusionExclusionSchema).exactOptional(),
        exclusions: z.array(StandardInclusionExclusionSchema).exactOptional(),
      }),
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
                z.object({ resources: z.array(StandardAppliedSchema).exactOptional() }),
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
    validator('param', z.object({ resource_type: z.literal('technical_services') })),
    validator(
      'query',
      z.object({
        ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    validator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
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
              schema: resolver(StandardAppliedSchema),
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
      z.object({ id: z.string(), resource_type: z.literal('technical_services') }),
    ),
    validator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
