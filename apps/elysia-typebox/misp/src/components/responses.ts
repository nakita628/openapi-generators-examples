import { t } from 'elysia'
import {
  AnalystNoteSchema,
  AnalystOpinionSchema,
  AnalystRelationshipSchema,
  ApiErrorSchema,
  AttributeListSchema,
  AttributeRestSearchListSchema,
  AttributeSchema,
  AttributeStatisticsResponseSchema,
  AuthKeyRawSchema,
  AuthKeySchema,
  CollectionAddEditSchema,
  CollectionFullNoElementsSchema,
  CollectionFullSchema,
  DescribeAttributeTypesResponseSchema,
  EditedEventSchema,
  EventReportSchema,
  EventRestSearchListSchema,
  ExtendedEventListSchema,
  ExtendedEventSchema,
  ExtendedGalaxyClusterSchema,
  ExtendedGalaxySchema,
  ExtendedObjectSchema,
  ExtendedTagSchema,
  ExtendedTaxonomyEntrySchema,
  ExtendedUserSchema,
  FeedSchema,
  FullSharingGroupBlueprintSchema,
  GalaxyClusterSchema,
  GalaxyMispFormatSchema,
  GalaxySchema,
  LogSchema,
  MinimalAnalystDataEmptySchema,
  MinimalAnalystDataSchema,
  MispSettingSchema,
  ModelIdSchema,
  NotFoundApiErrorSchema,
  NotFoundUserTotpDeleteErrorSchema,
  NoticelistSchema,
  ObjectRestSearchListSchema,
  ObjectSchema,
  OrganisationIdSchema,
  OrganisationListSchema,
  OrganisationNameSchema,
  OrganisationSchema,
  PhpServerSettingSchema,
  ServerListSchema,
  ServerPackageVersionSchema,
  ServerSchema,
  SharingGroupListItemSchema,
  SharingGroupOrganisationSchema,
  SharingGroupSchema,
  SharingGroupServerSchema,
  SightingSchema,
  TagListSchema,
  TagSchema,
  TaxonomyDescriptionSchema,
  TaxonomyEntrySchema,
  TaxonomyNamespaceSchema,
  TaxonomyPredicateExportSchema,
  TaxonomySchema,
  TaxonomyValueExportSchema,
  UUIDSchema,
  UnauthorizedApiErrorSchema,
  UpdateServerResultItemSchema,
  UserIdSchema,
  UserListSchema,
  UserSchema,
  UserSettingSchema,
  WarninglistSchema,
  WorkersStatusSchema,
} from './schemas'

export const AnalystDataResponseResponseSchema = t.Union([
  AnalystNoteSchema,
  AnalystOpinionSchema,
  AnalystRelationshipSchema,
])

export const DeleteAnalystDataResponseResponseSchema = t.Object({
  message: t.Optional(t.String({ example: 'Analyst Note deleted.' })),
})

export const AnalystDataListResponseResponseSchema = t.Array(
  t.Union([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema]),
)

export const MinimalAnalystDataResponseResponseSchema = t.Union([
  MinimalAnalystDataSchema,
  MinimalAnalystDataEmptySchema,
])

export const AttributeResponseResponseSchema = t.Object({ Attribute: t.Optional(AttributeSchema) })

export const AttributeListResponseResponseSchema = AttributeListSchema

export const DeleteAttributeResponseResponseSchema = t.Object({
  message: t.Optional(t.String({ example: 'Attribute deleted.' })),
})

export const AddAttributeTagResponseResponseSchema = t.Object({
  saved: t.Optional(
    t.Boolean({ description: '`true` if the tag was successfully added, `false` if it failed' }),
  ),
  success: t.Optional(
    t.Union([
      t.String({ example: 'Tag added.', description: 'Present if the tag was successfully added' }),
      t.Null(),
    ]),
  ),
  check_publish: t.Optional(t.Union([t.Boolean(), t.Null()])),
  errors: t.Optional(t.Union([t.String({ example: 'Tag could not be added.' }), t.Null()])),
})

export const RemoveAttributeTagResponseResponseSchema = t.Object({
  saved: t.Optional(
    t.Boolean({ description: '`true` if the tag was successfully removed, `false` if it failed' }),
  ),
  success: t.Optional(
    t.Union([
      t.String({
        example: 'Tag removed.',
        description: 'Present if the tag was successfully added',
      }),
      t.Null(),
    ]),
  ),
  check_publish: t.Optional(t.Union([t.Boolean(), t.Null()])),
  errors: t.Optional(t.Union([t.String({ example: 'Tag could not be added.' }), t.Null()])),
})

export const AttributesRestSearchResponseResponseSchema = t.Object({
  response: t.Optional(t.Object({ Attribute: t.Optional(AttributeRestSearchListSchema) })),
})

export const AttributeStatisticsResponseResponseSchema = AttributeStatisticsResponseSchema

export const DescribeAttributeTypesResponseResponseSchema = DescribeAttributeTypesResponseSchema

export const EnrichAttributeResponseResponseSchema = t.Object({
  saved: t.Optional(
    t.Boolean({ description: 'Present and `true` if the attribute was successfully enriched.' }),
  ),
  success: t.Optional(t.Boolean({ description: 'Status message of the operation.' })),
  name: t.Optional(t.String({ example: 'Job queued (job ID: 1).' })),
  message: t.Optional(t.String({ example: 'Job queued (job ID: 1).' })),
  url: t.Optional(t.String({ example: '/attributes/enrich/1' })),
})

export const AddEventResponseResponseSchema = EditedEventSchema

export const EditEventResponseResponseSchema = EditedEventSchema

export const DeleteEventResponseResponseSchema = t.Object({
  saved: t.Optional(
    t.Boolean({
      description: '`true` if the event was successfully deleted, `false` if it failed',
    }),
  ),
  success: t.Optional(
    t.Union([
      t.Boolean({
        description: '`true` if the event was successfully deleted, `false` if it failed',
      }),
      t.Null(),
    ]),
  ),
  name: t.Optional(t.String({ example: 'Event deleted.' })),
  message: t.Optional(t.String({ example: 'Could not delete Event' })),
  url: t.Optional(t.String({ example: '/events/delete/1' })),
  errors: t.Optional(
    t.Union([
      t.String({
        example: 'Event was not deleted.',
        description: 'Only present if an error occurred when deleting the event',
      }),
      t.Null(),
    ]),
  ),
})

