import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ExtendedGalaxyClusterSchema,
  GalaxyClusterIdSchema,
  GalaxyClusterSchema,
  GalaxyIdSchema,
  UUIDSchema,
} from '../components'

const t = initTRPC.create()

export const galaxyClustersRouter = t.router({
  postGalaxyClustersAddGalaxyId: t.procedure
    .input(type({ galaxyId: type(GalaxyIdSchema).or(UUIDSchema), body: GalaxyClusterSchema }))
    .output(type({ 'GalaxyCluster?': GalaxyClusterSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGalaxyClustersEditGalaxyClusterId: t.procedure
    .input(
      type({
        galaxyClusterId: type(GalaxyClusterIdSchema).or(UUIDSchema),
        body: GalaxyClusterSchema,
      }),
    )
    .output(type({ 'GalaxyCluster?': GalaxyClusterSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGalaxyClustersIndexGalaxyId: t.procedure
    .input(type({ galaxyId: type(GalaxyIdSchema).or(UUIDSchema) }))
    .output(type(type({ 'GalaxyCluster?': GalaxyClusterSchema })).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGalaxyClustersIndexGalaxyId: t.procedure
    .input(
      type({
        galaxyId: type(GalaxyIdSchema).or(UUIDSchema),
        'context?': "'all' | 'default' | 'org' | 'deleted'",
        'searchall?': type('string').describe(
          'Search galaxy clusters by matching any value, description, uuid or galaxy elements values.',
        ),
      }),
    )
    .output(type(type({ 'GalaxyCluster?': GalaxyClusterSchema })).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGalaxyClustersViewGalaxyClusterId: t.procedure
    .input(type({ galaxyClusterId: type(GalaxyClusterIdSchema).or(UUIDSchema) }))
    .output(type({ 'GalaxyCluster?': ExtendedGalaxyClusterSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGalaxyClustersPublishGalaxyClusterId: t.procedure
    .input(type({ galaxyClusterId: type(GalaxyClusterIdSchema).or(UUIDSchema) }))
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGalaxyClustersUnpublishGalaxyClusterId: t.procedure
    .input(type({ galaxyClusterId: type(GalaxyClusterIdSchema).or(UUIDSchema) }))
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
  postGalaxyClustersDeleteGalaxyClusterId: t.procedure
    .input(type({ galaxyClusterId: type(GalaxyClusterIdSchema).or(UUIDSchema) }))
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
  postGalaxyClustersRestoreGalaxyClusterId: t.procedure
    .input(type({ galaxyClusterId: type(GalaxyClusterIdSchema).or(UUIDSchema) }))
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
})
