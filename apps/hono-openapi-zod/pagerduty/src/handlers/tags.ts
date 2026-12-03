import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  TagSchema,
  EntityReferenceSchema,
  PaginationSchema,
  ArgumentErrorResponse,
  ForbiddenResponse,
  NotFoundResponse,
  TooManyRequestsResponse,
  UnauthorizedResponse,
} from '../components'

export const tagsHandler = new Hono()
  .get(
    '/tags',
    describeRoute({
      tags: ['Tags'],
      operationId: 'listTags',
      description:
        "List all of your account's tags.\n\nA Tag is applied to Escalation Policies, Teams or Users and can be used to filter them.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#tags)\n\nScoped OAuth requires: `tags.read`\n",
      summary: 'List tags',
      responses: {
        '200': {
          description: 'An array of tags names.',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(PaginationSchema, z.object({ tags: z.array(TagSchema) })),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    tags: [
                      {
                        type: 'tag',
                        summary: 'Batman',
                        self: 'https://api.pagerduty.com/tags/P5IYCNZ',
                        label: 'Batman',
                        id: 'P5IYCNZ',
                        html_url: null,
                      },
                    ],
                    limit: 100,
                    offset: 0,
                    total: 1,
                    more: false,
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
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
        query: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tags',
    describeRoute({
      tags: ['Tags'],
      operationId: 'createTags',
      description:
        'Create a Tag.\n\nA Tag is applied to Escalation Policies, Teams or Users and can be used to filter them.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#tags)\n\nScoped OAuth requires: `tags.write`\n',
      summary: 'Create a tag',
      responses: {
        '201': {
          description: 'The tag that was created.',
          content: {
            'application/json': {
              schema: resolver(z.object({ tag: TagSchema })),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    tag: {
                      type: 'tag',
                      summary: 'Batman',
                      self: 'https://api.pagerduty.com/tags/P5IYCNZ',
                      label: 'Batman',
                      id: 'P5IYCNZ',
                      html_url: null,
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
        '429': TooManyRequestsResponse,
      },
    }),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    validator('json', z.object({ tag: TagSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tags/:id',
    describeRoute({
      tags: ['Tags'],
      operationId: 'getTag',
      description:
        'Get details about an existing Tag.\n\nA Tag is applied to Escalation Policies, Teams or Users and can be used to filter them.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#tags)\n\nScoped OAuth requires: `tags.read`\n',
      summary: 'Get a tag',
      responses: {
        '200': {
          description: 'The tag requested.',
          content: {
            'application/json': {
              schema: resolver(z.object({ tag: TagSchema })),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    tag: {
                      type: 'tag',
                      summary: 'Batman',
                      self: 'https://api.pagerduty.com/tags/P5IYCNZ',
                      label: 'Batman',
                      id: 'P5IYCNZ',
                      html_url: null,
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tags/:id',
    describeRoute({
      tags: ['Tags'],
      operationId: 'deleteTag',
      description:
        'Remove an existing Tag.\n\nA Tag is applied to Escalation Policies, Teams or Users and can be used to filter them.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#tags)\n\nScoped OAuth requires: `tags.write`\n',
      summary: 'Delete a tag',
      responses: {
        '204': { description: 'The tag was deleted successfully.' },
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tags/:id/:entity_type',
    describeRoute({
      tags: ['Tags'],
      operationId: 'getTagsByEntityType',
      description:
        'Get related Users, Teams or Escalation Policies for the Tag.\n\nA Tag is applied to Escalation Policies, Teams or Users and can be used to filter them.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#tags)\n\nScoped OAuth requires: `tags.read`\n',
      summary: 'Get connected entities',
      responses: {
        '200': {
          description: 'An array of connected entities.',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  PaginationSchema,
                  z.object({
                    users: z.array(EntityReferenceSchema).exactOptional(),
                    teams: z.array(EntityReferenceSchema).exactOptional(),
                    escalation_policies: z.array(EntityReferenceSchema).exactOptional(),
                  }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    users: [
                      { id: 'PXPGF42', type: 'user_reference' },
                      { id: 'PAM4FGS', type: 'user_reference' },
                    ],
                    limit: 100,
                    offset: 0,
                    total: 2,
                    more: false,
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
      z.object({ id: z.string(), entity_type: z.enum(['users', 'teams', 'escalation_policies']) }),
    ),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
