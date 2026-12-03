import { Elysia } from 'elysia'
import {
  AdMarkerPassthroughSchema,
  AvailSuppressionSchema,
  BumperSchema,
  CdnConfigurationSchema,
  ConfigurationAliasesResponseSchema,
  DashConfigurationSchema,
  HlsConfigurationSchema,
  ListPlaybackConfigurationsResponseSchema,
  LivePreRollConfigurationSchema,
  LogConfigurationSchema,
  ManifestProcessingRulesSchema,
  ModeSchema,
  OriginManifestTypeSchema,
  PlaybackConfigurationSchema,
  BooleanSchema,
  IntegerSchema,
  IntegerMin1Schema,
  ListOfPlaybackConfigurationSchema,
  MapOfStringSchema,
  StringSchema,
} from '../../components/schemas'
import { PlaybackconfigurationsModel } from './model'

export const playbackconfigurations = new Elysia()
  .model({
    AdMarkerPassthrough: AdMarkerPassthroughSchema,
    AvailSuppression: AvailSuppressionSchema,
    Bumper: BumperSchema,
    CdnConfiguration: CdnConfigurationSchema,
    ConfigurationAliasesResponse: ConfigurationAliasesResponseSchema,
    DashConfiguration: DashConfigurationSchema,
    HlsConfiguration: HlsConfigurationSchema,
    ListPlaybackConfigurationsResponse: ListPlaybackConfigurationsResponseSchema,
    LivePreRollConfiguration: LivePreRollConfigurationSchema,
    LogConfiguration: LogConfigurationSchema,
    ManifestProcessingRules: ManifestProcessingRulesSchema,
    Mode: ModeSchema,
    OriginManifestType: OriginManifestTypeSchema,
    PlaybackConfiguration: PlaybackConfigurationSchema,
    Boolean: BooleanSchema,
    Integer: IntegerSchema,
    IntegerMin1: IntegerMin1Schema,
    ListOfPlaybackConfiguration: ListOfPlaybackConfigurationSchema,
    MapOfString: MapOfStringSchema,
    String: StringSchema,
  })
  .get('/playbackConfigurations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: PlaybackconfigurationsModel.ListPlaybackConfigurationsQuery,
    headers: PlaybackconfigurationsModel.ListPlaybackConfigurationsHeaders,
    response: { 200: 'ListPlaybackConfigurationsResponse' },
    detail: {
      tags: [],
      description:
        'Retrieves existing playback configurations. For information about MediaTailor configurations, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/configurations.html">Working with Configurations in AWS Elemental MediaTailor</a>.',
      operationId: 'ListPlaybackConfigurations',
    },
  })