export const DeleteEventReportResponseResponseSchema = t.Object({
  saved: t.Optional(
    t.Boolean({
      description: '`true` if the event was successfully deleted, `false` if it failed',
    }),
  ),
  success: t.Optional(
    t.Union([
      t.Boolean({
        description: '`true` if the event was successfully deleted, `false` if it failed',
      }),
      t.Null(),
    ]),
  ),
  name: t.Optional(t.String({ example: 'Event report 1 soft deleted.' })),
  message: t.Optional(
    t.String({ example: 'Event Report 1 could not be soft deleted. Reasons: Errors' }),
  ),
  url: t.Optional(t.String({ example: '/eventReport/delete/1' })),
  errors: t.Optional(
    t.Union([
      t.String({
        example: 'Event Report was not deleted.',
        description: 'Only present if an error occurred when deleting the event',
      }),
      t.Null(),
    ]),
  ),
})

export const RestoreEventReportResponseResponseSchema = t.Object({
  saved: t.Optional(
    t.Boolean({
      description: '`true` if the event was successfully deleted, `false` if it failed',
    }),
  ),
  success: t.Optional(
    t.Union([
      t.Boolean({
        description: '`true` if the event was successfully deleted, `false` if it failed',
      }),
      t.Null(),
    ]),
  ),
  name: t.Optional(t.String({ example: 'Event report 1 restored.' })),
  message: t.Optional(
    t.String({ example: 'Event Report 1 could not be restored. Reasons: Errors' }),
  ),
  url: t.Optional(t.String({ example: '/eventReport/restore/1' })),
  errors: t.Optional(
    t.Union([
      t.String({
        example: 'Event Report was not restored.',
        description: 'Only present if an error occurred when deleting the event',
      }),
      t.Null(),
    ]),
  ),
})

export const EventReportImportFromUrlResponseResponseSchema = t.Object({
  saved: t.Optional(
    t.Boolean({
      description: '`true` if the event report was successfully created, `false` if it failed',
    }),
  ),
  success: t.Optional(
    t.Union([
      t.Boolean({
        description: '`true` if the event report was successfully created, `false` if it failed',
      }),
      t.Null(),
    ]),
  ),
  name: t.Optional(t.String({ example: 'Event report imported' })),
  message: t.Optional(t.String({ example: 'Report downloaded and created' })),
  url: t.Optional(t.String({ example: '/eventReport/importReportFromUrl/1' })),
  errors: t.Optional(
    t.Union([
      t.String({
        example:
          'Could not fetch report from URL. Fetcher module not enabled or could not download the page',
        description: 'Only present if an error occurred when deleting the event',
      }),
      t.Null(),
    ]),
  ),
})

export const AddEventTagResponseResponseSchema = t.Object({
  saved: t.Optional(
    t.Boolean({ description: '`true` if the tag was successfully added, `false` if it failed' }),
  ),
  success: t.Optional(
    t.Union([
      t.String({ example: 'Tag added.', description: 'Present if the tag was successfully added' }),
      t.Null(),
    ]),
  ),
  check_publish: t.Optional(t.Union([t.Boolean(), t.Null()])),
  errors: t.Optional(t.Union([t.String({ example: 'Tag could not be added.' }), t.Null()])),
})

export const RemoveEventTagResponseResponseSchema = t.Object({
  saved: t.Optional(
    t.Boolean({ description: '`true` if the tag was successfully removed, `false` if it failed' }),
  ),
  success: t.Optional(
    t.Union([
      t.String({
        example: 'Tag removed.',
        description: 'Present if the tag was successfully added',
      }),
      t.Null(),
    ]),
  ),
  check_publish: t.Optional(t.Union([t.Boolean(), t.Null()])),
  errors: t.Optional(t.Union([t.String({ example: 'Tag could not be added.' }), t.Null()])),
})

export const ExtendedEventListResponseResponseSchema = ExtendedEventListSchema

export const ExtendedEventResponseResponseSchema = t.Object({
  Event: t.Optional(ExtendedEventSchema),
})

export const EventsRestSearchResponseResponseSchema = t.Object({
  response: t.Optional(EventRestSearchListSchema),
})

export const PublishEventResponseResponseSchema = t.Object({
  name: t.Optional(t.String({ example: 'Publish' })),
  message: t.Optional(t.String({ example: 'Job queued' })),
  url: t.Optional(t.String({ example: 'https://misp.local/events/alert/1' })),
  id: t.Optional(t.String({ pattern: '^\\d+$' })),
})

export const UnpublishEventResponseResponseSchema = t.Object({
  saved: t.Optional(t.Boolean()),
  success: t.Optional(t.Boolean()),
  name: t.Optional(t.String({ example: 'Event unpublished.' })),
  message: t.Optional(t.String({ example: 'Event unpublished.' })),
  url: t.Optional(t.String({ example: '/events/unpublish/1' })),
})

export const EventReportResponseResponseSchema = t.Object({
  EventReport: t.Optional(EventReportSchema),
})

export const EventReportListResponseResponseSchema = t.Array(
  t.Object({ EventReport: t.Optional(EventReportSchema) }),
)

export const EnrichEventResponseResponseSchema = t.Object({
  saved: t.Optional(
    t.Boolean({ description: 'Present and `true` if the event was successfully enriched.' }),
  ),
  success: t.Optional(t.Boolean({ description: 'Status message of the operation.' })),
  name: t.Optional(t.String({ example: 'enrichEvent' })),
  message: t.Optional(t.String({ example: 'enrichEvent' })),
  url: t.Optional(t.String({ example: '/events/enrichEvent/1' })),
  data: t.Optional(
    t.String({ example: '#1 attributes have been created during the enrichment process.' }),
  ),
  id: t.Optional(t.String({ example: '1' })),
})

export const GalaxyListResponseResponseSchema = t.Array(
  t.Object({ Galaxy: t.Optional(GalaxySchema) }),
)

export const ExtendedGalaxyResponseResponseSchema = ExtendedGalaxySchema

export const UpdateGalaxiesResponseResponseSchema = t.Object({
  saved: t.Optional(
    t.Union([
      t.Boolean({ description: 'Present and `true` if the galaxies were successfully updated.' }),
      t.Null(),
    ]),
  ),
  success: t.Optional(
    t.Union([
      t.Boolean({ description: 'Present and `true` if the galaxies were successfully updated.' }),
      t.Null(),
    ]),
  ),
  name: t.Optional(t.String({ example: 'Galaxies updated.' })),
  message: t.Optional(t.String({ example: 'Galaxies updated.' })),
  url: t.Optional(t.String({ example: '/galaxies/update' })),
})

