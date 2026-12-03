import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  FullSharingGroupBlueprintSchema,
  OrganisationIdSchema,
  SharingGroupBlueprintAddSchema,
  SharingGroupBlueprintEditSchema,
  SharingGroupIdSchema,
  UUIDSchema,
} from '../components'

const t = initTRPC.create()

export const sharingGroupBlueprintsRouter = t.router({
  postSharingGroupBlueprintsAdd: t.procedure
    .input(SharingGroupBlueprintAddSchema)
    .output(type({ 'SharingGroupBlueprint?': FullSharingGroupBlueprintSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSharingGroupBlueprintsDeleteSharingGroupBlueprintId: t.procedure
    .input(type({ sharingGroupBlueprintId: type(SharingGroupIdSchema).or(UUIDSchema) }))
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharingGroupBlueprintsDetachSharingGroupBlueprintId: t.procedure
    .input(type({ sharingGroupBlueprintId: type(SharingGroupIdSchema).or(UUIDSchema) }))
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharingGroupBlueprintsEditSharingGroupBlueprintId: t.procedure
    .input(
      type({
        sharingGroupBlueprintId: type(SharingGroupIdSchema).or(UUIDSchema),
        'SharingGroupBlueprint?': SharingGroupBlueprintEditSchema,
      }),
    )
    .output(type({ 'SharingGroupBlueprint?': FullSharingGroupBlueprintSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharingGroupBlueprintsExecuteSharingGroupBlueprintId: t.procedure
    .input(type({ sharingGroupBlueprintId: type(SharingGroupIdSchema).or(UUIDSchema) }))
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharingGroupBlueprintsIndex: t.procedure
    .output(type(type({ 'SharingGroupBlueprint?': FullSharingGroupBlueprintSchema })).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharingGroupBlueprintsViewSharingGroupBlueprintId: t.procedure
    .input(type({ sharingGroupBlueprintId: type(SharingGroupIdSchema).or(UUIDSchema) }))
    .output(type({ 'SharingGroupBlueprint?': FullSharingGroupBlueprintSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharingGroupBlueprintsViewOrgsSharingGroupBlueprintId: t.procedure
    .input(type({ sharingGroupBlueprintId: type(SharingGroupIdSchema).or(UUIDSchema) }))
    .output(
      type(
        type({
          'Organisation?': type({
            'id?': OrganisationIdSchema,
            'uuid?': UUIDSchema,
            'name?': 'string',
            'sector?': 'string',
            'type?': 'string',
            'nationality?': 'string',
          }),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
