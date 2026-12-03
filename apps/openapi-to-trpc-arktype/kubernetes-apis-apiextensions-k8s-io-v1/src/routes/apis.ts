import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionListSchema,
  IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1PatchSchema,
  IoK8sApimachineryPkgApisMetaV1StatusSchema,
  IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
} from '../components'

const t = initTRPC.create()

export const apisRouter = t.router({
  getApisApiextensionsK8sIoV1: t.procedure
    .output(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisApiextensionsK8sIoV1Customresourcedefinitions: t.procedure
    .input(
      type({
        'pretty?': 'string',
        'allowWatchBookmarks?': 'boolean',
        'continue?': 'string',
        'fieldSelector?': 'string',
        'labelSelector?': 'string',
        'limit?': 'number.integer',
        'resourceVersion?': 'string',
        'resourceVersionMatch?': 'string',
        'sendInitialEvents?': 'boolean',
        'shardSelector?': 'string',
        'timeoutSeconds?': 'number.integer',
        'watch?': 'boolean',
      }),
    )
    .output(IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisApiextensionsK8sIoV1Customresourcedefinitions: t.procedure
    .input(
      type({
        'pretty?': 'string',
        'dryRun?': 'string',
        'fieldManager?': 'string',
        'fieldValidation?': 'string',
      }),
    )
    .output(IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisApiextensionsK8sIoV1Customresourcedefinitions: t.procedure
    .input(
      type({
        'pretty?': 'string',
        'continue?': 'string',
        'dryRun?': 'string',
        'fieldSelector?': 'string',
        'gracePeriodSeconds?': 'number.integer',
        'ignoreStoreReadErrorWithClusterBreakingPotential?': 'boolean',
        'labelSelector?': 'string',
        'limit?': 'number.integer',
        'orphanDependents?': 'boolean',
        'propagationPolicy?': 'string',
        'resourceVersion?': 'string',
        'resourceVersionMatch?': 'string',
        'sendInitialEvents?': 'boolean',
        'shardSelector?': 'string',
        'timeoutSeconds?': 'number.integer',
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1StatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisApiextensionsK8sIoV1CustomresourcedefinitionsName: t.procedure
    .input(type({ name: 'string', 'pretty?': 'string' }))
    .output(IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisApiextensionsK8sIoV1CustomresourcedefinitionsName: t.procedure
    .input(
      type({
        name: 'string',
        'pretty?': 'string',
        'dryRun?': 'string',
        'fieldManager?': 'string',
        'fieldValidation?': 'string',
      }),
    )
    .output(IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisApiextensionsK8sIoV1CustomresourcedefinitionsName: t.procedure
    .input(
      type({
        name: 'string',
        'pretty?': 'string',
        'dryRun?': 'string',
        'gracePeriodSeconds?': 'number.integer',
        'ignoreStoreReadErrorWithClusterBreakingPotential?': 'boolean',
        'orphanDependents?': 'boolean',
        'propagationPolicy?': 'string',
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1StatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApisApiextensionsK8sIoV1CustomresourcedefinitionsName: t.procedure
    .input(
      type({
        name: 'string',
        'pretty?': 'string',
        'dryRun?': 'string',
        'fieldManager?': 'string',
        'fieldValidation?': 'string',
        'force?': 'boolean',
        body: IoK8sApimachineryPkgApisMetaV1PatchSchema,
      }),
    )
    .output(IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisApiextensionsK8sIoV1CustomresourcedefinitionsNameStatus: t.procedure
    .input(type({ name: 'string', 'pretty?': 'string' }))
    .output(IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisApiextensionsK8sIoV1CustomresourcedefinitionsNameStatus: t.procedure
    .input(
      type({
        name: 'string',
        'pretty?': 'string',
        'dryRun?': 'string',
        'fieldManager?': 'string',
        'fieldValidation?': 'string',
      }),
    )
    .output(IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApisApiextensionsK8sIoV1CustomresourcedefinitionsNameStatus: t.procedure
    .input(
      type({
        name: 'string',
        'pretty?': 'string',
        'dryRun?': 'string',
        'fieldManager?': 'string',
        'fieldValidation?': 'string',
        'force?': 'boolean',
        body: IoK8sApimachineryPkgApisMetaV1PatchSchema,
      }),
    )
    .output(IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisApiextensionsK8sIoV1WatchCustomresourcedefinitions: t.procedure
    .input(
      type({
        'allowWatchBookmarks?': 'boolean',
        'continue?': 'string',
        'fieldSelector?': 'string',
        'labelSelector?': 'string',
        'limit?': 'number.integer',
        'pretty?': 'string',
        'resourceVersion?': 'string',
        'resourceVersionMatch?': 'string',
        'sendInitialEvents?': 'boolean',
        'shardSelector?': 'string',
        'timeoutSeconds?': 'number.integer',
        'watch?': 'boolean',
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisApiextensionsK8sIoV1WatchCustomresourcedefinitionsName: t.procedure
    .input(
      type({
        'allowWatchBookmarks?': 'boolean',
        'continue?': 'string',
        'fieldSelector?': 'string',
        'labelSelector?': 'string',
        'limit?': 'number.integer',
        name: 'string',
        'pretty?': 'string',
        'resourceVersion?': 'string',
        'resourceVersionMatch?': 'string',
        'sendInitialEvents?': 'boolean',
        'shardSelector?': 'string',
        'timeoutSeconds?': 'number.integer',
        'watch?': 'boolean',
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