export const DeleteGalaxyResponseResponseSchema = t.Object({
  saved: t.Optional(
    t.Union([
      t.Boolean({ description: 'Present and `true` if the galaxy was successfully removed.' }),
      t.Null(),
    ]),
  ),
  success: t.Optional(
    t.Union([
      t.Boolean({ description: 'Present and `true` if the galaxy was successfully removed.' }),
      t.Null(),
    ]),
  ),
  name: t.Optional(t.String({ example: 'Galaxy deleted' })),
  message: t.Optional(t.String({ example: 'Galaxy deleted' })),
  url: t.Optional(t.String({ example: '/galaxies/delete' })),
})

export const ImportGalaxyClusterResponseResponseSchema = t.Object({
  saved: t.Optional(
    t.Union([
      t.Boolean({ description: 'Present and `true` if the galaxy was successfully imported.' }),
      t.Null(),
    ]),
  ),
  success: t.Optional(
    t.Union([
      t.Boolean({ description: 'Present and `true` if the galaxy was successfully imported.' }),
      t.Null(),
    ]),
  ),
  name: t.Optional(
    t.String({ example: "'Galaxy clusters imported. 1 imported, 0 ignored, 0 failed." }),
  ),
  message: t.Optional(
    t.String({ example: "'Galaxy clusters imported. 1 imported, 0 ignored, 0 failed." }),
  ),
  url: t.Optional(t.String({ example: '/galaxies/import' })),
})

export const ExportGalaxyClustersResponseResponseSchema = t.Union([
  t.Array(GalaxyClusterSchema),
  GalaxyMispFormatSchema,
])

export const AttachGalaxyClusterResponseResponseSchema = t.Object({
  saved: t.Optional(
    t.Boolean({
      description: 'Present and `true` if the galaxy cluster was successfully attached.',
    }),
  ),
  success: t.Optional(
    t.String({ example: 'Cluster attached.', description: 'Status message of the operation.' }),
  ),
  check_publish: t.Optional(t.Boolean()),
})

export const GalaxyClusterResponseResponseSchema = t.Object({
  GalaxyCluster: t.Optional(GalaxyClusterSchema),
})

export const ExtendedGalaxyClusterResponseResponseSchema = t.Object({
  GalaxyCluster: t.Optional(ExtendedGalaxyClusterSchema),
})

export const GalaxyClusterListResponseResponseSchema = t.Array(
  t.Object({ GalaxyCluster: t.Optional(GalaxyClusterSchema) }),
)

export const PublishGalaxyClusterResponseResponseSchema = t.Object({
  message: t.Optional(
    t.String({ example: 'Publish job queued. Job ID: 4e9d26c275a7b190fcab10029df8c6b6' }),
  ),
})

export const UnpublishGalaxyClusterResponseResponseSchema = t.Object({
  saved: t.Optional(t.Boolean()),
  success: t.Optional(t.Boolean()),
  name: t.Optional(t.String({ example: 'GalaxyCluster unpublished' })),
  message: t.Optional(t.String({ example: 'GalaxyCluster unpublished' })),
  url: t.Optional(t.String({ example: '/galaxy_clusters/publish/1' })),
})

export const DeleteGalaxyClusterResponseResponseSchema = t.Object({
  saved: t.Optional(t.Boolean()),
  success: t.Optional(t.Boolean()),
  name: t.Optional(t.String({ example: 'Galaxy cluster successfully soft deleted.' })),
  message: t.Optional(t.String({ example: 'Galaxy cluster successfully soft deleted.' })),
  url: t.Optional(t.String({ example: '/galaxy_clusters/delete/1' })),
})

export const RestoreGalaxyClusterResponseResponseSchema = t.Object({
  saved: t.Optional(t.Boolean()),
  success: t.Optional(t.Boolean()),
  name: t.Optional(t.String({ example: 'GalaxyCluster restored' })),
  message: t.Optional(t.String({ example: 'GalaxyCluster restored' })),
  url: t.Optional(t.String({ example: '/galaxy_clusters/restore/1' })),
})

export const ResetUserPasswordResponseResponseSchema = t.Object({
  saved: t.Optional(t.Boolean()),
  success: t.Optional(t.String({ example: 'New credentials sent.' })),
})

export const UserResponseResponseSchema = UserSchema

export const UserListResponseResponseSchema = UserListSchema

export const ExtendedUserResponseResponseSchema = ExtendedUserSchema

export const DeleteUserResponseResponseSchema = t.Object({
  saved: t.Optional(t.Boolean()),
  success: t.Optional(t.Boolean()),
  name: t.Optional(t.String({ example: 'User deleted.' })),
  message: t.Optional(t.String({ example: 'User deleted.' })),
  url: t.Optional(t.String({ example: '/admin/users/delete/1' })),
})

export const DeleteUserTotpResponseResponseSchema = t.Object({
  saved: t.Optional(t.Boolean()),
  success: t.Optional(t.Boolean()),
  name: t.Optional(t.String({ example: 'User TOTP deleted.' })),
  message: t.Optional(t.String({ example: 'User TOTP deleted.' })),
  url: t.Optional(t.String({ example: '/users/totp_delete/1' })),
  id: t.Optional(t.String({ example: '1' })),
})

export const OrganisationResponseResponseSchema = OrganisationSchema

export const OrganisationListResponseResponseSchema = OrganisationListSchema

export const DeleteOrganisationResponseResponseSchema = t.Object({
  saved: t.Optional(t.Boolean()),
  success: t.Optional(t.Boolean()),
  name: t.Optional(t.String({ example: 'Organisation deleted' })),
  message: t.Optional(t.String({ example: 'Organisation deleted' })),
  url: t.Optional(t.String({ example: '/admin/organisations/delete/1' })),
})

export const ServerResponseResponseSchema = t.Object({ Server: t.Optional(ServerSchema) })

export const ServerListResponseResponseSchema = ServerListSchema

export const DeleteServerResponseResponseSchema = t.Object({
  saved: t.Optional(t.Boolean()),
  success: t.Optional(t.Boolean()),
  name: t.Optional(t.String({ example: 'Server deleted' })),
  message: t.Optional(t.String({ example: 'Server deleted' })),
  url: t.Optional(t.String({ example: '/servers/delete/1' })),
})

export const PullServerResponseResponseSchema = t.Object({
  saved: t.Optional(t.Boolean()),
  success: t.Optional(t.Boolean()),
  name: t.Optional(t.String({ example: 'Pull queued for background execution. Job ID: 1' })),
  message: t.Optional(t.String({ example: 'Pull queued for background execution. Job ID: 1' })),
  url: t.Optional(t.String({ example: '/servers/pull/1' })),
})

