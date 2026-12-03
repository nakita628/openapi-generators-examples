import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ActivateManualTriggerRequestSchema,
  AdvertiserSchema,
  AssignedInventorySourceSchema,
  AssignedLocationSchema,
  AssignedTargetingOptionSchema,
  AuditAdvertiserResponseSchema,
  BulkEditAdvertiserAssignedTargetingOptionsRequestSchema,
  BulkEditAdvertiserAssignedTargetingOptionsResponseSchema,
  BulkEditAssignedInventorySourcesRequestSchema,
  BulkEditAssignedInventorySourcesResponseSchema,
  BulkEditAssignedLocationsRequestSchema,
  BulkEditAssignedLocationsResponseSchema,
  BulkEditAssignedTargetingOptionsRequestSchema,
  BulkEditAssignedTargetingOptionsResponseSchema,
  BulkEditAssignedUserRolesRequestSchema,
  BulkEditAssignedUserRolesResponseSchema,
  BulkEditNegativeKeywordsRequestSchema,
  BulkEditNegativeKeywordsResponseSchema,
  BulkEditPartnerAssignedTargetingOptionsRequestSchema,
  BulkEditPartnerAssignedTargetingOptionsResponseSchema,
  BulkEditSitesRequestSchema,
  BulkEditSitesResponseSchema,
  BulkListAdGroupAssignedTargetingOptionsResponseSchema,
  BulkListAdvertiserAssignedTargetingOptionsResponseSchema,
  BulkListAssignedTargetingOptionsResponseSchema,
  BulkListCampaignAssignedTargetingOptionsResponseSchema,
  BulkListInsertionOrderAssignedTargetingOptionsResponseSchema,
  BulkUpdateLineItemsRequestSchema,
  BulkUpdateLineItemsResponseSchema,
  CampaignSchema,
  ChannelSchema,
  CombinedAudienceSchema,
  CreateAssetResponseSchema,
  CreateSdfDownloadTaskRequestSchema,
  CreativeSchema,
  CustomBiddingAlgorithmSchema,
  CustomBiddingScriptSchema,
  CustomBiddingScriptRefSchema,
  CustomListSchema,
  DeactivateManualTriggerRequestSchema,
  DuplicateLineItemRequestSchema,
  DuplicateLineItemResponseSchema,
  EditCustomerMatchMembersRequestSchema,
  EditCustomerMatchMembersResponseSchema,
  EditGuaranteedOrderReadAccessorsRequestSchema,
  EditGuaranteedOrderReadAccessorsResponseSchema,
  EditInventorySourceReadWriteAccessorsRequestSchema,
  EmptySchema,
  FirstAndThirdPartyAudienceSchema,
  FloodlightGroupSchema,
  GenerateDefaultLineItemRequestSchema,
  GoogleAudienceSchema,
  GuaranteedOrderSchema,
  InsertionOrderSchema,
  InventorySourceSchema,
  InventorySourceAccessorsSchema,
  InventorySourceGroupSchema,
  LineItemSchema,
  ListAdvertiserAssignedTargetingOptionsResponseSchema,
  ListAdvertisersResponseSchema,
  ListAssignedInventorySourcesResponseSchema,
  ListAssignedLocationsResponseSchema,
  ListCampaignAssignedTargetingOptionsResponseSchema,
  ListCampaignsResponseSchema,
  ListChannelsResponseSchema,
  ListCombinedAudiencesResponseSchema,
  ListCreativesResponseSchema,
  ListCustomBiddingAlgorithmsResponseSchema,
  ListCustomBiddingScriptsResponseSchema,
  ListCustomListsResponseSchema,
  ListFirstAndThirdPartyAudiencesResponseSchema,
  ListGoogleAudiencesResponseSchema,
  ListGuaranteedOrdersResponseSchema,
  ListInsertionOrderAssignedTargetingOptionsResponseSchema,
  ListInsertionOrdersResponseSchema,
  ListInventorySourceGroupsResponseSchema,
  ListInventorySourcesResponseSchema,
  ListInvoicesResponseSchema,
  ListLineItemAssignedTargetingOptionsResponseSchema,
  ListLineItemsResponseSchema,
  ListLocationListsResponseSchema,
  ListManualTriggersResponseSchema,
  ListNegativeKeywordListsResponseSchema,
  ListNegativeKeywordsResponseSchema,
  ListPartnerAssignedTargetingOptionsResponseSchema,
  ListPartnersResponseSchema,
  ListSitesResponseSchema,
  ListTargetingOptionsResponseSchema,
  ListUsersResponseSchema,
  ListYoutubeAdGroupAdsResponseSchema,
  ListYoutubeAdGroupAssignedTargetingOptionsResponseSchema,
  ListYoutubeAdGroupsResponseSchema,
  LocationListSchema,
  LookupInvoiceCurrencyResponseSchema,
  ManualTriggerSchema,
  NegativeKeywordListSchema,
  OperationSchema,
  PartnerSchema,
  ReplaceNegativeKeywordsRequestSchema,
  ReplaceNegativeKeywordsResponseSchema,
  ReplaceSitesRequestSchema,
  ReplaceSitesResponseSchema,
  SearchTargetingOptionsRequestSchema,
  SearchTargetingOptionsResponseSchema,
  TargetingOptionSchema,
  UserSchema,
  YoutubeAdGroupSchema,
  YoutubeAdGroupAdSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const v2Handler = new Hono()
  .get(
    '/v2/advertisers',
    describeRoute({
      description:
        'Lists advertisers that are accessible to the current user. The order is defined by the order_by parameter. A single partner_id is required. Cross-partner listing is not supported.',
      operationId: 'displayvideo.advertisers.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListAdvertisersResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/advertisers',
    describeRoute({
      description:
        'Creates a new advertiser. Returns the newly created advertiser if successful. This method can take up to 180 seconds to complete.',
      operationId: 'displayvideo.advertisers.create',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AdvertiserSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(AdvertiserSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId',
    describeRoute({
      description: 'Gets an advertiser.',
      operationId: 'displayvideo.advertisers.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AdvertiserSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ advertiserId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/advertisers/:advertiserId',
    describeRoute({
      description:
        'Deletes an advertiser. Deleting an advertiser will delete all of its child resources, for example, campaigns, insertion orders and line items. A deleted advertiser cannot be recovered.',
      operationId: 'displayvideo.advertisers.delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EmptySchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ advertiserId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/advertisers/:advertiserId',
    describeRoute({
      description: 'Updates an existing advertiser. Returns the updated advertiser if successful.',
      operationId: 'displayvideo.advertisers.patch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AdvertiserSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ advertiserId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(AdvertiserSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/advertisers/:advertiserId/assets',
    describeRoute({
      description:
        'Uploads an asset. Returns the ID of the newly uploaded asset if successful. The asset file size should be no more than 10 MB for images, 200 MB for ZIP files, and 1 GB for videos. Must be used within the [multipart media upload process](/display-video/api/guides/how-tos/upload#multipart). Examples using provided client libraries can be found in our [Creating Creatives guide](/display-video/api/guides/creating-creatives/overview#upload_an_asset).',
      operationId: 'displayvideo.advertisers.assets.upload',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CreateAssetResponseSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ advertiserId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/campaigns',
    describeRoute({
      description:
        'Lists campaigns in an advertiser. The order is defined by the order_by parameter. If a filter by entity_status is not specified, campaigns with `ENTITY_STATUS_ARCHIVED` will not be included in the results.',
      operationId: 'displayvideo.advertisers.campaigns.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListCampaignsResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video-mediaplanning'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video-mediaplanning'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ advertiserId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/advertisers/:advertiserId/campaigns',
    describeRoute({
      description: 'Creates a new campaign. Returns the newly created campaign if successful.',
      operationId: 'displayvideo.advertisers.campaigns.create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CampaignSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video-mediaplanning'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video-mediaplanning'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ advertiserId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(CampaignSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/campaigns/:campaignId',
    describeRoute({
      description: 'Gets a campaign.',
      operationId: 'displayvideo.advertisers.campaigns.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CampaignSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video-mediaplanning'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video-mediaplanning'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ advertiserId: Type.String(), campaignId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/advertisers/:advertiserId/campaigns/:campaignId',
    describeRoute({
      description:
        'Permanently deletes a campaign. A deleted campaign cannot be recovered. The campaign should be archived first, i.e. set entity_status to `ENTITY_STATUS_ARCHIVED`, to be able to delete it.',
      operationId: 'displayvideo.advertisers.campaigns.delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EmptySchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video-mediaplanning'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video-mediaplanning'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ advertiserId: Type.String(), campaignId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/advertisers/:advertiserId/campaigns/:campaignId',
    describeRoute({
      description: 'Updates an existing campaign. Returns the updated campaign if successful.',
      operationId: 'displayvideo.advertisers.campaigns.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CampaignSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video-mediaplanning'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video-mediaplanning'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ advertiserId: Type.String(), campaignId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(CampaignSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/campaigns/:campaignId/targetingTypes/:targetingType/assignedTargetingOptions',
    describeRoute({
      description:
        'Lists the targeting options assigned to a campaign for a specified targeting type.',
      operationId:
        'displayvideo.advertisers.campaigns.targetingTypes.assignedTargetingOptions.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(ListCampaignAssignedTargetingOptionsResponseSchema),
              ),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/campaigns/:campaignId/targetingTypes/:targetingType/assignedTargetingOptions/:assignedTargetingOptionId',
    describeRoute({
      description: 'Gets a single targeting option assigned to a campaign.',
      operationId: 'displayvideo.advertisers.campaigns.targetingTypes.assignedTargetingOptions.get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AssignedTargetingOptionSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/campaigns/:campaignId:listAssignedTargetingOptions',
    describeRoute({
      description: 'Lists assigned targeting options of a campaign across targeting types.',
      operationId: 'displayvideo.advertisers.campaigns.listAssignedTargetingOptions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(BulkListCampaignAssignedTargetingOptionsResponseSchema),
              ),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ advertiserId: Type.String(), campaignId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/channels',
    describeRoute({
      description: 'Lists channels for a partner or advertiser.',
      operationId: 'displayvideo.advertisers.channels.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListChannelsResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ advertiserId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/advertisers/:advertiserId/channels',
    describeRoute({
      description: 'Creates a new channel. Returns the newly created channel if successful.',
      operationId: 'displayvideo.advertisers.channels.create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ChannelSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ advertiserId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(ChannelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/advertisers/:advertiserId/channels/:channelId',
    describeRoute({
      description: 'Updates a channel. Returns the updated channel if successful.',
      operationId: 'displayvideo.advertisers.channels.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ChannelSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ advertiserId: Type.String(), channelId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(ChannelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/channels/:channelId/sites',
    describeRoute({
      description: 'Lists sites in a channel.',
      operationId: 'displayvideo.advertisers.channels.sites.list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ListSitesResponseSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ advertiserId: Type.String(), channelId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/advertisers/:advertiserId/channels/:channelId/sites/:urlOrAppId',
    describeRoute({
      description: 'Deletes a site from a channel.',
      operationId: 'displayvideo.advertisers.channels.sites.delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EmptySchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          advertiserId: Type.String(),
          channelId: Type.String(),
          urlOrAppId: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/advertisers/:advertiserId/channels/:channelId/sites:bulkEdit',
    describeRoute({
      description:
        'Bulk edits sites under a single channel. The operation will delete the sites provided in BulkEditSitesRequest.deleted_sites and then create the sites provided in BulkEditSitesRequest.created_sites.',
      operationId: 'displayvideo.advertisers.channels.sites.bulkEdit',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BulkEditSitesResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ advertiserId: Type.String(), channelId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(BulkEditSitesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/advertisers/:advertiserId/channels/:channelId/sites:replace',
    describeRoute({
      description:
        'Replaces all of the sites under a single channel. The operation will replace the sites under a channel with the sites provided in ReplaceSitesRequest.new_sites.',
      operationId: 'displayvideo.advertisers.channels.sites.replace',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ReplaceSitesResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ advertiserId: Type.String(), channelId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(ReplaceSitesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/creatives',
    describeRoute({
      description:
        'Lists creatives in an advertiser. The order is defined by the order_by parameter. If a filter by entity_status is not specified, creatives with `ENTITY_STATUS_ARCHIVED` will not be included in the results.',
      operationId: 'displayvideo.advertisers.creatives.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListCreativesResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ advertiserId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/advertisers/:advertiserId/creatives',
    describeRoute({
      description: 'Creates a new creative. Returns the newly created creative if successful.',
      operationId: 'displayvideo.advertisers.creatives.create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CreativeSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ advertiserId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(CreativeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/creatives/:creativeId',
    describeRoute({
      description: 'Gets a creative.',
      operationId: 'displayvideo.advertisers.creatives.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CreativeSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ advertiserId: Type.String(), creativeId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/advertisers/:advertiserId/creatives/:creativeId',
    describeRoute({
      description:
        'Deletes a creative. Returns error code `NOT_FOUND` if the creative does not exist. The creative should be archived first, i.e. set entity_status to `ENTITY_STATUS_ARCHIVED`, before it can be deleted.',
      operationId: 'displayvideo.advertisers.creatives.delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EmptySchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ advertiserId: Type.String(), creativeId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/advertisers/:advertiserId/creatives/:creativeId',
    describeRoute({
      description: 'Updates an existing creative. Returns the updated creative if successful.',
      operationId: 'displayvideo.advertisers.creatives.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CreativeSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ advertiserId: Type.String(), creativeId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(CreativeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/insertionOrders',
    describeRoute({
      description:
        'Lists insertion orders in an advertiser. The order is defined by the order_by parameter. If a filter by entity_status is not specified, insertion orders with `ENTITY_STATUS_ARCHIVED` will not be included in the results.',
      operationId: 'displayvideo.advertisers.insertionOrders.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListInsertionOrdersResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ advertiserId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/advertisers/:advertiserId/insertionOrders',
    describeRoute({
      description:
        'Creates a new insertion order. Returns the newly created insertion order if successful.',
      operationId: 'displayvideo.advertisers.insertionOrders.create',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InsertionOrderSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ advertiserId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(InsertionOrderSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/insertionOrders/:insertionOrderId',
    describeRoute({
      description:
        'Gets an insertion order. Returns error code `NOT_FOUND` if the insertion order does not exist.',
      operationId: 'displayvideo.advertisers.insertionOrders.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InsertionOrderSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ advertiserId: Type.String(), insertionOrderId: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/advertisers/:advertiserId/insertionOrders/:insertionOrderId',
    describeRoute({
      description:
        'Deletes an insertion order. Returns error code `NOT_FOUND` if the insertion order does not exist. The insertion order should be archived first, i.e. set entity_status to `ENTITY_STATUS_ARCHIVED`, to be able to delete it.',
      operationId: 'displayvideo.advertisers.insertionOrders.delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EmptySchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ advertiserId: Type.String(), insertionOrderId: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/advertisers/:advertiserId/insertionOrders/:insertionOrderId',
    describeRoute({
      description:
        'Updates an existing insertion order. Returns the updated insertion order if successful.',
      operationId: 'displayvideo.advertisers.insertionOrders.patch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InsertionOrderSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ advertiserId: Type.String(), insertionOrderId: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(InsertionOrderSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/insertionOrders/:insertionOrderId/targetingTypes/:targetingType/assignedTargetingOptions',
    describeRoute({
      description: 'Lists the targeting options assigned to an insertion order.',
      operationId:
        'displayvideo.advertisers.insertionOrders.targetingTypes.assignedTargetingOptions.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(ListInsertionOrderAssignedTargetingOptionsResponseSchema),
              ),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/advertisers/:advertiserId/insertionOrders/:insertionOrderId/targetingTypes/:targetingType/assignedTargetingOptions',
    describeRoute({
      description:
        'Assigns a targeting option to an insertion order. Returns the assigned targeting option if successful. Supported targeting types: * `TARGETING_TYPE_AGE_RANGE` * `TARGETING_TYPE_BROWSER` * `TARGETING_TYPE_CATEGORY` * `TARGETING_TYPE_CHANNEL` * `TARGETING_TYPE_DEVICE_MAKE_MODEL` * `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION` * `TARGETING_TYPE_ENVIRONMENT` * `TARGETING_TYPE_GENDER` * `TARGETING_TYPE_KEYWORD` * `TARGETING_TYPE_LANGUAGE` * `TARGETING_TYPE_NEGATIVE_KEYWORD_LIST` * `TARGETING_TYPE_OPERATING_SYSTEM` * `TARGETING_TYPE_PARENTAL_STATUS` * `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION` * `TARGETING_TYPE_VIEWABILITY`',
      operationId:
        'displayvideo.advertisers.insertionOrders.targetingTypes.assignedTargetingOptions.create',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AssignedTargetingOptionSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(AssignedTargetingOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/insertionOrders/:insertionOrderId/targetingTypes/:targetingType/assignedTargetingOptions/:assignedTargetingOptionId',
    describeRoute({
      description: 'Gets a single targeting option assigned to an insertion order.',
      operationId:
        'displayvideo.advertisers.insertionOrders.targetingTypes.assignedTargetingOptions.get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AssignedTargetingOptionSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/advertisers/:advertiserId/insertionOrders/:insertionOrderId/targetingTypes/:targetingType/assignedTargetingOptions/:assignedTargetingOptionId',
    describeRoute({
      description:
        'Deletes an assigned targeting option from an insertion order. Supported targeting types: * `TARGETING_TYPE_AGE_RANGE` * `TARGETING_TYPE_BROWSER` * `TARGETING_TYPE_CATEGORY` * `TARGETING_TYPE_CHANNEL` * `TARGETING_TYPE_DEVICE_MAKE_MODEL` * `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION` * `TARGETING_TYPE_ENVIRONMENT` * `TARGETING_TYPE_GENDER` * `TARGETING_TYPE_KEYWORD` * `TARGETING_TYPE_LANGUAGE` * `TARGETING_TYPE_NEGATIVE_KEYWORD_LIST` * `TARGETING_TYPE_OPERATING_SYSTEM` * `TARGETING_TYPE_PARENTAL_STATUS` * `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION` * `TARGETING_TYPE_VIEWABILITY`',
      operationId:
        'displayvideo.advertisers.insertionOrders.targetingTypes.assignedTargetingOptions.delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EmptySchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/insertionOrders/:insertionOrderId:listAssignedTargetingOptions',
    describeRoute({
      description: 'Lists assigned targeting options of an insertion order across targeting types.',
      operationId: 'displayvideo.advertisers.insertionOrders.listAssignedTargetingOptions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(BulkListInsertionOrderAssignedTargetingOptionsResponseSchema),
              ),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ advertiserId: Type.String(), insertionOrderId: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/invoices',
    describeRoute({
      description:
        'Lists invoices posted for an advertiser in a given month. Invoices generated by billing profiles with a "Partner" invoice level are not retrievable through this method.',
      operationId: 'displayvideo.advertisers.invoices.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListInvoicesResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video-mediaplanning'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video-mediaplanning'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ advertiserId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/invoices:lookupInvoiceCurrency',
    describeRoute({
      description: 'Retrieves the invoice currency used by an advertiser in a given month.',
      operationId: 'displayvideo.advertisers.invoices.lookupInvoiceCurrency',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LookupInvoiceCurrencyResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video-mediaplanning'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video-mediaplanning'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ advertiserId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/lineItems',
    describeRoute({
      description:
        'Lists line items in an advertiser. The order is defined by the order_by parameter. If a filter by entity_status is not specified, line items with `ENTITY_STATUS_ARCHIVED` will not be included in the results.',
      operationId: 'displayvideo.advertisers.lineItems.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListLineItemsResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ advertiserId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/advertisers/:advertiserId/lineItems',
    describeRoute({
      description: 'Creates a new line item. Returns the newly created line item if successful.',
      operationId: 'displayvideo.advertisers.lineItems.create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(LineItemSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ advertiserId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(LineItemSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/lineItems/:lineItemId',
    describeRoute({
      description: 'Gets a line item.',
      operationId: 'displayvideo.advertisers.lineItems.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(LineItemSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ advertiserId: Type.String(), lineItemId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/advertisers/:advertiserId/lineItems/:lineItemId',
    describeRoute({
      description:
        'Deletes a line item. Returns error code `NOT_FOUND` if the line item does not exist. The line item should be archived first, i.e. set entity_status to `ENTITY_STATUS_ARCHIVED`, to be able to delete it.',
      operationId: 'displayvideo.advertisers.lineItems.delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EmptySchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ advertiserId: Type.String(), lineItemId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/advertisers/:advertiserId/lineItems/:lineItemId',
    describeRoute({
      description:
        'Updates an existing line item. Returns the updated line item if successful. Requests to this endpoint cannot be made concurrently with the following requests updating the same line item: * BulkEditAssignedTargetingOptions * BulkUpdateLineItems * CreateLineItemAssignedTargetingOption * DeleteLineItemAssignedTargetingOption',
      operationId: 'displayvideo.advertisers.lineItems.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(LineItemSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ advertiserId: Type.String(), lineItemId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(LineItemSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/lineItems/:lineItemId/targetingTypes/:targetingType/assignedTargetingOptions',
    describeRoute({
      description: 'Lists the targeting options assigned to a line item.',
      operationId:
        'displayvideo.advertisers.lineItems.targetingTypes.assignedTargetingOptions.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(ListLineItemAssignedTargetingOptionsResponseSchema),
              ),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/advertisers/:advertiserId/lineItems/:lineItemId/targetingTypes/:targetingType/assignedTargetingOptions',
    describeRoute({
      description:
        'Assigns a targeting option to a line item. Returns the assigned targeting option if successful. Requests to this endpoint cannot be made concurrently with the following requests updating the same line item: * BulkEditAssignedTargetingOptions * BulkUpdate * UpdateLineItem * DeleteLineItemAssignedTargetingOption',
      operationId:
        'displayvideo.advertisers.lineItems.targetingTypes.assignedTargetingOptions.create',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AssignedTargetingOptionSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(AssignedTargetingOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/lineItems/:lineItemId/targetingTypes/:targetingType/assignedTargetingOptions/:assignedTargetingOptionId',
    describeRoute({
      description: 'Gets a single targeting option assigned to a line item.',
      operationId: 'displayvideo.advertisers.lineItems.targetingTypes.assignedTargetingOptions.get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AssignedTargetingOptionSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/advertisers/:advertiserId/lineItems/:lineItemId/targetingTypes/:targetingType/assignedTargetingOptions/:assignedTargetingOptionId',
    describeRoute({
      description:
        'Deletes an assigned targeting option from a line item. Requests to this endpoint cannot be made concurrently with the following requests updating the same line item: * BulkEditAssignedTargetingOptions * BulkUpdate * UpdateLineItem * CreateLineItemAssignedTargetingOption',
      operationId:
        'displayvideo.advertisers.lineItems.targetingTypes.assignedTargetingOptions.delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EmptySchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/advertisers/:advertiserId/lineItems/:lineItemId:duplicate',
    describeRoute({
      description: 'Duplicates a line item. Returns the ID of the created line item if successful.',
      operationId: 'displayvideo.advertisers.lineItems.duplicate',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DuplicateLineItemResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ advertiserId: Type.String(), lineItemId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(DuplicateLineItemRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/advertisers/:advertiserId/lineItems:bulkEditAssignedTargetingOptions',
    describeRoute({
      description:
        'Bulk edits targeting options under multiple line items. The operation will delete the assigned targeting options provided in BulkEditAssignedTargetingOptionsRequest.delete_requests and then create the assigned targeting options provided in BulkEditAssignedTargetingOptionsRequest.create_requests. Requests to this endpoint cannot be made concurrently with the following requests updating the same line item: * BulkUpdate * UpdateLineItem * CreateLineItemAssignedTargetingOption * DeleteLineItemAssignedTargetingOption',
      operationId: 'displayvideo.advertisers.lineItems.bulkEditAssignedTargetingOptions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BulkEditAssignedTargetingOptionsResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ advertiserId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(BulkEditAssignedTargetingOptionsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/lineItems:bulkListAssignedTargetingOptions',
    describeRoute({
      description:
        'Lists assigned targeting options for multiple line items across targeting types.',
      operationId: 'displayvideo.advertisers.lineItems.bulkListAssignedTargetingOptions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BulkListAssignedTargetingOptionsResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ advertiserId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/advertisers/:advertiserId/lineItems:bulkUpdate',
    describeRoute({
      description:
        'Updates multiple line items. Requests to this endpoint cannot be made concurrently with the following requests updating the same line item: * BulkEditAssignedTargetingOptions * UpdateLineItem * CreateLineItemAssignedTargetingOption * DeleteLineItemAssignedTargetingOption',
      operationId: 'displayvideo.advertisers.lineItems.bulkUpdate',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BulkUpdateLineItemsResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ advertiserId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(BulkUpdateLineItemsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/advertisers/:advertiserId/lineItems:generateDefault',
    describeRoute({
      description:
        "Creates a new line item with settings (including targeting) inherited from the insertion order and an `ENTITY_STATUS_DRAFT` entity_status. Returns the newly created line item if successful. There are default values based on the three fields: * The insertion order's insertion_order_type * The insertion order's automation_type * The given line_item_type",
      operationId: 'displayvideo.advertisers.lineItems.generateDefault',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(LineItemSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ advertiserId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(GenerateDefaultLineItemRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/locationLists',
    describeRoute({
      description: 'Lists location lists based on a given advertiser id.',
      operationId: 'displayvideo.advertisers.locationLists.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListLocationListsResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ advertiserId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/advertisers/:advertiserId/locationLists',
    describeRoute({
      description:
        'Creates a new location list. Returns the newly created location list if successful.',
      operationId: 'displayvideo.advertisers.locationLists.create',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LocationListSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ advertiserId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(LocationListSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/advertisers/:advertiserId/locationLists/:locationListId',
    describeRoute({
      description: 'Updates a location list. Returns the updated location list if successful.',
      operationId: 'displayvideo.advertisers.locationLists.patch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LocationListSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ advertiserId: Type.String(), locationListId: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(LocationListSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/locationLists/:locationListId/assignedLocations',
    describeRoute({
      description: 'Lists locations assigned to a location list.',
      operationId: 'displayvideo.advertisers.locationLists.assignedLocations.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListAssignedLocationsResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ advertiserId: Type.String(), locationListId: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/advertisers/:advertiserId/locationLists/:locationListId/assignedLocations',
    describeRoute({
      description: 'Creates an assignment between a location and a location list.',
      operationId: 'displayvideo.advertisers.locationLists.assignedLocations.create',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AssignedLocationSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ advertiserId: Type.String(), locationListId: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(AssignedLocationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/advertisers/:advertiserId/locationLists/:locationListId/assignedLocations/:assignedLocationId',
    describeRoute({
      description: 'Deletes the assignment between a location and a location list.',
      operationId: 'displayvideo.advertisers.locationLists.assignedLocations.delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EmptySchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          advertiserId: Type.String(),
          locationListId: Type.String(),
          assignedLocationId: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/advertisers/:advertiserId/locationLists/:locationListId/assignedLocations:bulkEdit',
    describeRoute({
      description:
        'Bulk edits multiple assignments between locations and a single location list. The operation will delete the assigned locations provided in BulkEditAssignedLocationsRequest.deleted_assigned_locations and then create the assigned locations provided in BulkEditAssignedLocationsRequest.created_assigned_locations.',
      operationId: 'displayvideo.advertisers.locationLists.assignedLocations.bulkEdit',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BulkEditAssignedLocationsResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ advertiserId: Type.String(), locationListId: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(BulkEditAssignedLocationsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/manualTriggers',
    describeRoute({
      description:
        'Lists manual triggers that are accessible to the current user for a given advertiser ID. The order is defined by the order_by parameter. A single advertiser_id is required.',
      operationId: 'displayvideo.advertisers.manualTriggers.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListManualTriggersResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ advertiserId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/advertisers/:advertiserId/manualTriggers',
    describeRoute({
      description:
        'Creates a new manual trigger. Returns the newly created manual trigger if successful.',
      operationId: 'displayvideo.advertisers.manualTriggers.create',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ManualTriggerSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ advertiserId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(ManualTriggerSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/manualTriggers/:triggerId',
    describeRoute({
      description: 'Gets a manual trigger.',
      operationId: 'displayvideo.advertisers.manualTriggers.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ManualTriggerSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ advertiserId: Type.String(), triggerId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/advertisers/:advertiserId/manualTriggers/:triggerId',
    describeRoute({
      description: 'Updates a manual trigger. Returns the updated manual trigger if successful.',
      operationId: 'displayvideo.advertisers.manualTriggers.patch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ManualTriggerSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ advertiserId: Type.String(), triggerId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(ManualTriggerSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/advertisers/:advertiserId/manualTriggers/:triggerId:activate',
    describeRoute({
      description:
        'Activates a manual trigger. Each activation of the manual trigger must be at least 5 minutes apart, otherwise an error will be returned.',
      operationId: 'displayvideo.advertisers.manualTriggers.activate',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ManualTriggerSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ advertiserId: Type.String(), triggerId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(ActivateManualTriggerRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/advertisers/:advertiserId/manualTriggers/:triggerId:deactivate',
    describeRoute({
      description: 'Deactivates a manual trigger.',
      operationId: 'displayvideo.advertisers.manualTriggers.deactivate',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ManualTriggerSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ advertiserId: Type.String(), triggerId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(DeactivateManualTriggerRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/negativeKeywordLists',
    describeRoute({
      description: 'Lists negative keyword lists based on a given advertiser id.',
      operationId: 'displayvideo.advertisers.negativeKeywordLists.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListNegativeKeywordListsResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ advertiserId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/advertisers/:advertiserId/negativeKeywordLists',
    describeRoute({
      description:
        'Creates a new negative keyword list. Returns the newly created negative keyword list if successful.',
      operationId: 'displayvideo.advertisers.negativeKeywordLists.create',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NegativeKeywordListSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ advertiserId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(NegativeKeywordListSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/advertisers/:advertiserId/negativeKeywordLists/:negativeKeywordListId',
    describeRoute({
      description:
        'Updates a negative keyword list. Returns the updated negative keyword list if successful.',
      operationId: 'displayvideo.advertisers.negativeKeywordLists.patch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NegativeKeywordListSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ advertiserId: Type.String(), negativeKeywordListId: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(NegativeKeywordListSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/negativeKeywordLists/:negativeKeywordListId/negativeKeywords',
    describeRoute({
      description: 'Lists negative keywords in a negative keyword list.',
      operationId: 'displayvideo.advertisers.negativeKeywordLists.negativeKeywords.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListNegativeKeywordsResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ advertiserId: Type.String(), negativeKeywordListId: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/advertisers/:advertiserId/negativeKeywordLists/:negativeKeywordListId/negativeKeywords/:keywordValue',
    describeRoute({
      description: 'Deletes a negative keyword from a negative keyword list.',
      operationId: 'displayvideo.advertisers.negativeKeywordLists.negativeKeywords.delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EmptySchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          advertiserId: Type.String(),
          negativeKeywordListId: Type.String(),
          keywordValue: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/advertisers/:advertiserId/negativeKeywordLists/:negativeKeywordListId/negativeKeywords:bulkEdit',
    describeRoute({
      description:
        'Bulk edits negative keywords in a single negative keyword list. The operation will delete the negative keywords provided in BulkEditNegativeKeywordsRequest.deleted_negative_keywords and then create the negative keywords provided in BulkEditNegativeKeywordsRequest.created_negative_keywords. This operation is guaranteed to be atomic and will never result in a partial success or partial failure.',
      operationId: 'displayvideo.advertisers.negativeKeywordLists.negativeKeywords.bulkEdit',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BulkEditNegativeKeywordsResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ advertiserId: Type.String(), negativeKeywordListId: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(BulkEditNegativeKeywordsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/advertisers/:advertiserId/negativeKeywordLists/:negativeKeywordListId/negativeKeywords:replace',
    describeRoute({
      description:
        'Replaces all negative keywords in a single negative keyword list. The operation will replace the keywords in a negative keyword list with keywords provided in ReplaceNegativeKeywordsRequest.new_negative_keywords.',
      operationId: 'displayvideo.advertisers.negativeKeywordLists.negativeKeywords.replace',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ReplaceNegativeKeywordsResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ advertiserId: Type.String(), negativeKeywordListId: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(ReplaceNegativeKeywordsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/targetingTypes/:targetingType/assignedTargetingOptions',
    describeRoute({
      description: 'Lists the targeting options assigned to an advertiser.',
      operationId: 'displayvideo.advertisers.targetingTypes.assignedTargetingOptions.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(ListAdvertiserAssignedTargetingOptionsResponseSchema),
              ),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/advertisers/:advertiserId/targetingTypes/:targetingType/assignedTargetingOptions',
    describeRoute({
      description:
        'Assigns a targeting option to an advertiser. Returns the assigned targeting option if successful.',
      operationId: 'displayvideo.advertisers.targetingTypes.assignedTargetingOptions.create',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AssignedTargetingOptionSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(AssignedTargetingOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/targetingTypes/:targetingType/assignedTargetingOptions/:assignedTargetingOptionId',
    describeRoute({
      description: 'Gets a single targeting option assigned to an advertiser.',
      operationId: 'displayvideo.advertisers.targetingTypes.assignedTargetingOptions.get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AssignedTargetingOptionSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/advertisers/:advertiserId/targetingTypes/:targetingType/assignedTargetingOptions/:assignedTargetingOptionId',
    describeRoute({
      description: 'Deletes an assigned targeting option from an advertiser.',
      operationId: 'displayvideo.advertisers.targetingTypes.assignedTargetingOptions.delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EmptySchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/youtubeAdGroupAds',
    describeRoute({
      description: 'Lists YouTube ad group ads.',
      operationId: 'displayvideo.advertisers.youtubeAdGroupAds.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListYoutubeAdGroupAdsResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ advertiserId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/youtubeAdGroupAds/:youtubeAdGroupAdId',
    describeRoute({
      description: 'Gets a YouTube ad group ad.',
      operationId: 'displayvideo.advertisers.youtubeAdGroupAds.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(YoutubeAdGroupAdSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ advertiserId: Type.String(), youtubeAdGroupAdId: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/youtubeAdGroups',
    describeRoute({
      description: 'Lists YouTube ad groups.',
      operationId: 'displayvideo.advertisers.youtubeAdGroups.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListYoutubeAdGroupsResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ advertiserId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/youtubeAdGroups/:youtubeAdGroupId',
    describeRoute({
      description: 'Gets a YouTube ad group.',
      operationId: 'displayvideo.advertisers.youtubeAdGroups.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(YoutubeAdGroupSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ advertiserId: Type.String(), youtubeAdGroupId: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/youtubeAdGroups/:youtubeAdGroupId/targetingTypes/:targetingType/assignedTargetingOptions',
    describeRoute({
      description:
        'Lists the targeting options assigned to a YouTube ad group. Inherited assigned targeting options are not included.',
      operationId:
        'displayvideo.advertisers.youtubeAdGroups.targetingTypes.assignedTargetingOptions.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(ListYoutubeAdGroupAssignedTargetingOptionsResponseSchema),
              ),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/youtubeAdGroups/:youtubeAdGroupId/targetingTypes/:targetingType/assignedTargetingOptions/:assignedTargetingOptionId',
    describeRoute({
      description:
        'Gets a single targeting option assigned to a YouTube ad group. Inherited assigned targeting options are not included.',
      operationId:
        'displayvideo.advertisers.youtubeAdGroups.targetingTypes.assignedTargetingOptions.get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AssignedTargetingOptionSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId/youtubeAdGroups:bulkListAdGroupAssignedTargetingOptions',
    describeRoute({
      description:
        'Lists assigned targeting options for multiple YouTube ad groups across targeting types. Inherieted assigned targeting options are not included.',
      operationId:
        'displayvideo.advertisers.youtubeAdGroups.bulkListAdGroupAssignedTargetingOptions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(BulkListAdGroupAssignedTargetingOptionsResponseSchema),
              ),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ advertiserId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId:audit',
    describeRoute({
      description:
        'Audits an advertiser. Returns the counts of used entities per resource type under the advertiser provided. Used entities count towards their respective resource limit. See https://support.google.com/displayvideo/answer/6071450.',
      operationId: 'displayvideo.advertisers.audit',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AuditAdvertiserResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ advertiserId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/advertisers/:advertiserId:editAssignedTargetingOptions',
    describeRoute({
      description:
        'Edits targeting options under a single advertiser. The operation will delete the assigned targeting options provided in BulkEditAdvertiserAssignedTargetingOptionsRequest.delete_requests and then create the assigned targeting options provided in BulkEditAdvertiserAssignedTargetingOptionsRequest.create_requests .',
      operationId: 'displayvideo.advertisers.editAssignedTargetingOptions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(BulkEditAdvertiserAssignedTargetingOptionsResponseSchema),
              ),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ advertiserId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(BulkEditAdvertiserAssignedTargetingOptionsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/advertisers/:advertiserId:listAssignedTargetingOptions',
    describeRoute({
      description: 'Lists assigned targeting options of an advertiser across targeting types.',
      operationId: 'displayvideo.advertisers.listAssignedTargetingOptions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(BulkListAdvertiserAssignedTargetingOptionsResponseSchema),
              ),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ advertiserId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/combinedAudiences',
    describeRoute({
      description: 'Lists combined audiences. The order is defined by the order_by parameter.',
      operationId: 'displayvideo.combinedAudiences.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListCombinedAudiencesResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['combinedAudiences'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/combinedAudiences/:combinedAudienceId',
    describeRoute({
      description: 'Gets a combined audience.',
      operationId: 'displayvideo.combinedAudiences.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CombinedAudienceSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['combinedAudiences'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ combinedAudienceId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customBiddingAlgorithms',
    describeRoute({
      description:
        'Lists custom bidding algorithms that are accessible to the current user and can be used in bidding stratgies. The order is defined by the order_by parameter.',
      operationId: 'displayvideo.customBiddingAlgorithms.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListCustomBiddingAlgorithmsResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['customBiddingAlgorithms'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customBiddingAlgorithms',
    describeRoute({
      description:
        'Creates a new custom bidding algorithm. Returns the newly created custom bidding algorithm if successful.',
      operationId: 'displayvideo.customBiddingAlgorithms.create',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CustomBiddingAlgorithmSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['customBiddingAlgorithms'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(CustomBiddingAlgorithmSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customBiddingAlgorithms/:customBiddingAlgorithmId',
    describeRoute({
      description: 'Gets a custom bidding algorithm.',
      operationId: 'displayvideo.customBiddingAlgorithms.get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CustomBiddingAlgorithmSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['customBiddingAlgorithms'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ customBiddingAlgorithmId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/customBiddingAlgorithms/:customBiddingAlgorithmId',
    describeRoute({
      description:
        'Updates an existing custom bidding algorithm. Returns the updated custom bidding algorithm if successful.',
      operationId: 'displayvideo.customBiddingAlgorithms.patch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CustomBiddingAlgorithmSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['customBiddingAlgorithms'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ customBiddingAlgorithmId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(CustomBiddingAlgorithmSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customBiddingAlgorithms/:customBiddingAlgorithmId/scripts',
    describeRoute({
      description:
        'Lists custom bidding scripts that belong to the given algorithm. The order is defined by the order_by parameter.',
      operationId: 'displayvideo.customBiddingAlgorithms.scripts.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListCustomBiddingScriptsResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['customBiddingAlgorithms'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ customBiddingAlgorithmId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customBiddingAlgorithms/:customBiddingAlgorithmId/scripts',
    describeRoute({
      description:
        'Creates a new custom bidding script. Returns the newly created script if successful.',
      operationId: 'displayvideo.customBiddingAlgorithms.scripts.create',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomBiddingScriptSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['customBiddingAlgorithms'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ customBiddingAlgorithmId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(CustomBiddingScriptSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customBiddingAlgorithms/:customBiddingAlgorithmId/scripts/:customBiddingScriptId',
    describeRoute({
      description: 'Gets a custom bidding script.',
      operationId: 'displayvideo.customBiddingAlgorithms.scripts.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomBiddingScriptSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['customBiddingAlgorithms'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          customBiddingAlgorithmId: Type.String(),
          customBiddingScriptId: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customBiddingAlgorithms/:customBiddingAlgorithmId:uploadScript',
    describeRoute({
      description:
        'Creates a custom bidding script reference object for a script file. The resulting reference object provides a resource path to which the script file should be uploaded. This reference object should be included in when creating a new custom bidding script object.',
      operationId: 'displayvideo.customBiddingAlgorithms.uploadScript',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CustomBiddingScriptRefSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['customBiddingAlgorithms'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ customBiddingAlgorithmId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customLists',
    describeRoute({
      description: 'Lists custom lists. The order is defined by the order_by parameter.',
      operationId: 'displayvideo.customLists.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListCustomListsResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['customLists'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customLists/:customListId',
    describeRoute({
      description: 'Gets a custom list.',
      operationId: 'displayvideo.customLists.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomListSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['customLists'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ customListId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/firstAndThirdPartyAudiences',
    describeRoute({
      description:
        'Lists first and third party audiences. The order is defined by the order_by parameter.',
      operationId: 'displayvideo.firstAndThirdPartyAudiences.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListFirstAndThirdPartyAudiencesResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['firstAndThirdPartyAudiences'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/firstAndThirdPartyAudiences',
    describeRoute({
      description:
        'Creates a FirstAndThirdPartyAudience. Only supported for the following audience_type: * `CUSTOMER_MATCH_CONTACT_INFO` * `CUSTOMER_MATCH_DEVICE_ID`',
      operationId: 'displayvideo.firstAndThirdPartyAudiences.create',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FirstAndThirdPartyAudienceSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['firstAndThirdPartyAudiences'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(FirstAndThirdPartyAudienceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/firstAndThirdPartyAudiences/:firstAndThirdPartyAudienceId',
    describeRoute({
      description: 'Gets a first and third party audience.',
      operationId: 'displayvideo.firstAndThirdPartyAudiences.get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FirstAndThirdPartyAudienceSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['firstAndThirdPartyAudiences'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ firstAndThirdPartyAudienceId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/firstAndThirdPartyAudiences/:firstAndThirdPartyAudienceId',
    describeRoute({
      description:
        'Updates an existing FirstAndThirdPartyAudience. Only supported for the following audience_type: * `CUSTOMER_MATCH_CONTACT_INFO` * `CUSTOMER_MATCH_DEVICE_ID`',
      operationId: 'displayvideo.firstAndThirdPartyAudiences.patch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FirstAndThirdPartyAudienceSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['firstAndThirdPartyAudiences'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ firstAndThirdPartyAudienceId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(FirstAndThirdPartyAudienceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/firstAndThirdPartyAudiences/:firstAndThirdPartyAudienceId:editCustomerMatchMembers',
    describeRoute({
      description:
        'Updates the member list of a Customer Match audience. Only supported for the following audience_type: * `CUSTOMER_MATCH_CONTACT_INFO` * `CUSTOMER_MATCH_DEVICE_ID`',
      operationId: 'displayvideo.firstAndThirdPartyAudiences.editCustomerMatchMembers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EditCustomerMatchMembersResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['firstAndThirdPartyAudiences'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ firstAndThirdPartyAudienceId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(EditCustomerMatchMembersRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/floodlightGroups/:floodlightGroupId',
    describeRoute({
      description: 'Gets a Floodlight group.',
      operationId: 'displayvideo.floodlightGroups.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FloodlightGroupSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['floodlightGroups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ floodlightGroupId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/googleAudiences',
    describeRoute({
      description: 'Lists Google audiences. The order is defined by the order_by parameter.',
      operationId: 'displayvideo.googleAudiences.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListGoogleAudiencesResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['googleAudiences'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/googleAudiences/:googleAudienceId',
    describeRoute({
      description: 'Gets a Google audience.',
      operationId: 'displayvideo.googleAudiences.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GoogleAudienceSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['googleAudiences'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ googleAudienceId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/guaranteedOrders',
    describeRoute({
      description:
        'Lists guaranteed orders that are accessible to the current user. The order is defined by the order_by parameter. If a filter by entity_status is not specified, guaranteed orders with entity status `ENTITY_STATUS_ARCHIVED` will not be included in the results.',
      operationId: 'displayvideo.guaranteedOrders.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListGuaranteedOrdersResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['guaranteedOrders'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/guaranteedOrders',
    describeRoute({
      description:
        'Creates a new guaranteed order. Returns the newly created guaranteed order if successful.',
      operationId: 'displayvideo.guaranteedOrders.create',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GuaranteedOrderSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['guaranteedOrders'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(GuaranteedOrderSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/guaranteedOrders/:guaranteedOrderId',
    describeRoute({
      description: 'Gets a guaranteed order.',
      operationId: 'displayvideo.guaranteedOrders.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GuaranteedOrderSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['guaranteedOrders'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ guaranteedOrderId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/guaranteedOrders/:guaranteedOrderId',
    describeRoute({
      description:
        'Updates an existing guaranteed order. Returns the updated guaranteed order if successful.',
      operationId: 'displayvideo.guaranteedOrders.patch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GuaranteedOrderSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['guaranteedOrders'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ guaranteedOrderId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(GuaranteedOrderSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/guaranteedOrders/:guaranteedOrderId:editGuaranteedOrderReadAccessors',
    describeRoute({
      description: 'Edits read advertisers of a guaranteed order.',
      operationId: 'displayvideo.guaranteedOrders.editGuaranteedOrderReadAccessors',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EditGuaranteedOrderReadAccessorsResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['guaranteedOrders'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ guaranteedOrderId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(EditGuaranteedOrderReadAccessorsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/inventorySourceGroups',
    describeRoute({
      description:
        'Lists inventory source groups that are accessible to the current user. The order is defined by the order_by parameter.',
      operationId: 'displayvideo.inventorySourceGroups.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListInventorySourceGroupsResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['inventorySourceGroups'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/inventorySourceGroups',
    describeRoute({
      description:
        'Creates a new inventory source group. Returns the newly created inventory source group if successful.',
      operationId: 'displayvideo.inventorySourceGroups.create',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InventorySourceGroupSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['inventorySourceGroups'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(InventorySourceGroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/inventorySourceGroups/:inventorySourceGroupId',
    describeRoute({
      description: 'Gets an inventory source group.',
      operationId: 'displayvideo.inventorySourceGroups.get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InventorySourceGroupSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['inventorySourceGroups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ inventorySourceGroupId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/inventorySourceGroups/:inventorySourceGroupId',
    describeRoute({
      description: 'Deletes an inventory source group.',
      operationId: 'displayvideo.inventorySourceGroups.delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EmptySchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['inventorySourceGroups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ inventorySourceGroupId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/inventorySourceGroups/:inventorySourceGroupId/assignedInventorySources',
    describeRoute({
      description: 'Lists inventory sources assigned to an inventory source group.',
      operationId: 'displayvideo.inventorySourceGroups.assignedInventorySources.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListAssignedInventorySourcesResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['inventorySourceGroups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ inventorySourceGroupId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/inventorySourceGroups/:inventorySourceGroupId/assignedInventorySources',
    describeRoute({
      description:
        'Creates an assignment between an inventory source and an inventory source group.',
      operationId: 'displayvideo.inventorySourceGroups.assignedInventorySources.create',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AssignedInventorySourceSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['inventorySourceGroups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ inventorySourceGroupId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(AssignedInventorySourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/inventorySourceGroups/:inventorySourceGroupId/assignedInventorySources/:assignedInventorySourceId',
    describeRoute({
      description:
        'Deletes the assignment between an inventory source and an inventory source group.',
      operationId: 'displayvideo.inventorySourceGroups.assignedInventorySources.delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EmptySchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['inventorySourceGroups'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          inventorySourceGroupId: Type.String(),
          assignedInventorySourceId: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/inventorySourceGroups/:inventorySourceGroupId/assignedInventorySources:bulkEdit',
    describeRoute({
      description:
        'Bulk edits multiple assignments between inventory sources and a single inventory source group. The operation will delete the assigned inventory sources provided in BulkEditAssignedInventorySourcesRequest.deleted_assigned_inventory_sources and then create the assigned inventory sources provided in BulkEditAssignedInventorySourcesRequest.created_assigned_inventory_sources.',
      operationId: 'displayvideo.inventorySourceGroups.assignedInventorySources.bulkEdit',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BulkEditAssignedInventorySourcesResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['inventorySourceGroups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ inventorySourceGroupId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(BulkEditAssignedInventorySourcesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/inventorySources',
    describeRoute({
      description:
        'Lists inventory sources that are accessible to the current user. The order is defined by the order_by parameter. If a filter by entity_status is not specified, inventory sources with entity status `ENTITY_STATUS_ARCHIVED` will not be included in the results.',
      operationId: 'displayvideo.inventorySources.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListInventorySourcesResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['inventorySources'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/inventorySources',
    describeRoute({
      description:
        'Creates a new inventory source. Returns the newly created inventory source if successful.',
      operationId: 'displayvideo.inventorySources.create',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InventorySourceSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['inventorySources'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(InventorySourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/inventorySources/:inventorySourceId',
    describeRoute({
      description: 'Gets an inventory source.',
      operationId: 'displayvideo.inventorySources.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InventorySourceSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['inventorySources'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ inventorySourceId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/inventorySources/:inventorySourceId',
    describeRoute({
      description:
        'Updates an existing inventory source. Returns the updated inventory source if successful.',
      operationId: 'displayvideo.inventorySources.patch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InventorySourceSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['inventorySources'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ inventorySourceId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(InventorySourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/inventorySources/:inventorySourceId:editInventorySourceReadWriteAccessors',
    describeRoute({
      description:
        'Edits read/write accessors of an inventory source. Returns the updated read_write_accessors for the inventory source.',
      operationId: 'displayvideo.inventorySources.editInventorySourceReadWriteAccessors',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InventorySourceAccessorsSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['inventorySources'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ inventorySourceId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(EditInventorySourceReadWriteAccessorsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/partners',
    describeRoute({
      description:
        'Lists partners that are accessible to the current user. The order is defined by the order_by parameter.',
      operationId: 'displayvideo.partners.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListPartnersResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['partners'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/partners/:partnerId',
    describeRoute({
      description: 'Gets a partner.',
      operationId: 'displayvideo.partners.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PartnerSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['partners'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ partnerId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/partners/:partnerId/channels',
    describeRoute({
      description: 'Lists channels for a partner or advertiser.',
      operationId: 'displayvideo.partners.channels.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListChannelsResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['partners'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ partnerId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/partners/:partnerId/channels',
    describeRoute({
      description: 'Creates a new channel. Returns the newly created channel if successful.',
      operationId: 'displayvideo.partners.channels.create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ChannelSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['partners'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ partnerId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(ChannelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/partners/:partnerId/channels/:channelId',
    describeRoute({
      description: 'Updates a channel. Returns the updated channel if successful.',
      operationId: 'displayvideo.partners.channels.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ChannelSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['partners'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ partnerId: Type.String(), channelId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(ChannelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/partners/:partnerId/channels/:channelId/sites',
    describeRoute({
      description: 'Lists sites in a channel.',
      operationId: 'displayvideo.partners.channels.sites.list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ListSitesResponseSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['partners'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ partnerId: Type.String(), channelId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/partners/:partnerId/channels/:channelId/sites/:urlOrAppId',
    describeRoute({
      description: 'Deletes a site from a channel.',
      operationId: 'displayvideo.partners.channels.sites.delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EmptySchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['partners'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          partnerId: Type.String(),
          channelId: Type.String(),
          urlOrAppId: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/partners/:partnerId/channels/:channelId/sites:bulkEdit',
    describeRoute({
      description:
        'Bulk edits sites under a single channel. The operation will delete the sites provided in BulkEditSitesRequest.deleted_sites and then create the sites provided in BulkEditSitesRequest.created_sites.',
      operationId: 'displayvideo.partners.channels.sites.bulkEdit',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BulkEditSitesResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['partners'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ partnerId: Type.String(), channelId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(BulkEditSitesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/partners/:partnerId/channels/:channelId/sites:replace',
    describeRoute({
      description:
        'Replaces all of the sites under a single channel. The operation will replace the sites under a channel with the sites provided in ReplaceSitesRequest.new_sites.',
      operationId: 'displayvideo.partners.channels.sites.replace',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ReplaceSitesResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['partners'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ partnerId: Type.String(), channelId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(ReplaceSitesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/partners/:partnerId/targetingTypes/:targetingType/assignedTargetingOptions',
    describeRoute({
      description: 'Lists the targeting options assigned to a partner.',
      operationId: 'displayvideo.partners.targetingTypes.assignedTargetingOptions.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(ListPartnerAssignedTargetingOptionsResponseSchema),
              ),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['partners'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/partners/:partnerId/targetingTypes/:targetingType/assignedTargetingOptions',
    describeRoute({
      description:
        'Assigns a targeting option to a partner. Returns the assigned targeting option if successful.',
      operationId: 'displayvideo.partners.targetingTypes.assignedTargetingOptions.create',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AssignedTargetingOptionSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['partners'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(AssignedTargetingOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/partners/:partnerId/targetingTypes/:targetingType/assignedTargetingOptions/:assignedTargetingOptionId',
    describeRoute({
      description: 'Gets a single targeting option assigned to a partner.',
      operationId: 'displayvideo.partners.targetingTypes.assignedTargetingOptions.get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AssignedTargetingOptionSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['partners'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/partners/:partnerId/targetingTypes/:targetingType/assignedTargetingOptions/:assignedTargetingOptionId',
    describeRoute({
      description: 'Deletes an assigned targeting option from a partner.',
      operationId: 'displayvideo.partners.targetingTypes.assignedTargetingOptions.delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EmptySchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['partners'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/partners/:partnerId:editAssignedTargetingOptions',
    describeRoute({
      description:
        'Edits targeting options under a single partner. The operation will delete the assigned targeting options provided in BulkEditPartnerAssignedTargetingOptionsRequest.deleteRequests and then create the assigned targeting options provided in BulkEditPartnerAssignedTargetingOptionsRequest.createRequests .',
      operationId: 'displayvideo.partners.editAssignedTargetingOptions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(BulkEditPartnerAssignedTargetingOptionsResponseSchema),
              ),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['partners'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ partnerId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(BulkEditPartnerAssignedTargetingOptionsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/sdfdownloadtasks',
    describeRoute({
      description:
        'Creates an SDF Download Task. Returns an Operation. An SDF Download Task is a long-running, asynchronous operation. The metadata type of this operation is SdfDownloadTaskMetadata. If the request is successful, the response type of the operation is SdfDownloadTask. The response will not include the download files, which must be retrieved with media.download. The state of operation can be retrieved with sdfdownloadtask.operations.get. Any errors can be found in the error.message. Note that error.details is expected to be empty.',
      operationId: 'displayvideo.sdfdownloadtasks.create',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['sdfdownloadtasks'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(CreateSdfDownloadTaskRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/targetingTypes/:targetingType/targetingOptions',
    describeRoute({
      description: 'Lists targeting options of a given type.',
      operationId: 'displayvideo.targetingTypes.targetingOptions.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListTargetingOptionsResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['targetingTypes'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/targetingTypes/:targetingType/targetingOptions/:targetingOptionId',
    describeRoute({
      description: 'Gets a single targeting option.',
      operationId: 'displayvideo.targetingTypes.targetingOptions.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TargetingOptionSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['targetingTypes'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/targetingTypes/:targetingType/targetingOptions:search',
    describeRoute({
      description:
        'Searches for targeting options of a given type based on the given search terms.',
      operationId: 'displayvideo.targetingTypes.targetingOptions.search',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SearchTargetingOptionsResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
      tags: ['targetingTypes'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(SearchTargetingOptionsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/users',
    describeRoute({
      description:
        'Lists users that are accessible to the current user. If two users have user roles on the same partner or advertiser, they can access each other.',
      operationId: 'displayvideo.users.list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ListUsersResponseSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video-user-management'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video-user-management'],
        },
      ],
      tags: ['users'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/users',
    describeRoute({
      description: 'Creates a new user. Returns the newly created user if successful.',
      operationId: 'displayvideo.users.create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video-user-management'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video-user-management'],
        },
      ],
      tags: ['users'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(UserSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/users/:userId',
    describeRoute({
      description: 'Gets a user.',
      operationId: 'displayvideo.users.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video-user-management'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video-user-management'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/users/:userId',
    describeRoute({
      description: 'Deletes a user.',
      operationId: 'displayvideo.users.delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EmptySchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video-user-management'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video-user-management'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/users/:userId',
    describeRoute({
      description: 'Updates an existing user. Returns the updated user if successful.',
      operationId: 'displayvideo.users.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video-user-management'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video-user-management'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(UserSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/users/:userId:bulkEditAssignedUserRoles',
    describeRoute({
      description:
        'Bulk edits user roles for a user. The operation will delete the assigned user roles provided in BulkEditAssignedUserRolesRequest.deletedAssignedUserRoles and then assign the user roles provided in BulkEditAssignedUserRolesRequest.createdAssignedUserRoles.',
      operationId: 'displayvideo.users.bulkEditAssignedUserRoles',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BulkEditAssignedUserRolesResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video-user-management'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video-user-management'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(BulkEditAssignedUserRolesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/:name',
    describeRoute({
      description:
        'Gets the latest state of an asynchronous SDF download task operation. Clients should poll this method at intervals of 30 seconds.',
      operationId: 'displayvideo.sdfdownloadtasks.operations.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/doubleclickbidmanager'],
          Oauth2c: ['https://www.googleapis.com/auth/doubleclickbidmanager'],
        },
      ],
      tags: ['sdfdownloadtasks'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
