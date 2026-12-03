import { Elysia, t } from 'elysia'
import {
  IoK8sApiCoreV1TypedLocalObjectReferenceSchema,
  IoK8sApiNetworkingV1HTTPIngressPathSchema,
  IoK8sApiNetworkingV1HTTPIngressRuleValueSchema,
  IoK8sApiNetworkingV1IPAddressSchema,
  IoK8sApiNetworkingV1IPAddressListSchema,
  IoK8sApiNetworkingV1IPAddressSpecSchema,
  IoK8sApiNetworkingV1IPBlockSchema,
  IoK8sApiNetworkingV1IngressSchema,
  IoK8sApiNetworkingV1IngressBackendSchema,
  IoK8sApiNetworkingV1IngressClassSchema,
  IoK8sApiNetworkingV1IngressClassListSchema,
  IoK8sApiNetworkingV1IngressClassParametersReferenceSchema,
  IoK8sApiNetworkingV1IngressClassSpecSchema,
  IoK8sApiNetworkingV1IngressListSchema,
  IoK8sApiNetworkingV1IngressLoadBalancerIngressSchema,
  IoK8sApiNetworkingV1IngressLoadBalancerStatusSchema,
  IoK8sApiNetworkingV1IngressPortStatusSchema,
  IoK8sApiNetworkingV1IngressRuleSchema,
  IoK8sApiNetworkingV1IngressServiceBackendSchema,
  IoK8sApiNetworkingV1IngressSpecSchema,
  IoK8sApiNetworkingV1IngressStatusSchema,
  IoK8sApiNetworkingV1IngressTLSSchema,
  IoK8sApiNetworkingV1NetworkPolicySchema,
  IoK8sApiNetworkingV1NetworkPolicyEgressRuleSchema,
  IoK8sApiNetworkingV1NetworkPolicyIngressRuleSchema,
  IoK8sApiNetworkingV1NetworkPolicyListSchema,
  IoK8sApiNetworkingV1NetworkPolicyPeerSchema,
  IoK8sApiNetworkingV1NetworkPolicyPortSchema,
  IoK8sApiNetworkingV1NetworkPolicySpecSchema,
  IoK8sApiNetworkingV1ParentReferenceSchema,
  IoK8sApiNetworkingV1ServiceBackendPortSchema,
  IoK8sApiNetworkingV1ServiceCIDRSchema,
  IoK8sApiNetworkingV1ServiceCIDRListSchema,
  IoK8sApiNetworkingV1ServiceCIDRSpecSchema,
  IoK8sApiNetworkingV1ServiceCIDRStatusSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1ConditionSchema,
  IoK8sApimachineryPkgApisMetaV1FieldsV1Schema,
  IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema,
  IoK8sApimachineryPkgApisMetaV1LabelSelectorRequirementSchema,
  IoK8sApimachineryPkgApisMetaV1ListMetaSchema,
  IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntrySchema,
  IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema,
  IoK8sApimachineryPkgApisMetaV1OwnerReferenceSchema,
  IoK8sApimachineryPkgApisMetaV1ShardInfoSchema,
  IoK8sApimachineryPkgApisMetaV1StatusSchema,
  IoK8sApimachineryPkgApisMetaV1StatusCauseSchema,
  IoK8sApimachineryPkgApisMetaV1StatusDetailsSchema,
  IoK8sApimachineryPkgApisMetaV1TimeSchema,
  IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
  IoK8sApimachineryPkgRuntimeRawExtensionSchema,
  IoK8sApimachineryPkgUtilIntstrIntOrStringSchema,
} from '../../components/schemas'
import { ApisModel } from './model'

