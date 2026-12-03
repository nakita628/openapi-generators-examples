import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  IoK8sApiFlowcontrolV1FlowSchemaListSchema,
  IoK8sApiFlowcontrolV1FlowSchemaSchema,
  IoK8sApiFlowcontrolV1PriorityLevelConfigurationListSchema,
  IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1PatchSchema,
  IoK8sApimachineryPkgApisMetaV1StatusSchema,
  IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
} from '../components'

const t = initTRPC.create()

export const apisRouter = t.router({
  getApisFlowcontrolApiserverK8sIoV1: t.procedure
    .output(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisFlowcontrolApiserverK8sIoV1Flowschemas: t.procedure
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
    .output(IoK8sApiFlowcontrolV1FlowSchemaListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisFlowcontrolApiserverK8sIoV1Flowschemas: t.procedure
    .input(
      type({
        'pretty?': 'string',
        'dryRun?': 'string',
        'fieldManager?': 'string',
        'fieldValidation?': 'string',
      }),
    )
    .output(IoK8sApiFlowcontrolV1FlowSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisFlowcontrolApiserverK8sIoV1Flowschemas: t.procedure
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
  getApisFlowcontrolApiserverK8sIoV1FlowschemasName: t.procedure
    .input(type({ name: 'string', 'pretty?': 'string' }))
    .output(IoK8sApiFlowcontrolV1FlowSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisFlowcontrolApiserverK8sIoV1FlowschemasName: t.procedure
    .input(
      type({
        name: 'string',
        'pretty?': 'string',
        'dryRun?': 'string',
        'fieldManager?': 'string',
        'fieldValidation?': 'string',
      }),
    )
    .output(IoK8sApiFlowcontrolV1FlowSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisFlowcontrolApiserverK8sIoV1FlowschemasName: t.procedure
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
  patchApisFlowcontrolApiserverK8sIoV1FlowschemasName: t.procedure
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
    .output(IoK8sApiFlowcontrolV1FlowSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisFlowcontrolApiserverK8sIoV1FlowschemasNameStatus: t.procedure
    .input(type({ name: 'string', 'pretty?': 'string' }))
    .output(IoK8sApiFlowcontrolV1FlowSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisFlowcontrolApiserverK8sIoV1FlowschemasNameStatus: t.procedure
    .input(
      type({
        name: 'string',
        'pretty?': 'string',
        'dryRun?': 'string',
        'fieldManager?': 'string',
        'fieldValidation?': 'string',
      }),
    )
    .output(IoK8sApiFlowcontrolV1FlowSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApisFlowcontrolApiserverK8sIoV1FlowschemasNameStatus: t.procedure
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
    .output(IoK8sApiFlowcontrolV1FlowSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisFlowcontrolApiserverK8sIoV1Prioritylevelconfigurations: t.procedure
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
    .output(IoK8sApiFlowcontrolV1PriorityLevelConfigurationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisFlowcontrolApiserverK8sIoV1Prioritylevelconfigurations: t.procedure
    .input(
      type({
        'pretty?': 'string',
        'dryRun?': 'string',
        'fieldManager?': 'string',
        'fieldValidation?': 'string',
      }),
    )
    .output(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisFlowcontrolApiserverK8sIoV1Prioritylevelconfigurations: t.procedure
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
  getApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsName: t.procedure
    .input(type({ name: 'string', 'pretty?': 'string' }))
    .output(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsName: t.procedure
    .input(
      type({
        name: 'string',
        'pretty?': 'string',
        'dryRun?': 'string',
        'fieldManager?': 'string',
        'fieldValidation?': 'string',
      }),
    )
    .output(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsName: t.procedure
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
  patchApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsName: t.procedure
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
    .output(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameStatus: t.procedure
    .input(type({ name: 'string', 'pretty?': 'string' }))
    .output(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameStatus: t.procedure
    .input(
      type({
        name: 'string',
        'pretty?': 'string',
        'dryRun?': 'string',
        'fieldManager?': 'string',
        'fieldValidation?': 'string',
      }),
    )
    .output(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameStatus: t.procedure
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
    .output(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisFlowcontrolApiserverK8sIoV1WatchFlowschemas: t.procedure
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
  getApisFlowcontrolApiserverK8sIoV1WatchFlowschemasName: t.procedure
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
  getApisFlowcontrolApiserverK8sIoV1WatchPrioritylevelconfigurations: t.procedure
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
  getApisFlowcontrolApiserverK8sIoV1WatchPrioritylevelconfigurationsName: t.procedure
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
