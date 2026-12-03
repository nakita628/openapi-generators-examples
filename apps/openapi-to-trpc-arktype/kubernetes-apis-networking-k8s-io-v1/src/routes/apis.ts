import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  IoK8sApiNetworkingV1IPAddressListSchema,
  IoK8sApiNetworkingV1IPAddressSchema,
  IoK8sApiNetworkingV1IngressClassListSchema,
  IoK8sApiNetworkingV1IngressClassSchema,
  IoK8sApiNetworkingV1IngressListSchema,
  IoK8sApiNetworkingV1IngressSchema,
  IoK8sApiNetworkingV1NetworkPolicyListSchema,
  IoK8sApiNetworkingV1NetworkPolicySchema,
  IoK8sApiNetworkingV1ServiceCIDRListSchema,
  IoK8sApiNetworkingV1ServiceCIDRSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1PatchSchema,
  IoK8sApimachineryPkgApisMetaV1StatusSchema,
  IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
} from '../components'

const t = initTRPC.create()

export const apisRouter = t.router({
  getApisNetworkingK8sIoV1: t.procedure
    .output(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisNetworkingK8sIoV1Ingressclasses: t.procedure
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
    .output(IoK8sApiNetworkingV1IngressClassListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisNetworkingK8sIoV1Ingressclasses: t.procedure
    .input(
      type({
        'pretty?': 'string',
        'dryRun?': 'string',
        'fieldManager?': 'string',
        'fieldValidation?': 'string',
      }),
    )
    .output(IoK8sApiNetworkingV1IngressClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisNetworkingK8sIoV1Ingressclasses: t.procedure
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
  getApisNetworkingK8sIoV1IngressclassesName: t.procedure
    .input(type({ name: 'string', 'pretty?': 'string' }))
    .output(IoK8sApiNetworkingV1IngressClassSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisNetworkingK8sIoV1IngressclassesName: t.procedure
    .input(
      type({
        name: 'string',
        'pretty?': 'string',
        'dryRun?': 'string',
        'fieldManager?': 'string',
        'fieldValidation?': 'string',
      }),
    )
    .output(IoK8sApiNetworkingV1IngressClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisNetworkingK8sIoV1IngressclassesName: t.procedure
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
  patchApisNetworkingK8sIoV1IngressclassesName: t.procedure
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
    .output(IoK8sApiNetworkingV1IngressClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisNetworkingK8sIoV1Ingresses: t.procedure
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
    .output(IoK8sApiNetworkingV1IngressListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisNetworkingK8sIoV1Ipaddresses: t.procedure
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
    .output(IoK8sApiNetworkingV1IPAddressListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisNetworkingK8sIoV1Ipaddresses: t.procedure
    .input(
      type({
        'pretty?': 'string',
        'dryRun?': 'string',
        'fieldManager?': 'string',
        'fieldValidation?': 'string',
      }),
    )
    .output(IoK8sApiNetworkingV1IPAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisNetworkingK8sIoV1Ipaddresses: t.procedure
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
  getApisNetworkingK8sIoV1IpaddressesName: t.procedure
    .input(type({ name: 'string', 'pretty?': 'string' }))
    .output(IoK8sApiNetworkingV1IPAddressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisNetworkingK8sIoV1IpaddressesName: t.procedure
    .input(
      type({
        name: 'string',
        'pretty?': 'string',
        'dryRun?': 'string',
        'fieldManager?': 'string',
        'fieldValidation?': 'string',
      }),
    )
    .output(IoK8sApiNetworkingV1IPAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisNetworkingK8sIoV1IpaddressesName: t.procedure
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
  patchApisNetworkingK8sIoV1IpaddressesName: t.procedure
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
    .output(IoK8sApiNetworkingV1IPAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisNetworkingK8sIoV1NamespacesNamespaceIngresses: t.procedure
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
    .output(IoK8sApiNetworkingV1IngressListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisNetworkingK8sIoV1NamespacesNamespaceIngresses: t.procedure
    .input(
      type({
        namespace: 'string',
        'pretty?': 'string',
        'dryRun?': 'string',
        'fieldManager?': 'string',
        'fieldValidation?': 'string',
      }),
    )
    .output(IoK8sApiNetworkingV1IngressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisNetworkingK8sIoV1NamespacesNamespaceIngresses: t.procedure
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
  getApisNetworkingK8sIoV1NamespacesNamespaceIngressesName: t.procedure
    .input(type({ name: 'string', namespace: 'string', 'pretty?': 'string' }))
    .output(IoK8sApiNetworkingV1IngressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisNetworkingK8sIoV1NamespacesNamespaceIngressesName: t.procedure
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
    .output(IoK8sApiNetworkingV1IngressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisNetworkingK8sIoV1NamespacesNamespaceIngressesName: t.procedure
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
  patchApisNetworkingK8sIoV1NamespacesNamespaceIngressesName: t.procedure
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
    .output(IoK8sApiNetworkingV1IngressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatus: t.procedure
    .input(type({ name: 'string', namespace: 'string', 'pretty?': 'string' }))
    .output(IoK8sApiNetworkingV1IngressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatus: t.procedure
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
    .output(IoK8sApiNetworkingV1IngressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatus: t.procedure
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
    .output(IoK8sApiNetworkingV1IngressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisNetworkingK8sIoV1NamespacesNamespaceNetworkpolicies: t.procedure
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
    .output(IoK8sApiNetworkingV1NetworkPolicyListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisNetworkingK8sIoV1NamespacesNamespaceNetworkpolicies: t.procedure
    .input(
      type({
        namespace: 'string',
        'pretty?': 'string',
        'dryRun?': 'string',
        'fieldManager?': 'string',
        'fieldValidation?': 'string',
      }),
    )
    .output(IoK8sApiNetworkingV1NetworkPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisNetworkingK8sIoV1NamespacesNamespaceNetworkpolicies: t.procedure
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
  getApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesName: t.procedure
    .input(type({ name: 'string', namespace: 'string', 'pretty?': 'string' }))
    .output(IoK8sApiNetworkingV1NetworkPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesName: t.procedure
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
    .output(IoK8sApiNetworkingV1NetworkPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesName: t.procedure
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
  patchApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesName: t.procedure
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
    .output(IoK8sApiNetworkingV1NetworkPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisNetworkingK8sIoV1Networkpolicies: t.procedure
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
    .output(IoK8sApiNetworkingV1NetworkPolicyListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisNetworkingK8sIoV1Servicecidrs: t.procedure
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
    .output(IoK8sApiNetworkingV1ServiceCIDRListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisNetworkingK8sIoV1Servicecidrs: t.procedure
    .input(
      type({
        'pretty?': 'string',
        'dryRun?': 'string',
        'fieldManager?': 'string',
        'fieldValidation?': 'string',
      }),
    )
    .output(IoK8sApiNetworkingV1ServiceCIDRSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisNetworkingK8sIoV1Servicecidrs: t.procedure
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
  getApisNetworkingK8sIoV1ServicecidrsName: t.procedure
    .input(type({ name: 'string', 'pretty?': 'string' }))
    .output(IoK8sApiNetworkingV1ServiceCIDRSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisNetworkingK8sIoV1ServicecidrsName: t.procedure
    .input(
      type({
        name: 'string',
        'pretty?': 'string',
        'dryRun?': 'string',
        'fieldManager?': 'string',
        'fieldValidation?': 'string',
      }),
    )
    .output(IoK8sApiNetworkingV1ServiceCIDRSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisNetworkingK8sIoV1ServicecidrsName: t.procedure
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
  patchApisNetworkingK8sIoV1ServicecidrsName: t.procedure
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
    .output(IoK8sApiNetworkingV1ServiceCIDRSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisNetworkingK8sIoV1ServicecidrsNameStatus: t.procedure
    .input(type({ name: 'string', 'pretty?': 'string' }))
    .output(IoK8sApiNetworkingV1ServiceCIDRSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisNetworkingK8sIoV1ServicecidrsNameStatus: t.procedure
    .input(
      type({
        name: 'string',
        'pretty?': 'string',
        'dryRun?': 'string',
        'fieldManager?': 'string',
        'fieldValidation?': 'string',
      }),
    )
    .output(IoK8sApiNetworkingV1ServiceCIDRSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApisNetworkingK8sIoV1ServicecidrsNameStatus: t.procedure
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
    .output(IoK8sApiNetworkingV1ServiceCIDRSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisNetworkingK8sIoV1WatchIngressclasses: t.procedure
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
  getApisNetworkingK8sIoV1WatchIngressclassesName: t.procedure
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
  getApisNetworkingK8sIoV1WatchIngresses: t.procedure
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
  getApisNetworkingK8sIoV1WatchIpaddresses: t.procedure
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
  getApisNetworkingK8sIoV1WatchIpaddressesName: t.procedure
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
  getApisNetworkingK8sIoV1WatchNamespacesNamespaceIngresses: t.procedure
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
  getApisNetworkingK8sIoV1WatchNamespacesNamespaceIngressesName: t.procedure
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
  getApisNetworkingK8sIoV1WatchNamespacesNamespaceNetworkpolicies: t.procedure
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
  getApisNetworkingK8sIoV1WatchNamespacesNamespaceNetworkpoliciesName: t.procedure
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
  getApisNetworkingK8sIoV1WatchNetworkpolicies: t.procedure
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
  getApisNetworkingK8sIoV1WatchServicecidrs: t.procedure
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
  getApisNetworkingK8sIoV1WatchServicecidrsName: t.procedure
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
