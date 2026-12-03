import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const apiRouter = t.router({
  postApiAppsPublicAppIdIncoming: t.procedure
    .input(
      type({
        'app-id': 'string',
        action: type('string').describe('The action can either be `handover` or `close-chat`. '),
        sessionId: type('string').describe('The ID of the Rasa session.'),
        'actionData?': type({
          'targetDepartment?': type('string').describe('The targeted department.'),
        }),
      }),
    )
    .output(type({ 'msg?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAppsPublicAppIdTemplateMessage: t.procedure
    .input(
      type({
        appId: 'string',
        phoneNumbers: type('string[]').describe(
          'Recipient WhatsApp IDs where you want to send the template message. You can validate a WhatsApp id from <a href="https://developers.facebook.com/docs/whatsapp/on-premises/reference/contacts" target="_blank">here</a>.',
        ),
        connectedWhatsAppNo: type('string').describe(
          'The WhatsApp Number from which you want to send this template message. The WhatsApp number connected to your workspace via the app.',
        ),
        'targetAgent?': type('string').describe(
          'Username of the agent you want to transfer the chat to when the WhatsApp user replies.',
        ),
        'targetDepartment?': type('string').describe(
          'Department name or ID where you want to transfer the chat to when the WhatsApp user replies.',
        ),
        template: type({
          'namespace?': 'string',
          'name?': 'string',
          'language?': type({ 'code?': 'string', 'policy?': 'string' }),
          'components?': type(
            type({
              'type?': 'string',
              'parameters?': type(type({ 'type?': 'string', 'text?': 'string' })).array(),
            }),
          ).array(),
        }).describe(
          'Provide the details of the template message you want to send. The structure of the template object may differ depending on the template defined within your WhatsApp provider account. For further clarification, refer to the official guide on <a href="https://developer.rocket.chat/docs/whatsapp-business-template-messages#api-endpoint" target="_blank">sending template messages via API in Rocket.Chat</a>. The example template object provided here is based on the configuration outlined in the official guide for the <a href="https://developer.rocket.chat/docs/whatsapp-business-template-messages#whatsapp-cloud" target="_blank">WhatsApp Cloud App</a>.\n\nIf your template message includes parameters, make sure to replace all of them with the appropriate information before sending. Failure to do so may lead to an error.',
        ),
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiApps: t.procedure
    .output(
      type({
        'app?': type({
          'id?': 'string',
          'version?': 'string',
          'requiredApiVersion?': 'string',
          'iconFile?': 'string',
          'author?': type({ 'name?': 'string', 'homepage?': 'string', 'support?': 'string' }),
          'name?': 'string',
          'nameSlug?': 'string',
          'classFile?': 'string',
          'description?': 'string',
          'implements?': type(type({})).array(),
          'iconFileContent?': 'string',
          'status?': 'string',
        }),
        'implemented?': type({
          'IPreMessageSentPrevent?': 'boolean',
          'IPreMessageSentExtend?': 'boolean',
          'IPreMessageSentModify?': 'boolean',
          'IPostMessageSent?': 'boolean',
          'IPreMessageDeletePrevent?': 'boolean',
          'IPostMessageDeleted?': 'boolean',
          'IPreMessageUpdatedPrevent?': 'boolean',
          'IPreMessageUpdatedExtend?': 'boolean',
          'IPreMessageUpdatedModify?': 'boolean',
          'IPostMessageUpdated?': 'boolean',
          'IPostMessageReacted?': 'boolean',
          'IPostMessageFollowed?': 'boolean',
          'IPostMessagePinned?': 'boolean',
          'IPostMessageStarred?': 'boolean',
          'IPostMessageReported?': 'boolean',
          'IPreRoomCreatePrevent?': 'boolean',
          'IPreRoomCreateExtend?': 'boolean',
          'IPreRoomCreateModify?': 'boolean',
          'IPostRoomCreate?': 'boolean',
          'IPreRoomDeletePrevent?': 'boolean',
          'IPostRoomDeleted?': 'boolean',
          'IPreRoomUserJoined?': 'boolean',
          'IPostRoomUserJoined?': 'boolean',
          'IPreRoomUserLeave?': 'boolean',
          'IPostRoomUserLeave?': 'boolean',
          'IPostExternalComponentOpened?': 'boolean',
          'IPostExternalComponentClosed?': 'boolean',
          'IUIKitInteractionHandler?': 'boolean',
          'IUIKitLivechatInteractionHandler?': 'boolean',
          'IPostLivechatRoomStarted?': 'boolean',
          'IPostLivechatRoomClosed?': 'boolean',
          'ILivechatRoomClosedHandler?': 'boolean',
          'IPostLivechatAgentAssigned?': 'boolean',
          'IPostLivechatAgentUnassigned?': 'boolean',
          'IPostLivechatRoomTransferred?': 'boolean',
          'IPostLivechatGuestSaved?': 'boolean',
          'IPostLivechatRoomSaved?': 'boolean',
          'IPreFileUpload?': 'boolean',
          'IPreEmailSent?': 'boolean',
          'IPostUserCreated?': 'boolean',
          'IPostUserUpdated?': 'boolean',
          'IPostUserDeleted?': 'boolean',
          'IPostUserLoggedIn?': 'boolean',
          'IPostUserLoggedOut?': 'boolean',
          'IPostUserStatusChanged?': 'boolean',
        }),
        'licenseValidation?': type({ 'errors?': type({}), 'warnings?': type({}) }),
        'success?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAppsLogs: t.procedure
    .input(
      type({
        'appId?': 'string',
        'logLevel?': 'string',
        'method?': 'string',
        'startDate?': 'string',
        'endDate?': 'string',
        'offset?': 'number',
        'count?': 'number',
        'sort?': 'string',
      }),
    )
    .output(
      type({
        'offset?': 'number.integer',
        'logs?': type(
          type({
            '_id?': 'string',
            'appId?': 'string',
            'method?': 'string',
            'entries?': type(
              type({
                'caller?': 'string',
                'severity?': 'string',
                'method?': 'string',
                'timestamp?': 'string',
                'args?': 'string[]',
              }),
            ).array(),
            'startTime?': 'string',
            'endTime?': 'string',
            'totalTime?': 'number.integer',
            '_createdAt?': 'string',
            'instanceId?': 'string',
            '_updatedAt?': 'string',
          }),
        ).array(),
        'count?': 'number.integer',
        'total?': 'number.integer',
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoConferenceJitsiUpdateTimeout: t.procedure
    .input(
      type({
        roomId: type('string').describe('The room Id of the room to update the jitsi timeout.'),
      }),
    )
    .output(type({ 'jitsiTimeout?': 'string', 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAppsMarketplace: t.procedure
    .output(
      type(
        type({
          'appId?': 'string',
          'latest?': type({
            'internalId?': 'string',
            'id?': 'string',
            'name?': 'string',
            'nameSlug?': 'string',
            'version?': 'string',
            'categories?': 'string[]',
            'languages?': 'string[]',
            'shortDescription?': 'string',
            'description?': 'string',
            'privacyPolicySummary?': 'string',
            'documentationUrl?': 'string',
            'detailedDescription?': type({ 'raw?': 'string', 'rendered?': 'string' }),
            'detailedChangelog?': type({ 'raw?': 'string', 'rendered?': 'string' }),
            'requiredApiVersion?': 'string',
            'author?': type({ 'name?': 'string', 'support?': 'string', 'homepage?': 'string' }),
            'classFile?': 'string',
            'iconFile?': 'string',
            'iconFileData?': 'string',
            'status?': 'string',
            'changesNote?': 'string',
            'internalChangesNote?': 'string',
            'isVisible?': 'boolean',
            'createdDate?': 'string',
            'modifiedDate?': 'string',
            'isPurchased?': 'boolean',
            'isSubscribed?': 'boolean',
            'subscriptionInfo?': type({
              'typeOf?': 'string',
              'status?': 'string',
              'statusFromBilling?': 'boolean',
              'isSeatBased?': 'boolean',
              'seats?': 'number.integer',
              'maxSeats?': 'number.integer',
              'license?': type({
                'license?': 'string',
                'version?': 'number.integer',
                'expireDate?': 'string',
              }),
              'startDate?': 'string',
              'periodEnd?': 'string',
              'endDate?': 'string',
              'externallyManaged?': 'boolean',
              'isSubscribedViaBundle?': 'boolean',
            }),
            'addonId?': 'string',
            'compileJobId?': 'string',
            'compiled?': 'boolean',
            'isEnterpriseOnly?': 'boolean',
            'permissions?': type(type({ 'name?': 'string' })).array(),
          }),
          'isAddon?': 'boolean',
          'addonId?': 'string',
          'isEnterpriseOnly?': 'boolean',
          'isBundle?': 'boolean',
          'bundledAppIds?': type(type({})).array(),
          'bundledIn?': type(type({})).array(),
          'isPurchased?': 'boolean',
          'isSubscribed?': 'boolean',
          'subscriptionInfo?': type({
            'typeOf?': 'string',
            'status?': 'string',
            'statusFromBilling?': 'boolean',
            'isSeatBased?': 'boolean',
            'seats?': 'number.integer',
            'maxSeats?': 'number.integer',
            'license?': type({
              'license?': 'string',
              'version?': 'number.integer',
              'expireDate?': 'string',
            }),
            'startDate?': 'string',
            'periodEnd?': 'string',
            'endDate?': 'string',
            'externallyManaged?': 'boolean',
            'isSubscribedViaBundle?': 'boolean',
          }),
          'price?': 'number.integer',
          'purchaseType?': 'string',
          'isUsageBased?': 'boolean',
          'createdAt?': 'string',
          'modifiedAt?': 'string',
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAppsCategories: t.procedure
    .output(
      type(
        type({
          'id?': 'string',
          'title?': 'string',
          'description?': 'string',
          'hidden?': 'boolean',
          'createdDate?': 'string',
          'modifiedDate?': 'string',
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAppsInstalled: t.procedure
    .output(
      type({
        'apps?': type(
          type({
            'id?': 'string',
            'version?': 'string',
            'requiredApiVersion?': 'string',
            'iconFile?': 'string',
            'author?': type({ 'name?': 'string', 'homepage?': 'string', 'support?': 'string' }),
            'name?': 'string',
            'nameSlug?': 'string',
            'classFile?': 'string',
            'description?': 'string',
            'implements?': type(type({})).array(),
            'iconFileContent?': 'string',
            'status?': 'string',
            'languages?': type({
              'en?': type({
                'params_example?': 'string',
                'command_description?': 'string',
                'bbb_url?': 'string',
                'bbb_url_description?': 'string',
                'bbb_shared_secret?': 'string',
                'bbb_shared_secret_description?': 'string',
                'bbb_register_hook?': 'string',
                'bbb_register_hook_description?': 'string',
                'bbb_additional_params?': 'string',
                'bbb_additional_params_Description?': 'string',
              }),
              'de?': type({
                'bbb_additional_params?': 'string',
                'bbb_additional_params_Description?': 'string',
              }),
            }),
            'private?': 'boolean',
            'migrated?': 'boolean',
          }),
        ).array(),
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAppsAppId: t.procedure
    .input(type({ appId: 'string' }))
    .output(
      type({
        'app?': type({
          'id?': 'string',
          'version?': 'string',
          'requiredApiVersion?': 'string',
          'iconFile?': 'string',
          'author?': type({ 'name?': 'string', 'homepage?': 'string', 'support?': 'string' }),
          'name?': 'string',
          'nameSlug?': 'string',
          'classFile?': 'string',
          'description?': 'string',
          'implements?': type(type({})).array(),
          'permissions?': type(type({ 'name?': 'string' })).array(),
          'iconFileContent?': 'string',
          'status?': 'string',
          'languages?': type({}),
          'private?': 'boolean',
          'migrated?': 'boolean',
        }),
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAppsAppId: t.procedure
    .input(type({ appId: 'string' }))
    .output(
      type({
        'app?': type({
          'id?': 'string',
          'version?': 'string',
          'requiredApiVersion?': 'string',
          'iconFile?': 'string',
          'author?': type({ 'name?': 'string', 'homepage?': 'string', 'support?': 'string' }),
          'name?': 'string',
          'nameSlug?': 'string',
          'classFile?': 'string',
          'description?': 'string',
          'implements?': type(type({})).array(),
          'permissions?': type(type({ 'name?': 'string' })).array(),
          'iconFileContent?': 'string',
          'status?': 'string',
        }),
        'success?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