export const PushServerResponseResponseSchema = t.Object({
  saved: t.Optional(t.Boolean()),
  success: t.Optional(t.Boolean()),
  name: t.Optional(t.String({ example: 'Push queued for background execution. Job ID: 1' })),
  message: t.Optional(t.String({ example: 'Push queued for background execution. Job ID: 1' })),
  url: t.Optional(t.String({ example: '/servers/push/1' })),
})

export const ServerVersionResponseResponseSchema = t.Object({
  version: t.Optional(t.String({ example: '2.4.142' })),
  perm_sync: t.Optional(t.Union([t.Boolean(), t.Null()])),
  perm_sighting: t.Optional(t.Union([t.Boolean(), t.Null()])),
  perm_galaxy_editor: t.Optional(t.Union([t.Boolean(), t.Null()])),
  request_encoding: t.Optional(t.Array(t.UnionEnum(['gzip', 'br'], { default: undefined }))),
})

export const ServerPyMISPVersionResponseResponseSchema = t.Object({
  version: t.Optional(t.String({ example: '2.4.142' })),
})

export const ServerSettingsResponseResponseSchema = t.Object({
  version: t.Optional(
    t.Object({
      current: t.Optional(t.String({ example: 'v2.4.142' })),
      newest: t.Optional(t.String({ example: 'v2.4.142' })),
      upToDate: t.Optional(t.String({ example: 'same' })),
    }),
  ),
  phpSettings: t.Optional(
    t.Object({
      max_execution_time: t.Optional(PhpServerSettingSchema),
      memory_limit: t.Optional(PhpServerSettingSchema),
      upload_max_filesize: t.Optional(PhpServerSettingSchema),
      post_max_size: t.Optional(PhpServerSettingSchema),
    }),
  ),
  gpgStatus: t.Optional(t.String({ example: 'FAIL: Failed to load GnuPG' })),
  proxyStatus: t.Optional(t.String({ example: 'not configured (so not tested)' })),
  zmqStatus: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  stix: t.Optional(
    t.Object({
      operational: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
      stix: t.Optional(ServerPackageVersionSchema),
      cybox: t.Optional(ServerPackageVersionSchema),
      mixbox: t.Optional(ServerPackageVersionSchema),
      maec: t.Optional(ServerPackageVersionSchema),
      stix2: t.Optional(ServerPackageVersionSchema),
      pymisp: t.Optional(ServerPackageVersionSchema),
    }),
  ),
  moduleStatus: t.Optional(
    t.Object({
      Enrichment: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
      Import: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
      Export: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
      Cortex: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    }),
  ),
  writeableDirs: t.Optional(
    t.Object(
      {},
      {
        example: {
          '/tmp': 0,
          '/var/www/MISP/app/tmp': 0,
          '/var/www/MISP/app/files': 0,
          '/var/www/MISP/app/files/scripts/tmp': 0,
        },
      },
    ),
  ),
  writeableFiles: t.Optional(
    t.Object(
      {},
      { example: { '/var/www/MISP/app/Config/config.php': 0, '/var/www/MISP/.git/ORIG_HEAD': 2 } },
    ),
  ),
  readableFiles: t.Optional(
    t.Object({}, { example: { '/var/www/MISP/app/files/scripts/stixtest.py': 0 } }),
  ),
  dbDiagnostics: t.Optional(
    t.Object(
      {},
      {
        example: {
          admin_settings: {
            table: 'admin_settings',
            used: '0.03 MB',
            reclaimable: '0 MB',
            data_in_bytes: 16384,
            index_in_bytes: 16384,
            reclaimable_in_bytes: 0,
          },
        },
      },
    ),
  ),
  dbSchemaDiagnostics: t.Optional(
    t.Object({
      dataSource: t.Optional(t.String({ example: 'Database/Mysql' })),
      actual_db_version: t.Optional(t.String({ pattern: '^\\d+$', example: '68' })),
      checked_table_column: t.Optional(t.Array(t.String({ example: 'column_name' }))),
      diagnostic: t.Optional(t.Object({})),
      diagnostic_index: t.Optional(
        t.Union([
          t.Object(
            {},
            {
              example: {
                event_reports: {
                  event_id: {
                    message: 'Column `event_id` is indexed but should not',
                    sql: 'DROP INDEX `event_id` ON event_reports;',
                  },
                },
              },
            },
          ),
          t.Array(t.Object({}), { example: [] }),
        ]),
      ),
      expected_db_version: t.Optional(t.String({ pattern: '^\\d+$', example: '70' })),
      error: t.Optional(t.String()),
      update_locked: t.Optional(t.Boolean()),
      remaining_lock_time: t.Optional(t.Number({ example: 0 })),
      update_fail_number_reached: t.Optional(t.Boolean()),
      indexes: t.Optional(
        t.Object({}, { example: { admin_settings: { id: true, setting: false } } }),
      ),
      columnPerTable: t.Optional(
        t.Object({}, { example: { admin_settings: ['id', 'setting', 'value'] } }),
      ),
    }),
  ),
  redisInfo: t.Optional(
    t.Object(
      {},
      {
        example: {
          extensionVersion: '5.1.1',
          connection: true,
          redis_version: '5.0.7',
          redis_git_sha1: 0,
          redis_git_dirty: 0,
          redis_build_id: '636cde3b5c7a3923',
          redis_mode: 'standalone',
          os: 'Linux 5.8.0-50-generic x86_64',
          arch_bits: 64,
          multiplexing_api: 'epoll',
          atomicvar_api: 'atomic-builtin',
          gcc_version: '9.2.1',
          process_id: 1051,
          run_id: 'f894944d92c978df93a18821fb5ebe30dfd0b257',
          tcp_port: 6379,
          uptime_in_seconds: 327116,
          uptime_in_days: 3,
          hz: 10,
          configured_hz: 10,
          lru_clock: 10365184,
          executable: '/usr/bin/redis-server',
          config_file: '/etc/redis/redis.conf',
          connected_clients: 18,
          client_recent_max_input_buffer: 2,
          client_recent_max_output_buffer: 0,
          blocked_clients: 0,
          used_memory: 1309488,
          used_memory_human: '1.25M',
          used_memory_rss: 5541888,
          used_memory_rss_human: '5.29M',
          used_memory_peak: 1410464,
          used_memory_peak_human: '1.35M',
          used_memory_peak_perc: '92.84%',
          used_memory_overhead: 1200800,
          used_memory_startup: 796232,
          used_memory_dataset: 108688,
          used_memory_dataset_perc: '21.18%',
          allocator_allocated: 1480176,
          allocator_active: 1896448,
          allocator_resident: 5890048,
          total_system_memory: 33406590976,
          total_system_memory_human: '31.11G',
          used_memory_lua: 41984,
          used_memory_lua_human: '41.00K',
          used_memory_scripts: 0,
          used_memory_scripts_human: '0B',
          number_of_cached_scripts: 0,
          maxmemory: 0,
          maxmemory_human: '0B',
          maxmemory_policy: 'noeviction',
          allocator_frag_ratio: 1.28,
          allocator_frag_bytes: 416272,
          allocator_rss_ratio: 3.11,
          allocator_rss_bytes: 3993600,
          rss_overhead_ratio: 0.94,
          rss_overhead_bytes: -348160,
          mem_fragmentation_ratio: 4.24,
          mem_fragmentation_bytes: 4233432,
          mem_not_counted_for_evict: 0,
          mem_replication_backlog: 0,
          mem_clients_slaves: 0,
          mem_clients_normal: 402912,
          mem_aof_buffer: 0,
          mem_allocator: 'jemalloc-5.2.1',
          active_defrag_running: 0,
          lazyfree_pending_objects: 0,
          loading: 0,
          rdb_changes_since_last_save: 0,
          rdb_bgsave_in_progress: 0,
          rdb_last_save_time: 1620977919,
          rdb_last_bgsave_status: 'ok',
          rdb_last_bgsave_time_sec: 0,
          rdb_current_bgsave_time_sec: -1,
          rdb_last_cow_size: 446464,
          aof_enabled: 0,
          aof_rewrite_in_progress: 0,
          aof_rewrite_scheduled: 0,
          aof_last_rewrite_time_sec: -1,
          aof_current_rewrite_time_sec: -1,
          aof_last_bgrewrite_status: 'ok',
          aof_last_write_status: 'ok',
          aof_last_cow_size: 0,
          total_connections_received: 289,
          total_commands_processed: 252747,
          instantaneous_ops_per_sec: 7,
          total_net_input_bytes: 12111506,
          total_net_output_bytes: 1232466,
          instantaneous_input_kbps: 0.36,
          instantaneous_output_kbps: 0.03,
          rejected_connections: 0,
          sync_full: 0,
          sync_partial_ok: 0,
          sync_partial_err: 0,
          expired_keys: 17,
          expired_stale_perc: 0,
          expired_time_cap_reached_count: 0,
          evicted_keys: 0,
          keyspace_hits: 70,
          keyspace_misses: 62805,
          pubsub_channels: 0,
          pubsub_patterns: 0,
          latest_fork_usec: 168,
          migrate_cached_sockets: 0,
          slave_expires_tracked_keys: 0,
          active_defrag_hits: 0,
          active_defrag_misses: 0,
          active_defrag_key_hits: 0,
          active_defrag_key_misses: 0,
          role: 'master',
          connected_slaves: 0,
          master_replid: 'd5e7afcf4fd1a31e539a4eadd5caf2a7da6d121c',
          master_replid2: 0,
          master_repl_offset: 0,
          second_repl_offset: -1,
          repl_backlog_active: 0,
          repl_backlog_size: 1048576,
          repl_backlog_first_byte_offset: 0,
          repl_backlog_histlen: 0,
          used_cpu_sys: 195.014281,
          used_cpu_user: 217.352183,
          used_cpu_sys_children: 0.050885,
          used_cpu_user_children: 0.076436,
          cluster_enabled: 0,
          db0: 'keys=15,expires=0,avg_ttl=0',
          db13: 'keys=12,expires=4,avg_ttl=21265731140',
        },
      },
    ),
  ),
  finalSettings: t.Optional(t.Array(MispSettingSchema)),
  extensions: t.Optional(
    t.Object({
      cli: t.Optional(t.Object({ phpversion: t.Optional(t.String({ example: '7.4.3' })) })),
      extensions: t.Optional(
        t.Object(
          {},
          {
            example: {
              json: {
                web_version: '7.4.3',
                web_version_outdated: false,
                cli_version: '7.4.3',
                cli_version_outdated: false,
                required: true,
                info: null,
              },
            },
          },
        ),
      ),
    }),
  ),
  workers: t.Optional(
    t.Object({
      cache: t.Optional(WorkersStatusSchema),
      default: t.Optional(WorkersStatusSchema),
      email: t.Optional(WorkersStatusSchema),
      prio: t.Optional(WorkersStatusSchema),
      update: t.Optional(WorkersStatusSchema),
      scheduler: t.Optional(WorkersStatusSchema),
      proc_accessible: t.Optional(t.Boolean()),
      controls: t.Optional(t.Boolean()),
    }),
  ),
})

