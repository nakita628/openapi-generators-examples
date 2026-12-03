import { Hono } from 'hono'
import {
  postV1CustomerPoliciesFilesUploadPolicyFileHandler,
  postV1CustomerPoliciesGroupsBatchDeleteHandler,
  postV1CustomerPoliciesGroupsBatchModifyHandler,
  postV1CustomerPoliciesGroupsListGroupPriorityOrderingHandler,
  postV1CustomerPoliciesGroupsUpdateGroupPriorityOrderingHandler,
  postV1CustomerPoliciesNetworksDefineCertificateHandler,
  postV1CustomerPoliciesNetworksDefineNetworkHandler,
  postV1CustomerPoliciesNetworksRemoveCertificateHandler,
  postV1CustomerPoliciesNetworksRemoveNetworkHandler,
  postV1CustomerPoliciesOrgunitsBatchInheritHandler,
  postV1CustomerPoliciesOrgunitsBatchModifyHandler,
  postV1CustomerPoliciesResolveHandler,
  getV1NameHandler,
  getV1ParentPolicySchemasHandler,
} from '../routes'

export const v1Handler = new Hono()
  .post(
    '/v1/:customer/policies/files:uploadPolicyFile',
    postV1CustomerPoliciesFilesUploadPolicyFileHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:customer/policies/groups:batchDelete',
    postV1CustomerPoliciesGroupsBatchDeleteHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:customer/policies/groups:batchModify',
    postV1CustomerPoliciesGroupsBatchModifyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:customer/policies/groups:listGroupPriorityOrdering',
    postV1CustomerPoliciesGroupsListGroupPriorityOrderingHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/:customer/policies/groups:updateGroupPriorityOrdering',
    postV1CustomerPoliciesGroupsUpdateGroupPriorityOrderingHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/:customer/policies/networks:defineCertificate',
    postV1CustomerPoliciesNetworksDefineCertificateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:customer/policies/networks:defineNetwork',
    postV1CustomerPoliciesNetworksDefineNetworkHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:customer/policies/networks:removeCertificate',
    postV1CustomerPoliciesNetworksRemoveCertificateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:customer/policies/networks:removeNetwork',
    postV1CustomerPoliciesNetworksRemoveNetworkHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:customer/policies/orgunits:batchInherit',
    postV1CustomerPoliciesOrgunitsBatchInheritHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:customer/policies/orgunits:batchModify',
    postV1CustomerPoliciesOrgunitsBatchModifyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:customer/policies:resolve',
    postV1CustomerPoliciesResolveHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:name',
    getV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/policySchemas',
    getV1ParentPolicySchemasHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
