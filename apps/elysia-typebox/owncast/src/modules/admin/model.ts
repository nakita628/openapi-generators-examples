import { t, type UnwrapSchema } from 'elysia'
import {
  AdminLogSchema,
  BrowserNotificationConfigurationSchema,
  CollectedMetricsSchema,
  DiscordNotificationConfigurationSchema,
  ExternalAPIUserSchema,
  ExternalActionSchema,
  FederatedServerSchema,
  FollowerSchema,
  IPAddressSchema,
  PlaybackClientSchema,
  S3InfoSchema,
  SocialHandleSchema,
  StreamHealthOverviewSchema,
  StreamKeySchema,
  StreamOutputVariantSchema,
  TimestampedValueSchema,
  ViewerSchema,
  WebhookSchema,
  WebhookEventTypeSchema,
} from '../../components/schemas'

export const AdminModel = {
  GetViewersOverTimeQuery: t.Object({ windowStart: t.Optional(t.String()) }),
  GetViewersOverTimeResponse200: t.Array(TimestampedValueSchema),
  GetActiveViewersResponse200: t.Array(ViewerSchema),
  GetPlaybackClientsResponse200: t.Array(PlaybackClientSchema),
  GetHardwareStatsResponse200: t.Intersect([StreamHealthOverviewSchema, CollectedMetricsSchema]),
  UpdateUserEnabledAdminBody: t.Object({
    userId: t.Optional(t.String()),
    enabled: t.Optional(t.Boolean()),
  }),
  GetIPAddressBansResponse200: t.Array(IPAddressSchema),
  UpdateUserModeratorBody: t.Object({
    userId: t.Optional(t.String()),
    isModerator: t.Optional(t.Boolean()),
  }),
  GetUsersQuery: t.Object({
    offset: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of items to skip before starting to collect the result set',
      }),
    ),
    limit: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The numbers of items to return' }),
    ),
    search: t.Optional(t.String()),
    status: t.Optional(t.UnionEnum(['all', 'active', 'bots'], { default: undefined })),
    sort: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
  }),
  DeleteUserBody: t.Object({ userId: t.Optional(t.String()) }),
  GetLogsResponse200: t.Array(AdminLogSchema),
  GetWarningsResponse200: t.Array(AdminLogSchema),
  GetFollowersAdminQuery: t.Object({
    offset: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of items to skip before starting to collect the result set',
      }),
    ),
    limit: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The numbers of items to return' }),
    ),
  }),
  ApproveFollowerBody: t.Object({
    actorIRI: t.Optional(t.String()),
    approved: t.Optional(t.Boolean()),
  }),
  RemoveFollowerBody: t.Object({
    actorIRI: t.String({ description: 'IRI of the follower to remove' }),
  }),
  UploadCustomEmojiBody: t.Object({
    name: t.Optional(t.String()),
    data: t.Optional(t.String({ description: 'Base 64 encoded image data' })),
  }),
  DeleteCustomEmojiBody: t.Object({ name: t.Optional(t.String()) }),
  SetStreamKeysBody: t.Object({ value: t.Optional(t.Array(StreamKeySchema)) }),
  SetForbiddenUsernameListBody: t.Object({ value: t.Optional(t.Array(t.String())) }),
  SetSuggestedUsernameListBody: t.Object({ value: t.Optional(t.Array(t.String())) }),
  SetStreamOutputVariantsBody: t.Object({ value: t.Optional(t.Array(StreamOutputVariantSchema)) }),
  SetCustomColorVariableValuesBody: t.Object({
    value: t.Optional(t.Record(t.String(), t.String())),
  }),
  SetSocialHandlesBody: t.Object({ value: t.Optional(t.Array(SocialHandleSchema)) }),
  SetS3ConfigurationBody: t.Object({ value: t.Optional(S3InfoSchema) }),
  SetExternalActionsBody: t.Object({ value: t.Optional(t.Array(ExternalActionSchema)) }),
  GetAdminFederatedServersResponse200: t.Object({
    servers: t.Optional(t.Array(FederatedServerSchema)),
  }),
  AddFederatedServerBody: t.Object({
    url: t.String({ format: 'uri', description: 'URL of the federated Owncast server' }),
  }),
  RemoveFederatedServerParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  RemoveFederatedServerOptionsParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  ReorderFederatedServerParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  ReorderFederatedServerBody: t.Object({
    direction: t.UnionEnum(['up', 'down'], {
      description: 'Move the server up (higher priority) or down (lower priority)',
      default: undefined,
    }),
  }),
  ReorderFederatedServerOptionsParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  GetFeatureRequestsResponse200: t.Object({ requests: t.Optional(t.Array(FollowerSchema)) }),
  SetDiscordNotificationConfigurationBody: t.Object({
    value: t.Optional(DiscordNotificationConfigurationSchema),
  }),
  SetBrowserNotificationConfigurationBody: t.Object({
    value: t.Optional(BrowserNotificationConfigurationSchema),
  }),
  GetWebhooksResponse200: t.Array(WebhookSchema),
  DeleteWebhookBody: t.Object({ id: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
  CreateWebhookBody: t.Object({
    url: t.Optional(t.String()),
    events: t.Optional(t.Array(WebhookEventTypeSchema)),
    secret: t.Optional(t.String()),
  }),
  GetExternalAPIUsersResponse200: t.Array(ExternalAPIUserSchema),
  DeleteExternalAPIUserBody: t.Object({ token: t.Optional(t.String()) }),
  CreateExternalAPIUserBody: t.Object({
    name: t.Optional(t.String()),
    scopes: t.Optional(t.Array(t.String())),
  }),
  GetVideoPlaybackMetricsResponse200: t.Object({
    errors: t.Optional(t.Array(TimestampedValueSchema)),
    qualityVariantChanges: t.Optional(t.Array(TimestampedValueSchema)),
    highestLatency: t.Optional(t.Array(TimestampedValueSchema)),
    medianLatency: t.Optional(t.Array(TimestampedValueSchema)),
    lowestLatency: t.Optional(t.Array(TimestampedValueSchema)),
    medianSegmentDownloadDuration: t.Optional(t.Array(TimestampedValueSchema)),
    maximumSegmentDownloadDuration: t.Optional(t.Array(TimestampedValueSchema)),
    minimumSegmentDownloadDuration: t.Optional(t.Array(TimestampedValueSchema)),
    minPlayerBitrate: t.Optional(t.Array(TimestampedValueSchema)),
    medianPlayerBitrate: t.Optional(t.Array(TimestampedValueSchema)),
    maxPlayerBitrate: t.Optional(t.Array(TimestampedValueSchema)),
    availableBitrates: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    segmentLength: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    representation: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  GetFederatedActionsQuery: t.Object({
    offset: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of items to skip before starting to collect the result set',
      }),
    ),
    limit: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The numbers of items to return' }),
    ),
  }),
} as const

export type AdminModel = { [k in keyof typeof AdminModel]: UnwrapSchema<(typeof AdminModel)[k]> }
