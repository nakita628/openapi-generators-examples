import { Elysia, t } from 'elysia'
import {
  AliasNameSchema,
  BadRequestExceptionSchema,
  BooleanSchema,
  BotAliasMetadataSchema,
  BotAliasMetadataListSchema,
  BotChannelAssociationSchema,
  BotChannelAssociationListSchema,
  BotChannelNameSchema,
  BotMetadataSchema,
  BotMetadataListSchema,
  BotNameSchema,
  ChannelConfigurationMapSchema,
  ChannelStatusSchema,
  ChannelTypeSchema,
  ConfidenceThresholdSchema,
  ConflictExceptionSchema,
  ContentStringSchema,
  ContentTypeSchema,
  ConversationLogsResponseSchema,
  CountSchema,
  CreateBotVersionResponseSchema,
  DescriptionSchema,
  DestinationSchema,
  GetBotAliasResponseSchema,
  GetBotAliasesResponseSchema,
  GetBotChannelAssociationResponseSchema,
  GetBotChannelAssociationsResponseSchema,
  GetBotResponseSchema,
  GetBotVersionsResponseSchema,
  GetBotsResponseSchema,
  GetUtterancesViewResponseSchema,
  GroupNumberSchema,
  IamRoleArnSchema,
  IntentSchema,
  IntentListSchema,
  IntentNameSchema,
  InternalFailureExceptionSchema,
  KmsKeyArnSchema,
  LimitExceededExceptionSchema,
  ListOfUtteranceSchema,
  ListsOfUtterancesSchema,
  LocaleSchema,
  LogSettingsRequestSchema,
  LogSettingsRequestListSchema,
  LogSettingsResponseSchema,
  LogSettingsResponseListSchema,
  LogTypeSchema,
  MessageSchema,
  MessageListSchema,
  NextTokenSchema,
  NotFoundExceptionSchema,
  PreconditionFailedExceptionSchema,
  PromptSchema,
  PromptMaxAttemptsSchema,
  PutBotAliasResponseSchema,
  PutBotResponseSchema,
  ResourceArnSchema,
  ResourceInUseExceptionSchema,
  ResourcePrefixSchema,
  ResponseCardSchema,
  SessionTTLSchema,
  StatementSchema,
  StatusSchema,
  StringSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  TimestampSchema,
  UtteranceDataSchema,
  UtteranceListSchema,
  UtteranceStringSchema,
  VersionSchema,
} from '../../components/schemas'
import { BotsModel } from './model'

