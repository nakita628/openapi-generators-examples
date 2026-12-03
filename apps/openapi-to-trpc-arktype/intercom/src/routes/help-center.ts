import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CollectionListSchema,
  CollectionSchema,
  CreateCollectionRequestSchema,
  DeletedCollectionObjectSchema,
  DeletedHelpCenterRedirectObjectSchema,
  GroupTranslatedContentSchema,
  HelpCenterListSchema,
  HelpCenterRedirectListSchema,
  HelpCenterRedirectSchema,
  HelpCenterSchema,
} from '../components'

const t = initTRPC.create()

export const helpCenterRouter = t.router({
  getHelpCenterHelpCentersHelpCenterIdRedirects: t.procedure
    .input(
      type({ help_center_id: 'string', 'page?': 'number.integer', 'per_page?': 'number.integer' }),
    )
    .output(HelpCenterRedirectListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHelpCenterHelpCentersHelpCenterIdRedirects: t.procedure
    .input(
      type({
        help_center_id: 'string',
        from_url: type('string').describe(
          "The source URL to redirect. Must be an absolute URL within the help center's URL space.",
        ),
        locale: type('string').describe(
          'The locale of the target translation (e.g. `en`, `fr`). For article targets this selects the ArticleContent variant.',
        ),
        target_type: type("'article' | 'collection'").describe('The type of the redirect target.'),
        target_id: type('string').describe(
          'The unique identifier of the target article or collection. The target must be a member of the help center.',
        ),
      }),
    )
    .output(HelpCenterRedirectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHelpCenterHelpCentersHelpCenterIdRedirectsId: t.procedure
    .input(type({ help_center_id: 'string', id: 'string' }))
    .output(HelpCenterRedirectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteHelpCenterHelpCentersHelpCenterIdRedirectsId: t.procedure
    .input(type({ help_center_id: 'string', id: 'string' }))
    .output(DeletedHelpCenterRedirectObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHelpCenterCollections: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'per_page?': 'number.integer <= 250',
        'help_center_id?': 'number.integer',
      }),
    )
    .output(CollectionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHelpCenterCollections: t.procedure
    .input(CreateCollectionRequestSchema)
    .output(CollectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHelpCenterCollectionsCollectionId: t.procedure
    .input(type({ collection_id: 'number.integer' }))
    .output(CollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putHelpCenterCollectionsCollectionId: t.procedure
    .input(
      type({
        collection_id: 'number.integer',
        'name?': type('string').describe(
          "The name of the collection. For multilingual collections, this will be the name of the default language's content.",
        ),
        'description?': type('string').describe(
          "The description of the collection. For multilingual collections, this will be the description of the default language's content.",
        ),
        'icon?': type('string').describe(
          "The icon of the collection, for example `book-bookmark`. If you leave out `icon`, or send it empty, the collection's icon is reset to `folder`.",
        ),
        'translated_content?': type(GroupTranslatedContentSchema).or('null'),
        'parent_id?': type('string | null').describe(
          'The id of the parent collection to move the collection into. Omitting this field or sending `null` leaves the collection where it is. Send `home` to move it to the first level.',
        ),
        'help_center_id?': type('number.integer | null').describe(
          "Checked against the collection's Help Center but not applied, so it can't move the collection to another Help Center.",
        ),
      }),
    )
    .output(CollectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteHelpCenterCollectionsCollectionId: t.procedure
    .input(type({ collection_id: 'number.integer' }))
    .output(DeletedCollectionObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHelpCenterHelpCentersHelpCenterId: t.procedure
    .input(type({ help_center_id: 'number.integer' }))
    .output(HelpCenterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHelpCenterHelpCenters: t.procedure.output(HelpCenterListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
