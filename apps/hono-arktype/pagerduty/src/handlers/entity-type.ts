import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const entityTypeHandler = new Hono()
  .post(
    '/:entity_type/:id/change_tags',
    sValidator(
      'param',
      type({ entity_type: "'users' | 'teams' | 'escalation_policies'", id: 'string' }),
    ),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator(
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
    sValidator(
      'param',
      type({ entity_type: "'users' | 'teams' | 'escalation_policies'", id: 'string' }),
    ),
    sValidator(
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
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
