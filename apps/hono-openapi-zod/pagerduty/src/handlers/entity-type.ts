import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  TagSchema,
  PaginationSchema,
  ArgumentErrorResponse,
  ForbiddenResponse,
  TooManyRequestsResponse,
  UnauthorizedResponse,
} from '../components'

export const entityTypeHandler = new Hono()
  .post(
    '/:entity_type/:id/change_tags',
    describeRoute({
      tags: ['Tags'],
      operationId: 'createEntityTypeByIdChangeTags',
      description:
        'Assign existing or new tags.\n\nA Tag is applied to Escalation Policies, Teams or Users and can be used to filter them.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#tags)\n\nScoped OAuth requires: `tags.write`\n',
      summary: 'Assign tags',
      responses: {
        '200': {
          description: 'The tags were added and/or removed.',
          content: {
            'application/json': {
              schema: resolver(z.object({})),
              examples: {
                response: {
                  summary: 'Request Example',
                  value: {
                    add: [
                      { type: 'tag', label: 'Batman' },
                      { type: 'tag_reference', id: 'P5IYCNZ' },
                    ],
                    remove: [
                      { type: 'tag_reference', id: 'POE7RY8' },
                      { type: 'tag_reference', id: 'PG68P1M' },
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
        '429': TooManyRequestsResponse,
      },
    }),
    validator(
      'param',
      z.object({ entity_type: z.enum(['users', 'teams', 'escalation_policies']), id: z.string() }),
    ),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    validator(
      'json',
      z
        .object({
          add: z
            .array(
              z.object({
                type: z.enum(['tag', 'tag_reference']),
                label: z
                  .string()
                  .max(191)
                  .meta({ description: 'The label of the tag. Should be used when type is "tag".' })
                  .exactOptional(),
                id: z
                  .string()
                  .meta({
                    description: 'The id of the tag. Should be used when type is "tag_reference".',
                    readOnly: true,
                  })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                'Array of tags and/or tag references to add to the entity.\nFor elements with type `tag_reference`, the tag with the corresponding `id` is added to the entity.\nFor elements with type `tag`, if there is an existing tag with the given\nlabel that tag is added to the entity. If there is no existing tag with that label and the user has permission\nto create tags, a new tag is created with that label and assigned to the entity.\n',
            })
            .exactOptional(),
          remove: z
            .array(
              z.object({
                type: z.literal('tag_reference'),
                id: z.string().meta({ description: 'The id of the tag', readOnly: true }),
              }),
            )
            .meta({ description: 'Array of tag references to remove from the entity.' })
            .exactOptional(),
        })
        .meta({ description: 'Tags to add to or remove from the entity.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:entity_type/:id/tags',
    describeRoute({
      tags: ['Tags'],
      operationId: 'getEntityTypeByIdTags',
      description:
        'Get related tags for Users, Teams or Escalation Policies.\n\nA Tag is applied to Escalation Policies, Teams or Users and can be used to filter them.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#tags)\n\nScoped OAuth requires: `tags.read`\n',
      summary: 'Get tags for entities',
      responses: {
        '200': {
          description: 'An array of tags.',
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
      'param',
      z.object({ entity_type: z.enum(['users', 'teams', 'escalation_policies']), id: z.string() }),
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