export const StartWorkerResponseResponseSchema = t.Object({
  saved: t.Optional(t.Boolean()),
  success: t.Optional(t.Boolean()),
  name: t.Optional(t.String({ example: 'Worker start signal sent' })),
  message: t.Optional(t.String({ example: 'Worker start signal sent' })),
  url: t.Optional(t.String({ example: '/servers/startWorker/email' })),
})

export const StopWorkerResponseResponseSchema = t.Object({
  saved: t.Optional(t.Boolean()),
  success: t.Optional(t.Boolean()),
  name: t.Optional(t.String({ example: 'Worker stop signal sent' })),
  message: t.Optional(t.String({ example: 'Worker stop signal sent' })),
  url: t.Optional(t.String({ example: '/servers/startWorker/1234' })),
})

export const KillAllWorkersResponseResponseSchema = t.Object({
  saved: t.Optional(t.Boolean()),
  success: t.Optional(t.Boolean()),
  name: t.Optional(t.String({ example: 'Killing workers.' })),
  message: t.Optional(t.String({ example: 'Killing workers.' })),
  url: t.Optional(t.String({ example: '/servers/killAllWorkers' })),
})

export const RestartWorkersResponseResponseSchema = t.Object({
  saved: t.Optional(t.Boolean()),
  success: t.Optional(t.Boolean()),
  name: t.Optional(t.String({ example: 'Restarting workers.' })),
  message: t.Optional(t.String({ example: 'Restarting workers.' })),
  url: t.Optional(t.String({ example: '/servers/restartWorkers' })),
})

export const RestartDeadWorkersResponseResponseSchema = t.Object({
  saved: t.Optional(t.Boolean()),
  success: t.Optional(t.Boolean()),
  name: t.Optional(t.String({ example: 'Restarting workers.' })),
  message: t.Optional(t.String({ example: 'Restarting workers.' })),
  url: t.Optional(t.String({ example: '/servers/restartDeadWorkers' })),
})

