import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccountSchema,
  AccountStateSchema,
  AdWordsLocationExtensionsSchema,
  AddressInputSchema,
  AdminSchema,
  AnswerSchema,
  AttributeSchema,
  AttributionSchema,
  AuthorSchema,
  BasicMetricsRequestSchema,
  BatchGetBusinessCategoriesResponseSchema,
  BatchGetLocationsResponseSchema,
  BatchGetReviewsResponseSchema,
  BusinessHoursSchema,
  CallToActionSchema,
  CategorySchema,
  ChainSchema,
  CompleteVerificationResponseSchema,
  DimensionsSchema,
  DrivingDirectionMetricsRequestSchema,
  EmailInputSchema,
  EmptySchema,
  FetchVerificationOptionsResponseSchema,
  FindMatchingLocationsResponseSchema,
  GetGoogleUpdatedLodgingResponseSchema,
  GoogleUpdatedLocationSchema,
  LatLngSchema,
  ListAccountsResponseSchema,
  ListAnswersResponseSchema,
  ListAttributeMetadataResponseSchema,
  ListBusinessCategoriesResponseSchema,
  ListCustomerMediaItemsResponseSchema,
  ListInsuranceNetworksResponseSchema,
  ListInvitationsResponseSchema,
  ListLocalPostsResponseSchema,
  ListLocationAdminsResponseSchema,
  ListLocationsResponseSchema,
  ListMediaItemsResponseSchema,
  ListQuestionsResponseSchema,
  ListRecommendedGoogleLocationsResponseSchema,
  ListReviewsResponseSchema,
  ListVerificationsResponseSchema,
  LocalPostEventSchema,
  LocalPostOfferSchema,
  LocalPostSchema,
  LocationAssociationSchema,
  LocationKeySchema,
  LocationSchema,
  LocationStateSchema,
  MediaInsightsSchema,
  MediaItemDataRefSchema,
  MediaItemSchema,
  MetadataSchema,
  MoreHoursSchema,
  NotificationsSchema,
  OpenInfoSchema,
  OrganizationInfoSchema,
  PhoneInputSchema,
  PostalAddressSchema,
  PriceListSchema,
  ProfileSchema,
  QuestionSchema,
  RelationshipDataSchema,
  ReportLocalPostInsightsResponseSchema,
  ReportLocationInsightsResponseSchema,
  ReviewReplySchema,
  SearchChainsResponseSchema,
  SearchGoogleLocationsResponseSchema,
  ServiceAreaBusinessSchema,
  ServiceBusinessContextSchema,
  SpecialHoursSchema,
  VerifyLocationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v4Router = t.router({
  getV4Accounts: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'filter?': 'string',
        'name?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListAccountsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4Accounts: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'primaryOwner?': 'string',
        'accountName?': type('string').describe(
          'The name of the account. *Note:* For an account with AccountType `PERSONAL`, this is the first and last name of the user account.',
        ),
        'accountNumber?': type('string').describe('Account reference number if provisioned.'),
        'name?': type('string').describe(
          'The resource name, in the format `accounts/{account_id}`.',
        ),
        'organizationInfo?': OrganizationInfoSchema.describe(
          'Additional info for an organization. This is populated only for an organization account.',
        ),
        'permissionLevel?': type(
          "'PERMISSION_LEVEL_UNSPECIFIED' | 'OWNER_LEVEL' | 'MEMBER_LEVEL'",
        ).describe('Output only. Specifies the PermissionLevel the caller has for this account.'),
        'role?': type(
          "'ACCOUNT_ROLE_UNSPECIFIED' | 'OWNER' | 'CO_OWNER' | 'MANAGER' | 'COMMUNITY_MANAGER'",
        ).describe('Output only. Specifies the AccountRole the caller has for this account.'),
        'state?': AccountStateSchema.describe(
          'Output only. Indicates the AccountState of this account.',
        ),
        'type?': type(
          "'ACCOUNT_TYPE_UNSPECIFIED' | 'PERSONAL' | 'LOCATION_GROUP' | 'USER_GROUP' | 'ORGANIZATION'",
        ).describe('Output only. Specifies the AccountType of this account.'),
      }),
    )
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4Attributes: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'categoryId?': 'string',
        'country?': 'string',
        'languageCode?': 'string',
        'name?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListAttributeMetadataResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4Categories: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'languageCode?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'regionCode?': 'string',
        'searchTerm?': 'string',
        'view?': "'CATEGORY_VIEW_UNSPECIFIED' | 'BASIC' | 'FULL'",
      }),
    )
    .output(ListBusinessCategoriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4CategoriesBatchGet: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'categoryIds?': 'string[]',
        'languageCode?': 'string',
        'regionCode?': 'string',
        'view?': "'CATEGORY_VIEW_UNSPECIFIED' | 'BASIC' | 'FULL'",
      }),
    )
    .output(BatchGetBusinessCategoriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ChainsSearch: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'chainDisplayName?': 'string',
        'resultCount?': 'number.integer',
      }),
    )
    .output(SearchChainsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4GoogleLocationsSearch: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'location?': LocationSchema.describe(
          'Location to search for. If provided, will find locations which match the provided location details.',
        ),
        'query?': type('string').describe(
          'Text query to search for. The search results from a query string will be less accurate than if providing an exact location, but can provide more inexact matches.',
        ),
        'resultCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'The number of matches to return. The default value is 3, with a maximum of 10. Note that latency may increase if more are requested. There is no pagination.',
        ),
      }),
    )
    .output(SearchGoogleLocationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(ChainSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'notificationTypes?': type(
          "'NOTIFICATION_TYPE_UNSPECIFIED' | 'GOOGLE_UPDATE' | 'NEW_REVIEW' | 'UPDATED_REVIEW' | 'NEW_CUSTOMER_MEDIA' | 'NEW_QUESTION' | 'UPDATED_QUESTION' | 'NEW_ANSWER' | 'UPDATED_ANSWER' | 'UPDATED_LOCATION_STATE'",
        )
          .array()
          .describe(
            'The types of notifications that will be sent to the Cloud Pub/Sub topic. At least one must be specified. To stop receiving notifications entirely, use DeleteNotifications.',
          ),
        'topicName?': type('string').describe(
          'The Google Cloud Pub/Sub topic that will receive notifications when locations managed by this account are updated. If unset, no notifications will be posted. The account mybusiness-api-pubsub@system.gserviceaccount.com must have at least Publish permissions on the Cloud Pub/Sub topic.',
        ),
      }),
    )
    .output(NotificationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV4Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'updateMask?': 'string',
        'author?': AuthorSchema.describe('Output only. The author of the question.'),
        'createTime?': type('string').describe(
          'Output only. The timestamp for when the question was written.',
        ),
        'text?': type('string').describe(
          'The text of the question. It should contain at least three words and the total length should be greater than or equal to 10 characters. The maximum length is 4096 characters.',
        ),
        'topAnswers?': type(AnswerSchema)
          .array()
          .describe(
            'Output only. A list of answers to the question, sorted by upvotes. This may not be a complete list of answers depending on the request parameters (answers_per_question)',
          ),
        'totalAnswerCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Output only. The total number of answers posted for this question.'),
        'updateTime?': type('string').describe(
          'Output only. The timestamp for when the question was last modified.',
        ),
        'upvoteCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Output only. The number of upvotes for the question.'),
      }),
    )
    .output(QuestionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NameLocalPostsReportInsights: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'basicRequest?': BasicMetricsRequestSchema.describe(
          'A request to include basic metric insights in the report. This request applies to all posts requested.',
        ),
        'localPostNames?': type('string[]').describe(
          'Required. The list of posts for which to fetch insights data. All posts have to belong to the location whose name is specified in the `name` field.',
        ),
      }),
    )
    .output(ReportLocalPostInsightsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NameLocationsBatchGet: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'locationNames?': type('string[]').describe(
          'A collection of locations to fetch, specified by their names.',
        ),
      }),
    )
    .output(BatchGetLocationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NameLocationsBatchGetReviews: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'ignoreRatingOnlyReviews?': type('boolean').describe(
          'Whether to ignore rating-only reviews.',
        ),
        'locationNames?': type('string[]').describe(
          'A collection of locations to fetch reviews for, specified by their names.',
        ),
        'orderBy?': type('string').describe(
          'Optional. Specifies the field to sort reviews by. If unspecified, the order of reviews returned will default to `update_time desc`. Valid orders to sort by are `rating`, `rating desc` and `update_time desc`. `rating` will return reviews in ascending order. `update_time`(i.e. ascending order) is not supported.',
        ),
        'pageSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'How many reviews to fetch per page. The default value is 200.',
        ),
        'pageToken?': type('string').describe('If specified, it fetches the next page of reviews.'),
      }),
    )
    .output(BatchGetReviewsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NameLocationsReportInsights: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'basicRequest?': BasicMetricsRequestSchema.describe(
          'A request to include basic metric insights in the report.',
        ),
        'drivingDirectionsRequest?': DrivingDirectionMetricsRequestSchema.describe(
          'A request to include insights about driving-direction requests in the report.',
        ),
        'locationNames?': type('string[]').describe(
          'A collection of locations to fetch insights for, specified by their names.',
        ),
      }),
    )
    .output(ReportLocationInsightsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4NameReply: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'comment?': type('string').describe(
          'The body of the reply as plain text with markups. The maximum length is 4096 bytes.',
        ),
        'updateTime?': type('string').describe(
          'Output only. The timestamp for when the reply was last modified.',
        ),
      }),
    )
    .output(ReviewReplySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4NameReply: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NameAccept: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NameAssociate: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'placeId?': type('string').describe(
          'The association to establish. If not set, it indicates no match.',
        ),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NameClearAssociation: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NameComplete: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'pin?': type('string').describe(
          'PIN code received by the merchant to complete the verification.',
        ),
      }),
    )
    .output(CompleteVerificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NameDecline: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NameFetchVerificationOptions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'context?': ServiceBusinessContextSchema.describe(
          'Extra context information for the verification of service businesses. Required for the locations whose business type is CUSTOMER_LOCATION_ONLY. INVALID_ARGUMENT will be thrown if it is set for other business types of locations.',
        ),
        'languageCode?': type('string').describe(
          'The BCP 47 language code representing the language that is to be used for the verification process. Available options vary by language.',
        ),
      }),
    )
    .output(FetchVerificationOptionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NameFindMatches: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'languageCode?': type('string').describe(
          'The preferred language for the matching location (in BCP-47 format).',
        ),
        'maxCacheDuration?': type('string').describe(
          'Deprecated. This field is ignored for all requests.',
        ),
        'numResults?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'The number of matches to return. The default value is 3, with a maximum of 10. Note that latency may increase if more are requested. There is no pagination.',
        ),
      }),
    )
    .output(FindMatchingLocationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NameGenerateAccountNumber: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NameGetGoogleUpdated: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'readMask?': 'string',
      }),
    )
    .output(GetGoogleUpdatedLodgingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NameGoogleUpdated: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(GoogleUpdatedLocationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NameRecommendGoogleLocations: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListRecommendedGoogleLocationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NameReport: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'locationGroupName?': type('string').describe(
          'Optional. The resource name of the location group that this Google Location is being reported for, in the format `accounts/{account_id}`.',
        ),
        'reportReasonBadLocation?': type(
          "'BAD_LOCATION_REASON_UNSPECIFIED' | 'NOT_A_LOCATION' | 'PERMANENTLY_CLOSED' | 'DOES_NOT_EXIST' | 'SPAM' | 'NOT_A_BUSINESS' | 'MOVED' | 'DUPLICATE'",
        ).describe(
          'The reason for which the user is reporting this location when the issue is with the location itself.',
        ),
        'reportReasonBadRecommendation?': type(
          "'BAD_RECOMMENDATION_REASON_UNSPECIFIED' | 'NOT_A_STORE_FRONT' | 'NOT_PART_OF_SUGGESTED_CHAIN' | 'IRRELEVANT'",
        ).describe(
          'The reason for which the user is reporting this location when the issue is with the recommendation. This report is useful if the location has been recommended to the Business Profile account.',
        ),
        'reportReasonElaboration?': type('string').describe(
          'Optional. A text entry for elaborating on the reason for which the user is reporting this location. The maximum length is 512 characters.',
        ),
        'reportReasonLanguageCode?': type('string').describe(
          'Optional. The BCP 47 code of language used in `report_reason_elaboration`.',
        ),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NameTransfer: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'toAccount?': type('string').describe(
          'Name of the account resource to transfer the location to (for example, "accounts/8675309").',
        ),
      }),
    )
    .output(LocationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NameVerify: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'addressInput?': AddressInputSchema.describe('The input for ADDRESS method.'),
        'context?': ServiceBusinessContextSchema.describe(
          'Extra context information for the verification of service businesses. Required for the locations whose business type is CUSTOMER_LOCATION_ONLY. For ADDRESS verification, the address will be used to send out postcard. For other methods, it should be the same as the one that is passed to FetchVerificationOptions. INVALID_ARGUMENT will be thrown if it is set for other types of business locations.',
        ),
        'emailInput?': EmailInputSchema.describe('The input for EMAIL method.'),
        'languageCode?': type('string').describe(
          'The BCP 47 language code representing the language that is to be used for the verification process.',
        ),
        'method?': type(
          "'VERIFICATION_METHOD_UNSPECIFIED' | 'ADDRESS' | 'EMAIL' | 'PHONE_CALL' | 'SMS' | 'AUTO'",
        ).describe('Verification method.'),
        'phoneInput?': PhoneInputSchema.describe('The input for PHONE_CALL/SMS method'),
      }),
    )
    .output(VerifyLocationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ParentAdmins: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
      }),
    )
    .output(ListLocationAdminsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4ParentAdmins: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'adminName?': type('string').describe(
          "The name of the admin. When making the initial invitation, this is the invitee's email address. On `GET` calls, the user's email address is returned if the invitation is still pending. Otherwise, it contains the user's first and last names.",
        ),
        'name?': type('string').describe(
          'The resource name. For account admins, this is in the form: `accounts/{account_id}/admins/{admin_id}` For location admins, this is in the form: `accounts/{account_id}/locations/{location_id}/admins/{admin_id}`',
        ),
        'pendingInvitation?': type('boolean').describe(
          'Output only. Indicates whether this admin has a pending invitation for the specified resource.',
        ),
        'role?': type(
          "'ADMIN_ROLE_UNSPECIFIED' | 'OWNER' | 'CO_OWNER' | 'MANAGER' | 'COMMUNITY_MANAGER'",
        ).describe(
          'Specifies the AdminRole that this admin uses with the specified Account or Location resource.',
        ),
      }),
    )
    .output(AdminSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ParentAnswers: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListAnswersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4ParentAnswersDelete: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4ParentAnswersUpsert: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'answer?': AnswerSchema.describe('The new answer.'),
      }),
    )
    .output(AnswerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ParentInsuranceNetworks: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'languageCode?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListInsuranceNetworksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ParentInvitations: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'targetType?': "'ALL' | 'ACCOUNTS_ONLY' | 'LOCATIONS_ONLY'",
      }),
    )
    .output(ListInvitationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ParentLocalPosts: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListLocalPostsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4ParentLocalPosts: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'alertType?': type("'ALERT_TYPE_UNSPECIFIED' | 'COVID_19'").describe(
          'The type of alert the post is created for. This field is only applicable for posts of topic_type Alert, and behaves as a sub-type of Alerts.',
        ),
        'callToAction?': CallToActionSchema.describe(
          'The URL that users are sent to when clicking through the promotion. Ignored for topic type `OFFER`.',
        ),
        'createTime?': type('string').describe('Output only. Time of the creation of the post.'),
        'event?': LocalPostEventSchema.describe(
          'Event information. Required for topic types `EVENT` and `OFFER`.',
        ),
        'languageCode?': type('string').describe('The language of the local post.'),
        'media?': type(MediaItemSchema)
          .array()
          .describe(
            'The media associated with the post. source_url is the only supported data field for a LocalPost MediaItem.',
          ),
        'name?': type('string').describe(
          'Output only. Google identifier for this local post in the form: `accounts/{account_id}/locations/{location_id}/localPosts/{local_post_id}`',
        ),
        'offer?': LocalPostOfferSchema.describe(
          'Additional data for offer posts. This should only be set when the topic_type is OFFER.',
        ),
        'searchUrl?': type('string').describe(
          'Output only. The link to the local post in Google search. This link can be used to share the post via social media, email, text, etc.',
        ),
        'state?': type(
          "'LOCAL_POST_STATE_UNSPECIFIED' | 'REJECTED' | 'LIVE' | 'PROCESSING'",
        ).describe(
          'Output only. The state of the post, indicating what part of its lifecycle it is in.',
        ),
        'summary?': type('string').describe('Description/body of the local post.'),
        'topicType?': type(
          "'LOCAL_POST_TOPIC_TYPE_UNSPECIFIED' | 'STANDARD' | 'EVENT' | 'OFFER' | 'ALERT'",
        ).describe('Required. The topic type of the post: standard, event, offer, or alert.'),
        'updateTime?': type('string').describe(
          'Output only. Time of the last modification of the post made by the user.',
        ),
      }),
    )
    .output(LocalPostSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ParentLocations: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'languageCode?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListLocationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4ParentLocations: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'requestId?': 'string',
        'validateOnly?': 'boolean',
        'adWordsLocationExtensions?': AdWordsLocationExtensionsSchema.describe(
          'Additional information that is surfaced in AdWords.',
        ),
        'additionalCategories?': type(CategorySchema)
          .array()
          .describe(
            "Additional categories to describe your business. Categories help your customers find accurate, specific results for services they're interested in. To keep your business information accurate and live, make sure that you use as few categories as possible to describe your overall core business. Choose categories that are as specific as possible, but representative of your main business.",
          ),
        'additionalPhones?': type('string[]').describe(
          'Up to two phone numbers (mobile or landline, no fax) at which your business can be called, in addition to your primary phone number.',
        ),
        'address?': PostalAddressSchema.describe(
          'A precise, accurate address to describe your business location. PO boxes or mailboxes located at remote locations are not acceptable. At this time, you can specify a maximum of five `address_lines` values in the address.',
        ),
        'attributes?': type(AttributeSchema).array().describe('Attributes for this location.'),
        'labels?': type('string[]').describe(
          'A collection of free-form strings to allow you to tag your business. These labels are NOT user facing; only you can see them. Limited to 255 characters (per label).',
        ),
        'languageCode?': type('string').describe(
          'The language of the location. Set during creation and not updateable.',
        ),
        'latlng?': LatLngSchema.describe(
          'User-provided latitude and longitude. When creating a location, this field is ignored if the provided address geocodes successfully. This field is only returned on get requests if the user-provided `latlng` value was accepted during create, or the `latlng` value was updated through the Business Profile website. This field cannot be updated.',
        ),
        'locationKey?': LocationKeySchema.describe(
          'A collection of keys that link this business to other Google properties, such as a Google+ page and Google Maps Places.',
        ),
        'locationName?': type('string').describe(
          'Location name should reflect your business\'s real-world name, as used consistently on your storefront, website, and stationery, and as known to customers. Any additional information, when relevant, can be included in other fields of the resource (for example, `Address`, `Categories`). Don\'t add unnecessary information to your name (for example, prefer "Google" over "Google Inc. - Mountain View Corporate Headquarters"). Don\'t include marketing taglines, store codes, special characters, hours or closed/open status, phone numbers, website URLs, service/product information, location/address or directions, or containment information (for example, "Chase ATM in Duane Reade").',
        ),
        'locationState?': LocationStateSchema.describe(
          'Output only. A set of booleans that reflects the [state of a location.](https://support.google.com/business/answer/3480862)',
        ),
        'metadata?': MetadataSchema.describe(
          'Output Only. Additional non-user-editable information.',
        ),
        'moreHours?': type(MoreHoursSchema)
          .array()
          .describe("More hours for a business's different departments or specific customers."),
        'name?': type('string').describe(
          'Google identifier for this location in the form: `accounts/{account_id}/locations/{location_id}` In the context of matches, this field will not be populated.',
        ),
        'openInfo?': OpenInfoSchema.describe(
          'A flag that indicates whether the location is currently open for business.',
        ),
        'priceLists?': type(PriceListSchema)
          .array()
          .describe('Price list information for this location.'),
        'primaryCategory?': CategorySchema.describe(
          'Category that best describes the core business this location engages in.',
        ),
        'primaryPhone?': type('string').describe(
          'A phone number that connects to your individual business location as directly as possible. Use a local phone number instead of a central, call center helpline number whenever possible.',
        ),
        'profile?': ProfileSchema.describe(
          'Describes your business in your own voice and shares with users the unique story of your business and offerings.',
        ),
        'regularHours?': BusinessHoursSchema.describe('Operating hours for the business.'),
        'relationshipData?': RelationshipDataSchema.describe(
          'All locations and chain related to this one.',
        ),
        'serviceArea?': ServiceAreaBusinessSchema.describe(
          "Service area businesses provide their service at the customer's location. If this business is a service area business, this field describes the area(s) serviced by the business.",
        ),
        'specialHours?': SpecialHoursSchema.describe(
          'Special hours for the business. This typically includes holiday hours, and other times outside of regular operating hours. These override regular business hours.',
        ),
        'storeCode?': type('string').describe(
          'External identifier for this location, which must be unique inside a given account. This is a means of associating the location with your own records.',
        ),
        'websiteUrl?': type('string').describe(
          'A URL for this business. If possible, use a URL that represents this individual business location instead of a generic website/URL that represents all locations, or the brand.',
        ),
      }),
    )
    .output(LocationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ParentMedia: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListMediaItemsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4ParentMedia: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'attribution?': AttributionSchema.describe(
          'Output only. Attribution information for customer media items. You must display this attribution as provided to your users and must not delete or alter the attribution.',
        ),
        'createTime?': type('string').describe('Output only. Creation time of this media item.'),
        'dataRef?': MediaItemDataRefSchema.describe(
          'Input only. A reference to media item binary data as obtained by the `StartUploadMediaItemData` method. When creating a media item, either sourceUrl or dataRef must be set.',
        ),
        'description?': type('string').describe(
          'Description for this media item. Descriptions cannot be modified through the Google My Business API, but can be set when creating a new media item that is not a cover photo.',
        ),
        'dimensions?': DimensionsSchema.describe(
          'Output only. The dimensions (width and height) in pixels.',
        ),
        'googleUrl?': type('string').describe(
          'Output only. Google-hosted URL for this media item. This URL is not static since it may change over time. For video this will be a preview image with an overlaid play icon.',
        ),
        'insights?': MediaInsightsSchema.describe('Output only. Statistics for this media item.'),
        'locationAssociation?': LocationAssociationSchema.describe(
          'Required when calling `CreatePhoto`. Describes how this media item is connected to its location. Must be either a category (for example, EXTERIOR) or the ID of a price list item. This is required when adding new media to a location with `CreateMediaItem`. For other types of media, for example, photos on local posts, this will not be present.',
        ),
        'mediaFormat?': type("'MEDIA_FORMAT_UNSPECIFIED' | 'PHOTO' | 'VIDEO'").describe(
          'The format of this media item. Must be set when the media item is created, and is read-only on all other requests. Cannot be updated.',
        ),
        'name?': type('string').describe(
          'The resource name for this media item. `accounts/{account_id}/locations/{location_id}/media/{media_key}`',
        ),
        'sourceUrl?': type('string').describe(
          'A publicly accessible URL where the media item can be retrieved from. When creating one of this or data_ref must be set to specify the source of the media item. If `source_url` was used when creating a media item, it will be populated with that source URL when the media item is retrieved. This field cannot be updated.',
        ),
        'thumbnailUrl?': type('string').describe(
          'Output only. Where provided, the URL of a thumbnail image for this media item.',
        ),
      }),
    )
    .output(MediaItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ParentMediaCustomers: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListCustomerMediaItemsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4ParentMediaStartUpload: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
      }),
    )
    .output(MediaItemDataRefSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ParentQuestions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'answersPerQuestion?': 'number.integer',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListQuestionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4ParentQuestions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'author?': AuthorSchema.describe('Output only. The author of the question.'),
        'createTime?': type('string').describe(
          'Output only. The timestamp for when the question was written.',
        ),
        'name?': type('string').describe(
          'Output only. The unique name for the question. accounts/*/locations/*/questions/*',
        ),
        'text?': type('string').describe(
          'The text of the question. It should contain at least three words and the total length should be greater than or equal to 10 characters. The maximum length is 4096 characters.',
        ),
        'topAnswers?': type(AnswerSchema)
          .array()
          .describe(
            'Output only. A list of answers to the question, sorted by upvotes. This may not be a complete list of answers depending on the request parameters (answers_per_question)',
          ),
        'totalAnswerCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Output only. The total number of answers posted for this question.'),
        'updateTime?': type('string').describe(
          'Output only. The timestamp for when the question was last modified.',
        ),
        'upvoteCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Output only. The number of upvotes for the question.'),
      }),
    )
    .output(QuestionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ParentReviews: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListReviewsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ParentVerifications: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListVerificationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
