import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  IoK8sApiNodeV1RuntimeClassListSchema,
  IoK8sApiNodeV1RuntimeClassSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1PatchSchema,
  IoK8sApimachineryPkgApisMetaV1StatusSchema,
  IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
} from '../components'

const t = initTRPC.create()

export const apisRouter = t.router({
  getApisNodeK8sIoV1: t.procedure
    .output(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisNodeK8sIoV1Runtimeclasses: t.procedure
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
    .output(IoK8sApiNodeV1RuntimeClassListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisNodeK8sIoV1Runtimeclasses: t.procedure
    .input(
      type({
        'pretty?': 'string',
        'dryRun?': 'string',
        'fieldManager?': 'string',
        'fieldValidation?': 'string',
      }),
    )
    .output(IoK8sApiNodeV1RuntimeClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisNodeK8sIoV1Runtimeclasses: t.procedure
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
  getApisNodeK8sIoV1RuntimeclassesName: t.procedure
    .input(type({ name: 'string', 'pretty?': 'string' }))
    .output(IoK8sApiNodeV1RuntimeClassSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisNodeK8sIoV1RuntimeclassesName: t.procedure
    .input(
      type({
        name: 'string',
        'pretty?': 'string',
        'dryRun?': 'string',
        'fieldManager?': 'string',
        'fieldValidation?': 'string',
      }),
    )
    .output(IoK8sApiNodeV1RuntimeClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisNodeK8sIoV1RuntimeclassesName: t.procedure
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
  patchApisNodeK8sIoV1RuntimeclassesName: t.procedure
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
    .output(IoK8sApiNodeV1RuntimeClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisNodeK8sIoV1WatchRuntimeclasses: t.procedure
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
  getApisNodeK8sIoV1WatchRuntimeclassesName: t.procedure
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
