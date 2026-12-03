import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  IoK8sApiAutoscalingV1HorizontalPodAutoscalerListSchema,
  IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1PatchSchema,
  IoK8sApimachineryPkgApisMetaV1StatusSchema,
  IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
} from '../components'

const t = initTRPC.create()

export const apisRouter = t.router({
  getApisAutoscalingV1: t.procedure
    .output(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisAutoscalingV1Horizontalpodautoscalers: t.procedure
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
    .output(IoK8sApiAutoscalingV1HorizontalPodAutoscalerListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalers: t.procedure
    .input(
      type({
        namespace: 'string',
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
    .output(IoK8sApiAutoscalingV1HorizontalPodAutoscalerListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalers: t.procedure
    .input(
      type({
        namespace: 'string',
        'pretty?': 'string',
        'dryRun?': 'string',
        'fieldManager?': 'string',
        'fieldValidation?': 'string',
      }),
    )
    .output(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalers: t.procedure
    .input(
      type({
        namespace: 'string',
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
  getApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersName: t.procedure
    .input(type({ name: 'string', namespace: 'string', 'pretty?': 'string' }))
    .output(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersName: t.procedure
    .input(
      type({
        name: 'string',
        namespace: 'string',
        'pretty?': 'string',
        'dryRun?': 'string',
        'fieldManager?': 'string',
        'fieldValidation?': 'string',
      }),
    )
    .output(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersName: t.procedure
    .input(
      type({
        name: 'string',
        namespace: 'string',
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
  patchApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersName: t.procedure
    .input(
      type({
        name: 'string',
        namespace: 'string',
        'pretty?': 'string',
        'dryRun?': 'string',
        'fieldManager?': 'string',
        'fieldValidation?': 'string',
        'force?': 'boolean',
        body: IoK8sApimachineryPkgApisMetaV1PatchSchema,
      }),
    )
    .output(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameStatus: t.procedure
    .input(type({ name: 'string', namespace: 'string', 'pretty?': 'string' }))
    .output(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameStatus: t.procedure
    .input(
      type({
        name: 'string',
        namespace: 'string',
        'pretty?': 'string',
        'dryRun?': 'string',
        'fieldManager?': 'string',
        'fieldValidation?': 'string',
      }),
    )
    .output(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameStatus: t.procedure
    .input(
      type({
        name: 'string',
        namespace: 'string',
        'pretty?': 'string',
        'dryRun?': 'string',
        'fieldManager?': 'string',
        'fieldValidation?': 'string',
        'force?': 'boolean',
        body: IoK8sApimachineryPkgApisMetaV1PatchSchema,
      }),
    )
    .output(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisAutoscalingV1WatchHorizontalpodautoscalers: t.procedure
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
  getApisAutoscalingV1WatchNamespacesNamespaceHorizontalpodautoscalers: t.procedure
    .input(
      type({
        'allowWatchBookmarks?': 'boolean',
        'continue?': 'string',
        'fieldSelector?': 'string',
        'labelSelector?': 'string',
        'limit?': 'number.integer',
        namespace: 'string',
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
  getApisAutoscalingV1WatchNamespacesNamespaceHorizontalpodautoscalersName: t.procedure
    .input(
      type({
        'allowWatchBookmarks?': 'boolean',
        'continue?': 'string',
        'fieldSelector?': 'string',
        'labelSelector?': 'string',
        'limit?': 'number.integer',
        name: 'string',
        namespace: 'string',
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
