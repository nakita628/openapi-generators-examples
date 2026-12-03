import { Hono } from 'hono'
import {
  getApisNetworkingK8sIoV1IndexHandler,
  getApisNetworkingK8sIoV1IngressclassesHandler,
  postApisNetworkingK8sIoV1IngressclassesHandler,
  deleteApisNetworkingK8sIoV1IngressclassesHandler,
  getApisNetworkingK8sIoV1IngressclassesNameHandler,
  putApisNetworkingK8sIoV1IngressclassesNameHandler,
  deleteApisNetworkingK8sIoV1IngressclassesNameHandler,
  patchApisNetworkingK8sIoV1IngressclassesNameHandler,
  getApisNetworkingK8sIoV1IngressesHandler,
  getApisNetworkingK8sIoV1IpaddressesHandler,
  postApisNetworkingK8sIoV1IpaddressesHandler,
  deleteApisNetworkingK8sIoV1IpaddressesHandler,
  getApisNetworkingK8sIoV1IpaddressesNameHandler,
  putApisNetworkingK8sIoV1IpaddressesNameHandler,
  deleteApisNetworkingK8sIoV1IpaddressesNameHandler,
  patchApisNetworkingK8sIoV1IpaddressesNameHandler,
  getApisNetworkingK8sIoV1NamespacesNamespaceIngressesHandler,
  postApisNetworkingK8sIoV1NamespacesNamespaceIngressesHandler,
  deleteApisNetworkingK8sIoV1NamespacesNamespaceIngressesHandler,
  getApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameHandler,
  putApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameHandler,
  deleteApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameHandler,
  patchApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameHandler,
  getApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatusHandler,
  putApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatusHandler,
  patchApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatusHandler,
  getApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesHandler,
  postApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesHandler,
  deleteApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesHandler,
  getApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesNameHandler,
  putApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesNameHandler,
  deleteApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesNameHandler,
  patchApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesNameHandler,
  getApisNetworkingK8sIoV1NetworkpoliciesHandler,
  getApisNetworkingK8sIoV1ServicecidrsHandler,
  postApisNetworkingK8sIoV1ServicecidrsHandler,
  deleteApisNetworkingK8sIoV1ServicecidrsHandler,
  getApisNetworkingK8sIoV1ServicecidrsNameHandler,
  putApisNetworkingK8sIoV1ServicecidrsNameHandler,
  deleteApisNetworkingK8sIoV1ServicecidrsNameHandler,
  patchApisNetworkingK8sIoV1ServicecidrsNameHandler,
  getApisNetworkingK8sIoV1ServicecidrsNameStatusHandler,
  putApisNetworkingK8sIoV1ServicecidrsNameStatusHandler,
  patchApisNetworkingK8sIoV1ServicecidrsNameStatusHandler,
  getApisNetworkingK8sIoV1WatchIngressclassesHandler,
  getApisNetworkingK8sIoV1WatchIngressclassesNameHandler,
  getApisNetworkingK8sIoV1WatchIngressesHandler,
  getApisNetworkingK8sIoV1WatchIpaddressesHandler,
  getApisNetworkingK8sIoV1WatchIpaddressesNameHandler,
  getApisNetworkingK8sIoV1WatchNamespacesNamespaceIngressesHandler,
  getApisNetworkingK8sIoV1WatchNamespacesNamespaceIngressesNameHandler,
  getApisNetworkingK8sIoV1WatchNamespacesNamespaceNetworkpoliciesHandler,
  getApisNetworkingK8sIoV1WatchNamespacesNamespaceNetworkpoliciesNameHandler,
  getApisNetworkingK8sIoV1WatchNetworkpoliciesHandler,
  getApisNetworkingK8sIoV1WatchServicecidrsHandler,
  getApisNetworkingK8sIoV1WatchServicecidrsNameHandler,
} from '../routes'

