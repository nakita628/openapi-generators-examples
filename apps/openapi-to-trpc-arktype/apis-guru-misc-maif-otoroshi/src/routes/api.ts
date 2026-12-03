import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ApiKeySchema,
  CanarySchema,
  CertificateSchema,
  ChaosConfigSchema,
  ClientConfigSchema,
  ConsoleDataExporterConfigSchema,
  CorsSettingsSchema,
  CustomDataExporterConfigSchema,
  DataExporterConfigSchema,
  DeletedSchema,
  DoneSchema,
  ESAlgoSettingsSchema,
  ElasticConfigSchema,
  ErrorTemplateSchema,
  ExposedApiSchema,
  FileDataExporterConfigSchema,
  FilteringSchema,
  GenericOauth2ModuleConfigSchema,
  GlobalConfigSchema,
  GlobalJwtVerifierSchema,
  GroupSchema,
  GzipSchema,
  HSAlgoSettingsSchema,
  HealthCheckSchema,
  ImportExportSchema,
  InCookieSchema,
  InHeaderSchema,
  InMemoryAuthModuleConfigSchema,
  InQueryParamSchema,
  IpFilteringSchema,
  JWKSAlgoSettingsSchema,
  KafkaConfigSchema,
  LdapAuthModuleConfigSchema,
  LocalJwtVerifierSchema,
  LocationSchema,
  MailerConsoleExporterConfigSchema,
  MailerGenericExporterConfigSchema,
  MailerMailgunExporterConfigSchema,
  MailerMailjetExporterConfigSchema,
  MailerSendgridExporterConfigSchema,
  OutageSchema,
  PassThroughSchema,
  PatchSchema,
  PulsarDataExporterConfigSchema,
  QuotasSchema,
  RSAlgoSettingsSchema,
  RedirectionSettingsSchema,
  RefJwtVerifierSchema,
  ScriptCompilationResultSchema,
  ScriptSchema,
  ServiceSchema,
  SignSchema,
  SnowMonkeyConfigSchema,
  StatsSchema,
  StatsdConfigSchema,
  TargetSchema,
  TransformSchema,
  ValidationAuthoritySchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiApikeys: t.procedure.output(type(ApiKeySchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAuths: t.procedure
    .output(
      type(
        type(type(LdapAuthModuleConfigSchema).or(InMemoryAuthModuleConfigSchema)).or(
          GenericOauth2ModuleConfigSchema,
        ),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAuths: t.procedure
    .input(
      type(type(LdapAuthModuleConfigSchema).or(InMemoryAuthModuleConfigSchema)).or(
        GenericOauth2ModuleConfigSchema,
      ),
    )
    .output(
      type(type(LdapAuthModuleConfigSchema).or(InMemoryAuthModuleConfigSchema)).or(
        GenericOauth2ModuleConfigSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAuthsId: t.procedure
    .input(type({ id: 'string' }))
    .output(
      type(type(LdapAuthModuleConfigSchema).or(InMemoryAuthModuleConfigSchema)).or(
        GenericOauth2ModuleConfigSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAuthsId: t.procedure
    .input(
      type({
        id: 'string',
        body: type(type(LdapAuthModuleConfigSchema).or(InMemoryAuthModuleConfigSchema)).or(
          GenericOauth2ModuleConfigSchema,
        ),
      }),
    )
    .output(
      type(type(LdapAuthModuleConfigSchema).or(InMemoryAuthModuleConfigSchema)).or(
        GenericOauth2ModuleConfigSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAuthsId: t.procedure
    .input(type({ id: 'string' }))
    .output(DeletedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAuthsId: t.procedure
    .input(type({ id: 'string', body: PatchSchema }))
    .output(
      type(type(LdapAuthModuleConfigSchema).or(InMemoryAuthModuleConfigSchema)).or(
        GenericOauth2ModuleConfigSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCertificates: t.procedure.output(type(CertificateSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiCertificates: t.procedure
    .input(CertificateSchema)
    .output(CertificateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCertificatesId: t.procedure
    .input(type({ id: 'string' }))
    .output(CertificateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCertificatesId: t.procedure
    .input(
      type({
        id: 'string',
        autoRenew: type('string').describe(
          'Allow Otoroshi to renew the certificate (if self signed)',
        ),
        ca: type('string').describe('Certificate is a CA (read only)'),
        caRef: type('string').describe('Reference for a CA certificate in otoroshi'),
        chain: type('string').describe('Certificate chain of trust in PEM format'),
        domain: type('string').describe('Domain of the certificate (read only)'),
        from: type('string').describe('Start date of validity'),
        privateKey: type('string').describe('PKCS8 private key in PEM format'),
        selfSigned: type('string').describe('Certificate is self signed  read only)'),
        subject: type('string').describe('Subject of the certificate (read only)'),
        to: type('string').describe('End date of validity'),
        valid: type('string').describe('Certificate is valid (read only)'),
      }),
    )
    .output(CertificateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCertificatesId: t.procedure
    .input(type({ id: 'string' }))
    .output(DeletedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiCertificatesId: t.procedure
    .input(type({ id: 'string', body: PatchSchema }))
    .output(CertificateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClientValidators: t.procedure.output(type(ValidationAuthoritySchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiClientValidators: t.procedure
    .input(ValidationAuthoritySchema)
    .output(ValidationAuthoritySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClientValidatorsId: t.procedure
    .input(type({ id: 'string' }))
    .output(ValidationAuthoritySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiClientValidatorsId: t.procedure
    .input(
      type({
        id: 'string',
        alwaysValid: type('boolean').describe('Bypass http calls, every certificates are valids'),
        badTtl: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The TTL for invalid access response caching'),
        description: type('string').describe('The description of the settings'),
        goodTtl: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The TTL for valid access response caching'),
        headers: type({ '[string]': 'string' }).describe('HTTP call headers'),
        host: type('string').describe('The host of the server'),
        method: type('string').describe('The HTTP method'),
        name: type('string').describe('The name of the settings'),
        noCache: type('boolean').describe('Avoid caching responses'),
        path: type('string').describe('The URL path'),
        timeout: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The call timeout'),
        url: type('string').describe('The URL of the server'),
      }),
    )
    .output(ValidationAuthoritySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiClientValidatorsId: t.procedure
    .input(type({ id: 'string' }))
    .output(DeletedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiClientValidatorsId: t.procedure
    .input(type({ id: 'string', body: PatchSchema }))
    .output(ValidationAuthoritySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataExporterConfigs: t.procedure
    .output(type(DataExporterConfigSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDataExporterConfigs: t.procedure
    .input(DataExporterConfigSchema)
    .output(DataExporterConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiDataExporterConfigsBulk: t.procedure
    .output(
      type(
        type({
          'id?': type('boolean').describe('Data exporter id'),
          'status?': type("'200'").describe('Status'),
          'updated?': type('boolean').describe(
            'Whether the action was carried out correctly or not',
          ),
        }).describe('The bulk response'),
      ).array(),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDataExporterConfigsBulk: t.procedure
    .output(
      type(
        type({
          'created?': type('boolean').describe(
            'Whether the action was carried out correctly or not',
          ),
          'id?': type('boolean').describe('Data exporter id'),
          'status?': type("'201'").describe('Status'),
        }).describe('The bulk response'),
      ).array(),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiDataExporterConfigsBulk: t.procedure
    .output(
      type(
        type({
          'deleted?': type('boolean').describe(
            'Whether the action was carried out correctly or not',
          ),
          'id?': type('boolean').describe('Data exporter id'),
          'status?': type("'200'").describe('Status'),
        }).describe('The bulk response'),
      ).array(),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiDataExporterConfigsBulk: t.procedure
    .output(
      type(
        type({
          'id?': type('boolean').describe('Data exporter id'),
          'status?': type("'200'").describe('Status'),
          'updated?': type('boolean').describe(
            'Whether the action was carried out correctly or not',
          ),
        }).describe('The bulk response'),
      ).array(),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataExporterConfigsTemplate: t.procedure
    .input(type({ 'type?': 'string' }))
    .output(DataExporterConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataExporterConfigsDataExporterConfigId: t.procedure
    .input(type({ dataExporterConfigId: 'string' }))
    .output(DataExporterConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiDataExporterConfigsDataExporterConfigId: t.procedure
    .input(
      type({
        dataExporterConfigId: 'string',
        'bufferSize?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('buffer size'),
        'config?': type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(type(ElasticConfigSchema).or(KafkaConfigSchema)).or(
                          PulsarDataExporterConfigSchema,
                        ),
                      ).or(FileDataExporterConfigSchema),
                    ).or(MailerGenericExporterConfigSchema),
                  ).or(MailerConsoleExporterConfigSchema),
                ).or(MailerMailgunExporterConfigSchema),
              ).or(MailerMailjetExporterConfigSchema),
            ).or(MailerSendgridExporterConfigSchema),
          ).or(ConsoleDataExporterConfigSchema),
        )
          .or(CustomDataExporterConfigSchema)
          .describe('Data Exporter config'),
        'desc?': type('string').describe('Description'),
        'enabled?': type('string').describe('Boolean'),
        'filtering?': FilteringSchema.describe('filtering'),
        'groupDuration?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('duration'),
        'groupSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Group size',
        ),
        'id?': type('string').describe('Id'),
        'jsonWorkers?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('nb workers'),
        'location?': LocationSchema.describe('location'),
        'metadata?': type({ '[string]': 'string' }).describe('Metadata'),
        'name?': type('string').describe('Name'),
        'projection?': type({ '[string]': 'string' }).describe('projection'),
        'sendWorkers?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('send workers'),
        'typ?': type(
          "'kafka' | 'pulsar' | 'file' | 'mailer' | 'elastic' | 'console' | 'custom'",
        ).describe('Type of data exporter'),
      }),
    )
    .output(DataExporterConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiDataExporterConfigsDataExporterConfigId: t.procedure
    .input(type({ dataExporterConfigId: 'string' }))
    .output(DeletedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiDataExporterConfigsDataExporterConfigId: t.procedure
    .input(type({ dataExporterConfigId: 'string', body: PatchSchema }))
    .output(DataExporterConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGlobalconfig: t.procedure.output(GlobalConfigSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiGlobalconfig: t.procedure
    .input(GlobalConfigSchema)
    .output(GlobalConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiGlobalconfig: t.procedure
    .input(PatchSchema)
    .output(GlobalConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGroups: t.procedure.output(type(GroupSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiGroups: t.procedure
    .input(GroupSchema)
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGroupsGroupIdApikeys: t.procedure
    .input(type({ groupId: 'string' }))
    .output(type(ApiKeySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiGroupsGroupIdApikeys: t.procedure
    .input(
      type({
        groupId: 'string',
        authorizedEntities: type('string[]').describe(
          'The group/service ids (prefixed by group_ or service_ on which the key is authorized',
        ),
        clientId: type('string').describe(
          'The unique id of the Api Key. Usually 16 random alpha numerical characters, but can be anything',
        ),
        clientName: type('string').describe('The name of the api key, for humans ;-)'),
        clientSecret: type('string').describe(
          'The secret of the Api Key. Usually 64 random alpha numerical characters, but can be anything',
        ),
        'dailyQuota?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Authorized number of calls per day'),
        enabled: type('boolean').describe(
          "Whether or not the key is enabled. If disabled, resources won't be available to calls using this key",
        ),
        'metadata?': type({ '[string]': 'string' }).describe('Bunch of metadata for the key'),
        'monthlyQuota?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Authorized number of calls per month'),
        'throttlingQuota?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Authorized number of calls per second, measured on 10 seconds'),
      }),
    )
    .output(ApiKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGroupsGroupIdApikeysClientId: t.procedure
    .input(type({ groupId: 'string', clientId: 'string' }))
    .output(ApiKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiGroupsGroupIdApikeysClientId: t.procedure
    .input(
      type({
        groupId: 'string',
        clientId: 'string',
        authorizedEntities: type('string[]').describe(
          'The group/service ids (prefixed by group_ or service_ on which the key is authorized',
        ),
        clientName: type('string').describe('The name of the api key, for humans ;-)'),
        clientSecret: type('string').describe(
          'The secret of the Api Key. Usually 64 random alpha numerical characters, but can be anything',
        ),
        'dailyQuota?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Authorized number of calls per day'),
        enabled: type('boolean').describe(
          "Whether or not the key is enabled. If disabled, resources won't be available to calls using this key",
        ),
        'metadata?': type({ '[string]': 'string' }).describe('Bunch of metadata for the key'),
        'monthlyQuota?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Authorized number of calls per month'),
        'throttlingQuota?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Authorized number of calls per second, measured on 10 seconds'),
      }),
    )
    .output(ApiKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiGroupsGroupIdApikeysClientId: t.procedure
    .input(type({ groupId: 'string', clientId: 'string' }))
    .output(DeletedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiGroupsGroupIdApikeysClientId: t.procedure
    .input(type({ groupId: 'string', clientId: 'string', body: PatchSchema }))
    .output(ApiKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGroupsGroupIdApikeysClientIdQuotas: t.procedure
    .input(type({ groupId: 'string', clientId: 'string' }))
    .output(QuotasSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiGroupsGroupIdApikeysClientIdQuotas: t.procedure
    .input(type({ groupId: 'string', clientId: 'string' }))
    .output(QuotasSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGroupsServiceGroupId: t.procedure
    .input(type({ serviceGroupId: 'string' }))
    .output(GroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiGroupsServiceGroupId: t.procedure
    .input(
      type({
        serviceGroupId: 'string',
        'description?': type('string').describe('The descriptoin of the group'),
        id: type('string').describe(
          'The unique id of the group. Usually 64 random alpha numerical characters, but can be anything',
        ),
        name: type('string').describe('The name of the group'),
      }),
    )
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiGroupsServiceGroupId: t.procedure
    .input(type({ serviceGroupId: 'string' }))
    .output(DeletedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiGroupsServiceGroupId: t.procedure
    .input(type({ serviceGroupId: 'string', body: PatchSchema }))
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGroupsServiceGroupIdServices: t.procedure
    .input(type({ serviceGroupId: 'string' }))
    .output(type(ApiKeySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiImport: t.procedure
    .input(ImportExportSchema)
    .output(DoneSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLive: t.procedure.output(StatsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiLiveId: t.procedure
    .input(type({ id: 'string' }))
    .output(StatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOtoroshiJson: t.procedure.output(ImportExportSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiOtoroshiJson: t.procedure
    .input(ImportExportSchema)
    .output(DoneSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiScripts: t.procedure.output(type(ScriptSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiScripts: t.procedure
    .input(ScriptSchema)
    .output(ScriptSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiScriptsCompile: t.procedure
    .input(ScriptSchema)
    .output(ScriptCompilationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiScriptsScriptId: t.procedure
    .input(type({ scriptId: 'string' }))
    .output(ScriptSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiScriptsScriptId: t.procedure
    .input(
      type({
        scriptId: 'string',
        code: type({ '[string]': 'string' }).describe('The code of the script'),
        desc: type({ '[string]': 'string' }).describe('The description of the script'),
        id: type('string').describe('The id of the script'),
        name: type('string').describe('The name of the script'),
      }),
    )
    .output(ScriptSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiScriptsScriptId: t.procedure
    .input(type({ scriptId: 'string' }))
    .output(DeletedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiScriptsScriptId: t.procedure
    .input(type({ scriptId: 'string', body: PatchSchema }))
    .output(ScriptSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServices: t.procedure.output(type(ServiceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiServices: t.procedure
    .input(ServiceSchema)
    .output(ServiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServicesServiceId: t.procedure
    .input(type({ serviceId: 'string' }))
    .output(ServiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiServicesServiceId: t.procedure
    .input(
      type({
        serviceId: 'string',
        'Canary?': CanarySchema,
        'additionalHeaders?': type({ '[string]': 'string' }).describe(
          'Specify headers that will be added to each client request. Useful to add authentication',
        ),
        'api?': ExposedApiSchema,
        'authConfigRef?': type('string').describe('A reference to a global auth module config'),
        buildMode: type('boolean').describe(
          'Display a construction page when a user try to use the service',
        ),
        'chaosConfig?': ChaosConfigSchema,
        'clientConfig?': ClientConfigSchema,
        'clientValidatorRef?': type('string').describe('A reference to validation authority'),
        'cors?': CorsSettingsSchema,
        domain: type('string').describe('The domain on which the service is available.'),
        enabled: type('boolean').describe(
          'Activate or deactivate your service. Once disabled, users will get an error page saying the service does not exist',
        ),
        enforceSecureCommunication: type('boolean').describe(
          'When enabled, Otoroshi will try to exchange headers with downstream service to ensure no one else can use the service from outside',
        ),
        env: type('string').describe(
          "The line on which the service is available. Based on that value, the name of the line will be appended to the subdomain. For line prod, nothing will be appended. For example, if the subdomain is 'foo' and line is 'preprod', then the exposed service will be available at 'foo.preprod.mydomain'",
        ),
        forceHttps: type('boolean').describe('Will force redirection to https:// if not present'),
        groups: type('string[]').describe(
          'Each service descriptor is attached to groups. A group can have one or more services. Each API key is linked to a group and allow access to every service in the group',
        ),
        'gzip?': GzipSchema,
        'headersVerification?': type({ '[string]': 'string' }).describe(
          'Specify headers that will be verified after routing.',
        ),
        'healthCheck?': HealthCheckSchema,
        id: type('string.uuid').describe('A unique random string to identify your service'),
        'ipFiltering?': IpFilteringSchema,
        'jwtVerifier?': type(LocalJwtVerifierSchema).or(RefJwtVerifierSchema),
        'localHost?': type('string').describe('The host used localy, mainly localhost:xxxx'),
        'localScheme?': type('string').describe('The scheme used localy, mainly http'),
        maintenanceMode: type('boolean').describe(
          'Display a maintainance page when a user try to use the service',
        ),
        'matchingHeaders?': type({ '[string]': 'string' }).describe(
          'Specify headers that MUST be present on client request to route it. Useful to implement versioning',
        ),
        'matchingRoot?': type('string').describe('The root path on which the service is available'),
        'metadata?': type({ '[string]': 'string' }).describe('Just a bunch of random properties'),
        name: type('string').describe(
          'The name of your service. Only for debug and human readability purposes',
        ),
        'overrideHost?': type('boolean').describe(
          'Host header will be overriden with Host of the target',
        ),
        privateApp: type('boolean').describe(
          'When enabled, user will be allowed to use the service (UI) only if they are registered users of the private apps domain',
        ),
        'privatePatterns?': type('string[]').describe(
          'If you define a public pattern that is a little bit too much, you can make some of public URL private again',
        ),
        'publicPatterns?': type('string[]').describe(
          "By default, every services are private only and you'll need an API key to access it. However, if you want to expose a public UI, you can define one or more public patterns (regex) to allow access to anybody. For example if you want to allow anybody on any URL, just use '/.*'",
        ),
        'redirectToLocal?': type('boolean').describe(
          'If you work locally with Otoroshi, you may want to use that feature to redirect one particuliar service to a local host. For example, you can relocate https://foo.preprod.bar.com to http://localhost:8080 to make some tests',
        ),
        'redirection?': RedirectionSettingsSchema,
        root: type('string').describe(
          "Otoroshi will append this root to any target choosen. If the specified root is '/api/foo', then a request to https://yyyyyyy/bar will actually hit https://xxxxxxxxx/api/foo/bar",
        ),
        'secComExcludedPatterns?': type('string[]').describe(
          'URI patterns excluded from secured communications',
        ),
        'secComSettings?': type(
          type(type(HSAlgoSettingsSchema).or(RSAlgoSettingsSchema)).or(ESAlgoSettingsSchema),
        ).or(JWKSAlgoSettingsSchema),
        'sendOtoroshiHeadersBack?': type('boolean').describe(
          'When enabled, Otoroshi will send headers to consumer like request id, client latency, overhead, etc ...',
        ),
        'statsdConfig?': StatsdConfigSchema,
        subdomain: type('string').describe('The subdomain on which the service is available'),
        targets: type(TargetSchema)
          .array()
          .describe(
            'The list of target that Otoroshi will proxy and expose through the subdomain defined before. Otoroshi will do round-robin load balancing between all those targets with circuit breaker mecanism to avoid cascading failures',
          ),
        'transformerRef?': type('string').describe('A reference to a request transformer'),
        'userFacing?': type('boolean').describe(
          'The fact that this service will be seen by users and cannot be impacted by the Snow Monkey',
        ),
        'xForwardedHeaders?': type('boolean').describe('Send X-Forwarded-* headers'),
      }),
    )
    .output(ServiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiServicesServiceId: t.procedure
    .input(type({ serviceId: 'string' }))
    .output(DeletedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiServicesServiceId: t.procedure
    .input(type({ serviceId: 'string', body: PatchSchema }))
    .output(ServiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServicesServiceIdApikeys: t.procedure
    .input(type({ serviceId: 'string' }))
    .output(type(ApiKeySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiServicesServiceIdApikeys: t.procedure
    .input(
      type({
        serviceId: 'string',
        authorizedEntities: type('string[]').describe(
          'The group/service ids (prefixed by group_ or service_ on which the key is authorized',
        ),
        clientId: type('string').describe(
          'The unique id of the Api Key. Usually 16 random alpha numerical characters, but can be anything',
        ),
        clientName: type('string').describe('The name of the api key, for humans ;-)'),
        clientSecret: type('string').describe(
          'The secret of the Api Key. Usually 64 random alpha numerical characters, but can be anything',
        ),
        'dailyQuota?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Authorized number of calls per day'),
        enabled: type('boolean').describe(
          "Whether or not the key is enabled. If disabled, resources won't be available to calls using this key",
        ),
        'metadata?': type({ '[string]': 'string' }).describe('Bunch of metadata for the key'),
        'monthlyQuota?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Authorized number of calls per month'),
        'throttlingQuota?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Authorized number of calls per second, measured on 10 seconds'),
      }),
    )
    .output(ApiKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServicesServiceIdApikeysClientId: t.procedure
    .input(type({ serviceId: 'string', clientId: 'string' }))
    .output(ApiKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiServicesServiceIdApikeysClientId: t.procedure
    .input(
      type({
        serviceId: 'string',
        clientId: 'string',
        authorizedEntities: type('string[]').describe(
          'The group/service ids (prefixed by group_ or service_ on which the key is authorized',
        ),
        clientName: type('string').describe('The name of the api key, for humans ;-)'),
        clientSecret: type('string').describe(
          'The secret of the Api Key. Usually 64 random alpha numerical characters, but can be anything',
        ),
        'dailyQuota?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Authorized number of calls per day'),
        enabled: type('boolean').describe(
          "Whether or not the key is enabled. If disabled, resources won't be available to calls using this key",
        ),
        'metadata?': type({ '[string]': 'string' }).describe('Bunch of metadata for the key'),
        'monthlyQuota?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Authorized number of calls per month'),
        'throttlingQuota?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Authorized number of calls per second, measured on 10 seconds'),
      }),
    )
    .output(ApiKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiServicesServiceIdApikeysClientId: t.procedure
    .input(type({ serviceId: 'string', clientId: 'string' }))
    .output(DeletedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiServicesServiceIdApikeysClientId: t.procedure
    .input(type({ serviceId: 'string', clientId: 'string', body: PatchSchema }))
    .output(ApiKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServicesServiceIdApikeysClientIdGroup: t.procedure
    .input(type({ serviceId: 'string', clientId: 'string' }))
    .output(GroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServicesServiceIdApikeysClientIdQuotas: t.procedure
    .input(type({ serviceId: 'string', clientId: 'string' }))
    .output(QuotasSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiServicesServiceIdApikeysClientIdQuotas: t.procedure
    .input(type({ serviceId: 'string', clientId: 'string' }))
    .output(QuotasSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServicesServiceIdTargets: t.procedure
    .input(type({ serviceId: 'string' }))
    .output(type(TargetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiServicesServiceIdTargets: t.procedure
    .input(
      type({
        serviceId: 'string',
        host: type(
          /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
        ).describe(
          'The host on which the HTTP call will be forwarded. Can be a domain name, or an IP address. Can also have a port',
        ),
        scheme: type('string').describe(
          'The protocol used for communication. Can be http or https',
        ),
      }),
    )
    .output(type(TargetSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiServicesServiceIdTargets: t.procedure
    .input(type({ serviceId: 'string' }))
    .output(type(TargetSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiServicesServiceIdTargets: t.procedure
    .input(type({ serviceId: 'string', body: PatchSchema }))
    .output(type(TargetSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServicesServiceIdTemplate: t.procedure
    .input(type({ serviceId: 'string' }))
    .output(ErrorTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiServicesServiceIdTemplate: t.procedure
    .input(
      type({
        serviceId: 'string',
        messages: type({ '[string]': 'string' }).describe('Map for custom messages'),
        template40x: type('string').describe('The html template for 40x errors'),
        template50x: type('string').describe('The html template for 50x errors'),
        templateBuild: type('string').describe('The html template for build page'),
        templateMaintenance: type('string').describe('The html template for maintenance page'),
      }),
    )
    .output(ErrorTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiServicesServiceIdTemplate: t.procedure
    .input(
      type({
        serviceId: 'string',
        messages: type({ '[string]': 'string' }).describe('Map for custom messages'),
        template40x: type('string').describe('The html template for 40x errors'),
        template50x: type('string').describe('The html template for 50x errors'),
        templateBuild: type('string').describe('The html template for build page'),
        templateMaintenance: type('string').describe('The html template for maintenance page'),
      }),
    )
    .output(ErrorTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiServicesServiceIdTemplate: t.procedure
    .input(type({ serviceId: 'string' }))
    .output(DeletedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSnowmonkeyStart: t.procedure.output(DoneSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiSnowmonkeyStop: t.procedure.output(DoneSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSnowmonkeyConfig: t.procedure.output(SnowMonkeyConfigSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiSnowmonkeyConfig: t.procedure
    .input(GroupSchema)
    .output(SnowMonkeyConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiSnowmonkeyConfig: t.procedure
    .input(GroupSchema)
    .output(SnowMonkeyConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSnowmonkeyOutages: t.procedure.output(type(OutageSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiSnowmonkeyOutages: t.procedure.output(DoneSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiVerifiers: t.procedure.output(type(GlobalJwtVerifierSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiVerifiers: t.procedure
    .input(GlobalJwtVerifierSchema)
    .output(GlobalJwtVerifierSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiVerifiersVerifierId: t.procedure
    .input(type({ verifierId: 'string' }))
    .output(GlobalJwtVerifierSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiVerifiersVerifierId: t.procedure
    .input(
      type({
        verifierId: 'string',
        algoSettings: type(
          type(type(HSAlgoSettingsSchema).or(RSAlgoSettingsSchema)).or(ESAlgoSettingsSchema),
        ).or(JWKSAlgoSettingsSchema),
        desc: type('string').describe('Verifier description'),
        enabled: type('boolean').describe('Is it enabled'),
        id: type('string').describe('Verifier id'),
        name: type('string').describe('Verifier name'),
        source: type(type(InQueryParamSchema).or(InHeaderSchema)).or(InCookieSchema),
        strategy: type(type(PassThroughSchema).or(SignSchema)).or(TransformSchema),
        strict: type('boolean').describe('Does it fail if JWT not found'),
        type: 'unknown',
      }),
    )
    .output(GlobalJwtVerifierSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiVerifiersVerifierId: t.procedure
    .input(type({ verifierId: 'string' }))
    .output(DeletedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiVerifiersVerifierId: t.procedure
    .input(type({ verifierId: 'string', body: PatchSchema }))
    .output(GlobalJwtVerifierSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
