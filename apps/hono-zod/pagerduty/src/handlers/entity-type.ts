import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const entityTypeHandler = new Hono()
  .post(
    '/:entity_type/:id/change_tags',
    sValidator(
      'param',
      z.object({ entity_type: z.enum(['users', 'teams', 'escalation_policies']), id: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ entity_type: z.enum(['users', 'teams', 'escalation_policies']), id: z.string() }),
    ),
    sValidator(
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
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