export const apis = new Elysia()
  .model({
    IoK8sApiCoreV1TypedLocalObjectReference: IoK8sApiCoreV1TypedLocalObjectReferenceSchema,
    IoK8sApiNetworkingV1HTTPIngressPath: IoK8sApiNetworkingV1HTTPIngressPathSchema,
    IoK8sApiNetworkingV1HTTPIngressRuleValue: IoK8sApiNetworkingV1HTTPIngressRuleValueSchema,
    IoK8sApiNetworkingV1IPAddress: IoK8sApiNetworkingV1IPAddressSchema,
    IoK8sApiNetworkingV1IPAddressList: IoK8sApiNetworkingV1IPAddressListSchema,
    IoK8sApiNetworkingV1IPAddressSpec: IoK8sApiNetworkingV1IPAddressSpecSchema,
    IoK8sApiNetworkingV1IPBlock: IoK8sApiNetworkingV1IPBlockSchema,
    IoK8sApiNetworkingV1Ingress: IoK8sApiNetworkingV1IngressSchema,
    IoK8sApiNetworkingV1IngressBackend: IoK8sApiNetworkingV1IngressBackendSchema,
    IoK8sApiNetworkingV1IngressClass: IoK8sApiNetworkingV1IngressClassSchema,
    IoK8sApiNetworkingV1IngressClassList: IoK8sApiNetworkingV1IngressClassListSchema,
    IoK8sApiNetworkingV1IngressClassParametersReference:
      IoK8sApiNetworkingV1IngressClassParametersReferenceSchema,
    IoK8sApiNetworkingV1IngressClassSpec: IoK8sApiNetworkingV1IngressClassSpecSchema,
    IoK8sApiNetworkingV1IngressList: IoK8sApiNetworkingV1IngressListSchema,
    IoK8sApiNetworkingV1IngressLoadBalancerIngress:
      IoK8sApiNetworkingV1IngressLoadBalancerIngressSchema,
    IoK8sApiNetworkingV1IngressLoadBalancerStatus:
      IoK8sApiNetworkingV1IngressLoadBalancerStatusSchema,
    IoK8sApiNetworkingV1IngressPortStatus: IoK8sApiNetworkingV1IngressPortStatusSchema,
    IoK8sApiNetworkingV1IngressRule: IoK8sApiNetworkingV1IngressRuleSchema,
    IoK8sApiNetworkingV1IngressServiceBackend: IoK8sApiNetworkingV1IngressServiceBackendSchema,
    IoK8sApiNetworkingV1IngressSpec: IoK8sApiNetworkingV1IngressSpecSchema,
    IoK8sApiNetworkingV1IngressStatus: IoK8sApiNetworkingV1IngressStatusSchema,
    IoK8sApiNetworkingV1IngressTLS: IoK8sApiNetworkingV1IngressTLSSchema,
    IoK8sApiNetworkingV1NetworkPolicy: IoK8sApiNetworkingV1NetworkPolicySchema,
    IoK8sApiNetworkingV1NetworkPolicyEgressRule: IoK8sApiNetworkingV1NetworkPolicyEgressRuleSchema,
    IoK8sApiNetworkingV1NetworkPolicyIngressRule:
      IoK8sApiNetworkingV1NetworkPolicyIngressRuleSchema,
    IoK8sApiNetworkingV1NetworkPolicyList: IoK8sApiNetworkingV1NetworkPolicyListSchema,
    IoK8sApiNetworkingV1NetworkPolicyPeer: IoK8sApiNetworkingV1NetworkPolicyPeerSchema,
    IoK8sApiNetworkingV1NetworkPolicyPort: IoK8sApiNetworkingV1NetworkPolicyPortSchema,
    IoK8sApiNetworkingV1NetworkPolicySpec: IoK8sApiNetworkingV1NetworkPolicySpecSchema,
    IoK8sApiNetworkingV1ParentReference: IoK8sApiNetworkingV1ParentReferenceSchema,
    IoK8sApiNetworkingV1ServiceBackendPort: IoK8sApiNetworkingV1ServiceBackendPortSchema,
    IoK8sApiNetworkingV1ServiceCIDR: IoK8sApiNetworkingV1ServiceCIDRSchema,
    IoK8sApiNetworkingV1ServiceCIDRList: IoK8sApiNetworkingV1ServiceCIDRListSchema,
    IoK8sApiNetworkingV1ServiceCIDRSpec: IoK8sApiNetworkingV1ServiceCIDRSpecSchema,
    IoK8sApiNetworkingV1ServiceCIDRStatus: IoK8sApiNetworkingV1ServiceCIDRStatusSchema,
    IoK8sApimachineryPkgApisMetaV1APIResource: IoK8sApimachineryPkgApisMetaV1APIResourceSchema,
    IoK8sApimachineryPkgApisMetaV1APIResourceList:
      IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
    IoK8sApimachineryPkgApisMetaV1Condition: IoK8sApimachineryPkgApisMetaV1ConditionSchema,
    IoK8sApimachineryPkgApisMetaV1FieldsV1: IoK8sApimachineryPkgApisMetaV1FieldsV1Schema,
    IoK8sApimachineryPkgApisMetaV1LabelSelector: IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema,
    IoK8sApimachineryPkgApisMetaV1LabelSelectorRequirement:
      IoK8sApimachineryPkgApisMetaV1LabelSelectorRequirementSchema,
    IoK8sApimachineryPkgApisMetaV1ListMeta: IoK8sApimachineryPkgApisMetaV1ListMetaSchema,
    IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntry:
      IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntrySchema,
    IoK8sApimachineryPkgApisMetaV1ObjectMeta: IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema,
    IoK8sApimachineryPkgApisMetaV1OwnerReference:
      IoK8sApimachineryPkgApisMetaV1OwnerReferenceSchema,
    IoK8sApimachineryPkgApisMetaV1ShardInfo: IoK8sApimachineryPkgApisMetaV1ShardInfoSchema,
    IoK8sApimachineryPkgApisMetaV1Status: IoK8sApimachineryPkgApisMetaV1StatusSchema,
    IoK8sApimachineryPkgApisMetaV1StatusCause: IoK8sApimachineryPkgApisMetaV1StatusCauseSchema,
    IoK8sApimachineryPkgApisMetaV1StatusDetails: IoK8sApimachineryPkgApisMetaV1StatusDetailsSchema,
    IoK8sApimachineryPkgApisMetaV1Time: IoK8sApimachineryPkgApisMetaV1TimeSchema,
    IoK8sApimachineryPkgApisMetaV1WatchEvent: IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
    IoK8sApimachineryPkgRuntimeRawExtension: IoK8sApimachineryPkgRuntimeRawExtensionSchema,
    IoK8sApimachineryPkgUtilIntstrIntOrString: IoK8sApimachineryPkgUtilIntstrIntOrStringSchema,
  })
  .get('/apis/networking.k8s.io/v1', () => { throw new Error('Not implemented') }, {
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1APIResourceList', 401: t.Void() },
    detail: {
      tags: ['networking_v1'],
      description: 'get available resources',
      operationId: 'getNetworkingV1APIResources',
    },
  })
  .get('/apis/networking.k8s.io/v1/ingressclasses', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.listNetworkingV1IngressClassQuery,
    response: { 200: 'IoK8sApiNetworkingV1IngressClassList', 401: t.Void() },
    detail: {
      tags: ['networking_v1'],
      description: 'list or watch objects of kind IngressClass',
      operationId: 'listNetworkingV1IngressClass',
    },
  })
  .post('/apis/networking.k8s.io/v1/ingressclasses', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.createNetworkingV1IngressClassQuery,
    response: {
      200: 'IoK8sApiNetworkingV1IngressClass',
      201: 'IoK8sApiNetworkingV1IngressClass',
      202: 'IoK8sApiNetworkingV1IngressClass',
      401: t.Void(),
    },
    detail: {
      tags: ['networking_v1'],
      description: 'create an IngressClass',
      operationId: 'createNetworkingV1IngressClass',
    },
  })
  .delete('/apis/networking.k8s.io/v1/ingressclasses', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.deleteNetworkingV1CollectionIngressClassQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1Status', 401: t.Void() },
    detail: {
      tags: ['networking_v1'],
      description: 'delete collection of IngressClass',
      operationId: 'deleteNetworkingV1CollectionIngressClass',
    },
  })
  .get('/apis/networking.k8s.io/v1/ingressclasses/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.readNetworkingV1IngressClassParams,
    query: ApisModel.readNetworkingV1IngressClassQuery,
    response: { 200: 'IoK8sApiNetworkingV1IngressClass', 401: t.Void() },
    detail: {
      tags: ['networking_v1'],
      description: 'read the specified IngressClass',
      operationId: 'readNetworkingV1IngressClass',
    },
  })
  .put('/apis/networking.k8s.io/v1/ingressclasses/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.replaceNetworkingV1IngressClassParams,
    query: ApisModel.replaceNetworkingV1IngressClassQuery,
    response: {
      200: 'IoK8sApiNetworkingV1IngressClass',
      201: 'IoK8sApiNetworkingV1IngressClass',
      401: t.Void(),
    },
    detail: {
      tags: ['networking_v1'],
      description: 'replace the specified IngressClass',
      operationId: 'replaceNetworkingV1IngressClass',
    },
  })
  .delete('/apis/networking.k8s.io/v1/ingressclasses/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.deleteNetworkingV1IngressClassParams,
    query: ApisModel.deleteNetworkingV1IngressClassQuery,
    response: {
      200: 'IoK8sApimachineryPkgApisMetaV1Status',
      202: 'IoK8sApimachineryPkgApisMetaV1Status',
      401: t.Void(),
    },
    detail: {
      tags: ['networking_v1'],
      description: 'delete an IngressClass',
      operationId: 'deleteNetworkingV1IngressClass',
    },
  })
  .patch('/apis/networking.k8s.io/v1/ingressclasses/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.patchNetworkingV1IngressClassParams,
    query: ApisModel.patchNetworkingV1IngressClassQuery,
    response: {
      200: 'IoK8sApiNetworkingV1IngressClass',
      201: 'IoK8sApiNetworkingV1IngressClass',
      401: t.Void(),
    },
    detail: {
      tags: ['networking_v1'],
      description: 'partially update the specified IngressClass',
      operationId: 'patchNetworkingV1IngressClass',
    },
  })
  .get('/apis/networking.k8s.io/v1/ingresses', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.listNetworkingV1IngressForAllNamespacesQuery,
    response: { 200: 'IoK8sApiNetworkingV1IngressList', 401: t.Void() },
    detail: {
      tags: ['networking_v1'],
      description: 'list or watch objects of kind Ingress',
      operationId: 'listNetworkingV1IngressForAllNamespaces',
    },
  })
  .get('/apis/networking.k8s.io/v1/ipaddresses', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.listNetworkingV1IPAddressQuery,
    response: { 200: 'IoK8sApiNetworkingV1IPAddressList', 401: t.Void() },
    detail: {
      tags: ['networking_v1'],
      description: 'list or watch objects of kind IPAddress',
      operationId: 'listNetworkingV1IPAddress',
    },
  })
  .post('/apis/networking.k8s.io/v1/ipaddresses', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.createNetworkingV1IPAddressQuery,
    response: {
      200: 'IoK8sApiNetworkingV1IPAddress',
      201: 'IoK8sApiNetworkingV1IPAddress',
      202: 'IoK8sApiNetworkingV1IPAddress',
      401: t.Void(),
    },
    detail: {
      tags: ['networking_v1'],
      description: 'create an IPAddress',
      operationId: 'createNetworkingV1IPAddress',
    },
  })
  .delete('/apis/networking.k8s.io/v1/ipaddresses', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.deleteNetworkingV1CollectionIPAddressQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1Status', 401: t.Void() },
    detail: {
      tags: ['networking_v1'],
      description: 'delete collection of IPAddress',
      operationId: 'deleteNetworkingV1CollectionIPAddress',
    },
  })
  .get('/apis/networking.k8s.io/v1/ipaddresses/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.readNetworkingV1IPAddressParams,
    query: ApisModel.readNetworkingV1IPAddressQuery,
    response: { 200: 'IoK8sApiNetworkingV1IPAddress', 401: t.Void() },
    detail: {
      tags: ['networking_v1'],
      description: 'read the specified IPAddress',
      operationId: 'readNetworkingV1IPAddress',
    },
  })
  .put('/apis/networking.k8s.io/v1/ipaddresses/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.replaceNetworkingV1IPAddressParams,
    query: ApisModel.replaceNetworkingV1IPAddressQuery,
    response: {
      200: 'IoK8sApiNetworkingV1IPAddress',
      201: 'IoK8sApiNetworkingV1IPAddress',
      401: t.Void(),
    },
    detail: {
      tags: ['networking_v1'],
      description: 'replace the specified IPAddress',
      operationId: 'replaceNetworkingV1IPAddress',
    },
  })
  .delete('/apis/networking.k8s.io/v1/ipaddresses/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.deleteNetworkingV1IPAddressParams,
    query: ApisModel.deleteNetworkingV1IPAddressQuery,
    response: {
      200: 'IoK8sApimachineryPkgApisMetaV1Status',
      202: 'IoK8sApimachineryPkgApisMetaV1Status',
      401: t.Void(),
    },
    detail: {
      tags: ['networking_v1'],
      description: 'delete an IPAddress',
      operationId: 'deleteNetworkingV1IPAddress',
    },
  })
  .patch('/apis/networking.k8s.io/v1/ipaddresses/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.patchNetworkingV1IPAddressParams,
    query: ApisModel.patchNetworkingV1IPAddressQuery,
    response: {
      200: 'IoK8sApiNetworkingV1IPAddress',
      201: 'IoK8sApiNetworkingV1IPAddress',
      401: t.Void(),
    },
    detail: {
      tags: ['networking_v1'],
      description: 'partially update the specified IPAddress',
      operationId: 'patchNetworkingV1IPAddress',
    },
  })
  .get('/apis/networking.k8s.io/v1/namespaces/:namespace/ingresses', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.listNetworkingV1NamespacedIngressParams,
    query: ApisModel.listNetworkingV1NamespacedIngressQuery,
    response: { 200: 'IoK8sApiNetworkingV1IngressList', 401: t.Void() },
    detail: {
      tags: ['networking_v1'],
      description: 'list or watch objects of kind Ingress',
      operationId: 'listNetworkingV1NamespacedIngress',
    },
  })
  .post('/apis/networking.k8s.io/v1/namespaces/:namespace/ingresses', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.createNetworkingV1NamespacedIngressParams,
    query: ApisModel.createNetworkingV1NamespacedIngressQuery,
    response: {
      200: 'IoK8sApiNetworkingV1Ingress',
      201: 'IoK8sApiNetworkingV1Ingress',
      202: 'IoK8sApiNetworkingV1Ingress',
      401: t.Void(),
    },
    detail: {
      tags: ['networking_v1'],
      description: 'create an Ingress',
      operationId: 'createNetworkingV1NamespacedIngress',
    },
  })
  .delete('/apis/networking.k8s.io/v1/namespaces/:namespace/ingresses', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.deleteNetworkingV1CollectionNamespacedIngressParams,
    query: ApisModel.deleteNetworkingV1CollectionNamespacedIngressQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1Status', 401: t.Void() },
    detail: {
      tags: ['networking_v1'],
      description: 'delete collection of Ingress',
      operationId: 'deleteNetworkingV1CollectionNamespacedIngress',
    },
  })
  .get(
    '/apis/networking.k8s.io/v1/namespaces/:namespace/ingresses/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.readNetworkingV1NamespacedIngressParams,
      query: ApisModel.readNetworkingV1NamespacedIngressQuery,
      response: { 200: 'IoK8sApiNetworkingV1Ingress', 401: t.Void() },
      detail: {
        tags: ['networking_v1'],
        description: 'read the specified Ingress',
        operationId: 'readNetworkingV1NamespacedIngress',
      },
    },
  )
  .put(
    '/apis/networking.k8s.io/v1/namespaces/:namespace/ingresses/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.replaceNetworkingV1NamespacedIngressParams,
      query: ApisModel.replaceNetworkingV1NamespacedIngressQuery,
      response: {
        200: 'IoK8sApiNetworkingV1Ingress',
        201: 'IoK8sApiNetworkingV1Ingress',
        401: t.Void(),
      },
      detail: {
        tags: ['networking_v1'],
        description: 'replace the specified Ingress',
        operationId: 'replaceNetworkingV1NamespacedIngress',
      },
    },
  )
  .delete(
    '/apis/networking.k8s.io/v1/namespaces/:namespace/ingresses/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.deleteNetworkingV1NamespacedIngressParams,
      query: ApisModel.deleteNetworkingV1NamespacedIngressQuery,
      response: {
        200: 'IoK8sApimachineryPkgApisMetaV1Status',
        202: 'IoK8sApimachineryPkgApisMetaV1Status',
        401: t.Void(),
      },
      detail: {
        tags: ['networking_v1'],
        description: 'delete an Ingress',
        operationId: 'deleteNetworkingV1NamespacedIngress',
      },
    },
  )
  .patch(
    '/apis/networking.k8s.io/v1/namespaces/:namespace/ingresses/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.patchNetworkingV1NamespacedIngressParams,
      query: ApisModel.patchNetworkingV1NamespacedIngressQuery,
      response: {
        200: 'IoK8sApiNetworkingV1Ingress',
        201: 'IoK8sApiNetworkingV1Ingress',
        401: t.Void(),
      },
      detail: {
        tags: ['networking_v1'],
        description: 'partially update the specified Ingress',
        operationId: 'patchNetworkingV1NamespacedIngress',
      },
    },
  )
  .get(
    '/apis/networking.k8s.io/v1/namespaces/:namespace/ingresses/:name/status',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.readNetworkingV1NamespacedIngressStatusParams,
      query: ApisModel.readNetworkingV1NamespacedIngressStatusQuery,
      response: { 200: 'IoK8sApiNetworkingV1Ingress', 401: t.Void() },
      detail: {
        tags: ['networking_v1'],
        description: 'read status of the specified Ingress',
        operationId: 'readNetworkingV1NamespacedIngressStatus',
      },
    },
  )
  .put(
    '/apis/networking.k8s.io/v1/namespaces/:namespace/ingresses/:name/status',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.replaceNetworkingV1NamespacedIngressStatusParams,
      query: ApisModel.replaceNetworkingV1NamespacedIngressStatusQuery,
      response: {
        200: 'IoK8sApiNetworkingV1Ingress',
        201: 'IoK8sApiNetworkingV1Ingress',
        401: t.Void(),
      },
      detail: {
        tags: ['networking_v1'],
        description: 'replace status of the specified Ingress',
        operationId: 'replaceNetworkingV1NamespacedIngressStatus',
      },
    },
  )
  .patch(
    '/apis/networking.k8s.io/v1/namespaces/:namespace/ingresses/:name/status',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.patchNetworkingV1NamespacedIngressStatusParams,
      query: ApisModel.patchNetworkingV1NamespacedIngressStatusQuery,
      response: {
        200: 'IoK8sApiNetworkingV1Ingress',
        201: 'IoK8sApiNetworkingV1Ingress',
        401: t.Void(),
      },
      detail: {
        tags: ['networking_v1'],
        description: 'partially update status of the specified Ingress',
        operationId: 'patchNetworkingV1NamespacedIngressStatus',
      },
    },
  )
  .get(
    '/apis/networking.k8s.io/v1/namespaces/:namespace/networkpolicies',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.listNetworkingV1NamespacedNetworkPolicyParams,
      query: ApisModel.listNetworkingV1NamespacedNetworkPolicyQuery,
      response: { 200: 'IoK8sApiNetworkingV1NetworkPolicyList', 401: t.Void() },
      detail: {
        tags: ['networking_v1'],
        description: 'list or watch objects of kind NetworkPolicy',
        operationId: 'listNetworkingV1NamespacedNetworkPolicy',
      },
    },
  )
  .post(
    '/apis/networking.k8s.io/v1/namespaces/:namespace/networkpolicies',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.createNetworkingV1NamespacedNetworkPolicyParams,
      query: ApisModel.createNetworkingV1NamespacedNetworkPolicyQuery,
      response: {
        200: 'IoK8sApiNetworkingV1NetworkPolicy',
        201: 'IoK8sApiNetworkingV1NetworkPolicy',
        202: 'IoK8sApiNetworkingV1NetworkPolicy',
        401: t.Void(),
      },
      detail: {
        tags: ['networking_v1'],
        description: 'create a NetworkPolicy',
        operationId: 'createNetworkingV1NamespacedNetworkPolicy',
      },
    },
  )
  .delete(
    '/apis/networking.k8s.io/v1/namespaces/:namespace/networkpolicies',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.deleteNetworkingV1CollectionNamespacedNetworkPolicyParams,
      query: ApisModel.deleteNetworkingV1CollectionNamespacedNetworkPolicyQuery,
      response: { 200: 'IoK8sApimachineryPkgApisMetaV1Status', 401: t.Void() },
      detail: {
        tags: ['networking_v1'],
        description: 'delete collection of NetworkPolicy',
        operationId: 'deleteNetworkingV1CollectionNamespacedNetworkPolicy',
      },
    },
  )
  .get(
    '/apis/networking.k8s.io/v1/namespaces/:namespace/networkpolicies/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.readNetworkingV1NamespacedNetworkPolicyParams,
      query: ApisModel.readNetworkingV1NamespacedNetworkPolicyQuery,
      response: { 200: 'IoK8sApiNetworkingV1NetworkPolicy', 401: t.Void() },
      detail: {
        tags: ['networking_v1'],
        description: 'read the specified NetworkPolicy',
        operationId: 'readNetworkingV1NamespacedNetworkPolicy',
      },
    },
  )
  .put(
    '/apis/networking.k8s.io/v1/namespaces/:namespace/networkpolicies/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.replaceNetworkingV1NamespacedNetworkPolicyParams,
      query: ApisModel.replaceNetworkingV1NamespacedNetworkPolicyQuery,
      response: {
        200: 'IoK8sApiNetworkingV1NetworkPolicy',
        201: 'IoK8sApiNetworkingV1NetworkPolicy',
        401: t.Void(),
      },
      detail: {
        tags: ['networking_v1'],
        description: 'replace the specified NetworkPolicy',
        operationId: 'replaceNetworkingV1NamespacedNetworkPolicy',
      },
    },
  )
  .delete(
    '/apis/networking.k8s.io/v1/namespaces/:namespace/networkpolicies/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.deleteNetworkingV1NamespacedNetworkPolicyParams,
      query: ApisModel.deleteNetworkingV1NamespacedNetworkPolicyQuery,
      response: {
        200: 'IoK8sApimachineryPkgApisMetaV1Status',
        202: 'IoK8sApimachineryPkgApisMetaV1Status',
        401: t.Void(),
      },
      detail: {
        tags: ['networking_v1'],
        description: 'delete a NetworkPolicy',
        operationId: 'deleteNetworkingV1NamespacedNetworkPolicy',
      },
    },
  )
  .patch(
    '/apis/networking.k8s.io/v1/namespaces/:namespace/networkpolicies/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.patchNetworkingV1NamespacedNetworkPolicyParams,
      query: ApisModel.patchNetworkingV1NamespacedNetworkPolicyQuery,
      response: {
        200: 'IoK8sApiNetworkingV1NetworkPolicy',
        201: 'IoK8sApiNetworkingV1NetworkPolicy',
        401: t.Void(),
      },
      detail: {
        tags: ['networking_v1'],
        description: 'partially update the specified NetworkPolicy',
        operationId: 'patchNetworkingV1NamespacedNetworkPolicy',
      },
    },
  )
  .get('/apis/networking.k8s.io/v1/networkpolicies', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.listNetworkingV1NetworkPolicyForAllNamespacesQuery,
    response: { 200: 'IoK8sApiNetworkingV1NetworkPolicyList', 401: t.Void() },
    detail: {
      tags: ['networking_v1'],
      description: 'list or watch objects of kind NetworkPolicy',
      operationId: 'listNetworkingV1NetworkPolicyForAllNamespaces',
    },
  })
  .get('/apis/networking.k8s.io/v1/servicecidrs', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.listNetworkingV1ServiceCIDRQuery,
    response: { 200: 'IoK8sApiNetworkingV1ServiceCIDRList', 401: t.Void() },
    detail: {
      tags: ['networking_v1'],
      description: 'list or watch objects of kind ServiceCIDR',
      operationId: 'listNetworkingV1ServiceCIDR',
    },
  })
  .post('/apis/networking.k8s.io/v1/servicecidrs', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.createNetworkingV1ServiceCIDRQuery,
    response: {
      200: 'IoK8sApiNetworkingV1ServiceCIDR',
      201: 'IoK8sApiNetworkingV1ServiceCIDR',
      202: 'IoK8sApiNetworkingV1ServiceCIDR',
      401: t.Void(),
    },
    detail: {
      tags: ['networking_v1'],
      description: 'create a ServiceCIDR',
      operationId: 'createNetworkingV1ServiceCIDR',
    },
  })
  .delete('/apis/networking.k8s.io/v1/servicecidrs', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.deleteNetworkingV1CollectionServiceCIDRQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1Status', 401: t.Void() },
    detail: {
      tags: ['networking_v1'],
      description: 'delete collection of ServiceCIDR',
      operationId: 'deleteNetworkingV1CollectionServiceCIDR',
    },
  })
  .get('/apis/networking.k8s.io/v1/servicecidrs/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.readNetworkingV1ServiceCIDRParams,
    query: ApisModel.readNetworkingV1ServiceCIDRQuery,
    response: { 200: 'IoK8sApiNetworkingV1ServiceCIDR', 401: t.Void() },
    detail: {
      tags: ['networking_v1'],
      description: 'read the specified ServiceCIDR',
      operationId: 'readNetworkingV1ServiceCIDR',
    },
  })
  .put('/apis/networking.k8s.io/v1/servicecidrs/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.replaceNetworkingV1ServiceCIDRParams,
    query: ApisModel.replaceNetworkingV1ServiceCIDRQuery,
    response: {
      200: 'IoK8sApiNetworkingV1ServiceCIDR',
      201: 'IoK8sApiNetworkingV1ServiceCIDR',
      401: t.Void(),
    },
    detail: {
      tags: ['networking_v1'],
      description: 'replace the specified ServiceCIDR',
      operationId: 'replaceNetworkingV1ServiceCIDR',
    },
  })
  .delete('/apis/networking.k8s.io/v1/servicecidrs/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.deleteNetworkingV1ServiceCIDRParams,
    query: ApisModel.deleteNetworkingV1ServiceCIDRQuery,
    response: {
      200: 'IoK8sApimachineryPkgApisMetaV1Status',
      202: 'IoK8sApimachineryPkgApisMetaV1Status',
      401: t.Void(),
    },
    detail: {
      tags: ['networking_v1'],
      description: 'delete a ServiceCIDR',
      operationId: 'deleteNetworkingV1ServiceCIDR',
    },
  })
  .patch('/apis/networking.k8s.io/v1/servicecidrs/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.patchNetworkingV1ServiceCIDRParams,
    query: ApisModel.patchNetworkingV1ServiceCIDRQuery,
    response: {
      200: 'IoK8sApiNetworkingV1ServiceCIDR',
      201: 'IoK8sApiNetworkingV1ServiceCIDR',
      401: t.Void(),
    },
    detail: {
      tags: ['networking_v1'],
      description: 'partially update the specified ServiceCIDR',
      operationId: 'patchNetworkingV1ServiceCIDR',
    },
  })
  .get('/apis/networking.k8s.io/v1/servicecidrs/:name/status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.readNetworkingV1ServiceCIDRStatusParams,
    query: ApisModel.readNetworkingV1ServiceCIDRStatusQuery,
    response: { 200: 'IoK8sApiNetworkingV1ServiceCIDR', 401: t.Void() },
    detail: {
      tags: ['networking_v1'],
      description: 'read status of the specified ServiceCIDR',
      operationId: 'readNetworkingV1ServiceCIDRStatus',
    },
  })
  .put('/apis/networking.k8s.io/v1/servicecidrs/:name/status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.replaceNetworkingV1ServiceCIDRStatusParams,
    query: ApisModel.replaceNetworkingV1ServiceCIDRStatusQuery,
    response: {
      200: 'IoK8sApiNetworkingV1ServiceCIDR',
      201: 'IoK8sApiNetworkingV1ServiceCIDR',
      401: t.Void(),
    },
    detail: {
      tags: ['networking_v1'],
      description: 'replace status of the specified ServiceCIDR',
      operationId: 'replaceNetworkingV1ServiceCIDRStatus',
    },
  })
  .patch('/apis/networking.k8s.io/v1/servicecidrs/:name/status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.patchNetworkingV1ServiceCIDRStatusParams,
    query: ApisModel.patchNetworkingV1ServiceCIDRStatusQuery,
    response: {
      200: 'IoK8sApiNetworkingV1ServiceCIDR',
      201: 'IoK8sApiNetworkingV1ServiceCIDR',
      401: t.Void(),
    },
    detail: {
      tags: ['networking_v1'],
      description: 'partially update status of the specified ServiceCIDR',
      operationId: 'patchNetworkingV1ServiceCIDRStatus',
    },
  })
  .get('/apis/networking.k8s.io/v1/watch/ingressclasses', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.watchNetworkingV1IngressClassListQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['networking_v1'],
      description:
        "watch individual changes to a list of IngressClass. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchNetworkingV1IngressClassList',
    },
  })
  .get('/apis/networking.k8s.io/v1/watch/ingressclasses/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.watchNetworkingV1IngressClassParams,
    query: ApisModel.watchNetworkingV1IngressClassQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['networking_v1'],
      description:
        "watch changes to an object of kind IngressClass. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchNetworkingV1IngressClass',
    },
  })
  .get('/apis/networking.k8s.io/v1/watch/ingresses', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.watchNetworkingV1IngressListForAllNamespacesQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['networking_v1'],
      description:
        "watch individual changes to a list of Ingress. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchNetworkingV1IngressListForAllNamespaces',
    },
  })
  .get('/apis/networking.k8s.io/v1/watch/ipaddresses', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.watchNetworkingV1IPAddressListQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['networking_v1'],
      description:
        "watch individual changes to a list of IPAddress. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchNetworkingV1IPAddressList',
    },
  })
  .get('/apis/networking.k8s.io/v1/watch/ipaddresses/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.watchNetworkingV1IPAddressParams,
    query: ApisModel.watchNetworkingV1IPAddressQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['networking_v1'],
      description:
        "watch changes to an object of kind IPAddress. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchNetworkingV1IPAddress',
    },
  })
  .get(
    '/apis/networking.k8s.io/v1/watch/namespaces/:namespace/ingresses',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.watchNetworkingV1NamespacedIngressListParams,
      query: ApisModel.watchNetworkingV1NamespacedIngressListQuery,
      response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
      detail: {
        tags: ['networking_v1'],
        description:
          "watch individual changes to a list of Ingress. deprecated: use the 'watch' parameter with a list operation instead.",
        operationId: 'watchNetworkingV1NamespacedIngressList',
      },
    },
  )
  .get(
    '/apis/networking.k8s.io/v1/watch/namespaces/:namespace/ingresses/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.watchNetworkingV1NamespacedIngressParams,
      query: ApisModel.watchNetworkingV1NamespacedIngressQuery,
      response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
      detail: {
        tags: ['networking_v1'],
        description:
          "watch changes to an object of kind Ingress. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
        operationId: 'watchNetworkingV1NamespacedIngress',
      },
    },
  )
  .get(
    '/apis/networking.k8s.io/v1/watch/namespaces/:namespace/networkpolicies',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.watchNetworkingV1NamespacedNetworkPolicyListParams,
      query: ApisModel.watchNetworkingV1NamespacedNetworkPolicyListQuery,
      response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
      detail: {
        tags: ['networking_v1'],
        description:
          "watch individual changes to a list of NetworkPolicy. deprecated: use the 'watch' parameter with a list operation instead.",
        operationId: 'watchNetworkingV1NamespacedNetworkPolicyList',
      },
    },
  )
  .get(
    '/apis/networking.k8s.io/v1/watch/namespaces/:namespace/networkpolicies/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.watchNetworkingV1NamespacedNetworkPolicyParams,
      query: ApisModel.watchNetworkingV1NamespacedNetworkPolicyQuery,
      response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
      detail: {
        tags: ['networking_v1'],
        description:
          "watch changes to an object of kind NetworkPolicy. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
        operationId: 'watchNetworkingV1NamespacedNetworkPolicy',
      },
    },
  )
  .get('/apis/networking.k8s.io/v1/watch/networkpolicies', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.watchNetworkingV1NetworkPolicyListForAllNamespacesQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['networking_v1'],
      description:
        "watch individual changes to a list of NetworkPolicy. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchNetworkingV1NetworkPolicyListForAllNamespaces',
    },
  })
  .get('/apis/networking.k8s.io/v1/watch/servicecidrs', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.watchNetworkingV1ServiceCIDRListQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['networking_v1'],
      description:
        "watch individual changes to a list of ServiceCIDR. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchNetworkingV1ServiceCIDRList',
    },
  })
  .get('/apis/networking.k8s.io/v1/watch/servicecidrs/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.watchNetworkingV1ServiceCIDRParams,
    query: ApisModel.watchNetworkingV1ServiceCIDRQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['networking_v1'],
      description:
        "watch changes to an object of kind ServiceCIDR. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchNetworkingV1ServiceCIDR',
    },
  })
