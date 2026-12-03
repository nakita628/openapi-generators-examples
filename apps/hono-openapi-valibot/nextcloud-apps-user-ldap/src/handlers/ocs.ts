import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { OCSMetaSchema } from '../components'

export const ocsHandler = new Hono()
  .post(
    '/ocs/v2.php/apps/user_ldap/api/v1/config',
    describeRoute({
      operationId: 'configapi-create',
      summary: 'Create a new (empty) configuration and return the resulting prefix',
      description: 'This endpoint requires admin access',
      tags: ['configapi'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Config created successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ configID: v.string() }) }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/user_ldap/api/v1/config/:configID',
    describeRoute({
      operationId: 'configapi-show',
      summary: 'Get a configuration',
      description:
        'Output can look like this: <?xml version="1.0"?> <ocs> <meta> <status>ok</status> <statuscode>200</statuscode> <message>OK</message> </meta> <data> <ldapHost>ldaps://my.ldap.server</ldapHost> <ldapPort>7770</ldapPort> <ldapBackupHost></ldapBackupHost> <ldapBackupPort></ldapBackupPort> <ldapBase>ou=small,dc=my,dc=ldap,dc=server</ldapBase> <ldapBaseUsers>ou=users,ou=small,dc=my,dc=ldap,dc=server</ldapBaseUsers> <ldapBaseGroups>ou=small,dc=my,dc=ldap,dc=server</ldapBaseGroups> <ldapAgentName>cn=root,dc=my,dc=ldap,dc=server</ldapAgentName> <ldapAgentPassword>clearTextWithShowPassword=1</ldapAgentPassword> <ldapTLS>1</ldapTLS> <turnOffCertCheck>0</turnOffCertCheck> <ldapIgnoreNamingRules/> <ldapUserActiveState>active</ldapUserActiveState> <ldapUserDisplayName>displayname</ldapUserDisplayName> <ldapUserDisplayName2>uid</ldapUserDisplayName2> <ldapUserFilterObjectclass>inetOrgPerson</ldapUserFilterObjectclass> <ldapUserFilterGroups></ldapUserFilterGroups> <ldapUserFilter>(&amp;(objectclass=nextcloudUser)(nextcloudEnabled=TRUE))</ldapUserFilter> <ldapUserFilterMode>1</ldapUserFilterMode> <ldapGroupFilter>(&amp;(|(objectclass=nextcloudGroup)))</ldapGroupFilter> <ldapGroupFilterMode>0</ldapGroupFilterMode> <ldapGroupFilterObjectclass>nextcloudGroup</ldapGroupFilterObjectclass> <ldapGroupFilterGroups></ldapGroupFilterGroups> <ldapGroupDisplayName>cn</ldapGroupDisplayName> <ldapGroupMemberAssocAttr>memberUid</ldapGroupMemberAssocAttr> <ldapLoginFilter>(&amp;(|(objectclass=inetOrgPerson))(uid=%uid))</ldapLoginFilter> <ldapLoginFilterMode>0</ldapLoginFilterMode> <ldapLoginFilterEmail>0</ldapLoginFilterEmail> <ldapLoginFilterUsername>1</ldapLoginFilterUsername> <ldapLoginFilterAttributes></ldapLoginFilterAttributes> <ldapQuotaAttribute></ldapQuotaAttribute> <ldapQuotaDefault></ldapQuotaDefault> <ldapEmailAttribute>mail</ldapEmailAttribute> <ldapCacheTTL>20</ldapCacheTTL> <ldapUuidUserAttribute>auto</ldapUuidUserAttribute> <ldapUuidGroupAttribute>auto</ldapUuidGroupAttribute> <ldapOverrideMainServer></ldapOverrideMainServer> <ldapConfigurationActive>1</ldapConfigurationActive> <ldapAttributesForUserSearch>uid;sn;givenname</ldapAttributesForUserSearch> <ldapAttributesForGroupSearch></ldapAttributesForGroupSearch> <ldapExperiencedAdmin>0</ldapExperiencedAdmin> <homeFolderNamingRule></homeFolderNamingRule> <hasMemberOfFilterSupport></hasMemberOfFilterSupport> <useMemberOfToDetectMembership>1</useMemberOfToDetectMembership> <ldapExpertUsernameAttr>uid</ldapExpertUsernameAttr> <ldapExpertUUIDUserAttr>uid</ldapExpertUUIDUserAttr> <ldapExpertUUIDGroupAttr></ldapExpertUUIDGroupAttr> <lastJpegPhotoLookup>0</lastJpegPhotoLookup> <ldapNestedGroups>0</ldapNestedGroups> <ldapPagingSize>500</ldapPagingSize> <turnOnPasswordChange>1</turnOnPasswordChange> <ldapDynamicGroupMemberURL></ldapDynamicGroupMemberURL> </data> </ocs>\nThis endpoint requires admin access',
      tags: ['configapi'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Config returned',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.record(v.string(), v.object({})) }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'Config not found',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', v.object({ configID: v.optional(v.pipe(v.string(), v.regex(/^.*$/)), '') })),
    validator(
      'query',
      v.object({
        showPassword: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/user_ldap/api/v1/config/:configID',
    describeRoute({
      operationId: 'configapi-modify',
      summary: 'Modify a configuration',
      description: 'This endpoint requires admin access',
      tags: ['configapi'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Config returned',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.record(v.string(), v.object({})) }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Modifying config is not possible',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'Config not found',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', v.object({ configID: v.optional(v.pipe(v.string(), v.regex(/^.*$/)), '') })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        configData: v.pipe(v.record(v.string(), v.object({})), v.description('New config')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/user_ldap/api/v1/config/:configID',
    describeRoute({
      operationId: 'configapi-delete',
      summary: 'Delete a LDAP configuration',
      description: 'This endpoint requires admin access',
      tags: ['configapi'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Config deleted successfully',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'Config not found',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', v.object({ configID: v.optional(v.pipe(v.string(), v.regex(/^.*$/)), '') })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/user_ldap/api/v1/config/:configID/test',
    describeRoute({
      operationId: 'configapi-test-configuration',
      summary: 'Test a configuration',
      description: 'This endpoint requires admin access',
      tags: ['configapi'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Test was run and results are returned',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ success: v.boolean(), message: v.string() }),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'Config not found',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', v.object({ configID: v.optional(v.pipe(v.string(), v.regex(/^.*$/)), '') })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/user_ldap/api/v1/config/:configID/copy',
    describeRoute({
      operationId: 'configapi-copy-configuration',
      summary: 'Copy a configuration',
      description: 'This endpoint requires admin access',
      tags: ['configapi'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Config was copied, new configID was returned',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ configID: v.string() }) }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'Config not found',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', v.object({ configID: v.optional(v.pipe(v.string(), v.regex(/^.*$/)), '') })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/user_ldap/api/v1/wizard/:configID/:wizardAction',
    describeRoute({
      operationId: 'wizard-action',
      summary: 'Run a wizard action and returns the result',
      description: 'This endpoint requires admin access',
      tags: ['wizard'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Wizard action result',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      changes: v.record(
                        v.string(),
                        v.union([
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                          v.string(),
                          v.array(
                            v.pipe(
                              v.union([
                                v.bigint(),
                                v.pipe(v.number(), v.integer()),
                                v.pipe(v.string(), v.regex(/^-?\d+$/)),
                              ]),
                              v.transform((input) => BigInt(input)),
                              v.minValue(-9223372036854775808n),
                              v.maxValue(9223372036854775807n),
                            ),
                          ),
                          v.array(v.string()),
                        ]),
                      ),
                      options: v.optional(v.record(v.string(), v.array(v.string()))),
                    }),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', v.object({ configID: v.string(), wizardAction: v.string() })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        loginName: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Login name to test for testLoginName action'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/user_ldap/api/v1/wizard/clearMappings',
    describeRoute({
      operationId: 'wizard-clear-mappings',
      summary: 'Clear user or group mappings',
      description: 'This endpoint requires admin access',
      tags: ['wizard'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Clearing was done successfuly',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        subject: v.pipe(
          v.picklist(['user', 'group']),
          v.description('Whether to clear group or user mappings'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
