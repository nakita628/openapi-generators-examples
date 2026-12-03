import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  StringSchema,
  MapOfStringSchema,
  DeletePlaybackConfigurationResponseSchema,
  GetPlaybackConfigurationResponseSchema,
  PutPlaybackConfigurationResponseSchema,
  ModeSchema,
  OriginManifestTypeSchema,
  IntegerSchema,
  AdMarkerPassthroughSchema,
} from '../components'

export const playbackConfigurationHandler = new Hono()
  .get(
    '/playbackConfiguration/:Name',
    describeRoute({
      operationId: 'GetPlaybackConfiguration',
      description:
        'Retrieves a playback configuration. For information about MediaTailor configurations, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/configurations.html">Working with configurations in AWS Elemental MediaTailor</a>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(GetPlaybackConfigurationResponseSchema) },
          },
        },
      },
    }),
    validator('param', z.object({ Name: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/playbackConfiguration/:Name',
    describeRoute({
      operationId: 'DeletePlaybackConfiguration',
      description:
        'Deletes a playback configuration. For information about MediaTailor configurations, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/configurations.html">Working with configurations in AWS Elemental MediaTailor</a>.',
      responses: {
        '204': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DeletePlaybackConfigurationResponseSchema) },
          },
        },
      },
    }),
    validator('param', z.object({ Name: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/playbackConfiguration',
    describeRoute({
      operationId: 'PutPlaybackConfiguration',
      description:
        'Creates a playback configuration. For information about MediaTailor configurations, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/configurations.html">Working with configurations in AWS Elemental MediaTailor</a>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(PutPlaybackConfigurationResponseSchema) },
          },
        },
      },
    }),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        AdDecisionServerUrl: z
          .string()
          .meta({
            description:
              'The URL for the ad decision server (ADS). This includes the specification of static parameters and placeholders for dynamic parameters. AWS Elemental MediaTailor substitutes player-specific and session-specific parameters as needed when calling the ADS. Alternately, for testing you can provide a static VAST URL. The maximum length is 25,000 characters.',
          })
          .exactOptional(),
        AvailSuppression: z
          .object({
            Mode: z
              .intersection(
                ModeSchema,
                z
                  .any()
                  .meta({
                    description:
                      "Sets the ad suppression mode. By default, ad suppression is off and all ad breaks are filled with ads or slate. When Mode is set to <code>BEHIND_LIVE_EDGE</code>, ad suppression is active and MediaTailor won't fill ad breaks on or behind the ad suppression Value time in the manifest lookback window.",
                  }),
              )
              .exactOptional(),
            Value: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "A live edge offset time in HH:MM:SS. MediaTailor won't fill ad breaks on or behind this time in the manifest lookback window. If Value is set to 00:00:00, it is in sync with the live edge, and MediaTailor won't fill any ad breaks on or behind the live edge. If you set a Value time, MediaTailor won't fill any ad breaks on or behind this time in the manifest lookback window. For example, if you set 00:45:00, then MediaTailor will fill ad breaks that occur within 45 minutes behind the live edge, but won't fill ad breaks on or behind 45 minutes behind the live edge.",
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The configuration for avail suppression, also known as ad suppression. For more information about ad suppression, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/ad-behavior.html">Ad Suppression</a>.',
          })
          .exactOptional(),
        Bumper: z
          .object({
            EndUrl: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The URL for the end bumper asset.' }),
              )
              .exactOptional(),
            StartUrl: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The URL for the start bumper asset.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The configuration for bumpers. Bumpers are short audio or video clips that play at the start or before the end of an ad break. To learn more about bumpers, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/bumpers.html">Bumpers</a>.',
          })
          .exactOptional(),
        CdnConfiguration: z
          .object({
            AdSegmentUrlPrefix: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "A non-default content delivery network (CDN) to serve ad segments. By default, AWS Elemental MediaTailor uses Amazon CloudFront with default cache settings as its CDN for ad segments. To set up an alternate CDN, create a rule in your CDN for the origin ads.mediatailor.<i>&lt;region&gt;</i>.amazonaws.com. Then specify the rule's name in this <code>AdSegmentUrlPrefix</code>. When AWS Elemental MediaTailor serves a manifest, it reports your CDN as the source for ad segments.",
                  }),
              )
              .exactOptional(),
            ContentSegmentUrlPrefix: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "A content delivery network (CDN) to cache content segments, so that content requests don’t always have to go to the origin server. First, create a rule in your CDN for the content segment origin server. Then specify the rule's name in this <code>ContentSegmentUrlPrefix</code>. When AWS Elemental MediaTailor serves a manifest, it reports your CDN as the source for content segments.",
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The configuration for using a content delivery network (CDN), like Amazon CloudFront, for content and ad segment management.',
          })
          .exactOptional(),
        ConfigurationAliases: z
          .record(z.string(), MapOfStringSchema)
          .meta({ description: 'The predefined aliases for dynamic variables.' })
          .exactOptional(),
        DashConfiguration: z
          .object({
            MpdLocation: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The setting that controls whether MediaTailor includes the Location tag in DASH manifests. MediaTailor populates the Location tag with the URL for manifest update requests, to be used by players that don't support sticky redirects. Disable this if you have CDN routing rules set up for accessing MediaTailor manifests, and you are either using client-side reporting or your players support sticky HTTP redirects. Valid values are <code>DISABLED</code> and <code>EMT_DEFAULT</code>. The <code>EMT_DEFAULT</code> setting enables the inclusion of the tag and is the default value.",
                  }),
              )
              .exactOptional(),
            OriginManifestType: z
              .intersection(
                OriginManifestTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The setting that controls whether MediaTailor handles manifests from the origin server as multi-period manifests or single-period manifests. If your origin server produces single-period manifests, set this to <code>SINGLE_PERIOD</code>. The default setting is <code>MULTI_PERIOD</code>. For multi-period manifests, omit this setting or set it to <code>MULTI_PERIOD</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The configuration for DASH PUT operations.' })
          .exactOptional(),
        LivePreRollConfiguration: z
          .object({
            AdDecisionServerUrl: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The URL for the ad decision server (ADS) for pre-roll ads. This includes the specification of static parameters and placeholders for dynamic parameters. AWS Elemental MediaTailor substitutes player-specific and session-specific parameters as needed when calling the ADS. Alternately, for testing, you can provide a static VAST URL. The maximum length is 25,000 characters.',
                  }),
              )
              .exactOptional(),
            MaxDurationSeconds: z
              .intersection(
                IntegerSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The maximum allowed duration for the pre-roll ad avail. AWS Elemental MediaTailor won't play pre-roll ads to exceed this duration, regardless of the total duration of ads that the ADS returns.",
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The configuration for pre-roll ad insertion.' })
          .exactOptional(),
        ManifestProcessingRules: z
          .object({
            AdMarkerPassthrough: z
              .intersection(
                AdMarkerPassthroughSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>For HLS, when set to <code>true</code>, MediaTailor passes through <code>EXT-X-CUE-IN</code>, <code>EXT-X-CUE-OUT</code>, and <code>EXT-X-SPLICEPOINT-SCTE35</code> ad markers from the origin manifest to the MediaTailor personalized manifest.</p> <p>No logic is applied to these ad markers. For example, if <code>EXT-X-CUE-OUT</code> has a value of <code>60</code>, but no ads are filled for that ad break, MediaTailor will not set the value to <code>0</code>.</p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The configuration for manifest processing rules. Manifest processing rules enable customization of the personalized manifests created by MediaTailor.',
          })
          .exactOptional(),
        Name: z.string().meta({ description: 'The identifier for the playback configuration.' }),
        PersonalizationThresholdSeconds: z
          .int()
          .min(1)
          .meta({
            description:
              'Defines the maximum duration of underfilled ad time (in seconds) allowed in an ad break. If the duration of underfilled ad time exceeds the personalization threshold, then the personalization of the ad break is abandoned and the underlying content is shown. This feature applies to <i>ad replacement</i> in live and VOD streams, rather than ad insertion, because it relies on an underlying content stream. For more information about ad break behavior, including ad replacement and insertion, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/ad-behavior.html">Ad Behavior in AWS Elemental MediaTailor</a>.',
          })
          .exactOptional(),
        SlateAdUrl: z
          .string()
          .meta({
            description:
              "The URL for a high-quality video asset to transcode and use to fill in time that's not used by ads. AWS Elemental MediaTailor shows the slate to fill in gaps in media content. Configuring the slate is optional for non-VPAID configurations. For VPAID, the slate is required because MediaTailor provides it in the slots that are designated for dynamic ad content. The slate must be a high-quality asset that contains both audio and video.",
          })
          .exactOptional(),
        tags: z
          .record(z.string(), StringSchema)
          .meta({
            description:
              'The tags to assign to the playback configuration. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
          })
          .exactOptional(),
        TranscodeProfileName: z
          .string()
          .meta({
            description:
              'The name that is used to associate this playback configuration with a custom transcode profile. This overrides the dynamic transcoding defaults of MediaTailor. Use this only if you have already set up custom profiles with the help of AWS Support.',
          })
          .exactOptional(),
        VideoContentSourceUrl: z
          .string()
          .meta({
            description:
              'The URL prefix for the parent manifest for the stream, minus the asset ID. The maximum length is 512 characters.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
