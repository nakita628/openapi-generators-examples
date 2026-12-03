import { Elysia } from 'elysia'
import {
  AdMarkerPassthroughSchema,
  AvailSuppressionSchema,
  BumperSchema,
  CdnConfigurationSchema,
  ConfigurationAliasesResponseSchema,
  DashConfigurationSchema,
  DeletePlaybackConfigurationResponseSchema,
  GetPlaybackConfigurationResponseSchema,
  HlsConfigurationSchema,
  LivePreRollConfigurationSchema,
  LogConfigurationSchema,
  ManifestProcessingRulesSchema,
  ModeSchema,
  OriginManifestTypeSchema,
  PutPlaybackConfigurationResponseSchema,
  BooleanSchema,
  IntegerSchema,
  IntegerMin1Schema,
  MapOfStringSchema,
  StringSchema,
} from '../../components/schemas'
import { PlaybackconfigurationModel } from './model'

export const playbackconfiguration = new Elysia()
  .model({
    AdMarkerPassthrough: AdMarkerPassthroughSchema,
    AvailSuppression: AvailSuppressionSchema,
    Bumper: BumperSchema,
    CdnConfiguration: CdnConfigurationSchema,
    ConfigurationAliasesResponse: ConfigurationAliasesResponseSchema,
    DashConfiguration: DashConfigurationSchema,
    DeletePlaybackConfigurationResponse: DeletePlaybackConfigurationResponseSchema,
    GetPlaybackConfigurationResponse: GetPlaybackConfigurationResponseSchema,
    HlsConfiguration: HlsConfigurationSchema,
    LivePreRollConfiguration: LivePreRollConfigurationSchema,
    LogConfiguration: LogConfigurationSchema,
    ManifestProcessingRules: ManifestProcessingRulesSchema,
    Mode: ModeSchema,
    OriginManifestType: OriginManifestTypeSchema,
    PutPlaybackConfigurationResponse: PutPlaybackConfigurationResponseSchema,
    Boolean: BooleanSchema,
    Integer: IntegerSchema,
    IntegerMin1: IntegerMin1Schema,
    MapOfString: MapOfStringSchema,
    String: StringSchema,
  })
  .get('/playbackConfiguration/:Name', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PlaybackconfigurationModel.GetPlaybackConfigurationParams,
    headers: PlaybackconfigurationModel.GetPlaybackConfigurationHeaders,
    response: { 200: 'GetPlaybackConfigurationResponse' },
    detail: {
      tags: [],
      description:
        'Retrieves a playback configuration. For information about MediaTailor configurations, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/configurations.html">Working with configurations in AWS Elemental MediaTailor</a>.',
      operationId: 'GetPlaybackConfiguration',
    },
  })
  .delete('/playbackConfiguration/:Name', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PlaybackconfigurationModel.DeletePlaybackConfigurationParams,
    headers: PlaybackconfigurationModel.DeletePlaybackConfigurationHeaders,
    response: { 204: 'DeletePlaybackConfigurationResponse' },
    detail: {
      tags: [],
      description:
        'Deletes a playback configuration. For information about MediaTailor configurations, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/configurations.html">Working with configurations in AWS Elemental MediaTailor</a>.',
      operationId: 'DeletePlaybackConfiguration',
    },
  })
  .put('/playbackConfiguration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: PlaybackconfigurationModel.PutPlaybackConfigurationHeaders,
    body: PlaybackconfigurationModel.PutPlaybackConfigurationBody,
    response: { 200: 'PutPlaybackConfigurationResponse' },
    detail: {
      tags: [],
      description:
        'Creates a playback configuration. For information about MediaTailor configurations, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/configurations.html">Working with configurations in AWS Elemental MediaTailor</a>.',
      operationId: 'PutPlaybackConfiguration',
    },
  })
