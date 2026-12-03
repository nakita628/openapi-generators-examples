import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ocs: Schema.Struct({
                      meta: OCSMetaSchema,
                      data: Schema.Struct({ configID: Schema.String }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }),
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ocs-apirequest': Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ocs: Schema.Struct({
                      meta: OCSMetaSchema,
                      data: Schema.Record(Schema.String, Schema.Struct({})),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }),
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Config not found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          configID: Schema.String.check(Schema.isPattern(/^.*$/)).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('')),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          showPassword: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ocs-apirequest': Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ocs: Schema.Struct({
                      meta: OCSMetaSchema,
                      data: Schema.Record(Schema.String, Schema.Struct({})),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Modifying config is not possible',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }),
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Config not found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          configID: Schema.String.check(Schema.isPattern(/^.*$/)).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ocs-apirequest': Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          configData: Schema.Record(Schema.String, Schema.Struct({})).annotate({
            description: 'New config',
          }),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }),
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Config not found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          configID: Schema.String.check(Schema.isPattern(/^.*$/)).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ocs-apirequest': Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ocs: Schema.Struct({
                      meta: OCSMetaSchema,
                      data: Schema.Struct({ success: Schema.Boolean, message: Schema.String }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }),
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Config not found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          configID: Schema.String.check(Schema.isPattern(/^.*$/)).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ocs-apirequest': Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ocs: Schema.Struct({
                      meta: OCSMetaSchema,
                      data: Schema.Struct({ configID: Schema.String }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }),
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Config not found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          configID: Schema.String.check(Schema.isPattern(/^.*$/)).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ocs-apirequest': Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ocs: Schema.Struct({
                      meta: OCSMetaSchema,
                      data: Schema.Struct({
                        changes: Schema.Record(
                          Schema.String,
                          Schema.Union([
                            Schema.Union([
                              Schema.BigInt,
                              Schema.Number.check(Schema.isInt()),
                              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                            ])
                              .pipe(
                                Schema.decodeTo(
                                  Schema.BigInt,
                                  SchemaTransformation.transform({
                                    decode: (input) => BigInt(input),
                                    encode: (output) => output,
                                  }),
                                ),
                              )
                              .check(
                                Schema.isBetweenBigInt({
                                  minimum: -9223372036854775808n,
                                  maximum: 9223372036854775807n,
                                }),
                              ),
                            Schema.String,
                            Schema.Array(
                              Schema.Union([
                                Schema.BigInt,
                                Schema.Number.check(Schema.isInt()),
                                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                              ])
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.BigInt,
                                    SchemaTransformation.transform({
                                      decode: (input) => BigInt(input),
                                      encode: (output) => output,
                                    }),
                                  ),
                                )
                                .check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                ),
                            ),
                            Schema.Array(Schema.String),
                          ]),
                        ),
                        options: Schema.optionalKey(
                          Schema.Record(Schema.String, Schema.Array(Schema.String)),
                        ),
                      }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }),
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ configID: Schema.String, wizardAction: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ocs-apirequest': Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          loginName: Schema.NullOr(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
            .annotate({ description: 'Login name to test for testLoginName action' }),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }),
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ocs-apirequest': Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subject: Schema.Literals(['user', 'group']).annotate({
            description: 'Whether to clear group or user mappings',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
