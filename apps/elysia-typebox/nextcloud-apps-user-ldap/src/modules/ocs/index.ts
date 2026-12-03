import { Elysia } from 'elysia'
import { OCSMetaSchema } from '../../components/schemas'
import { OcsModel } from './model'

export const ocs = new Elysia()
  .model({ OCSMeta: OCSMetaSchema })
  .post('/ocs/v2.php/apps/user_ldap/api/v1/config', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.configapiCreateHeaders,
    response: {
      200: OcsModel.configapiCreateResponse200,
      401: OcsModel.configapiCreateResponse401,
      403: OcsModel.configapiCreateResponse403,
    },
    detail: {
      tags: ['configapi'],
      summary: 'Create a new (empty) configuration and return the resulting prefix',
      description: 'This endpoint requires admin access',
      operationId: 'configapi-create',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/apps/user_ldap/api/v1/config/:configID', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.configapiShowParams,
    query: OcsModel.configapiShowQuery,
    headers: OcsModel.configapiShowHeaders,
    response: {
      200: OcsModel.configapiShowResponse200,
      401: OcsModel.configapiShowResponse401,
      403: OcsModel.configapiShowResponse403,
      404: OcsModel.configapiShowResponse404,
    },
    detail: {
      tags: ['configapi'],
      summary: 'Get a configuration',
      description:
        'Output can look like this: <?xml version="1.0"?> <ocs> <meta> <status>ok</status> <statuscode>200</statuscode> <message>OK</message> </meta> <data> <ldapHost>ldaps://my.ldap.server</ldapHost> <ldapPort>7770</ldapPort> <ldapBackupHost></ldapBackupHost> <ldapBackupPort></ldapBackupPort> <ldapBase>ou=small,dc=my,dc=ldap,dc=server</ldapBase> <ldapBaseUsers>ou=users,ou=small,dc=my,dc=ldap,dc=server</ldapBaseUsers> <ldapBaseGroups>ou=small,dc=my,dc=ldap,dc=server</ldapBaseGroups> <ldapAgentName>cn=root,dc=my,dc=ldap,dc=server</ldapAgentName> <ldapAgentPassword>clearTextWithShowPassword=1</ldapAgentPassword> <ldapTLS>1</ldapTLS> <turnOffCertCheck>0</turnOffCertCheck> <ldapIgnoreNamingRules/> <ldapUserActiveState>active</ldapUserActiveState> <ldapUserDisplayName>displayname</ldapUserDisplayName> <ldapUserDisplayName2>uid</ldapUserDisplayName2> <ldapUserFilterObjectclass>inetOrgPerson</ldapUserFilterObjectclass> <ldapUserFilterGroups></ldapUserFilterGroups> <ldapUserFilter>(&amp;(objectclass=nextcloudUser)(nextcloudEnabled=TRUE))</ldapUserFilter> <ldapUserFilterMode>1</ldapUserFilterMode> <ldapGroupFilter>(&amp;(|(objectclass=nextcloudGroup)))</ldapGroupFilter> <ldapGroupFilterMode>0</ldapGroupFilterMode> <ldapGroupFilterObjectclass>nextcloudGroup</ldapGroupFilterObjectclass> <ldapGroupFilterGroups></ldapGroupFilterGroups> <ldapGroupDisplayName>cn</ldapGroupDisplayName> <ldapGroupMemberAssocAttr>memberUid</ldapGroupMemberAssocAttr> <ldapLoginFilter>(&amp;(|(objectclass=inetOrgPerson))(uid=%uid))</ldapLoginFilter> <ldapLoginFilterMode>0</ldapLoginFilterMode> <ldapLoginFilterEmail>0</ldapLoginFilterEmail> <ldapLoginFilterUsername>1</ldapLoginFilterUsername> <ldapLoginFilterAttributes></ldapLoginFilterAttributes> <ldapQuotaAttribute></ldapQuotaAttribute> <ldapQuotaDefault></ldapQuotaDefault> <ldapEmailAttribute>mail</ldapEmailAttribute> <ldapCacheTTL>20</ldapCacheTTL> <ldapUuidUserAttribute>auto</ldapUuidUserAttribute> <ldapUuidGroupAttribute>auto</ldapUuidGroupAttribute> <ldapOverrideMainServer></ldapOverrideMainServer> <ldapConfigurationActive>1</ldapConfigurationActive> <ldapAttributesForUserSearch>uid;sn;givenname</ldapAttributesForUserSearch> <ldapAttributesForGroupSearch></ldapAttributesForGroupSearch> <ldapExperiencedAdmin>0</ldapExperiencedAdmin> <homeFolderNamingRule></homeFolderNamingRule> <hasMemberOfFilterSupport></hasMemberOfFilterSupport> <useMemberOfToDetectMembership>1</useMemberOfToDetectMembership> <ldapExpertUsernameAttr>uid</ldapExpertUsernameAttr> <ldapExpertUUIDUserAttr>uid</ldapExpertUUIDUserAttr> <ldapExpertUUIDGroupAttr></ldapExpertUUIDGroupAttr> <lastJpegPhotoLookup>0</lastJpegPhotoLookup> <ldapNestedGroups>0</ldapNestedGroups> <ldapPagingSize>500</ldapPagingSize> <turnOnPasswordChange>1</turnOnPasswordChange> <ldapDynamicGroupMemberURL></ldapDynamicGroupMemberURL> </data> </ocs>\nThis endpoint requires admin access',
      operationId: 'configapi-show',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .put('/ocs/v2.php/apps/user_ldap/api/v1/config/:configID', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OcsModel.configapiModifyParams,
    headers: OcsModel.configapiModifyHeaders,
    body: OcsModel.configapiModifyBody,
    response: {
      200: OcsModel.configapiModifyResponse200,
      400: OcsModel.configapiModifyResponse400,
      401: OcsModel.configapiModifyResponse401,
      403: OcsModel.configapiModifyResponse403,
      404: OcsModel.configapiModifyResponse404,
    },
    detail: {
      tags: ['configapi'],
      summary: 'Modify a configuration',
      description: 'This endpoint requires admin access',
      operationId: 'configapi-modify',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .delete('/ocs/v2.php/apps/user_ldap/api/v1/config/:configID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.configapiDeleteParams,
    headers: OcsModel.configapiDeleteHeaders,
    response: {
      200: OcsModel.configapiDeleteResponse200,
      401: OcsModel.configapiDeleteResponse401,
      403: OcsModel.configapiDeleteResponse403,
      404: OcsModel.configapiDeleteResponse404,
    },
    detail: {
      tags: ['configapi'],
      summary: 'Delete a LDAP configuration',
      description: 'This endpoint requires admin access',
      operationId: 'configapi-delete',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/apps/user_ldap/api/v1/config/:configID/test', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.configapiTestConfigurationParams,
    headers: OcsModel.configapiTestConfigurationHeaders,
    response: {
      200: OcsModel.configapiTestConfigurationResponse200,
      401: OcsModel.configapiTestConfigurationResponse401,
      403: OcsModel.configapiTestConfigurationResponse403,
      404: OcsModel.configapiTestConfigurationResponse404,
    },
    detail: {
      tags: ['configapi'],
      summary: 'Test a configuration',
      description: 'This endpoint requires admin access',
      operationId: 'configapi-test-configuration',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/apps/user_ldap/api/v1/config/:configID/copy', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.configapiCopyConfigurationParams,
    headers: OcsModel.configapiCopyConfigurationHeaders,
    response: {
      200: OcsModel.configapiCopyConfigurationResponse200,
      401: OcsModel.configapiCopyConfigurationResponse401,
      403: OcsModel.configapiCopyConfigurationResponse403,
      404: OcsModel.configapiCopyConfigurationResponse404,
    },
    detail: {
      tags: ['configapi'],
      summary: 'Copy a configuration',
      description: 'This endpoint requires admin access',
      operationId: 'configapi-copy-configuration',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post(
    '/ocs/v2.php/apps/user_ldap/api/v1/wizard/:configID/:wizardAction',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.wizardActionParams,
      headers: OcsModel.wizardActionHeaders,
      body: OcsModel.wizardActionBody,
      response: {
        200: OcsModel.wizardActionResponse200,
        401: OcsModel.wizardActionResponse401,
        403: OcsModel.wizardActionResponse403,
      },
      detail: {
        tags: ['wizard'],
        summary: 'Run a wizard action and returns the result',
        description: 'This endpoint requires admin access',
        operationId: 'wizard-action',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post('/ocs/v2.php/apps/user_ldap/api/v1/wizard/clearMappings', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.wizardClearMappingsHeaders,
    body: OcsModel.wizardClearMappingsBody,
    response: {
      200: OcsModel.wizardClearMappingsResponse200,
      401: OcsModel.wizardClearMappingsResponse401,
      403: OcsModel.wizardClearMappingsResponse403,
    },
    detail: {
      tags: ['wizard'],
      summary: 'Clear user or group mappings',
      description: 'This endpoint requires admin access',
      operationId: 'wizard-clear-mappings',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
