import { Hono } from 'hono'
import {
  getDnsV2ProjectsProjectLocationsLocationHandler,
  getDnsV2ProjectsProjectLocationsLocationManagedZonesHandler,
  postDnsV2ProjectsProjectLocationsLocationManagedZonesHandler,
  getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneHandler,
  putDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneHandler,
  deleteDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneHandler,
  patchDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneHandler,
  getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesHandler,
  postDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesHandler,
  getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesChangeIdHandler,
  getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeysHandler,
  getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeysDnsKeyIdHandler,
  getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperationsHandler,
  getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperationsOperationHandler,
  getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsHandler,
  postDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsHandler,
  getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameTypeHandler,
  deleteDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameTypeHandler,
  patchDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameTypeHandler,
  getDnsV2ProjectsProjectLocationsLocationPoliciesHandler,
  postDnsV2ProjectsProjectLocationsLocationPoliciesHandler,
  getDnsV2ProjectsProjectLocationsLocationPoliciesPolicyHandler,
  putDnsV2ProjectsProjectLocationsLocationPoliciesPolicyHandler,
  deleteDnsV2ProjectsProjectLocationsLocationPoliciesPolicyHandler,
  patchDnsV2ProjectsProjectLocationsLocationPoliciesPolicyHandler,
  getDnsV2ProjectsProjectLocationsLocationResponsePoliciesHandler,
  postDnsV2ProjectsProjectLocationsLocationResponsePoliciesHandler,
  getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyHandler,
  putDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyHandler,
  deleteDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyHandler,
  patchDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyHandler,
  getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesHandler,
  postDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesHandler,
  getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRuleHandler,
  putDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRuleHandler,
  deleteDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRuleHandler,
  patchDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRuleHandler,
  postDnsV2ResourceGetIamPolicyHandler,
  postDnsV2ResourceSetIamPolicyHandler,
  postDnsV2ResourceTestIamPermissionsHandler,
} from '../routes'

export const dnsHandler = new Hono()
  .get(
    '/dns/v2/projects/:project/locations/:location',
    getDnsV2ProjectsProjectLocationsLocationHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dns/v2/projects/:project/locations/:location/managedZones',
    getDnsV2ProjectsProjectLocationsLocationManagedZonesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dns/v2/projects/:project/locations/:location/managedZones',
    postDnsV2ProjectsProjectLocationsLocationManagedZonesHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/dns/v2/projects/:project/locations/:location/managedZones/:managedZone',
    getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/dns/v2/projects/:project/locations/:location/managedZones/:managedZone',
    putDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/dns/v2/projects/:project/locations/:location/managedZones/:managedZone',
    deleteDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/dns/v2/projects/:project/locations/:location/managedZones/:managedZone',
    patchDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/dns/v2/projects/:project/locations/:location/managedZones/:managedZone/changes',
    getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/dns/v2/projects/:project/locations/:location/managedZones/:managedZone/changes',
    postDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/dns/v2/projects/:project/locations/:location/managedZones/:managedZone/changes/:changeId',
    getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesChangeIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/dns/v2/projects/:project/locations/:location/managedZones/:managedZone/dnsKeys',
    getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeysHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/dns/v2/projects/:project/locations/:location/managedZones/:managedZone/dnsKeys/:dnsKeyId',
    getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeysDnsKeyIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/dns/v2/projects/:project/locations/:location/managedZones/:managedZone/operations',
    getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperationsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/dns/v2/projects/:project/locations/:location/managedZones/:managedZone/operations/:operation',
    getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperationsOperationHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/dns/v2/projects/:project/locations/:location/managedZones/:managedZone/rrsets',
    getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/dns/v2/projects/:project/locations/:location/managedZones/:managedZone/rrsets',
    postDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/dns/v2/projects/:project/locations/:location/managedZones/:managedZone/rrsets/:name/:type',
    getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameTypeHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/dns/v2/projects/:project/locations/:location/managedZones/:managedZone/rrsets/:name/:type',
    deleteDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameTypeHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/dns/v2/projects/:project/locations/:location/managedZones/:managedZone/rrsets/:name/:type',
    patchDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameTypeHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/dns/v2/projects/:project/locations/:location/policies',
    getDnsV2ProjectsProjectLocationsLocationPoliciesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dns/v2/projects/:project/locations/:location/policies',
    postDnsV2ProjectsProjectLocationsLocationPoliciesHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/dns/v2/projects/:project/locations/:location/policies/:policy',
    getDnsV2ProjectsProjectLocationsLocationPoliciesPolicyHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/dns/v2/projects/:project/locations/:location/policies/:policy',
    putDnsV2ProjectsProjectLocationsLocationPoliciesPolicyHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/dns/v2/projects/:project/locations/:location/policies/:policy',
    deleteDnsV2ProjectsProjectLocationsLocationPoliciesPolicyHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/dns/v2/projects/:project/locations/:location/policies/:policy',
    patchDnsV2ProjectsProjectLocationsLocationPoliciesPolicyHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/dns/v2/projects/:project/locations/:location/responsePolicies',
    getDnsV2ProjectsProjectLocationsLocationResponsePoliciesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/dns/v2/projects/:project/locations/:location/responsePolicies',
    postDnsV2ProjectsProjectLocationsLocationResponsePoliciesHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/dns/v2/projects/:project/locations/:location/responsePolicies/:responsePolicy',
    getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/dns/v2/projects/:project/locations/:location/responsePolicies/:responsePolicy',
    putDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/dns/v2/projects/:project/locations/:location/responsePolicies/:responsePolicy',
    deleteDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/dns/v2/projects/:project/locations/:location/responsePolicies/:responsePolicy',
    patchDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/dns/v2/projects/:project/locations/:location/responsePolicies/:responsePolicy/rules',
    getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/dns/v2/projects/:project/locations/:location/responsePolicies/:responsePolicy/rules',
    postDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/dns/v2/projects/:project/locations/:location/responsePolicies/:responsePolicy/rules/:responsePolicyRule',
    getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRuleHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/dns/v2/projects/:project/locations/:location/responsePolicies/:responsePolicy/rules/:responsePolicyRule',
    putDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRuleHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/dns/v2/projects/:project/locations/:location/responsePolicies/:responsePolicy/rules/:responsePolicyRule',
    deleteDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRuleHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/dns/v2/projects/:project/locations/:location/responsePolicies/:responsePolicy/rules/:responsePolicyRule',
    patchDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRuleHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/dns/v2/:resource:getIamPolicy',
    postDnsV2ResourceGetIamPolicyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dns/v2/:resource:setIamPolicy',
    postDnsV2ResourceSetIamPolicyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dns/v2/:resource:testIamPermissions',
    postDnsV2ResourceTestIamPermissionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