export const GetWorkersResponseResponseSchema = t.Object({
  cache: t.Optional(WorkersStatusSchema),
  default: t.Optional(WorkersStatusSchema),
  email: t.Optional(WorkersStatusSchema),
  prio: t.Optional(WorkersStatusSchema),
  update: t.Optional(WorkersStatusSchema),
  scheduler: t.Optional(WorkersStatusSchema),
  proc_accessible: t.Optional(t.Boolean()),
  controls: t.Optional(t.Boolean()),
})

export const UpdateServerResponseResponseSchema = t.Object({
  results: t.Optional(
    t.Array(
      t.Union([
        UpdateServerResultItemSchema,
        t.String({ example: 'Update failed, you are not on branch' }),
      ]),
    ),
  ),
})

export const UpdateServerJSONResponseResponseSchema = t.Union([
  t.Object({
    Galaxy: t.Optional(t.Union([t.Object({}), t.Null()])),
    Noticelist: t.Optional(t.Union([t.Object({}), t.Null()])),
    Warninglist: t.Optional(t.Union([t.Object({}), t.Null()])),
    Taxonomy: t.Optional(t.Union([t.Object({}), t.Null()])),
    ObjectTemplate: t.Optional(t.Union([t.Object({}), t.Null()])),
    ObjectRelationship: t.Optional(t.Union([t.Object({}), t.Null()])),
  }),
  t.Object({
    message: t.Optional(t.String({ example: 'Server updateJSON job queued. Job ID: 181' })),
  }),
])

export const CacheServerResponseResponseSchema = t.Object({
  saved: t.Optional(t.Boolean()),
  success: t.Optional(t.Boolean()),
  name: t.Optional(t.String({ example: 'Server caching job initiated.' })),
  message: t.Optional(t.String({ example: 'Server caching job initiated.' })),
  url: t.Optional(t.String({ example: '/servers/cache' })),
})

export const CreateSyncResponseResponseSchema = t.Object({
  Server: t.Optional(
    t.Object({
      url: t.Optional(t.String({ example: 'https://misppriv.circl.lu' })),
      uuid: t.Optional(UUIDSchema),
      authkey: t.Optional(AuthKeyRawSchema),
      Organisation: t.Optional(
        t.Object({ name: t.Optional(OrganisationNameSchema), uuid: t.Optional(UUIDSchema) }),
      ),
    }),
  ),
})

export const GetInstanceUUIDResponseResponseSchema = t.Object({ uuid: t.Optional(UUIDSchema) })

export const GetServerSettingResponseResponseSchema = MispSettingSchema

export const EditServerSettingResponseResponseSchema = t.Object({
  saved: t.Optional(t.Boolean()),
  success: t.Optional(t.Boolean()),
  name: t.Optional(t.String({ example: 'Field updated' })),
  message: t.Optional(t.String({ example: 'Field updated' })),
  url: t.Optional(t.String({ example: '/servers/serverSettingsEdit' })),
})

export const SharingGroupResponseResponseSchema = t.Object({
  SharingGroup: t.Optional(SharingGroupSchema),
  Organisation: t.Optional(OrganisationSchema),
  SharingGroupOrg: t.Optional(t.Array(SharingGroupOrganisationSchema)),
  SharingGroupServer: t.Optional(t.Array(SharingGroupServerSchema)),
  editable: t.Optional(t.Boolean()),
  deletable: t.Optional(t.Boolean()),
})

export const SharingGroupBlueprintResponseResponseSchema = t.Object({
  SharingGroupBlueprint: t.Optional(FullSharingGroupBlueprintSchema),
})

export const SharingGroupBlueprintViewOrgsResponseResponseSchema = t.Array(
  t.Object({
    Organisation: t.Optional(
      t.Object({
        id: t.Optional(OrganisationIdSchema),
        uuid: t.Optional(UUIDSchema),
        name: t.Optional(t.String({ example: 'Axiom' })),
        sector: t.Optional(t.String({ example: 'Esports' })),
        type: t.Optional(t.String({ example: 'Commercial' })),
        nationality: t.Optional(t.String({ example: 'South Korea' })),
      }),
    ),
  }),
)

export const SharingGroupBlueprintIndexResponseResponseSchema = t.Array(
  t.Object({ SharingGroupBlueprint: t.Optional(FullSharingGroupBlueprintSchema) }),
)

export const SharingGroupBlueprintNotFoundResponseResponseSchema = t.Object({
  name: t.Optional(t.String({ example: 'Invalid SharingGroupBlueprint.' })),
  message: t.Optional(t.String({ example: 'Invalid SharingGroupBlueprint.' })),
  url: t.Optional(t.String({ example: '/sharing_group_blueprints/<remaining_url_requested>' })),
})

export const SharingGroupBlueprintDeletedResponseResponseSchema = t.Object({
  saved: t.Optional(t.Boolean({ example: true })),
  success: t.Optional(t.Boolean({ example: true })),
  name: t.Optional(t.String({ example: 'SharingGroupBlueprint deleted.' })),
  message: t.Optional(t.String({ example: 'SharingGroupBlueprint deleted.' })),
  url: t.Optional(t.String({ example: '/sharing_group_blueprints/<remaining_url_requested>' })),
})

export const SharingGroupBlueprintDetachedResponseResponseSchema = t.Object({
  saved: t.Optional(t.Boolean({ example: true })),
  success: t.Optional(t.Boolean({ example: true })),
  name: t.Optional(t.String({ example: 'Sharing group detached.' })),
  message: t.Optional(t.String({ example: 'Sharing group detached.' })),
  url: t.Optional(t.String({ example: '/sharing_group_blueprints/<remaining_url_requested>' })),
})

export const SharingGroupBlueprintExecutedResponseResponseSchema = t.Object({
  saved: t.Optional(t.Boolean({ example: true })),
  success: t.Optional(t.Boolean({ example: true })),
  name: t.Optional(
    t.String({
      example:
        'Done, 1 sharing group blueprint(s) matched. Sharing group changes: Created: 0. Updated: 1. Failed to create: 0.',
    }),
  ),
  message: t.Optional(
    t.String({
      example:
        'Done, 1 sharing group blueprint(s) matched. Sharing group changes: Created: 0. Updated: 1. Failed to create: 0.',
    }),
  ),
  url: t.Optional(t.String({ example: '/sharing_group_blueprints/<remaining_url_requested>' })),
})

export const SharingGroupListResponseResponseSchema = t.Object({
  response: t.Optional(t.Array(SharingGroupListItemSchema)),
})

export const DeleteSharingGroupResponseResponseSchema = t.Object({
  saved: t.Optional(t.Boolean()),
  success: t.Optional(t.Boolean()),
  name: t.Optional(t.String({ example: 'SharingGroup deleted' })),
  message: t.Optional(t.String({ example: 'SharingGroup deleted' })),
  url: t.Optional(t.String({ example: '/sharing_groups/delete/1' })),
})

