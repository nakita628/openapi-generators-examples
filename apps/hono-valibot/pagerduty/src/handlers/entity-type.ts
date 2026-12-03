import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const entityTypeHandler = new Hono()
  .post(
    '/:entity_type/:id/change_tags',
    sValidator(
      'param',
      v.object({
        entity_type: v.picklist(['users', 'teams', 'escalation_policies']),
        id: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      v.object({
        entity_type: v.picklist(['users', 'teams', 'escalation_policies']),
        id: v.string(),
      }),
    ),
    sValidator(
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
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
