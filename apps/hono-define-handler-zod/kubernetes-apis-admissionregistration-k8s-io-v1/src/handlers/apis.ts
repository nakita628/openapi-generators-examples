import { Hono } from 'hono'
import {
  getApisAdmissionregistrationK8sIoV1IndexHandler,
  getApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesHandler,
  postApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesHandler,
  deleteApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesHandler,
  getApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesNameHandler,
  putApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesNameHandler,
  deleteApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesNameHandler,
  patchApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesNameHandler,
  getApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsHandler,
  postApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsHandler,
  deleteApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsHandler,
  getApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsNameHandler,
  putApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsNameHandler,
  deleteApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsNameHandler,
  patchApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsNameHandler,
  getApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsHandler,
  postApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsHandler,
  deleteApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsHandler,
  getApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsNameHandler,
  putApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsNameHandler,
  deleteApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsNameHandler,
  patchApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsNameHandler,
  getApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesHandler,
  postApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesHandler,
  deleteApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesHandler,
  getApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameHandler,
  putApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameHandler,
  deleteApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameHandler,
  patchApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameHandler,
  getApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameStatusHandler,
  putApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameStatusHandler,
  patchApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameStatusHandler,
  getApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsHandler,
  postApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsHandler,
  deleteApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsHandler,
  getApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsNameHandler,
  putApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsNameHandler,
  deleteApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsNameHandler,
  patchApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsNameHandler,
  getApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsHandler,
  postApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsHandler,
  deleteApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsHandler,
  getApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsNameHandler,
  putApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsNameHandler,
  deleteApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsNameHandler,
  patchApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsNameHandler,
  getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpoliciesHandler,
  getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpoliciesNameHandler,
  getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpolicybindingsHandler,
  getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpolicybindingsNameHandler,
  getApisAdmissionregistrationK8sIoV1WatchMutatingwebhookconfigurationsHandler,
  getApisAdmissionregistrationK8sIoV1WatchMutatingwebhookconfigurationsNameHandler,
  getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpoliciesHandler,
  getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpoliciesNameHandler,
  getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpolicybindingsHandler,
  getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpolicybindingsNameHandler,
  getApisAdmissionregistrationK8sIoV1WatchValidatingwebhookconfigurationsHandler,
  getApisAdmissionregistrationK8sIoV1WatchValidatingwebhookconfigurationsNameHandler,
} from '../routes'

export const apisHandler = new Hono()
  .get(
    '/apis/admissionregistration.k8s.io/v1/',
    getApisAdmissionregistrationK8sIoV1IndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicies',
    getApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicies',
    postApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesHandler(
      async (c, { query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicies',
    deleteApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesHandler(
      async (c, { query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicies/:name',
    getApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicies/:name',
    putApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicies/:name',
    deleteApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicies/:name',
    patchApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesNameHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicybindings',
    getApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsHandler(
      async (c, { query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicybindings',
    postApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsHandler(
      async (c, { query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicybindings',
    deleteApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsHandler(
      async (c, { query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicybindings/:name',
    getApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicybindings/:name',
    putApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicybindings/:name',
    deleteApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicybindings/:name',
    patchApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsNameHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/mutatingwebhookconfigurations',
    getApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsHandler(
      async (c, { query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/apis/admissionregistration.k8s.io/v1/mutatingwebhookconfigurations',
    postApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsHandler(
      async (c, { query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/apis/admissionregistration.k8s.io/v1/mutatingwebhookconfigurations',
    deleteApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsHandler(
      async (c, { query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/mutatingwebhookconfigurations/:name',
    getApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/apis/admissionregistration.k8s.io/v1/mutatingwebhookconfigurations/:name',
    putApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/apis/admissionregistration.k8s.io/v1/mutatingwebhookconfigurations/:name',
    deleteApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/apis/admissionregistration.k8s.io/v1/mutatingwebhookconfigurations/:name',
    patchApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsNameHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies',
    getApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesHandler(
      async (c, { query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies',
    postApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesHandler(
      async (c, { query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies',
    deleteApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesHandler(
      async (c, { query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies/:name',
    getApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies/:name',
    putApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies/:name',
    deleteApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies/:name',
    patchApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies/:name/status',
    getApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameStatusHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies/:name/status',
    putApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameStatusHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies/:name/status',
    patchApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameStatusHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicybindings',
    getApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsHandler(
      async (c, { query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicybindings',
    postApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsHandler(
      async (c, { query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicybindings',
    deleteApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsHandler(
      async (c, { query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicybindings/:name',
    getApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicybindings/:name',
    putApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicybindings/:name',
    deleteApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicybindings/:name',
    patchApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsNameHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/validatingwebhookconfigurations',
    getApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsHandler(
      async (c, { query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/apis/admissionregistration.k8s.io/v1/validatingwebhookconfigurations',
    postApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsHandler(
      async (c, { query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/apis/admissionregistration.k8s.io/v1/validatingwebhookconfigurations',
    deleteApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsHandler(
      async (c, { query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/validatingwebhookconfigurations/:name',
    getApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/apis/admissionregistration.k8s.io/v1/validatingwebhookconfigurations/:name',
    putApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/apis/admissionregistration.k8s.io/v1/validatingwebhookconfigurations/:name',
    deleteApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/apis/admissionregistration.k8s.io/v1/validatingwebhookconfigurations/:name',
    patchApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsNameHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/watch/mutatingadmissionpolicies',
    getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpoliciesHandler(
      async (c, { query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/watch/mutatingadmissionpolicies/:name',
    getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpoliciesNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/watch/mutatingadmissionpolicybindings',
    getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpolicybindingsHandler(
      async (c, { query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/watch/mutatingadmissionpolicybindings/:name',
    getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpolicybindingsNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/watch/mutatingwebhookconfigurations',
    getApisAdmissionregistrationK8sIoV1WatchMutatingwebhookconfigurationsHandler(
      async (c, { query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/watch/mutatingwebhookconfigurations/:name',
    getApisAdmissionregistrationK8sIoV1WatchMutatingwebhookconfigurationsNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/watch/validatingadmissionpolicies',
    getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpoliciesHandler(
      async (c, { query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/watch/validatingadmissionpolicies/:name',
    getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpoliciesNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/watch/validatingadmissionpolicybindings',
    getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpolicybindingsHandler(
      async (c, { query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/watch/validatingadmissionpolicybindings/:name',
    getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpolicybindingsNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/watch/validatingwebhookconfigurations',
    getApisAdmissionregistrationK8sIoV1WatchValidatingwebhookconfigurationsHandler(
      async (c, { query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/watch/validatingwebhookconfigurations/:name',
    getApisAdmissionregistrationK8sIoV1WatchValidatingwebhookconfigurationsNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