export const AddOrganisationToSharingGroupResponseResponseSchema = t.Object({
  saved: t.Optional(t.Boolean()),
  success: t.Optional(t.Boolean()),
  name: t.Optional(t.String({ example: 'Organisation added to the sharing group.' })),
  message: t.Optional(t.String({ example: 'Organisation added to the sharing group.' })),
  url: t.Optional(t.String({ example: '/sharing_groups/addOrg' })),
})

export const RemoveOrganisationFromSharingGroupResponseResponseSchema = t.Object({
  saved: t.Optional(t.Boolean()),
  success: t.Optional(t.Boolean()),
  name: t.Optional(t.String({ example: 'Organisation removed from the sharing group.' })),
  message: t.Optional(t.String({ example: 'Organisation removed from the sharing group.' })),
  url: t.Optional(t.String({ example: '/sharing_groups/removeOrg' })),
})

export const AddServerToSharingGroupResponseResponseSchema = t.Object({
  saved: t.Optional(t.Boolean()),
  success: t.Optional(t.Boolean()),
  name: t.Optional(t.String({ example: 'Server added to the sharing group.' })),
  message: t.Optional(t.String({ example: 'Server added to the sharing group.' })),
  url: t.Optional(t.String({ example: '/sharing_groups/addServer' })),
})

export const RemoveServerFromSharingGroupResponseResponseSchema = t.Object({
  saved: t.Optional(t.Boolean()),
  success: t.Optional(t.Boolean()),
  name: t.Optional(t.String({ example: 'Server removed from the sharing group.' })),
  message: t.Optional(t.String({ example: 'Server removed from the sharing group.' })),
  url: t.Optional(t.String({ example: '/sharing_groups/removeServer' })),
})

export const FeedListResponseResponseSchema = t.Array(t.Object({ Feed: t.Optional(FeedSchema) }))

export const FeedResponseResponseSchema = t.Object({ Feed: t.Optional(FeedSchema) })

export const EnableFeedResponseResponseSchema = t.Object({
  name: t.Optional(t.String({ example: 'Feed enabled.' })),
  message: t.Optional(t.String({ example: 'Feed enabled.' })),
  url: t.Optional(t.String({ example: '/feeds/enable/1' })),
})

export const DisableFeedResponseResponseSchema = t.Object({
  name: t.Optional(t.String({ example: 'Feed disabled.' })),
  message: t.Optional(t.String({ example: 'Feed disabled.' })),
  url: t.Optional(t.String({ example: '/feeds/disable/1' })),
})

export const CacheFeedsResponseResponseSchema = t.Object({
  name: t.Optional(t.String({ example: 'Feed caching job initiated.' })),
  message: t.Optional(t.String({ example: 'Feed caching job initiated.' })),
  url: t.Optional(t.String({ example: '/feeds/cacheFeed' })),
})

export const FetchFromFeedResponseResponseSchema = t.Object({
  result: t.Optional(t.String({ example: 'Pull queued for background execution.' })),
})

export const FetchFromAllFeedsResponseResponseSchema = t.Object({
  result: t.Optional(t.String({ example: 'Pull queued for background execution.' })),
})

export const WarninglistListResponseResponseSchema = t.Object({
  Warninglists: t.Optional(t.Array(t.Object({ Warninglist: t.Optional(WarninglistSchema) }))),
})

export const WarninglistToggleEnabledResponseResponseSchema = t.Object({
  saved: t.Optional(t.Boolean()),
  success: t.Optional(t.String({ example: '1 warninglist(s) disabled' })),
})

export const WarninglistResponseResponseSchema = t.Object({
  Warninglist: t.Optional(WarninglistSchema),
})

export const WarninglistMatchListResponseResponseSchema = t.Object(
  {},
  { example: { '10.128.0.2': [{ id: '10', name: 'List of known Wikimedia address ranges' }] } },
)

export const UpdateWarninglistsResponseResponseSchema = t.Object({
  saved: t.Optional(t.Boolean()),
  success: t.Optional(t.Union([t.Boolean(), t.Null()])),
  name: t.Optional(t.String({ example: 'Successfully updated 1 warninglists.' })),
  message: t.Optional(t.String({ example: 'Successfully updated 1 warninglists.' })),
  url: t.Optional(t.String({ example: '/warninglists/update' })),
})

export const NoticelistListResponseResponseSchema = t.Array(
  t.Object({ Noticelist: t.Optional(NoticelistSchema) }),
)

export const NoticelistResponseResponseSchema = t.Object({
  Noticelist: t.Optional(NoticelistSchema),
})

export const NoticelistToggleEnableResponseResponseSchema = t.Object({
  saved: t.Optional(t.Boolean()),
  success: t.Optional(t.Boolean()),
  name: t.Optional(t.String({ example: 'Noticelist enabled.' })),
  message: t.Optional(t.String({ example: 'Noticelist enabled.' })),
  url: t.Optional(t.String({ example: '/noticelists/toggleEnable/1' })),
})

export const UpdateNoticelistsResponseResponseSchema = t.Object({
  saved: t.Optional(t.Boolean()),
  success: t.Optional(t.Boolean()),
  name: t.Optional(t.String({ example: 'Successfully updated 1 noticelists.' })),
  message: t.Optional(t.String({ example: 'Successfully updated 1 noticelists.' })),
  url: t.Optional(t.String({ example: '/noticelists/update' })),
})

export const ObjectResponseResponseSchema = t.Object({ Object: t.Optional(ObjectSchema) })

export const ExtendedObjectResponseResponseSchema = t.Object({
  Object: t.Optional(ExtendedObjectSchema),
})

export const DeleteObjectResponseResponseSchema = t.Object({
  saved: t.Optional(t.Boolean()),
  success: t.Optional(t.Boolean()),
  name: t.Optional(t.String({ example: 'Object deleted' })),
  message: t.Optional(t.String({ example: 'Object deleted' })),
  url: t.Optional(t.String({ example: '/objects/delete/1' })),
})

export const ObjectsRestSearchResponseResponseSchema = t.Object({
  response: t.Optional(t.Array(ObjectRestSearchListSchema)),
})

export const SightingListResponseResponseSchema = t.Array(SightingSchema)

export const SightingResponseResponseSchema = SightingSchema

export const DeleteSightingResponseResponseSchema = t.Object({
  saved: t.Optional(t.Boolean()),
  success: t.Optional(t.Boolean()),
  name: t.Optional(t.String({ example: 'Sighting successfully deleted.' })),
  message: t.Optional(t.String({ example: 'Sighting successfully deleted.' })),
  url: t.Optional(t.String({ example: '/sightings/delete/1' })),
})

