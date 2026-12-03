import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ExtendedTagSchema,
  HideTagFlagSchema,
  IsCustomGalaxySchema,
  IsExportableSchema,
  IsGalaxySchema,
  IsInheritedSchema,
  OrganisationIdSchema,
  TagColourSchema,
  TagIdSchema,
  TagListSchema,
  TagNameSchema,
  TagNoIdSchema,
  TagNumericalValueSchema,
  TagSchema,
  UserIdSchema,
} from '../components'

const t = initTRPC.create()

export const tagsRouter = t.router({
  getTags: t.procedure.output(type({ 'Tag?': TagListSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTagsViewTagId: t.procedure
    .input(type({ tagId: TagIdSchema }))
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagsAdd: t.procedure
    .input(TagNoIdSchema)
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagsDeleteTagId: t.procedure
    .input(type({ tagId: TagIdSchema }))
    .output(type({ 'name?': 'string', 'message?': 'string', 'url?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagsEditTagId: t.procedure
    .input(
      type({
        tagId: TagIdSchema,
        'name?': TagNameSchema,
        'colour?': TagColourSchema,
        'exportable?': IsExportableSchema,
        'org_id?': OrganisationIdSchema,
        'user_id?': UserIdSchema,
        'hide_tag?': HideTagFlagSchema,
        'numerical_value?': TagNumericalValueSchema,
        'is_galaxy?': IsGalaxySchema,
        'is_custom_galaxy?': IsCustomGalaxySchema,
        'inherited?': IsInheritedSchema,
      }),
    )
    .output(type({ 'Tag?': TagSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagsSearchTagSearchTerm: t.procedure
    .input(type({ tagSearchTerm: 'string' }))
    .output(type(ExtendedTagSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
