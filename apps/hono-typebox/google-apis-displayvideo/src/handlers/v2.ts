import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  ActivateManualTriggerRequestSchema,
  AdvertiserSchema,
  AssignedInventorySourceSchema,
  AssignedLocationSchema,
  AssignedTargetingOptionSchema,
  BulkEditAdvertiserAssignedTargetingOptionsRequestSchema,
  BulkEditAssignedInventorySourcesRequestSchema,
  BulkEditAssignedLocationsRequestSchema,
  BulkEditAssignedTargetingOptionsRequestSchema,
  BulkEditAssignedUserRolesRequestSchema,
  BulkEditNegativeKeywordsRequestSchema,
  BulkEditPartnerAssignedTargetingOptionsRequestSchema,
  BulkEditSitesRequestSchema,
  BulkUpdateLineItemsRequestSchema,
  CampaignSchema,
  ChannelSchema,
  CreateSdfDownloadTaskRequestSchema,
  CreativeSchema,
  CustomBiddingAlgorithmSchema,
  CustomBiddingScriptSchema,
  DeactivateManualTriggerRequestSchema,
  DuplicateLineItemRequestSchema,
  EditCustomerMatchMembersRequestSchema,
  EditGuaranteedOrderReadAccessorsRequestSchema,
  EditInventorySourceReadWriteAccessorsRequestSchema,
  FirstAndThirdPartyAudienceSchema,
  GenerateDefaultLineItemRequestSchema,
  GuaranteedOrderSchema,
  InsertionOrderSchema,
  InventorySourceSchema,
  InventorySourceGroupSchema,
  LineItemSchema,
  LocationListSchema,
  ManualTriggerSchema,
  NegativeKeywordListSchema,
  ReplaceNegativeKeywordsRequestSchema,
  ReplaceSitesRequestSchema,
  SearchTargetingOptionsRequestSchema,
  UserSchema,
} from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/advertisers',
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        filter: Type.Optional(Type.String()),
        orderBy: Type.Optional(Type.String()),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
        partnerId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/advertisers',
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', AdvertiserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId',
    tbValidator('param', Type.Object({ advertiserId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/advertisers/:advertiserId',
    tbValidator('param', Type.Object({ advertiserId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/advertisers/:advertiserId',
    tbValidator('param', Type.Object({ advertiserId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        updateMask: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', AdvertiserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/advertisers/:advertiserId/assets',
    tbValidator('param', Type.Object({ advertiserId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/campaigns',
    tbValidator('param', Type.Object({ advertiserId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        filter: Type.Optional(Type.String()),
        orderBy: Type.Optional(Type.String()),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/advertisers/:advertiserId/campaigns',
    tbValidator('param', Type.Object({ advertiserId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', CampaignSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/campaigns/:campaignId',
    tbValidator('param', Type.Object({ advertiserId: Type.String(), campaignId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/advertisers/:advertiserId/campaigns/:campaignId',
    tbValidator('param', Type.Object({ advertiserId: Type.String(), campaignId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/advertisers/:advertiserId/campaigns/:campaignId',
    tbValidator('param', Type.Object({ advertiserId: Type.String(), campaignId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        updateMask: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', CampaignSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/campaigns/:campaignId/targetingTypes/:targetingType/assignedTargetingOptions',
    tbValidator(
      'param',
      Type.Object({
        advertiserId: Type.String(),
        campaignId: Type.String(),
        targetingType: Type.Union([
          Type.Literal('TARGETING_TYPE_UNSPECIFIED'),
          Type.Literal('TARGETING_TYPE_CHANNEL'),
          Type.Literal('TARGETING_TYPE_APP_CATEGORY'),
          Type.Literal('TARGETING_TYPE_APP'),
          Type.Literal('TARGETING_TYPE_URL'),
          Type.Literal('TARGETING_TYPE_DAY_AND_TIME'),
          Type.Literal('TARGETING_TYPE_AGE_RANGE'),
          Type.Literal('TARGETING_TYPE_REGIONAL_LOCATION_LIST'),
          Type.Literal('TARGETING_TYPE_PROXIMITY_LOCATION_LIST'),
          Type.Literal('TARGETING_TYPE_GENDER'),
          Type.Literal('TARGETING_TYPE_VIDEO_PLAYER_SIZE'),
          Type.Literal('TARGETING_TYPE_USER_REWARDED_CONTENT'),
          Type.Literal('TARGETING_TYPE_PARENTAL_STATUS'),
          Type.Literal('TARGETING_TYPE_CONTENT_INSTREAM_POSITION'),
          Type.Literal('TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION'),
          Type.Literal('TARGETING_TYPE_DEVICE_TYPE'),
          Type.Literal('TARGETING_TYPE_AUDIENCE_GROUP'),
          Type.Literal('TARGETING_TYPE_BROWSER'),
          Type.Literal('TARGETING_TYPE_HOUSEHOLD_INCOME'),
          Type.Literal('TARGETING_TYPE_ON_SCREEN_POSITION'),
          Type.Literal('TARGETING_TYPE_THIRD_PARTY_VERIFIER'),
          Type.Literal('TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION'),
          Type.Literal('TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION'),
          Type.Literal('TARGETING_TYPE_ENVIRONMENT'),
          Type.Literal('TARGETING_TYPE_CARRIER_AND_ISP'),
          Type.Literal('TARGETING_TYPE_OPERATING_SYSTEM'),
          Type.Literal('TARGETING_TYPE_DEVICE_MAKE_MODEL'),
          Type.Literal('TARGETING_TYPE_KEYWORD'),
          Type.Literal('TARGETING_TYPE_NEGATIVE_KEYWORD_LIST'),
          Type.Literal('TARGETING_TYPE_VIEWABILITY'),
          Type.Literal('TARGETING_TYPE_CATEGORY'),
          Type.Literal('TARGETING_TYPE_INVENTORY_SOURCE'),
          Type.Literal('TARGETING_TYPE_LANGUAGE'),
          Type.Literal('TARGETING_TYPE_AUTHORIZED_SELLER_STATUS'),
          Type.Literal('TARGETING_TYPE_GEO_REGION'),
          Type.Literal('TARGETING_TYPE_INVENTORY_SOURCE_GROUP'),
          Type.Literal('TARGETING_TYPE_EXCHANGE'),
          Type.Literal('TARGETING_TYPE_SUB_EXCHANGE'),
          Type.Literal('TARGETING_TYPE_POI'),
          Type.Literal('TARGETING_TYPE_BUSINESS_CHAIN'),
          Type.Literal('TARGETING_TYPE_CONTENT_DURATION'),
          Type.Literal('TARGETING_TYPE_CONTENT_STREAM_TYPE'),
          Type.Literal('TARGETING_TYPE_NATIVE_CONTENT_POSITION'),
          Type.Literal('TARGETING_TYPE_OMID'),
          Type.Literal('TARGETING_TYPE_AUDIO_CONTENT_TYPE'),
          Type.Literal('TARGETING_TYPE_CONTENT_GENRE'),
          Type.Literal('TARGETING_TYPE_YOUTUBE_VIDEO'),
          Type.Literal('TARGETING_TYPE_YOUTUBE_CHANNEL'),
          Type.Literal('TARGETING_TYPE_SESSION_POSITION'),
        ]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        filter: Type.Optional(Type.String()),
        orderBy: Type.Optional(Type.String()),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/campaigns/:campaignId/targetingTypes/:targetingType/assignedTargetingOptions/:assignedTargetingOptionId',
    tbValidator(
      'param',
      Type.Object({
        advertiserId: Type.String(),
        campaignId: Type.String(),
        targetingType: Type.Union([
          Type.Literal('TARGETING_TYPE_UNSPECIFIED'),
          Type.Literal('TARGETING_TYPE_CHANNEL'),
          Type.Literal('TARGETING_TYPE_APP_CATEGORY'),
          Type.Literal('TARGETING_TYPE_APP'),
          Type.Literal('TARGETING_TYPE_URL'),
          Type.Literal('TARGETING_TYPE_DAY_AND_TIME'),
          Type.Literal('TARGETING_TYPE_AGE_RANGE'),
          Type.Literal('TARGETING_TYPE_REGIONAL_LOCATION_LIST'),
          Type.Literal('TARGETING_TYPE_PROXIMITY_LOCATION_LIST'),
          Type.Literal('TARGETING_TYPE_GENDER'),
          Type.Literal('TARGETING_TYPE_VIDEO_PLAYER_SIZE'),
          Type.Literal('TARGETING_TYPE_USER_REWARDED_CONTENT'),
          Type.Literal('TARGETING_TYPE_PARENTAL_STATUS'),
          Type.Literal('TARGETING_TYPE_CONTENT_INSTREAM_POSITION'),
          Type.Literal('TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION'),
          Type.Literal('TARGETING_TYPE_DEVICE_TYPE'),
          Type.Literal('TARGETING_TYPE_AUDIENCE_GROUP'),
          Type.Literal('TARGETING_TYPE_BROWSER'),
          Type.Literal('TARGETING_TYPE_HOUSEHOLD_INCOME'),
          Type.Literal('TARGETING_TYPE_ON_SCREEN_POSITION'),
          Type.Literal('TARGETING_TYPE_THIRD_PARTY_VERIFIER'),
          Type.Literal('TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION'),
          Type.Literal('TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION'),
          Type.Literal('TARGETING_TYPE_ENVIRONMENT'),
          Type.Literal('TARGETING_TYPE_CARRIER_AND_ISP'),
          Type.Literal('TARGETING_TYPE_OPERATING_SYSTEM'),
          Type.Literal('TARGETING_TYPE_DEVICE_MAKE_MODEL'),
          Type.Literal('TARGETING_TYPE_KEYWORD'),
          Type.Literal('TARGETING_TYPE_NEGATIVE_KEYWORD_LIST'),
          Type.Literal('TARGETING_TYPE_VIEWABILITY'),
          Type.Literal('TARGETING_TYPE_CATEGORY'),
          Type.Literal('TARGETING_TYPE_INVENTORY_SOURCE'),
          Type.Literal('TARGETING_TYPE_LANGUAGE'),
          Type.Literal('TARGETING_TYPE_AUTHORIZED_SELLER_STATUS'),
          Type.Literal('TARGETING_TYPE_GEO_REGION'),
          Type.Literal('TARGETING_TYPE_INVENTORY_SOURCE_GROUP'),
          Type.Literal('TARGETING_TYPE_EXCHANGE'),
          Type.Literal('TARGETING_TYPE_SUB_EXCHANGE'),
          Type.Literal('TARGETING_TYPE_POI'),
          Type.Literal('TARGETING_TYPE_BUSINESS_CHAIN'),
          Type.Literal('TARGETING_TYPE_CONTENT_DURATION'),
          Type.Literal('TARGETING_TYPE_CONTENT_STREAM_TYPE'),
          Type.Literal('TARGETING_TYPE_NATIVE_CONTENT_POSITION'),
          Type.Literal('TARGETING_TYPE_OMID'),
          Type.Literal('TARGETING_TYPE_AUDIO_CONTENT_TYPE'),
          Type.Literal('TARGETING_TYPE_CONTENT_GENRE'),
          Type.Literal('TARGETING_TYPE_YOUTUBE_VIDEO'),
          Type.Literal('TARGETING_TYPE_YOUTUBE_CHANNEL'),
          Type.Literal('TARGETING_TYPE_SESSION_POSITION'),
        ]),
        assignedTargetingOptionId: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/campaigns/:campaignId:listAssignedTargetingOptions',
    tbValidator('param', Type.Object({ advertiserId: Type.String(), campaignId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        filter: Type.Optional(Type.String()),
        orderBy: Type.Optional(Type.String()),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/channels',
    tbValidator('param', Type.Object({ advertiserId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        filter: Type.Optional(Type.String()),
        orderBy: Type.Optional(Type.String()),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
        partnerId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/advertisers/:advertiserId/channels',
    tbValidator('param', Type.Object({ advertiserId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        partnerId: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', ChannelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/advertisers/:advertiserId/channels/:channelId',
    tbValidator('param', Type.Object({ advertiserId: Type.String(), channelId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        partnerId: Type.Optional(Type.String()),
        updateMask: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', ChannelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/channels/:channelId/sites',
    tbValidator('param', Type.Object({ advertiserId: Type.String(), channelId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        filter: Type.Optional(Type.String()),
        orderBy: Type.Optional(Type.String()),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
        partnerId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/advertisers/:advertiserId/channels/:channelId/sites/:urlOrAppId',
    tbValidator(
      'param',
      Type.Object({
        advertiserId: Type.String(),
        channelId: Type.String(),
        urlOrAppId: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        partnerId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/advertisers/:advertiserId/channels/:channelId/sites:bulkEdit',
    tbValidator('param', Type.Object({ advertiserId: Type.String(), channelId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', BulkEditSitesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/advertisers/:advertiserId/channels/:channelId/sites:replace',
    tbValidator('param', Type.Object({ advertiserId: Type.String(), channelId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', ReplaceSitesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/creatives',
    tbValidator('param', Type.Object({ advertiserId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        filter: Type.Optional(Type.String()),
        orderBy: Type.Optional(Type.String()),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/advertisers/:advertiserId/creatives',
    tbValidator('param', Type.Object({ advertiserId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', CreativeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/creatives/:creativeId',
    tbValidator('param', Type.Object({ advertiserId: Type.String(), creativeId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/advertisers/:advertiserId/creatives/:creativeId',
    tbValidator('param', Type.Object({ advertiserId: Type.String(), creativeId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/advertisers/:advertiserId/creatives/:creativeId',
    tbValidator('param', Type.Object({ advertiserId: Type.String(), creativeId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        updateMask: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', CreativeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/insertionOrders',
    tbValidator('param', Type.Object({ advertiserId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        filter: Type.Optional(Type.String()),
        orderBy: Type.Optional(Type.String()),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/advertisers/:advertiserId/insertionOrders',
    tbValidator('param', Type.Object({ advertiserId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', InsertionOrderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/insertionOrders/:insertionOrderId',
    tbValidator(
      'param',
      Type.Object({ advertiserId: Type.String(), insertionOrderId: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/advertisers/:advertiserId/insertionOrders/:insertionOrderId',
    tbValidator(
      'param',
      Type.Object({ advertiserId: Type.String(), insertionOrderId: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/advertisers/:advertiserId/insertionOrders/:insertionOrderId',
    tbValidator(
      'param',
      Type.Object({ advertiserId: Type.String(), insertionOrderId: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        updateMask: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', InsertionOrderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/insertionOrders/:insertionOrderId/targetingTypes/:targetingType/assignedTargetingOptions',
    tbValidator(
      'param',
      Type.Object({
        advertiserId: Type.String(),
        insertionOrderId: Type.String(),
        targetingType: Type.Union([
          Type.Literal('TARGETING_TYPE_UNSPECIFIED'),
          Type.Literal('TARGETING_TYPE_CHANNEL'),
          Type.Literal('TARGETING_TYPE_APP_CATEGORY'),
          Type.Literal('TARGETING_TYPE_APP'),
          Type.Literal('TARGETING_TYPE_URL'),
          Type.Literal('TARGETING_TYPE_DAY_AND_TIME'),
          Type.Literal('TARGETING_TYPE_AGE_RANGE'),
          Type.Literal('TARGETING_TYPE_REGIONAL_LOCATION_LIST'),
          Type.Literal('TARGETING_TYPE_PROXIMITY_LOCATION_LIST'),
          Type.Literal('TARGETING_TYPE_GENDER'),
          Type.Literal('TARGETING_TYPE_VIDEO_PLAYER_SIZE'),
          Type.Literal('TARGETING_TYPE_USER_REWARDED_CONTENT'),
          Type.Literal('TARGETING_TYPE_PARENTAL_STATUS'),
          Type.Literal('TARGETING_TYPE_CONTENT_INSTREAM_POSITION'),
          Type.Literal('TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION'),
          Type.Literal('TARGETING_TYPE_DEVICE_TYPE'),
          Type.Literal('TARGETING_TYPE_AUDIENCE_GROUP'),
          Type.Literal('TARGETING_TYPE_BROWSER'),
          Type.Literal('TARGETING_TYPE_HOUSEHOLD_INCOME'),
          Type.Literal('TARGETING_TYPE_ON_SCREEN_POSITION'),
          Type.Literal('TARGETING_TYPE_THIRD_PARTY_VERIFIER'),
          Type.Literal('TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION'),
          Type.Literal('TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION'),
          Type.Literal('TARGETING_TYPE_ENVIRONMENT'),
          Type.Literal('TARGETING_TYPE_CARRIER_AND_ISP'),
          Type.Literal('TARGETING_TYPE_OPERATING_SYSTEM'),
          Type.Literal('TARGETING_TYPE_DEVICE_MAKE_MODEL'),
          Type.Literal('TARGETING_TYPE_KEYWORD'),
          Type.Literal('TARGETING_TYPE_NEGATIVE_KEYWORD_LIST'),
          Type.Literal('TARGETING_TYPE_VIEWABILITY'),
          Type.Literal('TARGETING_TYPE_CATEGORY'),
          Type.Literal('TARGETING_TYPE_INVENTORY_SOURCE'),
          Type.Literal('TARGETING_TYPE_LANGUAGE'),
          Type.Literal('TARGETING_TYPE_AUTHORIZED_SELLER_STATUS'),
          Type.Literal('TARGETING_TYPE_GEO_REGION'),
          Type.Literal('TARGETING_TYPE_INVENTORY_SOURCE_GROUP'),
          Type.Literal('TARGETING_TYPE_EXCHANGE'),
          Type.Literal('TARGETING_TYPE_SUB_EXCHANGE'),
          Type.Literal('TARGETING_TYPE_POI'),
          Type.Literal('TARGETING_TYPE_BUSINESS_CHAIN'),
          Type.Literal('TARGETING_TYPE_CONTENT_DURATION'),
          Type.Literal('TARGETING_TYPE_CONTENT_STREAM_TYPE'),
          Type.Literal('TARGETING_TYPE_NATIVE_CONTENT_POSITION'),
          Type.Literal('TARGETING_TYPE_OMID'),
          Type.Literal('TARGETING_TYPE_AUDIO_CONTENT_TYPE'),
          Type.Literal('TARGETING_TYPE_CONTENT_GENRE'),
          Type.Literal('TARGETING_TYPE_YOUTUBE_VIDEO'),
          Type.Literal('TARGETING_TYPE_YOUTUBE_CHANNEL'),
          Type.Literal('TARGETING_TYPE_SESSION_POSITION'),
        ]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        filter: Type.Optional(Type.String()),
        orderBy: Type.Optional(Type.String()),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/advertisers/:advertiserId/insertionOrders/:insertionOrderId/targetingTypes/:targetingType/assignedTargetingOptions',
    tbValidator(
      'param',
      Type.Object({
        advertiserId: Type.String(),
        insertionOrderId: Type.String(),
        targetingType: Type.Union([
          Type.Literal('TARGETING_TYPE_UNSPECIFIED'),
          Type.Literal('TARGETING_TYPE_CHANNEL'),
          Type.Literal('TARGETING_TYPE_APP_CATEGORY'),
          Type.Literal('TARGETING_TYPE_APP'),
          Type.Literal('TARGETING_TYPE_URL'),
          Type.Literal('TARGETING_TYPE_DAY_AND_TIME'),
          Type.Literal('TARGETING_TYPE_AGE_RANGE'),
          Type.Literal('TARGETING_TYPE_REGIONAL_LOCATION_LIST'),
          Type.Literal('TARGETING_TYPE_PROXIMITY_LOCATION_LIST'),
          Type.Literal('TARGETING_TYPE_GENDER'),
          Type.Literal('TARGETING_TYPE_VIDEO_PLAYER_SIZE'),
          Type.Literal('TARGETING_TYPE_USER_REWARDED_CONTENT'),
          Type.Literal('TARGETING_TYPE_PARENTAL_STATUS'),
          Type.Literal('TARGETING_TYPE_CONTENT_INSTREAM_POSITION'),
          Type.Literal('TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION'),
          Type.Literal('TARGETING_TYPE_DEVICE_TYPE'),
          Type.Literal('TARGETING_TYPE_AUDIENCE_GROUP'),
          Type.Literal('TARGETING_TYPE_BROWSER'),
          Type.Literal('TARGETING_TYPE_HOUSEHOLD_INCOME'),
          Type.Literal('TARGETING_TYPE_ON_SCREEN_POSITION'),
          Type.Literal('TARGETING_TYPE_THIRD_PARTY_VERIFIER'),
          Type.Literal('TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION'),
          Type.Literal('TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION'),
          Type.Literal('TARGETING_TYPE_ENVIRONMENT'),
          Type.Literal('TARGETING_TYPE_CARRIER_AND_ISP'),
          Type.Literal('TARGETING_TYPE_OPERATING_SYSTEM'),
          Type.Literal('TARGETING_TYPE_DEVICE_MAKE_MODEL'),
          Type.Literal('TARGETING_TYPE_KEYWORD'),
          Type.Literal('TARGETING_TYPE_NEGATIVE_KEYWORD_LIST'),
          Type.Literal('TARGETING_TYPE_VIEWABILITY'),
          Type.Literal('TARGETING_TYPE_CATEGORY'),
          Type.Literal('TARGETING_TYPE_INVENTORY_SOURCE'),
          Type.Literal('TARGETING_TYPE_LANGUAGE'),
          Type.Literal('TARGETING_TYPE_AUTHORIZED_SELLER_STATUS'),
          Type.Literal('TARGETING_TYPE_GEO_REGION'),
          Type.Literal('TARGETING_TYPE_INVENTORY_SOURCE_GROUP'),
          Type.Literal('TARGETING_TYPE_EXCHANGE'),
          Type.Literal('TARGETING_TYPE_SUB_EXCHANGE'),
          Type.Literal('TARGETING_TYPE_POI'),
          Type.Literal('TARGETING_TYPE_BUSINESS_CHAIN'),
          Type.Literal('TARGETING_TYPE_CONTENT_DURATION'),
          Type.Literal('TARGETING_TYPE_CONTENT_STREAM_TYPE'),
          Type.Literal('TARGETING_TYPE_NATIVE_CONTENT_POSITION'),
          Type.Literal('TARGETING_TYPE_OMID'),
          Type.Literal('TARGETING_TYPE_AUDIO_CONTENT_TYPE'),
          Type.Literal('TARGETING_TYPE_CONTENT_GENRE'),
          Type.Literal('TARGETING_TYPE_YOUTUBE_VIDEO'),
          Type.Literal('TARGETING_TYPE_YOUTUBE_CHANNEL'),
          Type.Literal('TARGETING_TYPE_SESSION_POSITION'),
        ]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', AssignedTargetingOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/insertionOrders/:insertionOrderId/targetingTypes/:targetingType/assignedTargetingOptions/:assignedTargetingOptionId',
    tbValidator(
      'param',
      Type.Object({
        advertiserId: Type.String(),
        insertionOrderId: Type.String(),
        targetingType: Type.Union([
          Type.Literal('TARGETING_TYPE_UNSPECIFIED'),
          Type.Literal('TARGETING_TYPE_CHANNEL'),
          Type.Literal('TARGETING_TYPE_APP_CATEGORY'),
          Type.Literal('TARGETING_TYPE_APP'),
          Type.Literal('TARGETING_TYPE_URL'),
          Type.Literal('TARGETING_TYPE_DAY_AND_TIME'),
          Type.Literal('TARGETING_TYPE_AGE_RANGE'),
          Type.Literal('TARGETING_TYPE_REGIONAL_LOCATION_LIST'),
          Type.Literal('TARGETING_TYPE_PROXIMITY_LOCATION_LIST'),
          Type.Literal('TARGETING_TYPE_GENDER'),
          Type.Literal('TARGETING_TYPE_VIDEO_PLAYER_SIZE'),
          Type.Literal('TARGETING_TYPE_USER_REWARDED_CONTENT'),
          Type.Literal('TARGETING_TYPE_PARENTAL_STATUS'),
          Type.Literal('TARGETING_TYPE_CONTENT_INSTREAM_POSITION'),
          Type.Literal('TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION'),
          Type.Literal('TARGETING_TYPE_DEVICE_TYPE'),
          Type.Literal('TARGETING_TYPE_AUDIENCE_GROUP'),
          Type.Literal('TARGETING_TYPE_BROWSER'),
          Type.Literal('TARGETING_TYPE_HOUSEHOLD_INCOME'),
          Type.Literal('TARGETING_TYPE_ON_SCREEN_POSITION'),
          Type.Literal('TARGETING_TYPE_THIRD_PARTY_VERIFIER'),
          Type.Literal('TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION'),
          Type.Literal('TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION'),
          Type.Literal('TARGETING_TYPE_ENVIRONMENT'),
          Type.Literal('TARGETING_TYPE_CARRIER_AND_ISP'),
          Type.Literal('TARGETING_TYPE_OPERATING_SYSTEM'),
          Type.Literal('TARGETING_TYPE_DEVICE_MAKE_MODEL'),
          Type.Literal('TARGETING_TYPE_KEYWORD'),
          Type.Literal('TARGETING_TYPE_NEGATIVE_KEYWORD_LIST'),
          Type.Literal('TARGETING_TYPE_VIEWABILITY'),
          Type.Literal('TARGETING_TYPE_CATEGORY'),
          Type.Literal('TARGETING_TYPE_INVENTORY_SOURCE'),
          Type.Literal('TARGETING_TYPE_LANGUAGE'),
          Type.Literal('TARGETING_TYPE_AUTHORIZED_SELLER_STATUS'),
          Type.Literal('TARGETING_TYPE_GEO_REGION'),
          Type.Literal('TARGETING_TYPE_INVENTORY_SOURCE_GROUP'),
          Type.Literal('TARGETING_TYPE_EXCHANGE'),
          Type.Literal('TARGETING_TYPE_SUB_EXCHANGE'),
          Type.Literal('TARGETING_TYPE_POI'),
          Type.Literal('TARGETING_TYPE_BUSINESS_CHAIN'),
          Type.Literal('TARGETING_TYPE_CONTENT_DURATION'),
          Type.Literal('TARGETING_TYPE_CONTENT_STREAM_TYPE'),
          Type.Literal('TARGETING_TYPE_NATIVE_CONTENT_POSITION'),
          Type.Literal('TARGETING_TYPE_OMID'),
          Type.Literal('TARGETING_TYPE_AUDIO_CONTENT_TYPE'),
          Type.Literal('TARGETING_TYPE_CONTENT_GENRE'),
          Type.Literal('TARGETING_TYPE_YOUTUBE_VIDEO'),
          Type.Literal('TARGETING_TYPE_YOUTUBE_CHANNEL'),
          Type.Literal('TARGETING_TYPE_SESSION_POSITION'),
        ]),
        assignedTargetingOptionId: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/advertisers/:advertiserId/insertionOrders/:insertionOrderId/targetingTypes/:targetingType/assignedTargetingOptions/:assignedTargetingOptionId',
    tbValidator(
      'param',
      Type.Object({
        advertiserId: Type.String(),
        insertionOrderId: Type.String(),
        targetingType: Type.Union([
          Type.Literal('TARGETING_TYPE_UNSPECIFIED'),
          Type.Literal('TARGETING_TYPE_CHANNEL'),
          Type.Literal('TARGETING_TYPE_APP_CATEGORY'),
          Type.Literal('TARGETING_TYPE_APP'),
          Type.Literal('TARGETING_TYPE_URL'),
          Type.Literal('TARGETING_TYPE_DAY_AND_TIME'),
          Type.Literal('TARGETING_TYPE_AGE_RANGE'),
          Type.Literal('TARGETING_TYPE_REGIONAL_LOCATION_LIST'),
          Type.Literal('TARGETING_TYPE_PROXIMITY_LOCATION_LIST'),
          Type.Literal('TARGETING_TYPE_GENDER'),
          Type.Literal('TARGETING_TYPE_VIDEO_PLAYER_SIZE'),
          Type.Literal('TARGETING_TYPE_USER_REWARDED_CONTENT'),
          Type.Literal('TARGETING_TYPE_PARENTAL_STATUS'),
          Type.Literal('TARGETING_TYPE_CONTENT_INSTREAM_POSITION'),
          Type.Literal('TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION'),
          Type.Literal('TARGETING_TYPE_DEVICE_TYPE'),
          Type.Literal('TARGETING_TYPE_AUDIENCE_GROUP'),
          Type.Literal('TARGETING_TYPE_BROWSER'),
          Type.Literal('TARGETING_TYPE_HOUSEHOLD_INCOME'),
          Type.Literal('TARGETING_TYPE_ON_SCREEN_POSITION'),
          Type.Literal('TARGETING_TYPE_THIRD_PARTY_VERIFIER'),
          Type.Literal('TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION'),
          Type.Literal('TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION'),
          Type.Literal('TARGETING_TYPE_ENVIRONMENT'),
          Type.Literal('TARGETING_TYPE_CARRIER_AND_ISP'),
          Type.Literal('TARGETING_TYPE_OPERATING_SYSTEM'),
          Type.Literal('TARGETING_TYPE_DEVICE_MAKE_MODEL'),
          Type.Literal('TARGETING_TYPE_KEYWORD'),
          Type.Literal('TARGETING_TYPE_NEGATIVE_KEYWORD_LIST'),
          Type.Literal('TARGETING_TYPE_VIEWABILITY'),
          Type.Literal('TARGETING_TYPE_CATEGORY'),
          Type.Literal('TARGETING_TYPE_INVENTORY_SOURCE'),
          Type.Literal('TARGETING_TYPE_LANGUAGE'),
          Type.Literal('TARGETING_TYPE_AUTHORIZED_SELLER_STATUS'),
          Type.Literal('TARGETING_TYPE_GEO_REGION'),
          Type.Literal('TARGETING_TYPE_INVENTORY_SOURCE_GROUP'),
          Type.Literal('TARGETING_TYPE_EXCHANGE'),
          Type.Literal('TARGETING_TYPE_SUB_EXCHANGE'),
          Type.Literal('TARGETING_TYPE_POI'),
          Type.Literal('TARGETING_TYPE_BUSINESS_CHAIN'),
          Type.Literal('TARGETING_TYPE_CONTENT_DURATION'),
          Type.Literal('TARGETING_TYPE_CONTENT_STREAM_TYPE'),
          Type.Literal('TARGETING_TYPE_NATIVE_CONTENT_POSITION'),
          Type.Literal('TARGETING_TYPE_OMID'),
          Type.Literal('TARGETING_TYPE_AUDIO_CONTENT_TYPE'),
          Type.Literal('TARGETING_TYPE_CONTENT_GENRE'),
          Type.Literal('TARGETING_TYPE_YOUTUBE_VIDEO'),
          Type.Literal('TARGETING_TYPE_YOUTUBE_CHANNEL'),
          Type.Literal('TARGETING_TYPE_SESSION_POSITION'),
        ]),
        assignedTargetingOptionId: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/insertionOrders/:insertionOrderId:listAssignedTargetingOptions',
    tbValidator(
      'param',
      Type.Object({ advertiserId: Type.String(), insertionOrderId: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        filter: Type.Optional(Type.String()),
        orderBy: Type.Optional(Type.String()),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/invoices',
    tbValidator('param', Type.Object({ advertiserId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        issueMonth: Type.Optional(Type.String()),
        loiSapinInvoiceType: Type.Optional(
          Type.Union([
            Type.Literal('LOI_SAPIN_INVOICE_TYPE_UNSPECIFIED'),
            Type.Literal('LOI_SAPIN_INVOICE_TYPE_MEDIA'),
            Type.Literal('LOI_SAPIN_INVOICE_TYPE_PLATFORM'),
          ]),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/invoices:lookupInvoiceCurrency',
    tbValidator('param', Type.Object({ advertiserId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        invoiceMonth: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/lineItems',
    tbValidator('param', Type.Object({ advertiserId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        filter: Type.Optional(Type.String()),
        orderBy: Type.Optional(Type.String()),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/advertisers/:advertiserId/lineItems',
    tbValidator('param', Type.Object({ advertiserId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', LineItemSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/lineItems/:lineItemId',
    tbValidator('param', Type.Object({ advertiserId: Type.String(), lineItemId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/advertisers/:advertiserId/lineItems/:lineItemId',
    tbValidator('param', Type.Object({ advertiserId: Type.String(), lineItemId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/advertisers/:advertiserId/lineItems/:lineItemId',
    tbValidator('param', Type.Object({ advertiserId: Type.String(), lineItemId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        updateMask: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', LineItemSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/lineItems/:lineItemId/targetingTypes/:targetingType/assignedTargetingOptions',
    tbValidator(
      'param',
      Type.Object({
        advertiserId: Type.String(),
        lineItemId: Type.String(),
        targetingType: Type.Union([
          Type.Literal('TARGETING_TYPE_UNSPECIFIED'),
          Type.Literal('TARGETING_TYPE_CHANNEL'),
          Type.Literal('TARGETING_TYPE_APP_CATEGORY'),
          Type.Literal('TARGETING_TYPE_APP'),
          Type.Literal('TARGETING_TYPE_URL'),
          Type.Literal('TARGETING_TYPE_DAY_AND_TIME'),
          Type.Literal('TARGETING_TYPE_AGE_RANGE'),
          Type.Literal('TARGETING_TYPE_REGIONAL_LOCATION_LIST'),
          Type.Literal('TARGETING_TYPE_PROXIMITY_LOCATION_LIST'),
          Type.Literal('TARGETING_TYPE_GENDER'),
          Type.Literal('TARGETING_TYPE_VIDEO_PLAYER_SIZE'),
          Type.Literal('TARGETING_TYPE_USER_REWARDED_CONTENT'),
          Type.Literal('TARGETING_TYPE_PARENTAL_STATUS'),
          Type.Literal('TARGETING_TYPE_CONTENT_INSTREAM_POSITION'),
          Type.Literal('TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION'),
          Type.Literal('TARGETING_TYPE_DEVICE_TYPE'),
          Type.Literal('TARGETING_TYPE_AUDIENCE_GROUP'),
          Type.Literal('TARGETING_TYPE_BROWSER'),
          Type.Literal('TARGETING_TYPE_HOUSEHOLD_INCOME'),
          Type.Literal('TARGETING_TYPE_ON_SCREEN_POSITION'),
          Type.Literal('TARGETING_TYPE_THIRD_PARTY_VERIFIER'),
          Type.Literal('TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION'),
          Type.Literal('TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION'),
          Type.Literal('TARGETING_TYPE_ENVIRONMENT'),
          Type.Literal('TARGETING_TYPE_CARRIER_AND_ISP'),
          Type.Literal('TARGETING_TYPE_OPERATING_SYSTEM'),
          Type.Literal('TARGETING_TYPE_DEVICE_MAKE_MODEL'),
          Type.Literal('TARGETING_TYPE_KEYWORD'),
          Type.Literal('TARGETING_TYPE_NEGATIVE_KEYWORD_LIST'),
          Type.Literal('TARGETING_TYPE_VIEWABILITY'),
          Type.Literal('TARGETING_TYPE_CATEGORY'),
          Type.Literal('TARGETING_TYPE_INVENTORY_SOURCE'),
          Type.Literal('TARGETING_TYPE_LANGUAGE'),
          Type.Literal('TARGETING_TYPE_AUTHORIZED_SELLER_STATUS'),
          Type.Literal('TARGETING_TYPE_GEO_REGION'),
          Type.Literal('TARGETING_TYPE_INVENTORY_SOURCE_GROUP'),
          Type.Literal('TARGETING_TYPE_EXCHANGE'),
          Type.Literal('TARGETING_TYPE_SUB_EXCHANGE'),
          Type.Literal('TARGETING_TYPE_POI'),
          Type.Literal('TARGETING_TYPE_BUSINESS_CHAIN'),
          Type.Literal('TARGETING_TYPE_CONTENT_DURATION'),
          Type.Literal('TARGETING_TYPE_CONTENT_STREAM_TYPE'),
          Type.Literal('TARGETING_TYPE_NATIVE_CONTENT_POSITION'),
          Type.Literal('TARGETING_TYPE_OMID'),
          Type.Literal('TARGETING_TYPE_AUDIO_CONTENT_TYPE'),
          Type.Literal('TARGETING_TYPE_CONTENT_GENRE'),
          Type.Literal('TARGETING_TYPE_YOUTUBE_VIDEO'),
          Type.Literal('TARGETING_TYPE_YOUTUBE_CHANNEL'),
          Type.Literal('TARGETING_TYPE_SESSION_POSITION'),
        ]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        filter: Type.Optional(Type.String()),
        orderBy: Type.Optional(Type.String()),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/advertisers/:advertiserId/lineItems/:lineItemId/targetingTypes/:targetingType/assignedTargetingOptions',
    tbValidator(
      'param',
      Type.Object({
        advertiserId: Type.String(),
        lineItemId: Type.String(),
        targetingType: Type.Union([
          Type.Literal('TARGETING_TYPE_UNSPECIFIED'),
          Type.Literal('TARGETING_TYPE_CHANNEL'),
          Type.Literal('TARGETING_TYPE_APP_CATEGORY'),
          Type.Literal('TARGETING_TYPE_APP'),
          Type.Literal('TARGETING_TYPE_URL'),
          Type.Literal('TARGETING_TYPE_DAY_AND_TIME'),
          Type.Literal('TARGETING_TYPE_AGE_RANGE'),
          Type.Literal('TARGETING_TYPE_REGIONAL_LOCATION_LIST'),
          Type.Literal('TARGETING_TYPE_PROXIMITY_LOCATION_LIST'),
          Type.Literal('TARGETING_TYPE_GENDER'),
          Type.Literal('TARGETING_TYPE_VIDEO_PLAYER_SIZE'),
          Type.Literal('TARGETING_TYPE_USER_REWARDED_CONTENT'),
          Type.Literal('TARGETING_TYPE_PARENTAL_STATUS'),
          Type.Literal('TARGETING_TYPE_CONTENT_INSTREAM_POSITION'),
          Type.Literal('TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION'),
          Type.Literal('TARGETING_TYPE_DEVICE_TYPE'),
          Type.Literal('TARGETING_TYPE_AUDIENCE_GROUP'),
          Type.Literal('TARGETING_TYPE_BROWSER'),
          Type.Literal('TARGETING_TYPE_HOUSEHOLD_INCOME'),
          Type.Literal('TARGETING_TYPE_ON_SCREEN_POSITION'),
          Type.Literal('TARGETING_TYPE_THIRD_PARTY_VERIFIER'),
          Type.Literal('TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION'),
          Type.Literal('TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION'),
          Type.Literal('TARGETING_TYPE_ENVIRONMENT'),
          Type.Literal('TARGETING_TYPE_CARRIER_AND_ISP'),
          Type.Literal('TARGETING_TYPE_OPERATING_SYSTEM'),
          Type.Literal('TARGETING_TYPE_DEVICE_MAKE_MODEL'),
          Type.Literal('TARGETING_TYPE_KEYWORD'),
          Type.Literal('TARGETING_TYPE_NEGATIVE_KEYWORD_LIST'),
          Type.Literal('TARGETING_TYPE_VIEWABILITY'),
          Type.Literal('TARGETING_TYPE_CATEGORY'),
          Type.Literal('TARGETING_TYPE_INVENTORY_SOURCE'),
          Type.Literal('TARGETING_TYPE_LANGUAGE'),
          Type.Literal('TARGETING_TYPE_AUTHORIZED_SELLER_STATUS'),
          Type.Literal('TARGETING_TYPE_GEO_REGION'),
          Type.Literal('TARGETING_TYPE_INVENTORY_SOURCE_GROUP'),
          Type.Literal('TARGETING_TYPE_EXCHANGE'),
          Type.Literal('TARGETING_TYPE_SUB_EXCHANGE'),
          Type.Literal('TARGETING_TYPE_POI'),
          Type.Literal('TARGETING_TYPE_BUSINESS_CHAIN'),
          Type.Literal('TARGETING_TYPE_CONTENT_DURATION'),
          Type.Literal('TARGETING_TYPE_CONTENT_STREAM_TYPE'),
          Type.Literal('TARGETING_TYPE_NATIVE_CONTENT_POSITION'),
          Type.Literal('TARGETING_TYPE_OMID'),
          Type.Literal('TARGETING_TYPE_AUDIO_CONTENT_TYPE'),
          Type.Literal('TARGETING_TYPE_CONTENT_GENRE'),
          Type.Literal('TARGETING_TYPE_YOUTUBE_VIDEO'),
          Type.Literal('TARGETING_TYPE_YOUTUBE_CHANNEL'),
          Type.Literal('TARGETING_TYPE_SESSION_POSITION'),
        ]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', AssignedTargetingOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/lineItems/:lineItemId/targetingTypes/:targetingType/assignedTargetingOptions/:assignedTargetingOptionId',
    tbValidator(
      'param',
      Type.Object({
        advertiserId: Type.String(),
        lineItemId: Type.String(),
        targetingType: Type.Union([
          Type.Literal('TARGETING_TYPE_UNSPECIFIED'),
          Type.Literal('TARGETING_TYPE_CHANNEL'),
          Type.Literal('TARGETING_TYPE_APP_CATEGORY'),
          Type.Literal('TARGETING_TYPE_APP'),
          Type.Literal('TARGETING_TYPE_URL'),
          Type.Literal('TARGETING_TYPE_DAY_AND_TIME'),
          Type.Literal('TARGETING_TYPE_AGE_RANGE'),
          Type.Literal('TARGETING_TYPE_REGIONAL_LOCATION_LIST'),
          Type.Literal('TARGETING_TYPE_PROXIMITY_LOCATION_LIST'),
          Type.Literal('TARGETING_TYPE_GENDER'),
          Type.Literal('TARGETING_TYPE_VIDEO_PLAYER_SIZE'),
          Type.Literal('TARGETING_TYPE_USER_REWARDED_CONTENT'),
          Type.Literal('TARGETING_TYPE_PARENTAL_STATUS'),
          Type.Literal('TARGETING_TYPE_CONTENT_INSTREAM_POSITION'),
          Type.Literal('TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION'),
          Type.Literal('TARGETING_TYPE_DEVICE_TYPE'),
          Type.Literal('TARGETING_TYPE_AUDIENCE_GROUP'),
          Type.Literal('TARGETING_TYPE_BROWSER'),
          Type.Literal('TARGETING_TYPE_HOUSEHOLD_INCOME'),
          Type.Literal('TARGETING_TYPE_ON_SCREEN_POSITION'),
          Type.Literal('TARGETING_TYPE_THIRD_PARTY_VERIFIER'),
          Type.Literal('TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION'),
          Type.Literal('TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION'),
          Type.Literal('TARGETING_TYPE_ENVIRONMENT'),
          Type.Literal('TARGETING_TYPE_CARRIER_AND_ISP'),
          Type.Literal('TARGETING_TYPE_OPERATING_SYSTEM'),
          Type.Literal('TARGETING_TYPE_DEVICE_MAKE_MODEL'),
          Type.Literal('TARGETING_TYPE_KEYWORD'),
          Type.Literal('TARGETING_TYPE_NEGATIVE_KEYWORD_LIST'),
          Type.Literal('TARGETING_TYPE_VIEWABILITY'),
          Type.Literal('TARGETING_TYPE_CATEGORY'),
          Type.Literal('TARGETING_TYPE_INVENTORY_SOURCE'),
          Type.Literal('TARGETING_TYPE_LANGUAGE'),
          Type.Literal('TARGETING_TYPE_AUTHORIZED_SELLER_STATUS'),
          Type.Literal('TARGETING_TYPE_GEO_REGION'),
          Type.Literal('TARGETING_TYPE_INVENTORY_SOURCE_GROUP'),
          Type.Literal('TARGETING_TYPE_EXCHANGE'),
          Type.Literal('TARGETING_TYPE_SUB_EXCHANGE'),
          Type.Literal('TARGETING_TYPE_POI'),
          Type.Literal('TARGETING_TYPE_BUSINESS_CHAIN'),
          Type.Literal('TARGETING_TYPE_CONTENT_DURATION'),
          Type.Literal('TARGETING_TYPE_CONTENT_STREAM_TYPE'),
          Type.Literal('TARGETING_TYPE_NATIVE_CONTENT_POSITION'),
          Type.Literal('TARGETING_TYPE_OMID'),
          Type.Literal('TARGETING_TYPE_AUDIO_CONTENT_TYPE'),
          Type.Literal('TARGETING_TYPE_CONTENT_GENRE'),
          Type.Literal('TARGETING_TYPE_YOUTUBE_VIDEO'),
          Type.Literal('TARGETING_TYPE_YOUTUBE_CHANNEL'),
          Type.Literal('TARGETING_TYPE_SESSION_POSITION'),
        ]),
        assignedTargetingOptionId: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/advertisers/:advertiserId/lineItems/:lineItemId/targetingTypes/:targetingType/assignedTargetingOptions/:assignedTargetingOptionId',
    tbValidator(
      'param',
      Type.Object({
        advertiserId: Type.String(),
        lineItemId: Type.String(),
        targetingType: Type.Union([
          Type.Literal('TARGETING_TYPE_UNSPECIFIED'),
          Type.Literal('TARGETING_TYPE_CHANNEL'),
          Type.Literal('TARGETING_TYPE_APP_CATEGORY'),
          Type.Literal('TARGETING_TYPE_APP'),
          Type.Literal('TARGETING_TYPE_URL'),
          Type.Literal('TARGETING_TYPE_DAY_AND_TIME'),
          Type.Literal('TARGETING_TYPE_AGE_RANGE'),
          Type.Literal('TARGETING_TYPE_REGIONAL_LOCATION_LIST'),
          Type.Literal('TARGETING_TYPE_PROXIMITY_LOCATION_LIST'),
          Type.Literal('TARGETING_TYPE_GENDER'),
          Type.Literal('TARGETING_TYPE_VIDEO_PLAYER_SIZE'),
          Type.Literal('TARGETING_TYPE_USER_REWARDED_CONTENT'),
          Type.Literal('TARGETING_TYPE_PARENTAL_STATUS'),
          Type.Literal('TARGETING_TYPE_CONTENT_INSTREAM_POSITION'),
          Type.Literal('TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION'),
          Type.Literal('TARGETING_TYPE_DEVICE_TYPE'),
          Type.Literal('TARGETING_TYPE_AUDIENCE_GROUP'),
          Type.Literal('TARGETING_TYPE_BROWSER'),
          Type.Literal('TARGETING_TYPE_HOUSEHOLD_INCOME'),
          Type.Literal('TARGETING_TYPE_ON_SCREEN_POSITION'),
          Type.Literal('TARGETING_TYPE_THIRD_PARTY_VERIFIER'),
          Type.Literal('TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION'),
          Type.Literal('TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION'),
          Type.Literal('TARGETING_TYPE_ENVIRONMENT'),
          Type.Literal('TARGETING_TYPE_CARRIER_AND_ISP'),
          Type.Literal('TARGETING_TYPE_OPERATING_SYSTEM'),
          Type.Literal('TARGETING_TYPE_DEVICE_MAKE_MODEL'),
          Type.Literal('TARGETING_TYPE_KEYWORD'),
          Type.Literal('TARGETING_TYPE_NEGATIVE_KEYWORD_LIST'),
          Type.Literal('TARGETING_TYPE_VIEWABILITY'),
          Type.Literal('TARGETING_TYPE_CATEGORY'),
          Type.Literal('TARGETING_TYPE_INVENTORY_SOURCE'),
          Type.Literal('TARGETING_TYPE_LANGUAGE'),
          Type.Literal('TARGETING_TYPE_AUTHORIZED_SELLER_STATUS'),
          Type.Literal('TARGETING_TYPE_GEO_REGION'),
          Type.Literal('TARGETING_TYPE_INVENTORY_SOURCE_GROUP'),
          Type.Literal('TARGETING_TYPE_EXCHANGE'),
          Type.Literal('TARGETING_TYPE_SUB_EXCHANGE'),
          Type.Literal('TARGETING_TYPE_POI'),
          Type.Literal('TARGETING_TYPE_BUSINESS_CHAIN'),
          Type.Literal('TARGETING_TYPE_CONTENT_DURATION'),
          Type.Literal('TARGETING_TYPE_CONTENT_STREAM_TYPE'),
          Type.Literal('TARGETING_TYPE_NATIVE_CONTENT_POSITION'),
          Type.Literal('TARGETING_TYPE_OMID'),
          Type.Literal('TARGETING_TYPE_AUDIO_CONTENT_TYPE'),
          Type.Literal('TARGETING_TYPE_CONTENT_GENRE'),
          Type.Literal('TARGETING_TYPE_YOUTUBE_VIDEO'),
          Type.Literal('TARGETING_TYPE_YOUTUBE_CHANNEL'),
          Type.Literal('TARGETING_TYPE_SESSION_POSITION'),
        ]),
        assignedTargetingOptionId: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/advertisers/:advertiserId/lineItems/:lineItemId:duplicate',
    tbValidator('param', Type.Object({ advertiserId: Type.String(), lineItemId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', DuplicateLineItemRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/advertisers/:advertiserId/lineItems:bulkEditAssignedTargetingOptions',
    tbValidator('param', Type.Object({ advertiserId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', BulkEditAssignedTargetingOptionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/lineItems:bulkListAssignedTargetingOptions',
    tbValidator('param', Type.Object({ advertiserId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        filter: Type.Optional(Type.String()),
        lineItemIds: Type.Optional(Type.Array(Type.String())),
        orderBy: Type.Optional(Type.String()),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/advertisers/:advertiserId/lineItems:bulkUpdate',
    tbValidator('param', Type.Object({ advertiserId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', BulkUpdateLineItemsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/advertisers/:advertiserId/lineItems:generateDefault',
    tbValidator('param', Type.Object({ advertiserId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', GenerateDefaultLineItemRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/locationLists',
    tbValidator('param', Type.Object({ advertiserId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        filter: Type.Optional(Type.String()),
        orderBy: Type.Optional(Type.String()),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/advertisers/:advertiserId/locationLists',
    tbValidator('param', Type.Object({ advertiserId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', LocationListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/advertisers/:advertiserId/locationLists/:locationListId',
    tbValidator(
      'param',
      Type.Object({ advertiserId: Type.String(), locationListId: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        updateMask: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', LocationListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/locationLists/:locationListId/assignedLocations',
    tbValidator(
      'param',
      Type.Object({ advertiserId: Type.String(), locationListId: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        filter: Type.Optional(Type.String()),
        orderBy: Type.Optional(Type.String()),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/advertisers/:advertiserId/locationLists/:locationListId/assignedLocations',
    tbValidator(
      'param',
      Type.Object({ advertiserId: Type.String(), locationListId: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', AssignedLocationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/advertisers/:advertiserId/locationLists/:locationListId/assignedLocations/:assignedLocationId',
    tbValidator(
      'param',
      Type.Object({
        advertiserId: Type.String(),
        locationListId: Type.String(),
        assignedLocationId: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/advertisers/:advertiserId/locationLists/:locationListId/assignedLocations:bulkEdit',
    tbValidator(
      'param',
      Type.Object({ advertiserId: Type.String(), locationListId: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', BulkEditAssignedLocationsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/manualTriggers',
    tbValidator('param', Type.Object({ advertiserId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        filter: Type.Optional(Type.String()),
        orderBy: Type.Optional(Type.String()),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/advertisers/:advertiserId/manualTriggers',
    tbValidator('param', Type.Object({ advertiserId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', ManualTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/manualTriggers/:triggerId',
    tbValidator('param', Type.Object({ advertiserId: Type.String(), triggerId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/advertisers/:advertiserId/manualTriggers/:triggerId',
    tbValidator('param', Type.Object({ advertiserId: Type.String(), triggerId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        updateMask: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', ManualTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/advertisers/:advertiserId/manualTriggers/:triggerId:activate',
    tbValidator('param', Type.Object({ advertiserId: Type.String(), triggerId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', ActivateManualTriggerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/advertisers/:advertiserId/manualTriggers/:triggerId:deactivate',
    tbValidator('param', Type.Object({ advertiserId: Type.String(), triggerId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', DeactivateManualTriggerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/negativeKeywordLists',
    tbValidator('param', Type.Object({ advertiserId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/advertisers/:advertiserId/negativeKeywordLists',
    tbValidator('param', Type.Object({ advertiserId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', NegativeKeywordListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/advertisers/:advertiserId/negativeKeywordLists/:negativeKeywordListId',
    tbValidator(
      'param',
      Type.Object({ advertiserId: Type.String(), negativeKeywordListId: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        updateMask: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', NegativeKeywordListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/negativeKeywordLists/:negativeKeywordListId/negativeKeywords',
    tbValidator(
      'param',
      Type.Object({ advertiserId: Type.String(), negativeKeywordListId: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        filter: Type.Optional(Type.String()),
        orderBy: Type.Optional(Type.String()),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/advertisers/:advertiserId/negativeKeywordLists/:negativeKeywordListId/negativeKeywords/:keywordValue',
    tbValidator(
      'param',
      Type.Object({
        advertiserId: Type.String(),
        negativeKeywordListId: Type.String(),
        keywordValue: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/advertisers/:advertiserId/negativeKeywordLists/:negativeKeywordListId/negativeKeywords:bulkEdit',
    tbValidator(
      'param',
      Type.Object({ advertiserId: Type.String(), negativeKeywordListId: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', BulkEditNegativeKeywordsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/advertisers/:advertiserId/negativeKeywordLists/:negativeKeywordListId/negativeKeywords:replace',
    tbValidator(
      'param',
      Type.Object({ advertiserId: Type.String(), negativeKeywordListId: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', ReplaceNegativeKeywordsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/targetingTypes/:targetingType/assignedTargetingOptions',
    tbValidator(
      'param',
      Type.Object({
        advertiserId: Type.String(),
        targetingType: Type.Union([
          Type.Literal('TARGETING_TYPE_UNSPECIFIED'),
          Type.Literal('TARGETING_TYPE_CHANNEL'),
          Type.Literal('TARGETING_TYPE_APP_CATEGORY'),
          Type.Literal('TARGETING_TYPE_APP'),
          Type.Literal('TARGETING_TYPE_URL'),
          Type.Literal('TARGETING_TYPE_DAY_AND_TIME'),
          Type.Literal('TARGETING_TYPE_AGE_RANGE'),
          Type.Literal('TARGETING_TYPE_REGIONAL_LOCATION_LIST'),
          Type.Literal('TARGETING_TYPE_PROXIMITY_LOCATION_LIST'),
          Type.Literal('TARGETING_TYPE_GENDER'),
          Type.Literal('TARGETING_TYPE_VIDEO_PLAYER_SIZE'),
          Type.Literal('TARGETING_TYPE_USER_REWARDED_CONTENT'),
          Type.Literal('TARGETING_TYPE_PARENTAL_STATUS'),
          Type.Literal('TARGETING_TYPE_CONTENT_INSTREAM_POSITION'),
          Type.Literal('TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION'),
          Type.Literal('TARGETING_TYPE_DEVICE_TYPE'),
          Type.Literal('TARGETING_TYPE_AUDIENCE_GROUP'),
          Type.Literal('TARGETING_TYPE_BROWSER'),
          Type.Literal('TARGETING_TYPE_HOUSEHOLD_INCOME'),
          Type.Literal('TARGETING_TYPE_ON_SCREEN_POSITION'),
          Type.Literal('TARGETING_TYPE_THIRD_PARTY_VERIFIER'),
          Type.Literal('TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION'),
          Type.Literal('TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION'),
          Type.Literal('TARGETING_TYPE_ENVIRONMENT'),
          Type.Literal('TARGETING_TYPE_CARRIER_AND_ISP'),
          Type.Literal('TARGETING_TYPE_OPERATING_SYSTEM'),
          Type.Literal('TARGETING_TYPE_DEVICE_MAKE_MODEL'),
          Type.Literal('TARGETING_TYPE_KEYWORD'),
          Type.Literal('TARGETING_TYPE_NEGATIVE_KEYWORD_LIST'),
          Type.Literal('TARGETING_TYPE_VIEWABILITY'),
          Type.Literal('TARGETING_TYPE_CATEGORY'),
          Type.Literal('TARGETING_TYPE_INVENTORY_SOURCE'),
          Type.Literal('TARGETING_TYPE_LANGUAGE'),
          Type.Literal('TARGETING_TYPE_AUTHORIZED_SELLER_STATUS'),
          Type.Literal('TARGETING_TYPE_GEO_REGION'),
          Type.Literal('TARGETING_TYPE_INVENTORY_SOURCE_GROUP'),
          Type.Literal('TARGETING_TYPE_EXCHANGE'),
          Type.Literal('TARGETING_TYPE_SUB_EXCHANGE'),
          Type.Literal('TARGETING_TYPE_POI'),
          Type.Literal('TARGETING_TYPE_BUSINESS_CHAIN'),
          Type.Literal('TARGETING_TYPE_CONTENT_DURATION'),
          Type.Literal('TARGETING_TYPE_CONTENT_STREAM_TYPE'),
          Type.Literal('TARGETING_TYPE_NATIVE_CONTENT_POSITION'),
          Type.Literal('TARGETING_TYPE_OMID'),
          Type.Literal('TARGETING_TYPE_AUDIO_CONTENT_TYPE'),
          Type.Literal('TARGETING_TYPE_CONTENT_GENRE'),
          Type.Literal('TARGETING_TYPE_YOUTUBE_VIDEO'),
          Type.Literal('TARGETING_TYPE_YOUTUBE_CHANNEL'),
          Type.Literal('TARGETING_TYPE_SESSION_POSITION'),
        ]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        filter: Type.Optional(Type.String()),
        orderBy: Type.Optional(Type.String()),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/advertisers/:advertiserId/targetingTypes/:targetingType/assignedTargetingOptions',
    tbValidator(
      'param',
      Type.Object({
        advertiserId: Type.String(),
        targetingType: Type.Union([
          Type.Literal('TARGETING_TYPE_UNSPECIFIED'),
          Type.Literal('TARGETING_TYPE_CHANNEL'),
          Type.Literal('TARGETING_TYPE_APP_CATEGORY'),
          Type.Literal('TARGETING_TYPE_APP'),
          Type.Literal('TARGETING_TYPE_URL'),
          Type.Literal('TARGETING_TYPE_DAY_AND_TIME'),
          Type.Literal('TARGETING_TYPE_AGE_RANGE'),
          Type.Literal('TARGETING_TYPE_REGIONAL_LOCATION_LIST'),
          Type.Literal('TARGETING_TYPE_PROXIMITY_LOCATION_LIST'),
          Type.Literal('TARGETING_TYPE_GENDER'),
          Type.Literal('TARGETING_TYPE_VIDEO_PLAYER_SIZE'),
          Type.Literal('TARGETING_TYPE_USER_REWARDED_CONTENT'),
          Type.Literal('TARGETING_TYPE_PARENTAL_STATUS'),
          Type.Literal('TARGETING_TYPE_CONTENT_INSTREAM_POSITION'),
          Type.Literal('TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION'),
          Type.Literal('TARGETING_TYPE_DEVICE_TYPE'),
          Type.Literal('TARGETING_TYPE_AUDIENCE_GROUP'),
          Type.Literal('TARGETING_TYPE_BROWSER'),
          Type.Literal('TARGETING_TYPE_HOUSEHOLD_INCOME'),
          Type.Literal('TARGETING_TYPE_ON_SCREEN_POSITION'),
          Type.Literal('TARGETING_TYPE_THIRD_PARTY_VERIFIER'),
          Type.Literal('TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION'),
          Type.Literal('TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION'),
          Type.Literal('TARGETING_TYPE_ENVIRONMENT'),
          Type.Literal('TARGETING_TYPE_CARRIER_AND_ISP'),
          Type.Literal('TARGETING_TYPE_OPERATING_SYSTEM'),
          Type.Literal('TARGETING_TYPE_DEVICE_MAKE_MODEL'),
          Type.Literal('TARGETING_TYPE_KEYWORD'),
          Type.Literal('TARGETING_TYPE_NEGATIVE_KEYWORD_LIST'),
          Type.Literal('TARGETING_TYPE_VIEWABILITY'),
          Type.Literal('TARGETING_TYPE_CATEGORY'),
          Type.Literal('TARGETING_TYPE_INVENTORY_SOURCE'),
          Type.Literal('TARGETING_TYPE_LANGUAGE'),
          Type.Literal('TARGETING_TYPE_AUTHORIZED_SELLER_STATUS'),
          Type.Literal('TARGETING_TYPE_GEO_REGION'),
          Type.Literal('TARGETING_TYPE_INVENTORY_SOURCE_GROUP'),
          Type.Literal('TARGETING_TYPE_EXCHANGE'),
          Type.Literal('TARGETING_TYPE_SUB_EXCHANGE'),
          Type.Literal('TARGETING_TYPE_POI'),
          Type.Literal('TARGETING_TYPE_BUSINESS_CHAIN'),
          Type.Literal('TARGETING_TYPE_CONTENT_DURATION'),
          Type.Literal('TARGETING_TYPE_CONTENT_STREAM_TYPE'),
          Type.Literal('TARGETING_TYPE_NATIVE_CONTENT_POSITION'),
          Type.Literal('TARGETING_TYPE_OMID'),
          Type.Literal('TARGETING_TYPE_AUDIO_CONTENT_TYPE'),
          Type.Literal('TARGETING_TYPE_CONTENT_GENRE'),
          Type.Literal('TARGETING_TYPE_YOUTUBE_VIDEO'),
          Type.Literal('TARGETING_TYPE_YOUTUBE_CHANNEL'),
          Type.Literal('TARGETING_TYPE_SESSION_POSITION'),
        ]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', AssignedTargetingOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/targetingTypes/:targetingType/assignedTargetingOptions/:assignedTargetingOptionId',
    tbValidator(
      'param',
      Type.Object({
        advertiserId: Type.String(),
        targetingType: Type.Union([
          Type.Literal('TARGETING_TYPE_UNSPECIFIED'),
          Type.Literal('TARGETING_TYPE_CHANNEL'),
          Type.Literal('TARGETING_TYPE_APP_CATEGORY'),
          Type.Literal('TARGETING_TYPE_APP'),
          Type.Literal('TARGETING_TYPE_URL'),
          Type.Literal('TARGETING_TYPE_DAY_AND_TIME'),
          Type.Literal('TARGETING_TYPE_AGE_RANGE'),
          Type.Literal('TARGETING_TYPE_REGIONAL_LOCATION_LIST'),
          Type.Literal('TARGETING_TYPE_PROXIMITY_LOCATION_LIST'),
          Type.Literal('TARGETING_TYPE_GENDER'),
          Type.Literal('TARGETING_TYPE_VIDEO_PLAYER_SIZE'),
          Type.Literal('TARGETING_TYPE_USER_REWARDED_CONTENT'),
          Type.Literal('TARGETING_TYPE_PARENTAL_STATUS'),
          Type.Literal('TARGETING_TYPE_CONTENT_INSTREAM_POSITION'),
          Type.Literal('TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION'),
          Type.Literal('TARGETING_TYPE_DEVICE_TYPE'),
          Type.Literal('TARGETING_TYPE_AUDIENCE_GROUP'),
          Type.Literal('TARGETING_TYPE_BROWSER'),
          Type.Literal('TARGETING_TYPE_HOUSEHOLD_INCOME'),
          Type.Literal('TARGETING_TYPE_ON_SCREEN_POSITION'),
          Type.Literal('TARGETING_TYPE_THIRD_PARTY_VERIFIER'),
          Type.Literal('TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION'),
          Type.Literal('TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION'),
          Type.Literal('TARGETING_TYPE_ENVIRONMENT'),
          Type.Literal('TARGETING_TYPE_CARRIER_AND_ISP'),
          Type.Literal('TARGETING_TYPE_OPERATING_SYSTEM'),
          Type.Literal('TARGETING_TYPE_DEVICE_MAKE_MODEL'),
          Type.Literal('TARGETING_TYPE_KEYWORD'),
          Type.Literal('TARGETING_TYPE_NEGATIVE_KEYWORD_LIST'),
          Type.Literal('TARGETING_TYPE_VIEWABILITY'),
          Type.Literal('TARGETING_TYPE_CATEGORY'),
          Type.Literal('TARGETING_TYPE_INVENTORY_SOURCE'),
          Type.Literal('TARGETING_TYPE_LANGUAGE'),
          Type.Literal('TARGETING_TYPE_AUTHORIZED_SELLER_STATUS'),
          Type.Literal('TARGETING_TYPE_GEO_REGION'),
          Type.Literal('TARGETING_TYPE_INVENTORY_SOURCE_GROUP'),
          Type.Literal('TARGETING_TYPE_EXCHANGE'),
          Type.Literal('TARGETING_TYPE_SUB_EXCHANGE'),
          Type.Literal('TARGETING_TYPE_POI'),
          Type.Literal('TARGETING_TYPE_BUSINESS_CHAIN'),
          Type.Literal('TARGETING_TYPE_CONTENT_DURATION'),
          Type.Literal('TARGETING_TYPE_CONTENT_STREAM_TYPE'),
          Type.Literal('TARGETING_TYPE_NATIVE_CONTENT_POSITION'),
          Type.Literal('TARGETING_TYPE_OMID'),
          Type.Literal('TARGETING_TYPE_AUDIO_CONTENT_TYPE'),
          Type.Literal('TARGETING_TYPE_CONTENT_GENRE'),
          Type.Literal('TARGETING_TYPE_YOUTUBE_VIDEO'),
          Type.Literal('TARGETING_TYPE_YOUTUBE_CHANNEL'),
          Type.Literal('TARGETING_TYPE_SESSION_POSITION'),
        ]),
        assignedTargetingOptionId: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/advertisers/:advertiserId/targetingTypes/:targetingType/assignedTargetingOptions/:assignedTargetingOptionId',
    tbValidator(
      'param',
      Type.Object({
        advertiserId: Type.String(),
        targetingType: Type.Union([
          Type.Literal('TARGETING_TYPE_UNSPECIFIED'),
          Type.Literal('TARGETING_TYPE_CHANNEL'),
          Type.Literal('TARGETING_TYPE_APP_CATEGORY'),
          Type.Literal('TARGETING_TYPE_APP'),
          Type.Literal('TARGETING_TYPE_URL'),
          Type.Literal('TARGETING_TYPE_DAY_AND_TIME'),
          Type.Literal('TARGETING_TYPE_AGE_RANGE'),
          Type.Literal('TARGETING_TYPE_REGIONAL_LOCATION_LIST'),
          Type.Literal('TARGETING_TYPE_PROXIMITY_LOCATION_LIST'),
          Type.Literal('TARGETING_TYPE_GENDER'),
          Type.Literal('TARGETING_TYPE_VIDEO_PLAYER_SIZE'),
          Type.Literal('TARGETING_TYPE_USER_REWARDED_CONTENT'),
          Type.Literal('TARGETING_TYPE_PARENTAL_STATUS'),
          Type.Literal('TARGETING_TYPE_CONTENT_INSTREAM_POSITION'),
          Type.Literal('TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION'),
          Type.Literal('TARGETING_TYPE_DEVICE_TYPE'),
          Type.Literal('TARGETING_TYPE_AUDIENCE_GROUP'),
          Type.Literal('TARGETING_TYPE_BROWSER'),
          Type.Literal('TARGETING_TYPE_HOUSEHOLD_INCOME'),
          Type.Literal('TARGETING_TYPE_ON_SCREEN_POSITION'),
          Type.Literal('TARGETING_TYPE_THIRD_PARTY_VERIFIER'),
          Type.Literal('TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION'),
          Type.Literal('TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION'),
          Type.Literal('TARGETING_TYPE_ENVIRONMENT'),
          Type.Literal('TARGETING_TYPE_CARRIER_AND_ISP'),
          Type.Literal('TARGETING_TYPE_OPERATING_SYSTEM'),
          Type.Literal('TARGETING_TYPE_DEVICE_MAKE_MODEL'),
          Type.Literal('TARGETING_TYPE_KEYWORD'),
          Type.Literal('TARGETING_TYPE_NEGATIVE_KEYWORD_LIST'),
          Type.Literal('TARGETING_TYPE_VIEWABILITY'),
          Type.Literal('TARGETING_TYPE_CATEGORY'),
          Type.Literal('TARGETING_TYPE_INVENTORY_SOURCE'),
          Type.Literal('TARGETING_TYPE_LANGUAGE'),
          Type.Literal('TARGETING_TYPE_AUTHORIZED_SELLER_STATUS'),
          Type.Literal('TARGETING_TYPE_GEO_REGION'),
          Type.Literal('TARGETING_TYPE_INVENTORY_SOURCE_GROUP'),
          Type.Literal('TARGETING_TYPE_EXCHANGE'),
          Type.Literal('TARGETING_TYPE_SUB_EXCHANGE'),
          Type.Literal('TARGETING_TYPE_POI'),
          Type.Literal('TARGETING_TYPE_BUSINESS_CHAIN'),
          Type.Literal('TARGETING_TYPE_CONTENT_DURATION'),
          Type.Literal('TARGETING_TYPE_CONTENT_STREAM_TYPE'),
          Type.Literal('TARGETING_TYPE_NATIVE_CONTENT_POSITION'),
          Type.Literal('TARGETING_TYPE_OMID'),
          Type.Literal('TARGETING_TYPE_AUDIO_CONTENT_TYPE'),
          Type.Literal('TARGETING_TYPE_CONTENT_GENRE'),
          Type.Literal('TARGETING_TYPE_YOUTUBE_VIDEO'),
          Type.Literal('TARGETING_TYPE_YOUTUBE_CHANNEL'),
          Type.Literal('TARGETING_TYPE_SESSION_POSITION'),
        ]),
        assignedTargetingOptionId: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/youtubeAdGroupAds',
    tbValidator('param', Type.Object({ advertiserId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        filter: Type.Optional(Type.String()),
        orderBy: Type.Optional(Type.String()),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/youtubeAdGroupAds/:youtubeAdGroupAdId',
    tbValidator(
      'param',
      Type.Object({ advertiserId: Type.String(), youtubeAdGroupAdId: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/youtubeAdGroups',
    tbValidator('param', Type.Object({ advertiserId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        filter: Type.Optional(Type.String()),
        orderBy: Type.Optional(Type.String()),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/youtubeAdGroups/:youtubeAdGroupId',
    tbValidator(
      'param',
      Type.Object({ advertiserId: Type.String(), youtubeAdGroupId: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/youtubeAdGroups/:youtubeAdGroupId/targetingTypes/:targetingType/assignedTargetingOptions',
    tbValidator(
      'param',
      Type.Object({
        advertiserId: Type.String(),
        youtubeAdGroupId: Type.String(),
        targetingType: Type.Union([
          Type.Literal('TARGETING_TYPE_UNSPECIFIED'),
          Type.Literal('TARGETING_TYPE_CHANNEL'),
          Type.Literal('TARGETING_TYPE_APP_CATEGORY'),
          Type.Literal('TARGETING_TYPE_APP'),
          Type.Literal('TARGETING_TYPE_URL'),
          Type.Literal('TARGETING_TYPE_DAY_AND_TIME'),
          Type.Literal('TARGETING_TYPE_AGE_RANGE'),
          Type.Literal('TARGETING_TYPE_REGIONAL_LOCATION_LIST'),
          Type.Literal('TARGETING_TYPE_PROXIMITY_LOCATION_LIST'),
          Type.Literal('TARGETING_TYPE_GENDER'),
          Type.Literal('TARGETING_TYPE_VIDEO_PLAYER_SIZE'),
          Type.Literal('TARGETING_TYPE_USER_REWARDED_CONTENT'),
          Type.Literal('TARGETING_TYPE_PARENTAL_STATUS'),
          Type.Literal('TARGETING_TYPE_CONTENT_INSTREAM_POSITION'),
          Type.Literal('TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION'),
          Type.Literal('TARGETING_TYPE_DEVICE_TYPE'),
          Type.Literal('TARGETING_TYPE_AUDIENCE_GROUP'),
          Type.Literal('TARGETING_TYPE_BROWSER'),
          Type.Literal('TARGETING_TYPE_HOUSEHOLD_INCOME'),
          Type.Literal('TARGETING_TYPE_ON_SCREEN_POSITION'),
          Type.Literal('TARGETING_TYPE_THIRD_PARTY_VERIFIER'),
          Type.Literal('TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION'),
          Type.Literal('TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION'),
          Type.Literal('TARGETING_TYPE_ENVIRONMENT'),
          Type.Literal('TARGETING_TYPE_CARRIER_AND_ISP'),
          Type.Literal('TARGETING_TYPE_OPERATING_SYSTEM'),
          Type.Literal('TARGETING_TYPE_DEVICE_MAKE_MODEL'),
          Type.Literal('TARGETING_TYPE_KEYWORD'),
          Type.Literal('TARGETING_TYPE_NEGATIVE_KEYWORD_LIST'),
          Type.Literal('TARGETING_TYPE_VIEWABILITY'),
          Type.Literal('TARGETING_TYPE_CATEGORY'),
          Type.Literal('TARGETING_TYPE_INVENTORY_SOURCE'),
          Type.Literal('TARGETING_TYPE_LANGUAGE'),
          Type.Literal('TARGETING_TYPE_AUTHORIZED_SELLER_STATUS'),
          Type.Literal('TARGETING_TYPE_GEO_REGION'),
          Type.Literal('TARGETING_TYPE_INVENTORY_SOURCE_GROUP'),
          Type.Literal('TARGETING_TYPE_EXCHANGE'),
          Type.Literal('TARGETING_TYPE_SUB_EXCHANGE'),
          Type.Literal('TARGETING_TYPE_POI'),
          Type.Literal('TARGETING_TYPE_BUSINESS_CHAIN'),
          Type.Literal('TARGETING_TYPE_CONTENT_DURATION'),
          Type.Literal('TARGETING_TYPE_CONTENT_STREAM_TYPE'),
          Type.Literal('TARGETING_TYPE_NATIVE_CONTENT_POSITION'),
          Type.Literal('TARGETING_TYPE_OMID'),
          Type.Literal('TARGETING_TYPE_AUDIO_CONTENT_TYPE'),
          Type.Literal('TARGETING_TYPE_CONTENT_GENRE'),
          Type.Literal('TARGETING_TYPE_YOUTUBE_VIDEO'),
          Type.Literal('TARGETING_TYPE_YOUTUBE_CHANNEL'),
          Type.Literal('TARGETING_TYPE_SESSION_POSITION'),
        ]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        filter: Type.Optional(Type.String()),
        orderBy: Type.Optional(Type.String()),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/youtubeAdGroups/:youtubeAdGroupId/targetingTypes/:targetingType/assignedTargetingOptions/:assignedTargetingOptionId',
    tbValidator(
      'param',
      Type.Object({
        advertiserId: Type.String(),
        youtubeAdGroupId: Type.String(),
        targetingType: Type.Union([
          Type.Literal('TARGETING_TYPE_UNSPECIFIED'),
          Type.Literal('TARGETING_TYPE_CHANNEL'),
          Type.Literal('TARGETING_TYPE_APP_CATEGORY'),
          Type.Literal('TARGETING_TYPE_APP'),
          Type.Literal('TARGETING_TYPE_URL'),
          Type.Literal('TARGETING_TYPE_DAY_AND_TIME'),
          Type.Literal('TARGETING_TYPE_AGE_RANGE'),
          Type.Literal('TARGETING_TYPE_REGIONAL_LOCATION_LIST'),
          Type.Literal('TARGETING_TYPE_PROXIMITY_LOCATION_LIST'),
          Type.Literal('TARGETING_TYPE_GENDER'),
          Type.Literal('TARGETING_TYPE_VIDEO_PLAYER_SIZE'),
          Type.Literal('TARGETING_TYPE_USER_REWARDED_CONTENT'),
          Type.Literal('TARGETING_TYPE_PARENTAL_STATUS'),
          Type.Literal('TARGETING_TYPE_CONTENT_INSTREAM_POSITION'),
          Type.Literal('TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION'),
          Type.Literal('TARGETING_TYPE_DEVICE_TYPE'),
          Type.Literal('TARGETING_TYPE_AUDIENCE_GROUP'),
          Type.Literal('TARGETING_TYPE_BROWSER'),
          Type.Literal('TARGETING_TYPE_HOUSEHOLD_INCOME'),
          Type.Literal('TARGETING_TYPE_ON_SCREEN_POSITION'),
          Type.Literal('TARGETING_TYPE_THIRD_PARTY_VERIFIER'),
          Type.Literal('TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION'),
          Type.Literal('TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION'),
          Type.Literal('TARGETING_TYPE_ENVIRONMENT'),
          Type.Literal('TARGETING_TYPE_CARRIER_AND_ISP'),
          Type.Literal('TARGETING_TYPE_OPERATING_SYSTEM'),
          Type.Literal('TARGETING_TYPE_DEVICE_MAKE_MODEL'),
          Type.Literal('TARGETING_TYPE_KEYWORD'),
          Type.Literal('TARGETING_TYPE_NEGATIVE_KEYWORD_LIST'),
          Type.Literal('TARGETING_TYPE_VIEWABILITY'),
          Type.Literal('TARGETING_TYPE_CATEGORY'),
          Type.Literal('TARGETING_TYPE_INVENTORY_SOURCE'),
          Type.Literal('TARGETING_TYPE_LANGUAGE'),
          Type.Literal('TARGETING_TYPE_AUTHORIZED_SELLER_STATUS'),
          Type.Literal('TARGETING_TYPE_GEO_REGION'),
          Type.Literal('TARGETING_TYPE_INVENTORY_SOURCE_GROUP'),
          Type.Literal('TARGETING_TYPE_EXCHANGE'),
          Type.Literal('TARGETING_TYPE_SUB_EXCHANGE'),
          Type.Literal('TARGETING_TYPE_POI'),
          Type.Literal('TARGETING_TYPE_BUSINESS_CHAIN'),
          Type.Literal('TARGETING_TYPE_CONTENT_DURATION'),
          Type.Literal('TARGETING_TYPE_CONTENT_STREAM_TYPE'),
          Type.Literal('TARGETING_TYPE_NATIVE_CONTENT_POSITION'),
          Type.Literal('TARGETING_TYPE_OMID'),
          Type.Literal('TARGETING_TYPE_AUDIO_CONTENT_TYPE'),
          Type.Literal('TARGETING_TYPE_CONTENT_GENRE'),
          Type.Literal('TARGETING_TYPE_YOUTUBE_VIDEO'),
          Type.Literal('TARGETING_TYPE_YOUTUBE_CHANNEL'),
          Type.Literal('TARGETING_TYPE_SESSION_POSITION'),
        ]),
        assignedTargetingOptionId: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/youtubeAdGroups:bulkListAdGroupAssignedTargetingOptions',
    tbValidator('param', Type.Object({ advertiserId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        filter: Type.Optional(Type.String()),
        orderBy: Type.Optional(Type.String()),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
        youtubeAdGroupIds: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId:audit',
    tbValidator('param', Type.Object({ advertiserId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        readMask: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/advertisers/:advertiserId:editAssignedTargetingOptions',
    tbValidator('param', Type.Object({ advertiserId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', BulkEditAdvertiserAssignedTargetingOptionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId:listAssignedTargetingOptions',
    tbValidator('param', Type.Object({ advertiserId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        filter: Type.Optional(Type.String()),
        orderBy: Type.Optional(Type.String()),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/combinedAudiences',
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        advertiserId: Type.Optional(Type.String()),
        filter: Type.Optional(Type.String()),
        orderBy: Type.Optional(Type.String()),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
        partnerId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/combinedAudiences/:combinedAudienceId',
    tbValidator('param', Type.Object({ combinedAudienceId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        advertiserId: Type.Optional(Type.String()),
        partnerId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customBiddingAlgorithms',
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        advertiserId: Type.Optional(Type.String()),
        filter: Type.Optional(Type.String()),
        orderBy: Type.Optional(Type.String()),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
        partnerId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customBiddingAlgorithms',
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', CustomBiddingAlgorithmSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customBiddingAlgorithms/:customBiddingAlgorithmId',
    tbValidator('param', Type.Object({ customBiddingAlgorithmId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        advertiserId: Type.Optional(Type.String()),
        partnerId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/customBiddingAlgorithms/:customBiddingAlgorithmId',
    tbValidator('param', Type.Object({ customBiddingAlgorithmId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        updateMask: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', CustomBiddingAlgorithmSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customBiddingAlgorithms/:customBiddingAlgorithmId/scripts',
    tbValidator('param', Type.Object({ customBiddingAlgorithmId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        advertiserId: Type.Optional(Type.String()),
        orderBy: Type.Optional(Type.String()),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
        partnerId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customBiddingAlgorithms/:customBiddingAlgorithmId/scripts',
    tbValidator('param', Type.Object({ customBiddingAlgorithmId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        advertiserId: Type.Optional(Type.String()),
        partnerId: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', CustomBiddingScriptSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customBiddingAlgorithms/:customBiddingAlgorithmId/scripts/:customBiddingScriptId',
    tbValidator(
      'param',
      Type.Object({
        customBiddingAlgorithmId: Type.String(),
        customBiddingScriptId: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        advertiserId: Type.Optional(Type.String()),
        partnerId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customBiddingAlgorithms/:customBiddingAlgorithmId:uploadScript',
    tbValidator('param', Type.Object({ customBiddingAlgorithmId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        advertiserId: Type.Optional(Type.String()),
        partnerId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customLists',
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        advertiserId: Type.Optional(Type.String()),
        filter: Type.Optional(Type.String()),
        orderBy: Type.Optional(Type.String()),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customLists/:customListId',
    tbValidator('param', Type.Object({ customListId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        advertiserId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/firstAndThirdPartyAudiences',
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        advertiserId: Type.Optional(Type.String()),
        filter: Type.Optional(Type.String()),
        orderBy: Type.Optional(Type.String()),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
        partnerId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/firstAndThirdPartyAudiences',
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        advertiserId: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', FirstAndThirdPartyAudienceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/firstAndThirdPartyAudiences/:firstAndThirdPartyAudienceId',
    tbValidator('param', Type.Object({ firstAndThirdPartyAudienceId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        advertiserId: Type.Optional(Type.String()),
        partnerId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/firstAndThirdPartyAudiences/:firstAndThirdPartyAudienceId',
    tbValidator('param', Type.Object({ firstAndThirdPartyAudienceId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        advertiserId: Type.Optional(Type.String()),
        updateMask: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', FirstAndThirdPartyAudienceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/firstAndThirdPartyAudiences/:firstAndThirdPartyAudienceId:editCustomerMatchMembers',
    tbValidator('param', Type.Object({ firstAndThirdPartyAudienceId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', EditCustomerMatchMembersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/floodlightGroups/:floodlightGroupId',
    tbValidator('param', Type.Object({ floodlightGroupId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        partnerId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/googleAudiences',
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        advertiserId: Type.Optional(Type.String()),
        filter: Type.Optional(Type.String()),
        orderBy: Type.Optional(Type.String()),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
        partnerId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/googleAudiences/:googleAudienceId',
    tbValidator('param', Type.Object({ googleAudienceId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        advertiserId: Type.Optional(Type.String()),
        partnerId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/guaranteedOrders',
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        advertiserId: Type.Optional(Type.String()),
        filter: Type.Optional(Type.String()),
        orderBy: Type.Optional(Type.String()),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
        partnerId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/guaranteedOrders',
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        advertiserId: Type.Optional(Type.String()),
        partnerId: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', GuaranteedOrderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/guaranteedOrders/:guaranteedOrderId',
    tbValidator('param', Type.Object({ guaranteedOrderId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        advertiserId: Type.Optional(Type.String()),
        partnerId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/guaranteedOrders/:guaranteedOrderId',
    tbValidator('param', Type.Object({ guaranteedOrderId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        advertiserId: Type.Optional(Type.String()),
        partnerId: Type.Optional(Type.String()),
        updateMask: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', GuaranteedOrderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/guaranteedOrders/:guaranteedOrderId:editGuaranteedOrderReadAccessors',
    tbValidator('param', Type.Object({ guaranteedOrderId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', EditGuaranteedOrderReadAccessorsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/inventorySourceGroups',
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        advertiserId: Type.Optional(Type.String()),
        filter: Type.Optional(Type.String()),
        orderBy: Type.Optional(Type.String()),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
        partnerId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/inventorySourceGroups',
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        advertiserId: Type.Optional(Type.String()),
        partnerId: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', InventorySourceGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/inventorySourceGroups/:inventorySourceGroupId',
    tbValidator('param', Type.Object({ inventorySourceGroupId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        advertiserId: Type.Optional(Type.String()),
        partnerId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/inventorySourceGroups/:inventorySourceGroupId',
    tbValidator('param', Type.Object({ inventorySourceGroupId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        advertiserId: Type.Optional(Type.String()),
        partnerId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/inventorySourceGroups/:inventorySourceGroupId/assignedInventorySources',
    tbValidator('param', Type.Object({ inventorySourceGroupId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        advertiserId: Type.Optional(Type.String()),
        filter: Type.Optional(Type.String()),
        orderBy: Type.Optional(Type.String()),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
        partnerId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/inventorySourceGroups/:inventorySourceGroupId/assignedInventorySources',
    tbValidator('param', Type.Object({ inventorySourceGroupId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        advertiserId: Type.Optional(Type.String()),
        partnerId: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', AssignedInventorySourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/inventorySourceGroups/:inventorySourceGroupId/assignedInventorySources/:assignedInventorySourceId',
    tbValidator(
      'param',
      Type.Object({
        inventorySourceGroupId: Type.String(),
        assignedInventorySourceId: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        advertiserId: Type.Optional(Type.String()),
        partnerId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/inventorySourceGroups/:inventorySourceGroupId/assignedInventorySources:bulkEdit',
    tbValidator('param', Type.Object({ inventorySourceGroupId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', BulkEditAssignedInventorySourcesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/inventorySources',
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        advertiserId: Type.Optional(Type.String()),
        filter: Type.Optional(Type.String()),
        orderBy: Type.Optional(Type.String()),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
        partnerId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/inventorySources',
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        advertiserId: Type.Optional(Type.String()),
        partnerId: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', InventorySourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/inventorySources/:inventorySourceId',
    tbValidator('param', Type.Object({ inventorySourceId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        partnerId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/inventorySources/:inventorySourceId',
    tbValidator('param', Type.Object({ inventorySourceId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        advertiserId: Type.Optional(Type.String()),
        partnerId: Type.Optional(Type.String()),
        updateMask: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', InventorySourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/inventorySources/:inventorySourceId:editInventorySourceReadWriteAccessors',
    tbValidator('param', Type.Object({ inventorySourceId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', EditInventorySourceReadWriteAccessorsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/partners',
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        filter: Type.Optional(Type.String()),
        orderBy: Type.Optional(Type.String()),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/partners/:partnerId',
    tbValidator('param', Type.Object({ partnerId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/partners/:partnerId/channels',
    tbValidator('param', Type.Object({ partnerId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        advertiserId: Type.Optional(Type.String()),
        filter: Type.Optional(Type.String()),
        orderBy: Type.Optional(Type.String()),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/partners/:partnerId/channels',
    tbValidator('param', Type.Object({ partnerId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        advertiserId: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', ChannelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/partners/:partnerId/channels/:channelId',
    tbValidator('param', Type.Object({ partnerId: Type.String(), channelId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        advertiserId: Type.Optional(Type.String()),
        updateMask: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', ChannelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/partners/:partnerId/channels/:channelId/sites',
    tbValidator('param', Type.Object({ partnerId: Type.String(), channelId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        advertiserId: Type.Optional(Type.String()),
        filter: Type.Optional(Type.String()),
        orderBy: Type.Optional(Type.String()),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/partners/:partnerId/channels/:channelId/sites/:urlOrAppId',
    tbValidator(
      'param',
      Type.Object({
        partnerId: Type.String(),
        channelId: Type.String(),
        urlOrAppId: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        advertiserId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/partners/:partnerId/channels/:channelId/sites:bulkEdit',
    tbValidator('param', Type.Object({ partnerId: Type.String(), channelId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', BulkEditSitesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/partners/:partnerId/channels/:channelId/sites:replace',
    tbValidator('param', Type.Object({ partnerId: Type.String(), channelId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', ReplaceSitesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/partners/:partnerId/targetingTypes/:targetingType/assignedTargetingOptions',
    tbValidator(
      'param',
      Type.Object({
        partnerId: Type.String(),
        targetingType: Type.Union([
          Type.Literal('TARGETING_TYPE_UNSPECIFIED'),
          Type.Literal('TARGETING_TYPE_CHANNEL'),
          Type.Literal('TARGETING_TYPE_APP_CATEGORY'),
          Type.Literal('TARGETING_TYPE_APP'),
          Type.Literal('TARGETING_TYPE_URL'),
          Type.Literal('TARGETING_TYPE_DAY_AND_TIME'),
          Type.Literal('TARGETING_TYPE_AGE_RANGE'),
          Type.Literal('TARGETING_TYPE_REGIONAL_LOCATION_LIST'),
          Type.Literal('TARGETING_TYPE_PROXIMITY_LOCATION_LIST'),
          Type.Literal('TARGETING_TYPE_GENDER'),
          Type.Literal('TARGETING_TYPE_VIDEO_PLAYER_SIZE'),
          Type.Literal('TARGETING_TYPE_USER_REWARDED_CONTENT'),
          Type.Literal('TARGETING_TYPE_PARENTAL_STATUS'),
          Type.Literal('TARGETING_TYPE_CONTENT_INSTREAM_POSITION'),
          Type.Literal('TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION'),
          Type.Literal('TARGETING_TYPE_DEVICE_TYPE'),
          Type.Literal('TARGETING_TYPE_AUDIENCE_GROUP'),
          Type.Literal('TARGETING_TYPE_BROWSER'),
          Type.Literal('TARGETING_TYPE_HOUSEHOLD_INCOME'),
          Type.Literal('TARGETING_TYPE_ON_SCREEN_POSITION'),
          Type.Literal('TARGETING_TYPE_THIRD_PARTY_VERIFIER'),
          Type.Literal('TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION'),
          Type.Literal('TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION'),
          Type.Literal('TARGETING_TYPE_ENVIRONMENT'),
          Type.Literal('TARGETING_TYPE_CARRIER_AND_ISP'),
          Type.Literal('TARGETING_TYPE_OPERATING_SYSTEM'),
          Type.Literal('TARGETING_TYPE_DEVICE_MAKE_MODEL'),
          Type.Literal('TARGETING_TYPE_KEYWORD'),
          Type.Literal('TARGETING_TYPE_NEGATIVE_KEYWORD_LIST'),
          Type.Literal('TARGETING_TYPE_VIEWABILITY'),
          Type.Literal('TARGETING_TYPE_CATEGORY'),
          Type.Literal('TARGETING_TYPE_INVENTORY_SOURCE'),
          Type.Literal('TARGETING_TYPE_LANGUAGE'),
          Type.Literal('TARGETING_TYPE_AUTHORIZED_SELLER_STATUS'),
          Type.Literal('TARGETING_TYPE_GEO_REGION'),
          Type.Literal('TARGETING_TYPE_INVENTORY_SOURCE_GROUP'),
          Type.Literal('TARGETING_TYPE_EXCHANGE'),
          Type.Literal('TARGETING_TYPE_SUB_EXCHANGE'),
          Type.Literal('TARGETING_TYPE_POI'),
          Type.Literal('TARGETING_TYPE_BUSINESS_CHAIN'),
          Type.Literal('TARGETING_TYPE_CONTENT_DURATION'),
          Type.Literal('TARGETING_TYPE_CONTENT_STREAM_TYPE'),
          Type.Literal('TARGETING_TYPE_NATIVE_CONTENT_POSITION'),
          Type.Literal('TARGETING_TYPE_OMID'),
          Type.Literal('TARGETING_TYPE_AUDIO_CONTENT_TYPE'),
          Type.Literal('TARGETING_TYPE_CONTENT_GENRE'),
          Type.Literal('TARGETING_TYPE_YOUTUBE_VIDEO'),
          Type.Literal('TARGETING_TYPE_YOUTUBE_CHANNEL'),
          Type.Literal('TARGETING_TYPE_SESSION_POSITION'),
        ]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        filter: Type.Optional(Type.String()),
        orderBy: Type.Optional(Type.String()),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/partners/:partnerId/targetingTypes/:targetingType/assignedTargetingOptions',
    tbValidator(
      'param',
      Type.Object({
        partnerId: Type.String(),
        targetingType: Type.Union([
          Type.Literal('TARGETING_TYPE_UNSPECIFIED'),
          Type.Literal('TARGETING_TYPE_CHANNEL'),
          Type.Literal('TARGETING_TYPE_APP_CATEGORY'),
          Type.Literal('TARGETING_TYPE_APP'),
          Type.Literal('TARGETING_TYPE_URL'),
          Type.Literal('TARGETING_TYPE_DAY_AND_TIME'),
          Type.Literal('TARGETING_TYPE_AGE_RANGE'),
          Type.Literal('TARGETING_TYPE_REGIONAL_LOCATION_LIST'),
          Type.Literal('TARGETING_TYPE_PROXIMITY_LOCATION_LIST'),
          Type.Literal('TARGETING_TYPE_GENDER'),
          Type.Literal('TARGETING_TYPE_VIDEO_PLAYER_SIZE'),
          Type.Literal('TARGETING_TYPE_USER_REWARDED_CONTENT'),
          Type.Literal('TARGETING_TYPE_PARENTAL_STATUS'),
          Type.Literal('TARGETING_TYPE_CONTENT_INSTREAM_POSITION'),
          Type.Literal('TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION'),
          Type.Literal('TARGETING_TYPE_DEVICE_TYPE'),
          Type.Literal('TARGETING_TYPE_AUDIENCE_GROUP'),
          Type.Literal('TARGETING_TYPE_BROWSER'),
          Type.Literal('TARGETING_TYPE_HOUSEHOLD_INCOME'),
          Type.Literal('TARGETING_TYPE_ON_SCREEN_POSITION'),
          Type.Literal('TARGETING_TYPE_THIRD_PARTY_VERIFIER'),
          Type.Literal('TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION'),
          Type.Literal('TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION'),
          Type.Literal('TARGETING_TYPE_ENVIRONMENT'),
          Type.Literal('TARGETING_TYPE_CARRIER_AND_ISP'),
          Type.Literal('TARGETING_TYPE_OPERATING_SYSTEM'),
          Type.Literal('TARGETING_TYPE_DEVICE_MAKE_MODEL'),
          Type.Literal('TARGETING_TYPE_KEYWORD'),
          Type.Literal('TARGETING_TYPE_NEGATIVE_KEYWORD_LIST'),
          Type.Literal('TARGETING_TYPE_VIEWABILITY'),
          Type.Literal('TARGETING_TYPE_CATEGORY'),
          Type.Literal('TARGETING_TYPE_INVENTORY_SOURCE'),
          Type.Literal('TARGETING_TYPE_LANGUAGE'),
          Type.Literal('TARGETING_TYPE_AUTHORIZED_SELLER_STATUS'),
          Type.Literal('TARGETING_TYPE_GEO_REGION'),
          Type.Literal('TARGETING_TYPE_INVENTORY_SOURCE_GROUP'),
          Type.Literal('TARGETING_TYPE_EXCHANGE'),
          Type.Literal('TARGETING_TYPE_SUB_EXCHANGE'),
          Type.Literal('TARGETING_TYPE_POI'),
          Type.Literal('TARGETING_TYPE_BUSINESS_CHAIN'),
          Type.Literal('TARGETING_TYPE_CONTENT_DURATION'),
          Type.Literal('TARGETING_TYPE_CONTENT_STREAM_TYPE'),
          Type.Literal('TARGETING_TYPE_NATIVE_CONTENT_POSITION'),
          Type.Literal('TARGETING_TYPE_OMID'),
          Type.Literal('TARGETING_TYPE_AUDIO_CONTENT_TYPE'),
          Type.Literal('TARGETING_TYPE_CONTENT_GENRE'),
          Type.Literal('TARGETING_TYPE_YOUTUBE_VIDEO'),
          Type.Literal('TARGETING_TYPE_YOUTUBE_CHANNEL'),
          Type.Literal('TARGETING_TYPE_SESSION_POSITION'),
        ]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', AssignedTargetingOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/partners/:partnerId/targetingTypes/:targetingType/assignedTargetingOptions/:assignedTargetingOptionId',
    tbValidator(
      'param',
      Type.Object({
        partnerId: Type.String(),
        targetingType: Type.Union([
          Type.Literal('TARGETING_TYPE_UNSPECIFIED'),
          Type.Literal('TARGETING_TYPE_CHANNEL'),
          Type.Literal('TARGETING_TYPE_APP_CATEGORY'),
          Type.Literal('TARGETING_TYPE_APP'),
          Type.Literal('TARGETING_TYPE_URL'),
          Type.Literal('TARGETING_TYPE_DAY_AND_TIME'),
          Type.Literal('TARGETING_TYPE_AGE_RANGE'),
          Type.Literal('TARGETING_TYPE_REGIONAL_LOCATION_LIST'),
          Type.Literal('TARGETING_TYPE_PROXIMITY_LOCATION_LIST'),
          Type.Literal('TARGETING_TYPE_GENDER'),
          Type.Literal('TARGETING_TYPE_VIDEO_PLAYER_SIZE'),
          Type.Literal('TARGETING_TYPE_USER_REWARDED_CONTENT'),
          Type.Literal('TARGETING_TYPE_PARENTAL_STATUS'),
          Type.Literal('TARGETING_TYPE_CONTENT_INSTREAM_POSITION'),
          Type.Literal('TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION'),
          Type.Literal('TARGETING_TYPE_DEVICE_TYPE'),
          Type.Literal('TARGETING_TYPE_AUDIENCE_GROUP'),
          Type.Literal('TARGETING_TYPE_BROWSER'),
          Type.Literal('TARGETING_TYPE_HOUSEHOLD_INCOME'),
          Type.Literal('TARGETING_TYPE_ON_SCREEN_POSITION'),
          Type.Literal('TARGETING_TYPE_THIRD_PARTY_VERIFIER'),
          Type.Literal('TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION'),
          Type.Literal('TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION'),
          Type.Literal('TARGETING_TYPE_ENVIRONMENT'),
          Type.Literal('TARGETING_TYPE_CARRIER_AND_ISP'),
          Type.Literal('TARGETING_TYPE_OPERATING_SYSTEM'),
          Type.Literal('TARGETING_TYPE_DEVICE_MAKE_MODEL'),
          Type.Literal('TARGETING_TYPE_KEYWORD'),
          Type.Literal('TARGETING_TYPE_NEGATIVE_KEYWORD_LIST'),
          Type.Literal('TARGETING_TYPE_VIEWABILITY'),
          Type.Literal('TARGETING_TYPE_CATEGORY'),
          Type.Literal('TARGETING_TYPE_INVENTORY_SOURCE'),
          Type.Literal('TARGETING_TYPE_LANGUAGE'),
          Type.Literal('TARGETING_TYPE_AUTHORIZED_SELLER_STATUS'),
          Type.Literal('TARGETING_TYPE_GEO_REGION'),
          Type.Literal('TARGETING_TYPE_INVENTORY_SOURCE_GROUP'),
          Type.Literal('TARGETING_TYPE_EXCHANGE'),
          Type.Literal('TARGETING_TYPE_SUB_EXCHANGE'),
          Type.Literal('TARGETING_TYPE_POI'),
          Type.Literal('TARGETING_TYPE_BUSINESS_CHAIN'),
          Type.Literal('TARGETING_TYPE_CONTENT_DURATION'),
          Type.Literal('TARGETING_TYPE_CONTENT_STREAM_TYPE'),
          Type.Literal('TARGETING_TYPE_NATIVE_CONTENT_POSITION'),
          Type.Literal('TARGETING_TYPE_OMID'),
          Type.Literal('TARGETING_TYPE_AUDIO_CONTENT_TYPE'),
          Type.Literal('TARGETING_TYPE_CONTENT_GENRE'),
          Type.Literal('TARGETING_TYPE_YOUTUBE_VIDEO'),
          Type.Literal('TARGETING_TYPE_YOUTUBE_CHANNEL'),
          Type.Literal('TARGETING_TYPE_SESSION_POSITION'),
        ]),
        assignedTargetingOptionId: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/partners/:partnerId/targetingTypes/:targetingType/assignedTargetingOptions/:assignedTargetingOptionId',
    tbValidator(
      'param',
      Type.Object({
        partnerId: Type.String(),
        targetingType: Type.Union([
          Type.Literal('TARGETING_TYPE_UNSPECIFIED'),
          Type.Literal('TARGETING_TYPE_CHANNEL'),
          Type.Literal('TARGETING_TYPE_APP_CATEGORY'),
          Type.Literal('TARGETING_TYPE_APP'),
          Type.Literal('TARGETING_TYPE_URL'),
          Type.Literal('TARGETING_TYPE_DAY_AND_TIME'),
          Type.Literal('TARGETING_TYPE_AGE_RANGE'),
          Type.Literal('TARGETING_TYPE_REGIONAL_LOCATION_LIST'),
          Type.Literal('TARGETING_TYPE_PROXIMITY_LOCATION_LIST'),
          Type.Literal('TARGETING_TYPE_GENDER'),
          Type.Literal('TARGETING_TYPE_VIDEO_PLAYER_SIZE'),
          Type.Literal('TARGETING_TYPE_USER_REWARDED_CONTENT'),
          Type.Literal('TARGETING_TYPE_PARENTAL_STATUS'),
          Type.Literal('TARGETING_TYPE_CONTENT_INSTREAM_POSITION'),
          Type.Literal('TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION'),
          Type.Literal('TARGETING_TYPE_DEVICE_TYPE'),
          Type.Literal('TARGETING_TYPE_AUDIENCE_GROUP'),
          Type.Literal('TARGETING_TYPE_BROWSER'),
          Type.Literal('TARGETING_TYPE_HOUSEHOLD_INCOME'),
          Type.Literal('TARGETING_TYPE_ON_SCREEN_POSITION'),
          Type.Literal('TARGETING_TYPE_THIRD_PARTY_VERIFIER'),
          Type.Literal('TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION'),
          Type.Literal('TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION'),
          Type.Literal('TARGETING_TYPE_ENVIRONMENT'),
          Type.Literal('TARGETING_TYPE_CARRIER_AND_ISP'),
          Type.Literal('TARGETING_TYPE_OPERATING_SYSTEM'),
          Type.Literal('TARGETING_TYPE_DEVICE_MAKE_MODEL'),
          Type.Literal('TARGETING_TYPE_KEYWORD'),
          Type.Literal('TARGETING_TYPE_NEGATIVE_KEYWORD_LIST'),
          Type.Literal('TARGETING_TYPE_VIEWABILITY'),
          Type.Literal('TARGETING_TYPE_CATEGORY'),
          Type.Literal('TARGETING_TYPE_INVENTORY_SOURCE'),
          Type.Literal('TARGETING_TYPE_LANGUAGE'),
          Type.Literal('TARGETING_TYPE_AUTHORIZED_SELLER_STATUS'),
          Type.Literal('TARGETING_TYPE_GEO_REGION'),
          Type.Literal('TARGETING_TYPE_INVENTORY_SOURCE_GROUP'),
          Type.Literal('TARGETING_TYPE_EXCHANGE'),
          Type.Literal('TARGETING_TYPE_SUB_EXCHANGE'),
          Type.Literal('TARGETING_TYPE_POI'),
          Type.Literal('TARGETING_TYPE_BUSINESS_CHAIN'),
          Type.Literal('TARGETING_TYPE_CONTENT_DURATION'),
          Type.Literal('TARGETING_TYPE_CONTENT_STREAM_TYPE'),
          Type.Literal('TARGETING_TYPE_NATIVE_CONTENT_POSITION'),
          Type.Literal('TARGETING_TYPE_OMID'),
          Type.Literal('TARGETING_TYPE_AUDIO_CONTENT_TYPE'),
          Type.Literal('TARGETING_TYPE_CONTENT_GENRE'),
          Type.Literal('TARGETING_TYPE_YOUTUBE_VIDEO'),
          Type.Literal('TARGETING_TYPE_YOUTUBE_CHANNEL'),
          Type.Literal('TARGETING_TYPE_SESSION_POSITION'),
        ]),
        assignedTargetingOptionId: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/partners/:partnerId:editAssignedTargetingOptions',
    tbValidator('param', Type.Object({ partnerId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', BulkEditPartnerAssignedTargetingOptionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/sdfdownloadtasks',
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', CreateSdfDownloadTaskRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/targetingTypes/:targetingType/targetingOptions',
    tbValidator(
      'param',
      Type.Object({
        targetingType: Type.Union([
          Type.Literal('TARGETING_TYPE_UNSPECIFIED'),
          Type.Literal('TARGETING_TYPE_CHANNEL'),
          Type.Literal('TARGETING_TYPE_APP_CATEGORY'),
          Type.Literal('TARGETING_TYPE_APP'),
          Type.Literal('TARGETING_TYPE_URL'),
          Type.Literal('TARGETING_TYPE_DAY_AND_TIME'),
          Type.Literal('TARGETING_TYPE_AGE_RANGE'),
          Type.Literal('TARGETING_TYPE_REGIONAL_LOCATION_LIST'),
          Type.Literal('TARGETING_TYPE_PROXIMITY_LOCATION_LIST'),
          Type.Literal('TARGETING_TYPE_GENDER'),
          Type.Literal('TARGETING_TYPE_VIDEO_PLAYER_SIZE'),
          Type.Literal('TARGETING_TYPE_USER_REWARDED_CONTENT'),
          Type.Literal('TARGETING_TYPE_PARENTAL_STATUS'),
          Type.Literal('TARGETING_TYPE_CONTENT_INSTREAM_POSITION'),
          Type.Literal('TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION'),
          Type.Literal('TARGETING_TYPE_DEVICE_TYPE'),
          Type.Literal('TARGETING_TYPE_AUDIENCE_GROUP'),
          Type.Literal('TARGETING_TYPE_BROWSER'),
          Type.Literal('TARGETING_TYPE_HOUSEHOLD_INCOME'),
          Type.Literal('TARGETING_TYPE_ON_SCREEN_POSITION'),
          Type.Literal('TARGETING_TYPE_THIRD_PARTY_VERIFIER'),
          Type.Literal('TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION'),
          Type.Literal('TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION'),
          Type.Literal('TARGETING_TYPE_ENVIRONMENT'),
          Type.Literal('TARGETING_TYPE_CARRIER_AND_ISP'),
          Type.Literal('TARGETING_TYPE_OPERATING_SYSTEM'),
          Type.Literal('TARGETING_TYPE_DEVICE_MAKE_MODEL'),
          Type.Literal('TARGETING_TYPE_KEYWORD'),
          Type.Literal('TARGETING_TYPE_NEGATIVE_KEYWORD_LIST'),
          Type.Literal('TARGETING_TYPE_VIEWABILITY'),
          Type.Literal('TARGETING_TYPE_CATEGORY'),
          Type.Literal('TARGETING_TYPE_INVENTORY_SOURCE'),
          Type.Literal('TARGETING_TYPE_LANGUAGE'),
          Type.Literal('TARGETING_TYPE_AUTHORIZED_SELLER_STATUS'),
          Type.Literal('TARGETING_TYPE_GEO_REGION'),
          Type.Literal('TARGETING_TYPE_INVENTORY_SOURCE_GROUP'),
          Type.Literal('TARGETING_TYPE_EXCHANGE'),
          Type.Literal('TARGETING_TYPE_SUB_EXCHANGE'),
          Type.Literal('TARGETING_TYPE_POI'),
          Type.Literal('TARGETING_TYPE_BUSINESS_CHAIN'),
          Type.Literal('TARGETING_TYPE_CONTENT_DURATION'),
          Type.Literal('TARGETING_TYPE_CONTENT_STREAM_TYPE'),
          Type.Literal('TARGETING_TYPE_NATIVE_CONTENT_POSITION'),
          Type.Literal('TARGETING_TYPE_OMID'),
          Type.Literal('TARGETING_TYPE_AUDIO_CONTENT_TYPE'),
          Type.Literal('TARGETING_TYPE_CONTENT_GENRE'),
          Type.Literal('TARGETING_TYPE_YOUTUBE_VIDEO'),
          Type.Literal('TARGETING_TYPE_YOUTUBE_CHANNEL'),
          Type.Literal('TARGETING_TYPE_SESSION_POSITION'),
        ]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        advertiserId: Type.Optional(Type.String()),
        filter: Type.Optional(Type.String()),
        orderBy: Type.Optional(Type.String()),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/targetingTypes/:targetingType/targetingOptions/:targetingOptionId',
    tbValidator(
      'param',
      Type.Object({
        targetingType: Type.Union([
          Type.Literal('TARGETING_TYPE_UNSPECIFIED'),
          Type.Literal('TARGETING_TYPE_CHANNEL'),
          Type.Literal('TARGETING_TYPE_APP_CATEGORY'),
          Type.Literal('TARGETING_TYPE_APP'),
          Type.Literal('TARGETING_TYPE_URL'),
          Type.Literal('TARGETING_TYPE_DAY_AND_TIME'),
          Type.Literal('TARGETING_TYPE_AGE_RANGE'),
          Type.Literal('TARGETING_TYPE_REGIONAL_LOCATION_LIST'),
          Type.Literal('TARGETING_TYPE_PROXIMITY_LOCATION_LIST'),
          Type.Literal('TARGETING_TYPE_GENDER'),
          Type.Literal('TARGETING_TYPE_VIDEO_PLAYER_SIZE'),
          Type.Literal('TARGETING_TYPE_USER_REWARDED_CONTENT'),
          Type.Literal('TARGETING_TYPE_PARENTAL_STATUS'),
          Type.Literal('TARGETING_TYPE_CONTENT_INSTREAM_POSITION'),
          Type.Literal('TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION'),
          Type.Literal('TARGETING_TYPE_DEVICE_TYPE'),
          Type.Literal('TARGETING_TYPE_AUDIENCE_GROUP'),
          Type.Literal('TARGETING_TYPE_BROWSER'),
          Type.Literal('TARGETING_TYPE_HOUSEHOLD_INCOME'),
          Type.Literal('TARGETING_TYPE_ON_SCREEN_POSITION'),
          Type.Literal('TARGETING_TYPE_THIRD_PARTY_VERIFIER'),
          Type.Literal('TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION'),
          Type.Literal('TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION'),
          Type.Literal('TARGETING_TYPE_ENVIRONMENT'),
          Type.Literal('TARGETING_TYPE_CARRIER_AND_ISP'),
          Type.Literal('TARGETING_TYPE_OPERATING_SYSTEM'),
          Type.Literal('TARGETING_TYPE_DEVICE_MAKE_MODEL'),
          Type.Literal('TARGETING_TYPE_KEYWORD'),
          Type.Literal('TARGETING_TYPE_NEGATIVE_KEYWORD_LIST'),
          Type.Literal('TARGETING_TYPE_VIEWABILITY'),
          Type.Literal('TARGETING_TYPE_CATEGORY'),
          Type.Literal('TARGETING_TYPE_INVENTORY_SOURCE'),
          Type.Literal('TARGETING_TYPE_LANGUAGE'),
          Type.Literal('TARGETING_TYPE_AUTHORIZED_SELLER_STATUS'),
          Type.Literal('TARGETING_TYPE_GEO_REGION'),
          Type.Literal('TARGETING_TYPE_INVENTORY_SOURCE_GROUP'),
          Type.Literal('TARGETING_TYPE_EXCHANGE'),
          Type.Literal('TARGETING_TYPE_SUB_EXCHANGE'),
          Type.Literal('TARGETING_TYPE_POI'),
          Type.Literal('TARGETING_TYPE_BUSINESS_CHAIN'),
          Type.Literal('TARGETING_TYPE_CONTENT_DURATION'),
          Type.Literal('TARGETING_TYPE_CONTENT_STREAM_TYPE'),
          Type.Literal('TARGETING_TYPE_NATIVE_CONTENT_POSITION'),
          Type.Literal('TARGETING_TYPE_OMID'),
          Type.Literal('TARGETING_TYPE_AUDIO_CONTENT_TYPE'),
          Type.Literal('TARGETING_TYPE_CONTENT_GENRE'),
          Type.Literal('TARGETING_TYPE_YOUTUBE_VIDEO'),
          Type.Literal('TARGETING_TYPE_YOUTUBE_CHANNEL'),
          Type.Literal('TARGETING_TYPE_SESSION_POSITION'),
        ]),
        targetingOptionId: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        advertiserId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/targetingTypes/:targetingType/targetingOptions:search',
    tbValidator(
      'param',
      Type.Object({
        targetingType: Type.Union([
          Type.Literal('TARGETING_TYPE_UNSPECIFIED'),
          Type.Literal('TARGETING_TYPE_CHANNEL'),
          Type.Literal('TARGETING_TYPE_APP_CATEGORY'),
          Type.Literal('TARGETING_TYPE_APP'),
          Type.Literal('TARGETING_TYPE_URL'),
          Type.Literal('TARGETING_TYPE_DAY_AND_TIME'),
          Type.Literal('TARGETING_TYPE_AGE_RANGE'),
          Type.Literal('TARGETING_TYPE_REGIONAL_LOCATION_LIST'),
          Type.Literal('TARGETING_TYPE_PROXIMITY_LOCATION_LIST'),
          Type.Literal('TARGETING_TYPE_GENDER'),
          Type.Literal('TARGETING_TYPE_VIDEO_PLAYER_SIZE'),
          Type.Literal('TARGETING_TYPE_USER_REWARDED_CONTENT'),
          Type.Literal('TARGETING_TYPE_PARENTAL_STATUS'),
          Type.Literal('TARGETING_TYPE_CONTENT_INSTREAM_POSITION'),
          Type.Literal('TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION'),
          Type.Literal('TARGETING_TYPE_DEVICE_TYPE'),
          Type.Literal('TARGETING_TYPE_AUDIENCE_GROUP'),
          Type.Literal('TARGETING_TYPE_BROWSER'),
          Type.Literal('TARGETING_TYPE_HOUSEHOLD_INCOME'),
          Type.Literal('TARGETING_TYPE_ON_SCREEN_POSITION'),
          Type.Literal('TARGETING_TYPE_THIRD_PARTY_VERIFIER'),
          Type.Literal('TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION'),
          Type.Literal('TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION'),
          Type.Literal('TARGETING_TYPE_ENVIRONMENT'),
          Type.Literal('TARGETING_TYPE_CARRIER_AND_ISP'),
          Type.Literal('TARGETING_TYPE_OPERATING_SYSTEM'),
          Type.Literal('TARGETING_TYPE_DEVICE_MAKE_MODEL'),
          Type.Literal('TARGETING_TYPE_KEYWORD'),
          Type.Literal('TARGETING_TYPE_NEGATIVE_KEYWORD_LIST'),
          Type.Literal('TARGETING_TYPE_VIEWABILITY'),
          Type.Literal('TARGETING_TYPE_CATEGORY'),
          Type.Literal('TARGETING_TYPE_INVENTORY_SOURCE'),
          Type.Literal('TARGETING_TYPE_LANGUAGE'),
          Type.Literal('TARGETING_TYPE_AUTHORIZED_SELLER_STATUS'),
          Type.Literal('TARGETING_TYPE_GEO_REGION'),
          Type.Literal('TARGETING_TYPE_INVENTORY_SOURCE_GROUP'),
          Type.Literal('TARGETING_TYPE_EXCHANGE'),
          Type.Literal('TARGETING_TYPE_SUB_EXCHANGE'),
          Type.Literal('TARGETING_TYPE_POI'),
          Type.Literal('TARGETING_TYPE_BUSINESS_CHAIN'),
          Type.Literal('TARGETING_TYPE_CONTENT_DURATION'),
          Type.Literal('TARGETING_TYPE_CONTENT_STREAM_TYPE'),
          Type.Literal('TARGETING_TYPE_NATIVE_CONTENT_POSITION'),
          Type.Literal('TARGETING_TYPE_OMID'),
          Type.Literal('TARGETING_TYPE_AUDIO_CONTENT_TYPE'),
          Type.Literal('TARGETING_TYPE_CONTENT_GENRE'),
          Type.Literal('TARGETING_TYPE_YOUTUBE_VIDEO'),
          Type.Literal('TARGETING_TYPE_YOUTUBE_CHANNEL'),
          Type.Literal('TARGETING_TYPE_SESSION_POSITION'),
        ]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', SearchTargetingOptionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/users',
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        filter: Type.Optional(Type.String()),
        orderBy: Type.Optional(Type.String()),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/users',
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/users/:userId',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/users/:userId',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/users/:userId',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        updateMask: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/users/:userId:bulkEditAssignedUserRoles',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', BulkEditAssignedUserRolesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
