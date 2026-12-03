import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BaseCollectionSchema,
  CollectionAddEditSchema,
  CollectionDescriptionSchema,
  CollectionFullNoElementsSchema,
  CollectionFullSchema,
  CollectionIdSchema,
  CollectionTypeSchema,
  DistributionLevelIdSchema,
  ModelIdSchema,
  SharingGroupIdSchema,
  UUIDSchema,
} from '../components'

const t = initTRPC.create()

export const collectionsRouter = t.router({
  postCollectionsAdd: t.procedure
    .input(type(type({ 'uuid?': UUIDSchema })).and(BaseCollectionSchema))
    .output(type({ 'Collection?': CollectionAddEditSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsEditCollectionId: t.procedure
    .input(
      type({
        collectionId: type(CollectionIdSchema).or(UUIDSchema),
        'type?': CollectionTypeSchema,
        'name?': type('string').narrow(
          (data, ctx) => [...data].length <= 191 || ctx.mustBe('at most 191 characters'),
        ),
        'description?': CollectionDescriptionSchema,
        'distribution?': DistributionLevelIdSchema,
        'sharing_group_id?': SharingGroupIdSchema,
      }),
    )
    .output(type({ 'Collection?': CollectionAddEditSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsDeleteCollectionId: t.procedure
    .input(type({ collectionId: type(CollectionIdSchema).or(UUIDSchema) }))
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
        'id?': ModelIdSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsViewCollectionId: t.procedure
    .input(type({ collectionId: type(CollectionIdSchema).or(UUIDSchema) }))
    .output(type({ 'Collection?': CollectionFullSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsIndexFilter: t.procedure
    .input(
      type({
        filter: "'my_collections' | 'org_collections'",
        'Collection.uuid?': type('string').narrow(
          (data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'),
        ),
        'Collection.type?': 'string',
        'Collection.name?': type('string').narrow(
          (data, ctx) => [...data].length <= 191 || ctx.mustBe('at most 191 characters'),
        ),
      }),
    )
    .output(type(type({ 'Collection?': CollectionFullNoElementsSchema })).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