export const bots = new Elysia()
  .model({
    AliasName: AliasNameSchema,
    BadRequestException: BadRequestExceptionSchema,
    Boolean: BooleanSchema,
    BotAliasMetadata: BotAliasMetadataSchema,
    BotAliasMetadataList: BotAliasMetadataListSchema,
    BotChannelAssociation: BotChannelAssociationSchema,
    BotChannelAssociationList: BotChannelAssociationListSchema,
    BotChannelName: BotChannelNameSchema,
    BotMetadata: BotMetadataSchema,
    BotMetadataList: BotMetadataListSchema,
    BotName: BotNameSchema,
    ChannelConfigurationMap: ChannelConfigurationMapSchema,
    ChannelStatus: ChannelStatusSchema,
    ChannelType: ChannelTypeSchema,
    ConfidenceThreshold: ConfidenceThresholdSchema,
    ConflictException: ConflictExceptionSchema,
    ContentString: ContentStringSchema,
    ContentType: ContentTypeSchema,
    ConversationLogsResponse: ConversationLogsResponseSchema,
    Count: CountSchema,
    CreateBotVersionResponse: CreateBotVersionResponseSchema,
    Description: DescriptionSchema,
    Destination: DestinationSchema,
    GetBotAliasResponse: GetBotAliasResponseSchema,
    GetBotAliasesResponse: GetBotAliasesResponseSchema,
    GetBotChannelAssociationResponse: GetBotChannelAssociationResponseSchema,
    GetBotChannelAssociationsResponse: GetBotChannelAssociationsResponseSchema,
    GetBotResponse: GetBotResponseSchema,
    GetBotVersionsResponse: GetBotVersionsResponseSchema,
    GetBotsResponse: GetBotsResponseSchema,
    GetUtterancesViewResponse: GetUtterancesViewResponseSchema,
    GroupNumber: GroupNumberSchema,
    IamRoleArn: IamRoleArnSchema,
    Intent: IntentSchema,
    IntentList: IntentListSchema,
    IntentName: IntentNameSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    KmsKeyArn: KmsKeyArnSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListOfUtterance: ListOfUtteranceSchema,
    ListsOfUtterances: ListsOfUtterancesSchema,
    Locale: LocaleSchema,
    LogSettingsRequest: LogSettingsRequestSchema,
    LogSettingsRequestList: LogSettingsRequestListSchema,
    LogSettingsResponse: LogSettingsResponseSchema,
    LogSettingsResponseList: LogSettingsResponseListSchema,
    LogType: LogTypeSchema,
    Message: MessageSchema,
    MessageList: MessageListSchema,
    NextToken: NextTokenSchema,
    NotFoundException: NotFoundExceptionSchema,
    PreconditionFailedException: PreconditionFailedExceptionSchema,
    Prompt: PromptSchema,
    PromptMaxAttempts: PromptMaxAttemptsSchema,
    PutBotAliasResponse: PutBotAliasResponseSchema,
    PutBotResponse: PutBotResponseSchema,
    ResourceArn: ResourceArnSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourcePrefix: ResourcePrefixSchema,
    ResponseCard: ResponseCardSchema,
    SessionTTL: SessionTTLSchema,
    Statement: StatementSchema,
    Status: StatusSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    Timestamp: TimestampSchema,
    UtteranceData: UtteranceDataSchema,
    UtteranceList: UtteranceListSchema,
    UtteranceString: UtteranceStringSchema,
    Version: VersionSchema,
  })
  .post('/bots/:botName/versions', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: BotsModel.CreateBotVersionParams,
    headers: BotsModel.CreateBotVersionHeaders,
    body: BotsModel.CreateBotVersionBody,
    response: {
      201: 'CreateBotVersionResponse',
      480: 'NotFoundException',
      481: 'ConflictException',
      482: 'LimitExceededException',
      483: 'InternalFailureException',
      484: 'BadRequestException',
      485: 'PreconditionFailedException',
    },
    detail: {
      tags: [],
      description:
        "<p>Creates a new version of the bot based on the <code>$LATEST</code> version. If the <code>$LATEST</code> version of this resource hasn't changed since you created the last version, Amazon Lex doesn't create a new version. It returns the last created version.</p> <note> <p>You can update only the <code>$LATEST</code> version of the bot. You can't update the numbered versions that you create with the <code>CreateBotVersion</code> operation.</p> </note> <p> When you create the first version of a bot, Amazon Lex sets the version to 1. Subsequent versions increment by 1. For more information, see <a>versioning-intro</a>. </p> <p> This operation requires permission for the <code>lex:CreateBotVersion</code> action. </p>",
      operationId: 'CreateBotVersion',
    },
  })
  .delete('/bots/:botName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: BotsModel.DeleteBotParams,
    headers: BotsModel.DeleteBotHeaders,
    response: {
      204: t.Void(),
      480: 'NotFoundException',
      481: 'ConflictException',
      482: 'LimitExceededException',
      483: 'InternalFailureException',
      484: 'BadRequestException',
      485: 'ResourceInUseException',
    },
    detail: {
      tags: [],
      description:
        "<p>Deletes all versions of the bot, including the <code>$LATEST</code> version. To delete a specific version of the bot, use the <a>DeleteBotVersion</a> operation. The <code>DeleteBot</code> operation doesn't immediately remove the bot schema. Instead, it is marked for deletion and removed later.</p> <p>Amazon Lex stores utterances indefinitely for improving the ability of your bot to respond to user inputs. These utterances are not removed when the bot is deleted. To remove the utterances, use the <a>DeleteUtterances</a> operation.</p> <p>If a bot has an alias, you can't delete it. Instead, the <code>DeleteBot</code> operation returns a <code>ResourceInUseException</code> exception that includes a reference to the alias that refers to the bot. To remove the reference to the bot, delete the alias. If you get the same exception again, delete the referring alias until the <code>DeleteBot</code> operation is successful.</p> <p>This operation requires permissions for the <code>lex:DeleteBot</code> action.</p>",
      operationId: 'DeleteBot',
    },
  })
  .get('/bots/:botName/aliases/:aliasName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: BotsModel.GetBotAliasParams,
    headers: BotsModel.GetBotAliasHeaders,
    response: {
      200: 'GetBotAliasResponse',
      480: 'NotFoundException',
      481: 'LimitExceededException',
      482: 'InternalFailureException',
      483: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns information about an Amazon Lex bot alias. For more information about aliases, see <a>versioning-aliases</a>.</p> <p>This operation requires permissions for the <code>lex:GetBotAlias</code> action.</p>',
      operationId: 'GetBotAlias',
    },
  })
  .put('/bots/:botName/aliases/:aliasName', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: BotsModel.PutBotAliasParams,
    headers: BotsModel.PutBotAliasHeaders,
    body: BotsModel.PutBotAliasBody,
    response: {
      200: 'PutBotAliasResponse',
      480: 'ConflictException',
      481: 'LimitExceededException',
      482: 'InternalFailureException',
      483: 'BadRequestException',
      484: 'PreconditionFailedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates an alias for the specified version of the bot or replaces an alias for the specified bot. To change the version of the bot that the alias points to, replace the alias. For more information about aliases, see <a>versioning-aliases</a>.</p> <p>This operation requires permissions for the <code>lex:PutBotAlias</code> action. </p>',
      operationId: 'PutBotAlias',
    },
  })
  .delete('/bots/:botName/aliases/:aliasName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: BotsModel.DeleteBotAliasParams,
    headers: BotsModel.DeleteBotAliasHeaders,
    response: {
      204: t.Void(),
      480: 'NotFoundException',
      481: 'ConflictException',
      482: 'LimitExceededException',
      483: 'InternalFailureException',
      484: 'BadRequestException',
      485: 'ResourceInUseException',
    },
    detail: {
      tags: [],
      description:
        "<p>Deletes an alias for the specified bot. </p> <p>You can't delete an alias that is used in the association between a bot and a messaging channel. If an alias is used in a channel association, the <code>DeleteBot</code> operation returns a <code>ResourceInUseException</code> exception that includes a reference to the channel association that refers to the bot. You can remove the reference to the alias by deleting the channel association. If you get the same exception again, delete the referring association until the <code>DeleteBotAlias</code> operation is successful.</p>",
      operationId: 'DeleteBotAlias',
    },
  })
  .get('/bots/:botName/aliases/:aliasName/channels/:name', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: BotsModel.GetBotChannelAssociationParams,
    headers: BotsModel.GetBotChannelAssociationHeaders,
    response: {
      200: 'GetBotChannelAssociationResponse',
      480: 'NotFoundException',
      481: 'LimitExceededException',
      482: 'InternalFailureException',
      483: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns information about the association between an Amazon Lex bot and a messaging platform.</p> <p>This operation requires permissions for the <code>lex:GetBotChannelAssociation</code> action.</p>',
      operationId: 'GetBotChannelAssociation',
    },
  })
  .delete('/bots/:botName/aliases/:aliasName/channels/:name', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: BotsModel.DeleteBotChannelAssociationParams,
    headers: BotsModel.DeleteBotChannelAssociationHeaders,
    response: {
      204: t.Void(),
      480: 'NotFoundException',
      481: 'ConflictException',
      482: 'LimitExceededException',
      483: 'InternalFailureException',
      484: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes the association between an Amazon Lex bot and a messaging platform.</p> <p>This operation requires permission for the <code>lex:DeleteBotChannelAssociation</code> action.</p>',
      operationId: 'DeleteBotChannelAssociation',
    },
  })
  .delete('/bots/:botName/versions/:versionoralias', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: BotsModel.DeleteBotVersionParams,
    headers: BotsModel.DeleteBotVersionHeaders,
    response: {
      204: t.Void(),
      480: 'NotFoundException',
      481: 'ConflictException',
      482: 'LimitExceededException',
      483: 'InternalFailureException',
      484: 'BadRequestException',
      485: 'ResourceInUseException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes a specific version of a bot. To delete all versions of a bot, use the <a>DeleteBot</a> operation. </p> <p>This operation requires permissions for the <code>lex:DeleteBotVersion</code> action.</p>',
      operationId: 'DeleteBotVersion',
    },
  })
  .delete('/bots/:botName/utterances/:userId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: BotsModel.DeleteUtterancesParams,
    headers: BotsModel.DeleteUtterancesHeaders,
    response: {
      204: t.Void(),
      480: 'NotFoundException',
      481: 'LimitExceededException',
      482: 'InternalFailureException',
      483: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        "<p>Deletes stored utterances.</p> <p>Amazon Lex stores the utterances that users send to your bot. Utterances are stored for 15 days for use with the <a>GetUtterancesView</a> operation, and then stored indefinitely for use in improving the ability of your bot to respond to user input.</p> <p>Use the <code>DeleteUtterances</code> operation to manually delete stored utterances for a specific user. When you use the <code>DeleteUtterances</code> operation, utterances stored for improving your bot's ability to respond to user input are deleted immediately. Utterances stored for use with the <code>GetUtterancesView</code> operation are deleted after 15 days.</p> <p>This operation requires permissions for the <code>lex:DeleteUtterances</code> action.</p>",
      operationId: 'DeleteUtterances',
    },
  })
  .get('/bots/:botName/versions/:versionoralias', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: BotsModel.GetBotParams,
    headers: BotsModel.GetBotHeaders,
    response: {
      200: 'GetBotResponse',
      480: 'NotFoundException',
      481: 'LimitExceededException',
      482: 'InternalFailureException',
      483: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns metadata information for a specific bot. You must provide the bot name and the bot version or alias. </p> <p> This operation requires permissions for the <code>lex:GetBot</code> action. </p>',
      operationId: 'GetBot',
    },
  })
  .get('/bots/:botName/aliases', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: BotsModel.GetBotAliasesParams,
    query: BotsModel.GetBotAliasesQuery,
    headers: BotsModel.GetBotAliasesHeaders,
    response: {
      200: 'GetBotAliasesResponse',
      480: 'LimitExceededException',
      481: 'InternalFailureException',
      482: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of aliases for a specified Amazon Lex bot.</p> <p>This operation requires permissions for the <code>lex:GetBotAliases</code> action.</p>',
      operationId: 'GetBotAliases',
    },
  })
  .get('/bots/:botName/aliases/:aliasName/channels', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: BotsModel.GetBotChannelAssociationsParams,
    query: BotsModel.GetBotChannelAssociationsQuery,
    headers: BotsModel.GetBotChannelAssociationsHeaders,
    response: {
      200: 'GetBotChannelAssociationsResponse',
      480: 'LimitExceededException',
      481: 'InternalFailureException',
      482: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p> Returns a list of all of the channels associated with the specified bot. </p> <p>The <code>GetBotChannelAssociations</code> operation requires permissions for the <code>lex:GetBotChannelAssociations</code> action.</p>',
      operationId: 'GetBotChannelAssociations',
    },
  })
  .get('/bots/:botName/versions', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: BotsModel.GetBotVersionsParams,
    query: BotsModel.GetBotVersionsQuery,
    headers: BotsModel.GetBotVersionsHeaders,
    response: {
      200: 'GetBotVersionsResponse',
      480: 'NotFoundException',
      481: 'LimitExceededException',
      482: 'InternalFailureException',
      483: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>Gets information about all of the versions of a bot.</p> <p>The <code>GetBotVersions</code> operation returns a <code>BotMetadata</code> object for each version of a bot. For example, if a bot has three numbered versions, the <code>GetBotVersions</code> operation returns four <code>BotMetadata</code> objects in the response, one for each numbered version and one for the <code>$LATEST</code> version. </p> <p>The <code>GetBotVersions</code> operation always returns at least one version, the <code>$LATEST</code> version.</p> <p>This operation requires permissions for the <code>lex:GetBotVersions</code> action.</p>',
      operationId: 'GetBotVersions',
    },
  })
  .get('/bots', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: BotsModel.GetBotsQuery,
    headers: BotsModel.GetBotsHeaders,
    response: {
      200: 'GetBotsResponse',
      480: 'NotFoundException',
      481: 'LimitExceededException',
      482: 'InternalFailureException',
      483: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        "<p>Returns bot information as follows: </p> <ul> <li> <p>If you provide the <code>nameContains</code> field, the response includes information for the <code>$LATEST</code> version of all bots whose name contains the specified string.</p> </li> <li> <p>If you don't specify the <code>nameContains</code> field, the operation returns information about the <code>$LATEST</code> version of all of your bots.</p> </li> </ul> <p>This operation requires permission for the <code>lex:GetBots</code> action.</p>",
      operationId: 'GetBots',
    },
  })
  .get(
    '/bots/:botName/utterances#view=aggregation&bot_versions&status_type',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: BotsModel.GetUtterancesViewParams,
      query: BotsModel.GetUtterancesViewQuery,
      headers: BotsModel.GetUtterancesViewHeaders,
      response: {
        200: 'GetUtterancesViewResponse',
        480: 'LimitExceededException',
        481: 'InternalFailureException',
        482: 'BadRequestException',
      },
      detail: {
        tags: [],
        description:
          '<p>Use the <code>GetUtterancesView</code> operation to get information about the utterances that your users have made to your bot. You can use this list to tune the utterances that your bot responds to.</p> <p>For example, say that you have created a bot to order flowers. After your users have used your bot for a while, use the <code>GetUtterancesView</code> operation to see the requests that they have made and whether they have been successful. You might find that the utterance "I want flowers" is not being recognized. You could add this utterance to the <code>OrderFlowers</code> intent so that your bot recognizes that utterance.</p> <p>After you publish a new version of a bot, you can get information about the old version and the new so that you can compare the performance across the two versions. </p> <p>Utterance statistics are generated once a day. Data is available for the last 15 days. You can request information for up to 5 versions of your bot in each request. Amazon Lex returns the most frequent utterances received by the bot in the last 15 days. The response contains information about a maximum of 100 utterances for each version.</p> <p>If you set <code>childDirected</code> field to true when you created your bot, if you are using slot obfuscation with one or more slots, or if you opted out of participating in improving Amazon Lex, utterances are not available.</p> <p>This operation requires permissions for the <code>lex:GetUtterancesView</code> action.</p>',
        operationId: 'GetUtterancesView',
      },
    },
  )
  .put('/bots/:botName/versions/$LATEST', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: BotsModel.PutBotParams,
    headers: BotsModel.PutBotHeaders,
    body: BotsModel.PutBotBody,
    response: {
      200: 'PutBotResponse',
      480: 'ConflictException',
      481: 'LimitExceededException',
      482: 'InternalFailureException',
      483: 'BadRequestException',
      484: 'PreconditionFailedException',
    },
    detail: {
      tags: [],
      description:
        "<p>Creates an Amazon Lex conversational bot or replaces an existing bot. When you create or update a bot you are only required to specify a name, a locale, and whether the bot is directed toward children under age 13. You can use this to add intents later, or to remove intents from an existing bot. When you create a bot with the minimum information, the bot is created or updated but Amazon Lex returns the <code/> response <code>FAILED</code>. You can build the bot after you add one or more intents. For more information about Amazon Lex bots, see <a>how-it-works</a>. </p> <p>If you specify the name of an existing bot, the fields in the request replace the existing values in the <code>$LATEST</code> version of the bot. Amazon Lex removes any fields that you don't provide values for in the request, except for the <code>idleTTLInSeconds</code> and <code>privacySettings</code> fields, which are set to their default values. If you don't specify values for required fields, Amazon Lex throws an exception.</p> <p>This operation requires permissions for the <code>lex:PutBot</code> action. For more information, see <a>security-iam</a>.</p>",
      operationId: 'PutBot',
    },
  })
