import { t, type UnwrapSchema } from 'elysia'
import {
  AdMarkerPassthroughSchema,
  ModeSchema,
  OriginManifestTypeSchema,
  IntegerSchema,
  MapOfStringSchema,
  StringSchema,
} from '../../components/schemas'

export const PlaybackconfigurationModel = {
  GetPlaybackConfigurationParams: t.Object({ Name: t.String() }),
  GetPlaybackConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeletePlaybackConfigurationParams: t.Object({ Name: t.String() }),
  DeletePlaybackConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutPlaybackConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutPlaybackConfigurationBody: t.Object({
    AdDecisionServerUrl: t.Optional(
      t.String({
        description:
          'The URL for the ad decision server (ADS). This includes the specification of static parameters and placeholders for dynamic parameters. AWS Elemental MediaTailor substitutes player-specific and session-specific parameters as needed when calling the ADS. Alternately, for testing you can provide a static VAST URL. The maximum length is 25,000 characters.',
      }),
    ),
    AvailSuppression: t.Optional(
      t.Object(
        {
          Mode: t.Optional(t.Intersect([ModeSchema, t.Unknown()])),
          Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        },
        {
          description:
            'The configuration for avail suppression, also known as ad suppression. For more information about ad suppression, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/ad-behavior.html">Ad Suppression</a>.',
        },
      ),
    ),
    Bumper: t.Optional(
      t.Object(
        {
          EndUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          StartUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        },
        {
          description:
            'The configuration for bumpers. Bumpers are short audio or video clips that play at the start or before the end of an ad break. To learn more about bumpers, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/bumpers.html">Bumpers</a>.',
        },
      ),
    ),
    CdnConfiguration: t.Optional(
      t.Object(
        {
          AdSegmentUrlPrefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          ContentSegmentUrlPrefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        },
        {
          description:
            'The configuration for using a content delivery network (CDN), like Amazon CloudFront, for content and ad segment management.',
        },
      ),
    ),
    ConfigurationAliases: t.Optional(
      t.Record(t.String(), MapOfStringSchema, {
        description: 'The predefined aliases for dynamic variables.',
      }),
    ),
    DashConfiguration: t.Optional(
      t.Object(
        {
          MpdLocation: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          OriginManifestType: t.Optional(t.Intersect([OriginManifestTypeSchema, t.Unknown()])),
        },
        { description: 'The configuration for DASH PUT operations.' },
      ),
    ),
    LivePreRollConfiguration: t.Optional(
      t.Object(
        {
          AdDecisionServerUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          MaxDurationSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
        },
        { description: 'The configuration for pre-roll ad insertion.' },
      ),
    ),
    ManifestProcessingRules: t.Optional(
      t.Object(
        { AdMarkerPassthrough: t.Optional(t.Intersect([AdMarkerPassthroughSchema, t.Unknown()])) },
        {
          description:
            'The configuration for manifest processing rules. Manifest processing rules enable customization of the personalized manifests created by MediaTailor.',
        },
      ),
    ),
    Name: t.String({ description: 'The identifier for the playback configuration.' }),
    PersonalizationThresholdSeconds: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Defines the maximum duration of underfilled ad time (in seconds) allowed in an ad break. If the duration of underfilled ad time exceeds the personalization threshold, then the personalization of the ad break is abandoned and the underlying content is shown. This feature applies to <i>ad replacement</i> in live and VOD streams, rather than ad insertion, because it relies on an underlying content stream. For more information about ad break behavior, including ad replacement and insertion, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/ad-behavior.html">Ad Behavior in AWS Elemental MediaTailor</a>.',
      }),
    ),
    SlateAdUrl: t.Optional(
      t.String({
        description:
          "The URL for a high-quality video asset to transcode and use to fill in time that's not used by ads. AWS Elemental MediaTailor shows the slate to fill in gaps in media content. Configuring the slate is optional for non-VPAID configurations. For VPAID, the slate is required because MediaTailor provides it in the slots that are designated for dynamic ad content. The slate must be a high-quality asset that contains both audio and video.",
      }),
    ),
    tags: t.Optional(
      t.Record(t.String(), StringSchema, {
        description:
          'The tags to assign to the playback configuration. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
      }),
    ),
    TranscodeProfileName: t.Optional(
      t.String({
        description:
          'The name that is used to associate this playback configuration with a custom transcode profile. This overrides the dynamic transcoding defaults of MediaTailor. Use this only if you have already set up custom profiles with the help of AWS Support.',
      }),
    ),
    VideoContentSourceUrl: t.Optional(
      t.String({
        description:
          'The URL prefix for the parent manifest for the stream, minus the asset ID. The maximum length is 512 characters.',
      }),
    ),
  }),
} as const

export type PlaybackconfigurationModel = {
  [k in keyof typeof PlaybackconfigurationModel]: UnwrapSchema<
    (typeof PlaybackconfigurationModel)[k]
  >
}
