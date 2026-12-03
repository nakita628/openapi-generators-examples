import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PaginationSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  postEntityTypeIdChangeTags: t.procedure
    .input(
      type({
        entity_type: "'users' | 'teams' | 'escalation_policies'",
        id: 'string',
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
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntityTypeIdTags: t.procedure
    .input(
      type({
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'total?': 'boolean',
        entity_type: "'users' | 'teams' | 'escalation_policies'",
        id: 'string',
      }),
    )
    .output(type(PaginationSchema).and(type({ tags: type(TagSchema).array() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