export const TagListResponseResponseSchema = t.Object({ Tag: t.Optional(TagListSchema) })

export const TagResponseResponseSchema = TagSchema

export const DeleteTagResponseResponseSchema = t.Object({
  name: t.Optional(t.String({ example: 'Tag deleted.' })),
  message: t.Optional(t.String({ example: 'Tag deleted.' })),
  url: t.Optional(t.String({ example: 'https://misppriv.circl.lu/tags/delete/1' })),
})

export const EditTagResponseResponseSchema = t.Object({ Tag: t.Optional(TagSchema) })

export const SearchTagResponseResponseSchema = t.Array(ExtendedTagSchema)

export const GetLogsResponseResponseSchema = t.Array(t.Object({ Log: t.Optional(LogSchema) }))

export const GetAuthKeysResponseResponseSchema = t.Array(
  t.Object({
    AuthKey: t.Optional(AuthKeySchema),
    User: t.Optional(
      t.Object({ id: t.Optional(UserIdSchema), email: t.Optional(t.String({ format: 'email' })) }),
    ),
  }),
)

export const AddAuthKeyResponseResponseSchema = t.Object({ AuthKey: t.Optional(AuthKeySchema) })

export const AuthKeyResponseResponseSchema = t.Object({
  AuthKey: t.Optional(AuthKeySchema),
  User: t.Optional(
    t.Object({
      id: t.Optional(UserIdSchema),
      org_id: t.Optional(t.Union([OrganisationIdSchema, t.Null()])),
      email: t.Optional(t.Union([t.String({ format: 'email' }), t.Null()])),
    }),
  ),
})

export const DeleteAuthKeyResponseResponseSchema = t.Object({
  saved: t.Optional(t.Boolean()),
  success: t.Optional(t.Boolean()),
  name: t.Optional(t.String({ example: 'AuthKey deleted.' })),
  message: t.Optional(t.String({ example: 'AuthKey deleted.' })),
  url: t.Optional(t.String({ example: '/auth_keys/delete/1234' })),
})

export const GetUserSettingsResponseResponseSchema = t.Array(
  t.Object({ UserSetting: t.Optional(UserSettingSchema) }),
)

export const UserSettingResponseResponseSchema = t.Object({
  UserSetting: t.Optional(UserSettingSchema),
})

export const DeleteUserSettingResponseResponseSchema = t.Object({
  saved: t.Optional(t.Boolean()),
  success: t.Optional(t.Boolean()),
  name: t.Optional(t.String({ example: 'Setting deleted.' })),
  message: t.Optional(t.String({ example: 'Setting deleted.' })),
  url: t.Optional(t.String({ example: '/user_settings/delete/1234' })),
})

export const GetTaxonomiesResponseResponseSchema = t.Array(
  t.Object({
    Taxonomy: t.Optional(TaxonomySchema),
    total_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Amount of related tags to this taxonomy.',
      }),
    ),
    current_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Amount of active related tags to this taxonomy.',
      }),
    ),
  }),
)

export const TaxonomiesResponseResponseSchema = t.Object({
  Taxonomy: t.Optional(TaxonomySchema),
  entries: t.Optional(t.Array(TaxonomyEntrySchema)),
})

export const EnableTaxonomyResponseResponseSchema = t.Object({
  saved: t.Optional(t.Boolean()),
  success: t.Optional(t.Boolean()),
  name: t.Optional(t.String({ example: 'Taxonomy enabled' })),
  message: t.Optional(t.String({ example: 'Taxonomy enabled' })),
  url: t.Optional(t.String({ example: '/taxonomies/enable/1234' })),
})

export const DisableTaxonomyResponseResponseSchema = t.Object({
  saved: t.Optional(t.Boolean()),
  success: t.Optional(t.Boolean()),
  name: t.Optional(t.String({ example: 'Taxonomy disabled' })),
  message: t.Optional(t.String({ example: 'Taxonomy disabled' })),
  url: t.Optional(t.String({ example: '/taxonomies/disabled/1234' })),
})

export const UpdateTaxonomiesResponseResponseSchema = t.Object({
  saved: t.Optional(t.Boolean()),
  success: t.Optional(t.Boolean()),
  name: t.Optional(t.String({ example: 'Successfully updated 120 taxonomy libraries.' })),
  message: t.Optional(t.String({ example: 'Successfully updated 120 taxonomy libraries.' })),
  url: t.Optional(t.String({ example: '/taxonomies/update' })),
})

export const GetTaxonomyTagsResponseResponseSchema = t.Object({
  Taxonomy: t.Optional(TaxonomySchema),
  entries: t.Optional(t.Array(ExtendedTaxonomyEntrySchema)),
})

export const ExportTaxonomyTagsResponseResponseSchema = t.Object({
  namespace: t.Optional(TaxonomyNamespaceSchema),
  description: t.Optional(TaxonomyDescriptionSchema),
  version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  exclusive: t.Optional(t.Boolean()),
  predicates: t.Optional(t.Array(TaxonomyPredicateExportSchema)),
  values: t.Optional(t.Array(TaxonomyValueExportSchema)),
})

export const ApiErrorResponseResponseSchema = ApiErrorSchema

export const NotFoundApiErrorResponseResponseSchema = NotFoundApiErrorSchema

export const NotFoundUserTotpDeleteResponseResponseSchema = NotFoundUserTotpDeleteErrorSchema

export const UnauthorizedApiErrorResponseResponseSchema = UnauthorizedApiErrorSchema

export const AddCollectionResponseResponseSchema = t.Object({
  Collection: t.Optional(CollectionAddEditSchema),
})

export const EditCollectionResponseResponseSchema = t.Object({
  Collection: t.Optional(CollectionAddEditSchema),
})

export const ViewCollectionResponseResponseSchema = t.Object({
  Collection: t.Optional(CollectionFullSchema),
})

export const CollectionListResponseResponseSchema = t.Array(
  t.Object({ Collection: t.Optional(CollectionFullNoElementsSchema) }),
)

export const DeleteCollectionResponseResponseSchema = t.Object({
  saved: t.Optional(t.Boolean()),
  success: t.Optional(t.Boolean()),
  name: t.Optional(t.String({ example: 'Collection deleted.' })),
  message: t.Optional(t.String({ example: 'Collection deleted.' })),
  url: t.Optional(t.String({ example: '/collections/delete/1' })),
  id: t.Optional(ModelIdSchema),
})
