import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import {
  AccessTypeSchema,
  AuditLogItemModelSchema,
  AuditLogTypeSchema,
  CodeReferenceRequestSchema,
  ConfigModelHaljsonSchema,
  ConfigSettingValuesModelSchema,
  ConnectRequestSchema,
  CreateOrUpdateEnvironmentAccessModelSchema,
  DeleteIntegrationLinkModelSchema,
  DeleteRepositoryReportsRequestSchema,
  EnvironmentAccessTypeSchema,
  EnvironmentModelHaljsonSchema,
  InitialValueSchema,
  IntegrationLinkDetailsModelSchema,
  IntegrationLinkModelSchema,
  IntegrationLinkTypeSchema,
  MeModelSchema,
  MemberModelSchema,
  OrganizationModelHaljsonSchema,
  PatchOperationSchema,
  PermissionGroupModelHaljsonSchema,
  ProductModelHaljsonSchema,
  RolloutPercentageItemModelSchema,
  RolloutRuleComparatorSchema,
  RolloutRuleModelSchema,
  SdkKeysModelSchema,
  SegmentListModelHaljsonSchema,
  SegmentModelHaljsonSchema,
  SettingModelHaljsonSchema,
  SettingTypeSchema,
  SettingValueModelHaljsonSchema,
  TagModelHaljsonSchema,
  UserModelSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1CodeReferences: t.procedure
    .input(Schema.toStandardSchemaV1(CodeReferenceRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CodeReferencesDeleteReports: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteRepositoryReportsRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConfigsConfigId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ configId: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(ConfigModelHaljsonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ConfigsConfigId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          configId: Schema.String.check(Schema.isUUID()),
          description: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ),
            ),
          ),
          name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConfigModelHaljsonSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConfigsConfigId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ configId: Schema.String.check(Schema.isUUID()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConfigsConfigIdDeletedSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ configId: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SettingModelHaljsonSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConfigsConfigIdEnvironmentsEnvironmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          configId: Schema.String.check(Schema.isUUID()),
          environmentId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SdkKeysModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConfigsConfigIdEnvironmentsEnvironmentIdValues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          configId: Schema.String.check(Schema.isUUID()),
          environmentId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConfigSettingValuesModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConfigsConfigIdSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ configId: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SettingModelHaljsonSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConfigsConfigIdSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          configId: Schema.String.check(Schema.isUUID()),
          hint: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ),
            ).annotate({
              description: 'A short description for the setting, shown on the Dashboard UI.',
            }),
          ),
          initialValues: Schema.optionalKey(
            Schema.NullOr(Schema.Array(InitialValueSchema)).annotate({
              description:
                'Optional, initial values of the feature flag or setting in the given Environments.',
            }),
          ),
          key: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z]+[a-zA-Z0-9_]*/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'The key of the setting.' }),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'The name of the setting, shown on the Dashboard UI.' }),
          settingType: SettingTypeSchema,
          tags: Schema.optionalKey(
            Schema.NullOr(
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
            ).annotate({ description: 'The IDs of the tags which are attached to the setting.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SettingModelHaljsonSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EnvironmentsEnvironmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ environmentId: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnvironmentModelHaljsonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1EnvironmentsEnvironmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environmentId: Schema.String.check(Schema.isUUID()),
          color: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ),
            ),
          ),
          name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnvironmentModelHaljsonSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1EnvironmentsEnvironmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ environmentId: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1EnvironmentsEnvironmentIdSettingsSettingIdIntegrationLinksIntegrationLinkTypeKey:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            environmentId: Schema.String.check(Schema.isUUID()),
            settingId: Schema.Number.check(Schema.isInt32()),
            integrationLinkType: IntegrationLinkTypeSchema,
            key: Schema.String,
            description: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 1000, {
                    expected: 'a string of at most 1000 characters',
                  }),
                ),
              ),
            ),
            url: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 1000, {
                    expected: 'a string of at most 1000 characters',
                  }),
                ),
              ),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(IntegrationLinkModelSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteV1EnvironmentsEnvironmentIdSettingsSettingIdIntegrationLinksIntegrationLinkTypeKey:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            environmentId: Schema.String.check(Schema.isUUID()),
            settingId: Schema.Number.check(Schema.isInt32()),
            integrationLinkType: IntegrationLinkTypeSchema,
            key: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(DeleteIntegrationLinkModelSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV1EnvironmentsEnvironmentIdSettingsSettingIdValue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environmentId: Schema.String.check(Schema.isUUID()),
          settingId: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SettingValueModelHaljsonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1EnvironmentsEnvironmentIdSettingsSettingIdValue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environmentId: Schema.String.check(Schema.isUUID()),
          settingId: Schema.Number.check(Schema.isInt32()),
          reason: Schema.optionalKey(Schema.String),
          rolloutPercentageItems: Schema.optionalKey(
            Schema.NullOr(Schema.Array(RolloutPercentageItemModelSchema)).annotate({
              description: 'The percentage rule collection.',
            }),
          ),
          rolloutRules: Schema.optionalKey(
            Schema.NullOr(Schema.Array(RolloutRuleModelSchema)).annotate({
              description: 'The targeting rule collection.',
            }),
          ),
          value: Schema.optionalKey(
            Schema.NullOr(Schema.Unknown).annotate({
              description: 'The value to serve. It must respect the setting type.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SettingValueModelHaljsonSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1EnvironmentsEnvironmentIdSettingsSettingIdValue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environmentId: Schema.String.check(Schema.isUUID()),
          settingId: Schema.Number.check(Schema.isInt32()),
          reason: Schema.optionalKey(Schema.String),
          operations: Schema.optionalKey(Schema.NullOr(Schema.Array(PatchOperationSchema))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SettingValueModelHaljsonSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IntegrationLinkIntegrationLinkTypeKeyDetails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ integrationLinkType: IntegrationLinkTypeSchema, key: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IntegrationLinkDetailsModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JiraConnect: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JiraEnvironmentsEnvironmentIdSettingsSettingIdIntegrationLinksKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environmentId: Schema.String.check(Schema.isUUID()),
          settingId: Schema.Number.check(Schema.isInt32()),
          key: Schema.String,
          clientKey: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ),
            ),
          ),
          jiraJwtToken: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 15000, {
              expected: 'a string of at most 15000 characters',
            }),
          ),
          url: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IntegrationLinkModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Me: t.procedure.output(Schema.toStandardSchemaV1(MeModelSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1Organizations: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(OrganizationModelHaljsonSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdAuditlogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          productId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          configId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          environmentId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          auditLogType: Schema.optionalKey(Schema.NullOr(AuditLogTypeSchema)),
          fromUtcDateTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          toUtcDateTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AuditLogItemModelSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserModelSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdMembersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          userId: Schema.String,
          permissionGroupIds: Schema.Array(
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
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdMembersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          userId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdProducts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          description: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ),
            ),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 1000, {
              expected: 'a string of at most 1000 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProductModelHaljsonSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PermissionsPermissionGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          permissionGroupId: Schema.Union([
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
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PermissionGroupModelHaljsonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PermissionsPermissionGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          permissionGroupId: Schema.Union([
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
          accessType: Schema.optionalKey(AccessTypeSchema),
          canCreateOrUpdateConfig: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          canCreateOrUpdateEnvironment: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          canCreateOrUpdateSegments: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          canCreateOrUpdateSetting: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          canCreateOrUpdateTag: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          canDeleteConfig: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          canDeleteEnvironment: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          canDeleteSegments: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          canDeleteSetting: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          canDeleteTag: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          canManageIntegrations: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          canManageMembers: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          canManageProductPreferences: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          canManageWebhook: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          canRotateSdkKey: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          canTagSetting: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          canUseExportImport: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          canViewProductAuditLog: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          canViewProductStatistics: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          canViewSdkKey: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          environmentAccesses: Schema.optionalKey(
            Schema.NullOr(Schema.Array(CreateOrUpdateEnvironmentAccessModelSchema)),
          ),
          name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ),
          ),
          newEnvironmentAccessType: Schema.optionalKey(EnvironmentAccessTypeSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PermissionGroupModelHaljsonSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PermissionsPermissionGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          permissionGroupId: Schema.Union([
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
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Products: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ProductModelHaljsonSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsProductId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ productId: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(ProductModelHaljsonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProductsProductId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          productId: Schema.String.check(Schema.isUUID()),
          description: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ),
            ),
          ),
          name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProductModelHaljsonSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsProductId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ productId: Schema.String.check(Schema.isUUID()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsProductIdAuditlogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          productId: Schema.String.check(Schema.isUUID()),
          configId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          environmentId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          auditLogType: Schema.optionalKey(Schema.NullOr(AuditLogTypeSchema)),
          fromUtcDateTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          toUtcDateTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AuditLogItemModelSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsProductIdConfigs: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ productId: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ConfigModelHaljsonSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsProductIdConfigs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          productId: Schema.String.check(Schema.isUUID()),
          description: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ),
            ),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConfigModelHaljsonSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsProductIdEnvironments: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ productId: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(EnvironmentModelHaljsonSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsProductIdEnvironments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          productId: Schema.String.check(Schema.isUUID()),
          color: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ),
            ),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnvironmentModelHaljsonSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsProductIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ productId: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MemberModelSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsProductIdMembersInvite: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          productId: Schema.String.check(Schema.isUUID()),
          emails: Schema.Array(Schema.String),
          permissionGroupId: Schema.Union([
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
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsProductIdMembersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ productId: Schema.String.check(Schema.isUUID()), userId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsProductIdPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ productId: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PermissionGroupModelHaljsonSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsProductIdPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          productId: Schema.String.check(Schema.isUUID()),
          accessType: Schema.optionalKey(AccessTypeSchema),
          canCreateOrUpdateConfig: Schema.optionalKey(Schema.Boolean),
          canCreateOrUpdateEnvironment: Schema.optionalKey(Schema.Boolean),
          canCreateOrUpdateSegments: Schema.optionalKey(Schema.Boolean),
          canCreateOrUpdateSetting: Schema.optionalKey(Schema.Boolean),
          canCreateOrUpdateTag: Schema.optionalKey(Schema.Boolean),
          canDeleteConfig: Schema.optionalKey(Schema.Boolean),
          canDeleteEnvironment: Schema.optionalKey(Schema.Boolean),
          canDeleteSegments: Schema.optionalKey(Schema.Boolean),
          canDeleteSetting: Schema.optionalKey(Schema.Boolean),
          canDeleteTag: Schema.optionalKey(Schema.Boolean),
          canManageIntegrations: Schema.optionalKey(Schema.Boolean),
          canManageMembers: Schema.optionalKey(Schema.Boolean),
          canManageProductPreferences: Schema.optionalKey(Schema.Boolean),
          canManageWebhook: Schema.optionalKey(Schema.Boolean),
          canRotateSdkKey: Schema.optionalKey(Schema.Boolean),
          canTagSetting: Schema.optionalKey(Schema.Boolean),
          canUseExportImport: Schema.optionalKey(Schema.Boolean),
          canViewProductAuditLog: Schema.optionalKey(Schema.Boolean),
          canViewProductStatistics: Schema.optionalKey(Schema.Boolean),
          canViewSdkKey: Schema.optionalKey(Schema.Boolean),
          environmentAccesses: Schema.optionalKey(
            Schema.NullOr(Schema.Array(CreateOrUpdateEnvironmentAccessModelSchema)),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          newEnvironmentAccessType: Schema.optionalKey(EnvironmentAccessTypeSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PermissionGroupModelHaljsonSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsProductIdSegments: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ productId: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SegmentListModelHaljsonSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsProductIdSegments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          productId: Schema.String.check(Schema.isUUID()),
          comparator: RolloutRuleComparatorSchema,
          comparisonAttribute: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 1000, {
              expected: 'a string of at most 1000 characters',
            }),
          ),
          comparisonValue: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 65535, {
              expected: 'a string of at most 65535 characters',
            }),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ),
            ),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SegmentModelHaljsonSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsProductIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ productId: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TagModelHaljsonSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsProductIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          productId: Schema.String.check(Schema.isUUID()),
          color: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagModelHaljsonSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SegmentsSegmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ segmentId: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(SegmentModelHaljsonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SegmentsSegmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          segmentId: Schema.String.check(Schema.isUUID()),
          comparator: Schema.optionalKey(RolloutRuleComparatorSchema),
          comparisonAttribute: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ),
            ),
          ),
          comparisonValue: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 65535, {
                  expected: 'a string of at most 65535 characters',
                }),
              ),
            ),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ),
            ),
          ),
          name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SegmentModelHaljsonSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SegmentsSegmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ segmentId: Schema.String.check(Schema.isUUID()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SettingsSettingId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ settingId: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SettingModelHaljsonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SettingsSettingId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ settingId: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1SettingsSettingId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          settingId: Schema.Number.check(Schema.isInt32()),
          operations: Schema.optionalKey(Schema.NullOr(Schema.Array(PatchOperationSchema))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SettingModelHaljsonSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SettingsSettingKeyOrIdValue: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ settingKeyOrId: Schema.String })))
    .output(Schema.toStandardSchemaV1(SettingValueModelHaljsonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SettingsSettingKeyOrIdValue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          settingKeyOrId: Schema.String,
          reason: Schema.optionalKey(Schema.String),
          rolloutPercentageItems: Schema.optionalKey(
            Schema.NullOr(Schema.Array(RolloutPercentageItemModelSchema)).annotate({
              description: 'The percentage rule collection.',
            }),
          ),
          rolloutRules: Schema.optionalKey(
            Schema.NullOr(Schema.Array(RolloutRuleModelSchema)).annotate({
              description: 'The targeting rule collection.',
            }),
          ),
          value: Schema.optionalKey(
            Schema.NullOr(Schema.Unknown).annotate({
              description: 'The value to serve. It must respect the setting type.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SettingValueModelHaljsonSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1SettingsSettingKeyOrIdValue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          settingKeyOrId: Schema.String,
          reason: Schema.optionalKey(Schema.String),
          operations: Schema.optionalKey(Schema.NullOr(Schema.Array(PatchOperationSchema))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SettingValueModelHaljsonSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TagsTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tagId: Schema.Union([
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
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagModelHaljsonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1TagsTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tagId: Schema.Union([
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
          color: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ),
          ),
          name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagModelHaljsonSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TagsTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tagId: Schema.Union([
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
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TagsTagIdSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tagId: Schema.Union([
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
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SettingModelHaljsonSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