export const apisHandler = new Hono()
  .get(
    '/apis/networking.k8s.io/v1/',
    getApisNetworkingK8sIoV1IndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/networking.k8s.io/v1/ingressclasses',
    getApisNetworkingK8sIoV1IngressclassesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apis/networking.k8s.io/v1/ingressclasses',
    postApisNetworkingK8sIoV1IngressclassesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apis/networking.k8s.io/v1/ingressclasses',
    deleteApisNetworkingK8sIoV1IngressclassesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/networking.k8s.io/v1/ingressclasses/:name',
    getApisNetworkingK8sIoV1IngressclassesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/apis/networking.k8s.io/v1/ingressclasses/:name',
    putApisNetworkingK8sIoV1IngressclassesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apis/networking.k8s.io/v1/ingressclasses/:name',
    deleteApisNetworkingK8sIoV1IngressclassesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/apis/networking.k8s.io/v1/ingressclasses/:name',
    patchApisNetworkingK8sIoV1IngressclassesNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/networking.k8s.io/v1/ingresses',
    getApisNetworkingK8sIoV1IngressesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/networking.k8s.io/v1/ipaddresses',
    getApisNetworkingK8sIoV1IpaddressesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apis/networking.k8s.io/v1/ipaddresses',
    postApisNetworkingK8sIoV1IpaddressesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apis/networking.k8s.io/v1/ipaddresses',
    deleteApisNetworkingK8sIoV1IpaddressesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/networking.k8s.io/v1/ipaddresses/:name',
    getApisNetworkingK8sIoV1IpaddressesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/apis/networking.k8s.io/v1/ipaddresses/:name',
    putApisNetworkingK8sIoV1IpaddressesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apis/networking.k8s.io/v1/ipaddresses/:name',
    deleteApisNetworkingK8sIoV1IpaddressesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/apis/networking.k8s.io/v1/ipaddresses/:name',
    patchApisNetworkingK8sIoV1IpaddressesNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/networking.k8s.io/v1/namespaces/:namespace/ingresses',
    getApisNetworkingK8sIoV1NamespacesNamespaceIngressesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apis/networking.k8s.io/v1/namespaces/:namespace/ingresses',
    postApisNetworkingK8sIoV1NamespacesNamespaceIngressesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apis/networking.k8s.io/v1/namespaces/:namespace/ingresses',
    deleteApisNetworkingK8sIoV1NamespacesNamespaceIngressesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/networking.k8s.io/v1/namespaces/:namespace/ingresses/:name',
    getApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/apis/networking.k8s.io/v1/namespaces/:namespace/ingresses/:name',
    putApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/apis/networking.k8s.io/v1/namespaces/:namespace/ingresses/:name',
    deleteApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/apis/networking.k8s.io/v1/namespaces/:namespace/ingresses/:name',
    patchApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/networking.k8s.io/v1/namespaces/:namespace/ingresses/:name/status',
    getApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatusHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/apis/networking.k8s.io/v1/namespaces/:namespace/ingresses/:name/status',
    putApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatusHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/apis/networking.k8s.io/v1/namespaces/:namespace/ingresses/:name/status',
    patchApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatusHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/networking.k8s.io/v1/namespaces/:namespace/networkpolicies',
    getApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/apis/networking.k8s.io/v1/namespaces/:namespace/networkpolicies',
    postApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/apis/networking.k8s.io/v1/namespaces/:namespace/networkpolicies',
    deleteApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/networking.k8s.io/v1/namespaces/:namespace/networkpolicies/:name',
    getApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/apis/networking.k8s.io/v1/namespaces/:namespace/networkpolicies/:name',
    putApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/apis/networking.k8s.io/v1/namespaces/:namespace/networkpolicies/:name',
    deleteApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/apis/networking.k8s.io/v1/namespaces/:namespace/networkpolicies/:name',
    patchApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesNameHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/networking.k8s.io/v1/networkpolicies',
    getApisNetworkingK8sIoV1NetworkpoliciesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/networking.k8s.io/v1/servicecidrs',
    getApisNetworkingK8sIoV1ServicecidrsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apis/networking.k8s.io/v1/servicecidrs',
    postApisNetworkingK8sIoV1ServicecidrsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apis/networking.k8s.io/v1/servicecidrs',
    deleteApisNetworkingK8sIoV1ServicecidrsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/networking.k8s.io/v1/servicecidrs/:name',
    getApisNetworkingK8sIoV1ServicecidrsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/apis/networking.k8s.io/v1/servicecidrs/:name',
    putApisNetworkingK8sIoV1ServicecidrsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apis/networking.k8s.io/v1/servicecidrs/:name',
    deleteApisNetworkingK8sIoV1ServicecidrsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/apis/networking.k8s.io/v1/servicecidrs/:name',
    patchApisNetworkingK8sIoV1ServicecidrsNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/networking.k8s.io/v1/servicecidrs/:name/status',
    getApisNetworkingK8sIoV1ServicecidrsNameStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/apis/networking.k8s.io/v1/servicecidrs/:name/status',
    putApisNetworkingK8sIoV1ServicecidrsNameStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/apis/networking.k8s.io/v1/servicecidrs/:name/status',
    patchApisNetworkingK8sIoV1ServicecidrsNameStatusHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/networking.k8s.io/v1/watch/ingressclasses',
    getApisNetworkingK8sIoV1WatchIngressclassesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/networking.k8s.io/v1/watch/ingressclasses/:name',
    getApisNetworkingK8sIoV1WatchIngressclassesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/networking.k8s.io/v1/watch/ingresses',
    getApisNetworkingK8sIoV1WatchIngressesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/networking.k8s.io/v1/watch/ipaddresses',
    getApisNetworkingK8sIoV1WatchIpaddressesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/networking.k8s.io/v1/watch/ipaddresses/:name',
    getApisNetworkingK8sIoV1WatchIpaddressesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/networking.k8s.io/v1/watch/namespaces/:namespace/ingresses',
    getApisNetworkingK8sIoV1WatchNamespacesNamespaceIngressesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/networking.k8s.io/v1/watch/namespaces/:namespace/ingresses/:name',
    getApisNetworkingK8sIoV1WatchNamespacesNamespaceIngressesNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/networking.k8s.io/v1/watch/namespaces/:namespace/networkpolicies',
    getApisNetworkingK8sIoV1WatchNamespacesNamespaceNetworkpoliciesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/networking.k8s.io/v1/watch/namespaces/:namespace/networkpolicies/:name',
    getApisNetworkingK8sIoV1WatchNamespacesNamespaceNetworkpoliciesNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/networking.k8s.io/v1/watch/networkpolicies',
    getApisNetworkingK8sIoV1WatchNetworkpoliciesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/networking.k8s.io/v1/watch/servicecidrs',
    getApisNetworkingK8sIoV1WatchServicecidrsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/networking.k8s.io/v1/watch/servicecidrs/:name',
    getApisNetworkingK8sIoV1WatchServicecidrsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
