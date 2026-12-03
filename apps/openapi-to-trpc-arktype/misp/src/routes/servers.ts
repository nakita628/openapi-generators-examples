import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AuthKeyRawSchema,
  MispSettingSchema,
  OrganisationNameSchema,
  PhpServerSettingSchema,
  ServerIdSchema,
  ServerListSchema,
  ServerNameSchema,
  ServerNoIdSchema,
  ServerPackageVersionSchema,
  ServerSchema,
  UUIDSchema,
  UpdateServerResultItemSchema,
  WorkersStatusSchema,
} from '../components'

const t = initTRPC.create()

export const serversRouter = t.router({
  postServersAdd: t.procedure
    .input(ServerNoIdSchema)
    .output(type({ 'Server?': ServerSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServersEditServerId: t.procedure
    .input(type({ serverId: type(ServerIdSchema).or(UUIDSchema), body: ServerSchema }))
    .output(type({ 'Server?': ServerSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServersDeleteServerId: t.procedure
    .input(type({ serverId: type(ServerIdSchema).or(UUIDSchema) }))
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServers: t.procedure.output(ServerListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServersPullServerIdPullTechnique: t.procedure
    .input(
      type({
        serverId: type(ServerIdSchema).or(UUIDSchema),
        pullTechnique: "'full' | 'incremental' | 'pull_relevant_clusters'",
      }),
    )
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServersPushServerIdPushTechnique: t.procedure
    .input(
      type({
        serverId: type(ServerIdSchema).or(UUIDSchema),
        pushTechnique: "'full' | 'incremental'",
      }),
    )
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServersGetVersion: t.procedure
    .output(
      type({
        'version?': 'string',
        'perm_sync?': 'boolean | null',
        'perm_sighting?': 'boolean | null',
        'perm_galaxy_editor?': 'boolean | null',
        'request_encoding?': type("'gzip' | 'br'").array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServersGetPyMISPVersion: t.procedure.output(type({ 'version?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServersServerSettings: t.procedure
    .output(
      type({
        'version?': type({ 'current?': 'string', 'newest?': 'string', 'upToDate?': 'string' }),
        'phpSettings?': type({
          'max_execution_time?': PhpServerSettingSchema,
          'memory_limit?': PhpServerSettingSchema,
          'upload_max_filesize?': PhpServerSettingSchema,
          'post_max_size?': PhpServerSettingSchema,
        }),
        'gpgStatus?': 'string',
        'proxyStatus?': 'string',
        'zmqStatus?': 'number.integer',
        'stix?': type({
          'operational?': 'number.integer',
          'stix?': ServerPackageVersionSchema,
          'cybox?': ServerPackageVersionSchema,
          'mixbox?': ServerPackageVersionSchema,
          'maec?': ServerPackageVersionSchema,
          'stix2?': ServerPackageVersionSchema,
          'pymisp?': ServerPackageVersionSchema,
        }),
        'moduleStatus?': type({
          'Enrichment?': 'number.integer',
          'Import?': 'number.integer',
          'Export?': 'number.integer',
          'Cortex?': 'number.integer',
        }),
        'writeableDirs?': type({}),
        'writeableFiles?': type({}),
        'readableFiles?': type({}),
        'dbDiagnostics?': type({}),
        'dbSchemaDiagnostics?': type({
          'dataSource?': 'string',
          'actual_db_version?': type('string').and(/^\d+$/),
          'checked_table_column?': 'string[]',
          'diagnostic?': type({}),
          'diagnostic_index?': type(type({})).or(type(type({})).array()),
          'expected_db_version?': type('string').and(/^\d+$/),
          'error?': 'string',
          'update_locked?': 'boolean',
          'remaining_lock_time?': 'number',
          'update_fail_number_reached?': 'boolean',
          'indexes?': type({}),
          'columnPerTable?': type({}),
        }),
        'redisInfo?': type({}),
        'finalSettings?': type(MispSettingSchema).array(),
        'extensions?': type({ 'cli?': type({ 'phpversion?': 'string' }), 'extensions?': type({}) }),
        'workers?': type({
          'cache?': WorkersStatusSchema,
          'default?': WorkersStatusSchema,
          'email?': WorkersStatusSchema,
          'prio?': WorkersStatusSchema,
          'update?': WorkersStatusSchema,
          'scheduler?': WorkersStatusSchema,
          'proc_accessible?': 'boolean',
          'controls?': 'boolean',
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServersGetWorkers: t.procedure
    .output(
      type({
        'cache?': WorkersStatusSchema,
        'default?': WorkersStatusSchema,
        'email?': WorkersStatusSchema,
        'prio?': WorkersStatusSchema,
        'update?': WorkersStatusSchema,
        'scheduler?': WorkersStatusSchema,
        'proc_accessible?': 'boolean',
        'controls?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServersStartWorkerWorkerType: t.procedure
    .input(type({ workerType: "'default' | 'email' | 'scheduler' | 'cache' | 'prio' | 'update'" }))
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServersStopWorkerWorkerPid: t.procedure
    .input(type({ workerPid: type('string').and(/^\d+$/) }))
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServersKillAllWorkers: t.procedure
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServersRestartWorkers: t.procedure
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServersRestartDeadWorkers: t.procedure
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServersUpdate: t.procedure
    .output(type({ 'results?': type(type(UpdateServerResultItemSchema).or('string')).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServersUpdateJSON: t.procedure
    .output(
      type(
        type({
          'Galaxy?': type(type({})).or('null'),
          'Noticelist?': type(type({})).or('null'),
          'Warninglist?': type(type({})).or('null'),
          'Taxonomy?': type(type({})).or('null'),
          'ObjectTemplate?': type(type({})).or('null'),
          'ObjectRelationship?': type(type({})).or('null'),
        }),
      ).or(type({ 'message?': 'string' })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServersCache: t.procedure
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServersCreateSync: t.procedure
    .output(
      type({
        'Server?': type({
          'url?': 'string',
          'uuid?': UUIDSchema,
          'authkey?': AuthKeyRawSchema,
          'Organisation?': type({ 'name?': OrganisationNameSchema, 'uuid?': UUIDSchema }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServersGetInstanceUUID: t.procedure.output(type({ 'uuid?': UUIDSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServersGetSettingSettingName: t.procedure
    .input(type({ settingName: 'string' }))
    .output(MispSettingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServersServerSettingsEditSettingName: t.procedure
    .input(
      type({
        settingName: 'string',
        'value?': type(type(type('string').or('boolean')).or('number')).or(type({})),
      }),
    )
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServersImport: t.procedure
    .input(
      type({
        'name?': ServerNameSchema,
        'url?': 'string',
        'uuid?': UUIDSchema,
        'authkey?': AuthKeyRawSchema,
        'Organisation?': type({ 'name?': OrganisationNameSchema }),
      }),
    )
    .output(type({ 'Server?': ServerSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
