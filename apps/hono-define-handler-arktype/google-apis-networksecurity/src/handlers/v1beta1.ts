import { Hono } from 'hono'
import {
  postV1beta1AddressGroupAddItemsHandler,
  postV1beta1AddressGroupCloneItemsHandler,
  getV1beta1AddressGroupListReferencesHandler,
  postV1beta1AddressGroupRemoveItemsHandler,
  getV1beta1NameHandler,
  deleteV1beta1NameHandler,
  patchV1beta1NameHandler,
  getV1beta1NameLocationsHandler,
  getV1beta1NameOperationsHandler,
  postV1beta1NameCancelHandler,
  getV1beta1ParentAddressGroupsHandler,
  postV1beta1ParentAddressGroupsHandler,
  getV1beta1ParentAuthorizationPoliciesHandler,
  postV1beta1ParentAuthorizationPoliciesHandler,
  getV1beta1ParentClientTlsPoliciesHandler,
  postV1beta1ParentClientTlsPoliciesHandler,
  getV1beta1ParentGatewaySecurityPoliciesHandler,
  postV1beta1ParentGatewaySecurityPoliciesHandler,
  getV1beta1ParentRulesHandler,
  postV1beta1ParentRulesHandler,
  getV1beta1ParentServerTlsPoliciesHandler,
  postV1beta1ParentServerTlsPoliciesHandler,
  getV1beta1ParentTlsInspectionPoliciesHandler,
  postV1beta1ParentTlsInspectionPoliciesHandler,
  getV1beta1ParentUrlListsHandler,
  postV1beta1ParentUrlListsHandler,
  getV1beta1ResourceGetIamPolicyHandler,
  postV1beta1ResourceSetIamPolicyHandler,
  postV1beta1ResourceTestIamPermissionsHandler,
} from '../routes'

export const v1beta1Handler = new Hono()
  .post(
    '/v1beta1/:addressGroup:addItems',
    postV1beta1AddressGroupAddItemsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:addressGroup:cloneItems',
    postV1beta1AddressGroupCloneItemsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:addressGroup:listReferences',
    getV1beta1AddressGroupListReferencesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:addressGroup:removeItems',
    postV1beta1AddressGroupRemoveItemsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:name',
    getV1beta1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1beta1/:name',
    deleteV1beta1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1beta1/:name',
    patchV1beta1NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:name/locations',
    getV1beta1NameLocationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:name/operations',
    getV1beta1NameOperationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:cancel',
    postV1beta1NameCancelHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/addressGroups',
    getV1beta1ParentAddressGroupsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/addressGroups',
    postV1beta1ParentAddressGroupsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/authorizationPolicies',
    getV1beta1ParentAuthorizationPoliciesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/authorizationPolicies',
    postV1beta1ParentAuthorizationPoliciesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/clientTlsPolicies',
    getV1beta1ParentClientTlsPoliciesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/clientTlsPolicies',
    postV1beta1ParentClientTlsPoliciesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/gatewaySecurityPolicies',
    getV1beta1ParentGatewaySecurityPoliciesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/gatewaySecurityPolicies',
    postV1beta1ParentGatewaySecurityPoliciesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/rules',
    getV1beta1ParentRulesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/rules',
    postV1beta1ParentRulesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/serverTlsPolicies',
    getV1beta1ParentServerTlsPoliciesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/serverTlsPolicies',
    postV1beta1ParentServerTlsPoliciesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/tlsInspectionPolicies',
    getV1beta1ParentTlsInspectionPoliciesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/tlsInspectionPolicies',
    postV1beta1ParentTlsInspectionPoliciesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/urlLists',
    getV1beta1ParentUrlListsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/urlLists',
    postV1beta1ParentUrlListsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:resource:getIamPolicy',
    getV1beta1ResourceGetIamPolicyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:resource:setIamPolicy',
    postV1beta1ResourceSetIamPolicyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:resource:testIamPermissions',
    postV1beta1ResourceTestIamPermissionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
