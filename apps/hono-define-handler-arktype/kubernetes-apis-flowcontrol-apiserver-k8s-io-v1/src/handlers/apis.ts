import { Hono } from 'hono'
import {
  getApisFlowcontrolApiserverK8sIoV1IndexHandler,
  getApisFlowcontrolApiserverK8sIoV1FlowschemasHandler,
  postApisFlowcontrolApiserverK8sIoV1FlowschemasHandler,
  deleteApisFlowcontrolApiserverK8sIoV1FlowschemasHandler,
  getApisFlowcontrolApiserverK8sIoV1FlowschemasNameHandler,
  putApisFlowcontrolApiserverK8sIoV1FlowschemasNameHandler,
  deleteApisFlowcontrolApiserverK8sIoV1FlowschemasNameHandler,
  patchApisFlowcontrolApiserverK8sIoV1FlowschemasNameHandler,
  getApisFlowcontrolApiserverK8sIoV1FlowschemasNameStatusHandler,
  putApisFlowcontrolApiserverK8sIoV1FlowschemasNameStatusHandler,
  patchApisFlowcontrolApiserverK8sIoV1FlowschemasNameStatusHandler,
  getApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsHandler,
  postApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsHandler,
  deleteApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsHandler,
  getApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameHandler,
  putApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameHandler,
  deleteApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameHandler,
  patchApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameHandler,
  getApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameStatusHandler,
  putApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameStatusHandler,
  patchApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameStatusHandler,
  getApisFlowcontrolApiserverK8sIoV1WatchFlowschemasHandler,
  getApisFlowcontrolApiserverK8sIoV1WatchFlowschemasNameHandler,
  getApisFlowcontrolApiserverK8sIoV1WatchPrioritylevelconfigurationsHandler,
  getApisFlowcontrolApiserverK8sIoV1WatchPrioritylevelconfigurationsNameHandler,
} from '../routes'

export const apisHandler = new Hono()
  .get(
    '/apis/flowcontrol.apiserver.k8s.io/v1/',
    getApisFlowcontrolApiserverK8sIoV1IndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas',
    getApisFlowcontrolApiserverK8sIoV1FlowschemasHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas',
    postApisFlowcontrolApiserverK8sIoV1FlowschemasHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas',
    deleteApisFlowcontrolApiserverK8sIoV1FlowschemasHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas/:name',
    getApisFlowcontrolApiserverK8sIoV1FlowschemasNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas/:name',
    putApisFlowcontrolApiserverK8sIoV1FlowschemasNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas/:name',
    deleteApisFlowcontrolApiserverK8sIoV1FlowschemasNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas/:name',
    patchApisFlowcontrolApiserverK8sIoV1FlowschemasNameHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas/:name/status',
    getApisFlowcontrolApiserverK8sIoV1FlowschemasNameStatusHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas/:name/status',
    putApisFlowcontrolApiserverK8sIoV1FlowschemasNameStatusHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas/:name/status',
    patchApisFlowcontrolApiserverK8sIoV1FlowschemasNameStatusHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations',
    getApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsHandler(
      async (c, { query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations',
    postApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsHandler(
      async (c, { query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations',
    deleteApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsHandler(
      async (c, { query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations/:name',
    getApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations/:name',
    putApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations/:name',
    deleteApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations/:name',
    patchApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations/:name/status',
    getApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameStatusHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations/:name/status',
    putApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameStatusHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations/:name/status',
    patchApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameStatusHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/flowcontrol.apiserver.k8s.io/v1/watch/flowschemas',
    getApisFlowcontrolApiserverK8sIoV1WatchFlowschemasHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/flowcontrol.apiserver.k8s.io/v1/watch/flowschemas/:name',
    getApisFlowcontrolApiserverK8sIoV1WatchFlowschemasNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/flowcontrol.apiserver.k8s.io/v1/watch/prioritylevelconfigurations',
    getApisFlowcontrolApiserverK8sIoV1WatchPrioritylevelconfigurationsHandler(
      async (c, { query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/flowcontrol.apiserver.k8s.io/v1/watch/prioritylevelconfigurations/:name',
    getApisFlowcontrolApiserverK8sIoV1WatchPrioritylevelconfigurationsNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
