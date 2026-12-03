import { Hono } from 'hono'
import {
  getLocationsGlobalFirewallPoliciesHandler,
  postLocationsGlobalFirewallPoliciesHandler,
  getLocationsGlobalFirewallPoliciesListAssociationsHandler,
  getLocationsGlobalFirewallPoliciesFirewallPolicyHandler,
  deleteLocationsGlobalFirewallPoliciesFirewallPolicyHandler,
  patchLocationsGlobalFirewallPoliciesFirewallPolicyHandler,
  postLocationsGlobalFirewallPoliciesFirewallPolicyAddAssociationHandler,
  postLocationsGlobalFirewallPoliciesFirewallPolicyAddRuleHandler,
  postLocationsGlobalFirewallPoliciesFirewallPolicyCloneRulesHandler,
  getLocationsGlobalFirewallPoliciesFirewallPolicyGetAssociationHandler,
  getLocationsGlobalFirewallPoliciesFirewallPolicyGetRuleHandler,
  postLocationsGlobalFirewallPoliciesFirewallPolicyMoveHandler,
  postLocationsGlobalFirewallPoliciesFirewallPolicyPatchRuleHandler,
  postLocationsGlobalFirewallPoliciesFirewallPolicyRemoveAssociationHandler,
  postLocationsGlobalFirewallPoliciesFirewallPolicyRemoveRuleHandler,
  getLocationsGlobalFirewallPoliciesResourceGetIamPolicyHandler,
  postLocationsGlobalFirewallPoliciesResourceSetIamPolicyHandler,
  postLocationsGlobalFirewallPoliciesResourceTestIamPermissionsHandler,
  getLocationsGlobalOperationsHandler,
  getLocationsGlobalOperationsOperationHandler,
  deleteLocationsGlobalOperationsOperationHandler,
} from '../routes'

export const locationsHandler = new Hono()
  .get(
    '/locations/global/firewallPolicies',
    getLocationsGlobalFirewallPoliciesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/locations/global/firewallPolicies',
    postLocationsGlobalFirewallPoliciesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/locations/global/firewallPolicies/listAssociations',
    getLocationsGlobalFirewallPoliciesListAssociationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/locations/global/firewallPolicies/:firewallPolicy',
    getLocationsGlobalFirewallPoliciesFirewallPolicyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/locations/global/firewallPolicies/:firewallPolicy',
    deleteLocationsGlobalFirewallPoliciesFirewallPolicyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/locations/global/firewallPolicies/:firewallPolicy',
    patchLocationsGlobalFirewallPoliciesFirewallPolicyHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/locations/global/firewallPolicies/:firewallPolicy/addAssociation',
    postLocationsGlobalFirewallPoliciesFirewallPolicyAddAssociationHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/locations/global/firewallPolicies/:firewallPolicy/addRule',
    postLocationsGlobalFirewallPoliciesFirewallPolicyAddRuleHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/locations/global/firewallPolicies/:firewallPolicy/cloneRules',
    postLocationsGlobalFirewallPoliciesFirewallPolicyCloneRulesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/locations/global/firewallPolicies/:firewallPolicy/getAssociation',
    getLocationsGlobalFirewallPoliciesFirewallPolicyGetAssociationHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/locations/global/firewallPolicies/:firewallPolicy/getRule',
    getLocationsGlobalFirewallPoliciesFirewallPolicyGetRuleHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/locations/global/firewallPolicies/:firewallPolicy/move',
    postLocationsGlobalFirewallPoliciesFirewallPolicyMoveHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/locations/global/firewallPolicies/:firewallPolicy/patchRule',
    postLocationsGlobalFirewallPoliciesFirewallPolicyPatchRuleHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/locations/global/firewallPolicies/:firewallPolicy/removeAssociation',
    postLocationsGlobalFirewallPoliciesFirewallPolicyRemoveAssociationHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/locations/global/firewallPolicies/:firewallPolicy/removeRule',
    postLocationsGlobalFirewallPoliciesFirewallPolicyRemoveRuleHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/locations/global/firewallPolicies/:resource/getIamPolicy',
    getLocationsGlobalFirewallPoliciesResourceGetIamPolicyHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/locations/global/firewallPolicies/:resource/setIamPolicy',
    postLocationsGlobalFirewallPoliciesResourceSetIamPolicyHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/locations/global/firewallPolicies/:resource/testIamPermissions',
    postLocationsGlobalFirewallPoliciesResourceTestIamPermissionsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/locations/global/operations',
    getLocationsGlobalOperationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/locations/global/operations/:operation',
    getLocationsGlobalOperationsOperationHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/locations/global/operations/:operation',
    deleteLocationsGlobalOperationsOperationHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
