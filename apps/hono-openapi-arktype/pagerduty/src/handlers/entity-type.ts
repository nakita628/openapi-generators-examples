import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              schema: resolver(type({})),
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
      type({ entity_type: "'users' | 'teams' | 'escalation_policies'", id: 'string' }),
    ),
    validator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    validator(
      'json',
      type({
        'add?': type(
          type({
            type: "'tag' | 'tag_reference'",
            'label?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 191 || ctx.mustBe('at most 191 characters'),
              )
              .describe('The label of the tag. Should be used when type is "tag".'),
            'id?': type('string').describe(
              'The id of the tag. Should be used when type is "tag_reference".',
            ),
          }),
        )
          .array()
          .describe(
            'Array of tags and/or tag references to add to the entity.\nFor elements with type `tag_reference`, the tag with the corresponding `id` is added to the entity.\nFor elements with type `tag`, if there is an existing tag with the given\nlabel that tag is added to the entity. If there is no existing tag with that label and the user has permission\nto create tags, a new tag is created with that label and assigned to the entity.\n',
          ),
        'remove?': type(
          type({ type: "'tag_reference'", id: type('string').describe('The id of the tag') }),
        )
          .array()
          .describe('Array of tag references to remove from the entity.'),
      }).describe('Tags to add to or remove from the entity.'),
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
              schema: resolver(type(PaginationSchema).and(type({ tags: type(TagSchema).array() }))),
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
      type({ entity_type: "'users' | 'teams' | 'escalation_policies'", id: 'string' }),
    ),
    validator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
