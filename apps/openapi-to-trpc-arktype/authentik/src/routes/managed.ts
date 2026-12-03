import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BlueprintFileSchema,
  BlueprintImportResultSchema,
  BlueprintInstanceRequestSchema,
  BlueprintInstanceSchema,
  PaginatedBlueprintInstanceListSchema,
  UsedBySchema,
} from '../components'

const t = initTRPC.create()

export const managedRouter = t.router({
  getManagedBlueprints: t.procedure
    .input(
      type({
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'path?': 'string',
        'search?': 'string',
      }),
    )
    .output(PaginatedBlueprintInstanceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postManagedBlueprints: t.procedure
    .input(BlueprintInstanceRequestSchema)
    .output(BlueprintInstanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagedBlueprintsInstanceUuid: t.procedure
    .input(type({ instance_uuid: 'string.uuid' }))
    .output(BlueprintInstanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putManagedBlueprintsInstanceUuid: t.procedure
    .input(
      type({
        instance_uuid: 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'path?': 'string',
        'context?': type({ '[string]': 'unknown' }),
        'enabled?': 'boolean',
        'content?': 'string',
      }),
    )
    .output(BlueprintInstanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteManagedBlueprintsInstanceUuid: t.procedure
    .input(type({ instance_uuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchManagedBlueprintsInstanceUuid: t.procedure
    .input(
      type({
        instance_uuid: 'string.uuid',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'path?': 'string',
        'context?': type({ '[string]': 'unknown' }),
        'enabled?': 'boolean',
        'content?': 'string',
      }),
    )
    .output(BlueprintInstanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postManagedBlueprintsInstanceUuidApply: t.procedure
    .input(type({ instance_uuid: 'string.uuid' }))
    .output(BlueprintInstanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagedBlueprintsInstanceUuidUsedBy: t.procedure
    .input(type({ instance_uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagedBlueprintsAvailable: t.procedure.output(type(BlueprintFileSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postManagedBlueprintsImport: t.procedure.output(BlueprintImportResultSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postManagedBlueprintsValidate: t.procedure.output(BlueprintImportResultSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
