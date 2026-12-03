import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              schema: resolver(v.object({})),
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
      v.object({
        entity_type: v.picklist(['users', 'teams', 'escalation_policies']),
        id: v.string(),
      }),
    ),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            add: v.pipe(
              v.array(
                v.object({
                  type: v.picklist(['tag', 'tag_reference']),
                  label: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(191)),
                      v.description('The label of the tag. Should be used when type is "tag".'),
                    ),
                  ),
                  id: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'The id of the tag. Should be used when type is "tag_reference".',
                      ),
                      v.metadata({ readOnly: true }),
                    ),
                  ),
                }),
              ),
              v.description(
                'Array of tags and/or tag references to add to the entity.\nFor elements with type `tag_reference`, the tag with the corresponding `id` is added to the entity.\nFor elements with type `tag`, if there is an existing tag with the given\nlabel that tag is added to the entity. If there is no existing tag with that label and the user has permission\nto create tags, a new tag is created with that label and assigned to the entity.\n',
              ),
            ),
            remove: v.pipe(
              v.array(
                v.object({
                  type: v.literal('tag_reference'),
                  id: v.pipe(
                    v.string(),
                    v.description('The id of the tag'),
                    v.metadata({ readOnly: true }),
                  ),
                }),
              ),
              v.description('Array of tag references to remove from the entity.'),
            ),
          }),
        ),
        v.description('Tags to add to or remove from the entity.'),
      ),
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
                v.intersect([PaginationSchema, v.object({ tags: v.array(TagSchema) })]),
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
      v.object({
        entity_type: v.picklist(['users', 'teams', 'escalation_policies']),
        id: v.string(),
      }),
    ),
    validator(
      'query',
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        total: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
