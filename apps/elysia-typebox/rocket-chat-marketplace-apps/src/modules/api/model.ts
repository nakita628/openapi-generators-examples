import { t, type UnwrapSchema } from 'elysia'

export const ApiModel = {
  postApiAppsPublicAppIdIncomingParams: t.Object({ 'app-id': t.String() }),
  postApiAppsPublicAppIdIncomingHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiAppsPublicAppIdIncomingBody: t.Object({
    action: t.String({ description: 'The action can either be `handover` or `close-chat`. ' }),
    sessionId: t.String({ description: 'The ID of the Rasa session.' }),
    actionData: t.Optional(
      t.Object({
        targetDepartment: t.Optional(t.String({ description: 'The targeted department.' })),
      }),
    ),
  }),
  postApiAppsPublicAppIdIncomingResponse200: t.Object({ msg: t.Optional(t.String()) }),
  postApiAppsPublicAppIdIncomingResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiAppsPublicAppIdTemplateMessageParams: t.Object({ appId: t.String() }),
  postApiAppsPublicAppIdTemplateMessageBody: t.Object({
    phoneNumbers: t.Array(t.String(), {
      description:
        'Recipient WhatsApp IDs where you want to send the template message. You can validate a WhatsApp id from <a href="https://developers.facebook.com/docs/whatsapp/on-premises/reference/contacts" target="_blank">here</a>.',
    }),
    connectedWhatsAppNo: t.String({
      description:
        'The WhatsApp Number from which you want to send this template message. The WhatsApp number connected to your workspace via the app.',
    }),
    targetAgent: t.Optional(
      t.String({
        description:
          'Username of the agent you want to transfer the chat to when the WhatsApp user replies.',
      }),
    ),
    targetDepartment: t.Optional(
      t.String({
        description:
          'Department name or ID where you want to transfer the chat to when the WhatsApp user replies.',
      }),
    ),
    template: t.Object(
      {
        namespace: t.Optional(t.String()),
        name: t.Optional(t.String()),
        language: t.Optional(
          t.Object({ code: t.Optional(t.String()), policy: t.Optional(t.String()) }),
        ),
        components: t.Optional(
          t.Array(
            t.Object({
              type: t.Optional(t.String()),
              parameters: t.Optional(
                t.Array(t.Object({ type: t.Optional(t.String()), text: t.Optional(t.String()) })),
              ),
            }),
          ),
        ),
      },
      {
        description:
          'Provide the details of the template message you want to send. The structure of the template object may differ depending on the template defined within your WhatsApp provider account. For further clarification, refer to the official guide on <a href="https://developer.rocket.chat/docs/whatsapp-business-template-messages#api-endpoint" target="_blank">sending template messages via API in Rocket.Chat</a>. The example template object provided here is based on the configuration outlined in the official guide for the <a href="https://developer.rocket.chat/docs/whatsapp-business-template-messages#whatsapp-cloud" target="_blank">WhatsApp Cloud App</a>.\n\nIf your template message includes parameters, make sure to replace all of them with the appropriate information before sending. Failure to do so may lead to an error.',
      },
    ),
  }),
  postApiAppsPublicAppIdTemplateMessageResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiAppsPublicAppIdTemplateMessageResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiAppsPublicAppIdTemplateMessageResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiAppsPublicAppIdTemplateMessageResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiAppsHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiAppsBody: t.Form({
    url: t.Optional(t.String({ description: 'The app URL where the zip file is located.' })),
    app: t.Optional(t.File({ description: 'The zip file containing the app.' })),
    permissions: t.Optional(
      t.ArrayQuery(t.Form({ name: t.Optional(t.String()) }), {
        description:
          'An array of the [permissions](https://developer.rocket.chat/docs/app-permission-system) required for your app. This is required if permissions are defined in your `app.json` file.',
      }),
    ),
  }),
  postApiAppsResponse200: t.Object({
    app: t.Optional(
      t.Object({
        id: t.Optional(t.String()),
        version: t.Optional(t.String()),
        requiredApiVersion: t.Optional(t.String()),
        iconFile: t.Optional(t.String()),
        author: t.Optional(
          t.Object({
            name: t.Optional(t.String()),
            homepage: t.Optional(t.String()),
            support: t.Optional(t.String()),
          }),
        ),
        name: t.Optional(t.String()),
        nameSlug: t.Optional(t.String()),
        classFile: t.Optional(t.String()),
        description: t.Optional(t.String()),
        implements: t.Optional(t.Array(t.Object({}))),
        iconFileContent: t.Optional(t.String()),
        status: t.Optional(t.String()),
      }),
    ),
    implemented: t.Optional(
      t.Object({
        IPreMessageSentPrevent: t.Optional(t.Boolean()),
        IPreMessageSentExtend: t.Optional(t.Boolean()),
        IPreMessageSentModify: t.Optional(t.Boolean()),
        IPostMessageSent: t.Optional(t.Boolean()),
        IPreMessageDeletePrevent: t.Optional(t.Boolean()),
        IPostMessageDeleted: t.Optional(t.Boolean()),
        IPreMessageUpdatedPrevent: t.Optional(t.Boolean()),
        IPreMessageUpdatedExtend: t.Optional(t.Boolean()),
        IPreMessageUpdatedModify: t.Optional(t.Boolean()),
        IPostMessageUpdated: t.Optional(t.Boolean()),
        IPostMessageReacted: t.Optional(t.Boolean()),
        IPostMessageFollowed: t.Optional(t.Boolean()),
        IPostMessagePinned: t.Optional(t.Boolean()),
        IPostMessageStarred: t.Optional(t.Boolean()),
        IPostMessageReported: t.Optional(t.Boolean()),
        IPreRoomCreatePrevent: t.Optional(t.Boolean()),
        IPreRoomCreateExtend: t.Optional(t.Boolean()),
        IPreRoomCreateModify: t.Optional(t.Boolean()),
        IPostRoomCreate: t.Optional(t.Boolean()),
        IPreRoomDeletePrevent: t.Optional(t.Boolean()),
        IPostRoomDeleted: t.Optional(t.Boolean()),
        IPreRoomUserJoined: t.Optional(t.Boolean()),
        IPostRoomUserJoined: t.Optional(t.Boolean()),
        IPreRoomUserLeave: t.Optional(t.Boolean()),
        IPostRoomUserLeave: t.Optional(t.Boolean()),
        IPostExternalComponentOpened: t.Optional(t.Boolean()),
        IPostExternalComponentClosed: t.Optional(t.Boolean()),
        IUIKitInteractionHandler: t.Optional(t.Boolean()),
        IUIKitLivechatInteractionHandler: t.Optional(t.Boolean()),
        IPostLivechatRoomStarted: t.Optional(t.Boolean()),
        IPostLivechatRoomClosed: t.Optional(t.Boolean()),
        ILivechatRoomClosedHandler: t.Optional(t.Boolean()),
        IPostLivechatAgentAssigned: t.Optional(t.Boolean()),
        IPostLivechatAgentUnassigned: t.Optional(t.Boolean()),
        IPostLivechatRoomTransferred: t.Optional(t.Boolean()),
        IPostLivechatGuestSaved: t.Optional(t.Boolean()),
        IPostLivechatRoomSaved: t.Optional(t.Boolean()),
        IPreFileUpload: t.Optional(t.Boolean()),
        IPreEmailSent: t.Optional(t.Boolean()),
        IPostUserCreated: t.Optional(t.Boolean()),
        IPostUserUpdated: t.Optional(t.Boolean()),
        IPostUserDeleted: t.Optional(t.Boolean()),
        IPostUserLoggedIn: t.Optional(t.Boolean()),
        IPostUserLoggedOut: t.Optional(t.Boolean()),
        IPostUserStatusChanged: t.Optional(t.Boolean()),
      }),
    ),
    licenseValidation: t.Optional(
      t.Object({ errors: t.Optional(t.Object({})), warnings: t.Optional(t.Object({})) }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiAppsResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiAppsLogsQuery: t.Object({
    appId: t.Optional(t.String({ example: '4406213d-8624-4355-9641-29e65bf3e3bc' })),
    logLevel: t.Optional(t.String({ example: '1' })),
    method: t.Optional(t.String({ example: 'app:construct' })),
    startDate: t.Optional(t.String({ example: '2025-05-25T06:06:45.954Z' })),
    endDate: t.Optional(t.String({ example: '2025-05-25T06:06:45.954Z' })),
    offset: t.Optional(t.Number({ example: 50 })),
    count: t.Optional(t.Number({ example: 10 })),
    sort: t.Optional(t.String()),
  }),
  getApiAppsLogsHeaders: t.Object({ 'x-user-id': t.String(), 'x-auth-token': t.String() }),
  getApiAppsLogsResponse200: t.Object({
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    logs: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          appId: t.Optional(t.String()),
          method: t.Optional(t.String()),
          entries: t.Optional(
            t.Array(
              t.Object({
                caller: t.Optional(t.String()),
                severity: t.Optional(t.String()),
                method: t.Optional(t.String()),
                timestamp: t.Optional(t.String()),
                args: t.Optional(t.Array(t.String())),
              }),
            ),
          ),
          startTime: t.Optional(t.String()),
          endTime: t.Optional(t.String()),
          totalTime: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          _createdAt: t.Optional(t.String()),
          instanceId: t.Optional(t.String()),
          _updatedAt: t.Optional(t.String()),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiAppsLogsResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiAppsLogsResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1VideoConferenceJitsiUpdateTimeoutHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  postApiV1VideoConferenceJitsiUpdateTimeoutBody: t.Object({
    roomId: t.String({ description: 'The room Id of the room to update the jitsi timeout.' }),
  }),
  postApiV1VideoConferenceJitsiUpdateTimeoutResponse200: t.Object({
    jitsiTimeout: t.Optional(t.String()),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1VideoConferenceJitsiUpdateTimeoutResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiAppsMarketplaceHeaders: t.Object({ 'x-user-id': t.String(), 'x-auth-token': t.String() }),
  getApiAppsMarketplaceResponse200: t.Array(
    t.Object({
      appId: t.Optional(t.String()),
      latest: t.Optional(
        t.Object({
          internalId: t.Optional(t.String()),
          id: t.Optional(t.String()),
          name: t.Optional(t.String()),
          nameSlug: t.Optional(t.String()),
          version: t.Optional(t.String()),
          categories: t.Optional(t.Array(t.String())),
          languages: t.Optional(t.Array(t.String())),
          shortDescription: t.Optional(t.String()),
          description: t.Optional(t.String()),
          privacyPolicySummary: t.Optional(t.String()),
          documentationUrl: t.Optional(t.String()),
          detailedDescription: t.Optional(
            t.Object({ raw: t.Optional(t.String()), rendered: t.Optional(t.String()) }),
          ),
          detailedChangelog: t.Optional(
            t.Object({ raw: t.Optional(t.String()), rendered: t.Optional(t.String()) }),
          ),
          requiredApiVersion: t.Optional(t.String()),
          author: t.Optional(
            t.Object({
              name: t.Optional(t.String()),
              support: t.Optional(t.String()),
              homepage: t.Optional(t.String()),
            }),
          ),
          classFile: t.Optional(t.String()),
          iconFile: t.Optional(t.String()),
          iconFileData: t.Optional(t.String()),
          status: t.Optional(t.String()),
          changesNote: t.Optional(t.String()),
          internalChangesNote: t.Optional(t.String()),
          isVisible: t.Optional(t.Boolean()),
          createdDate: t.Optional(t.String()),
          modifiedDate: t.Optional(t.String()),
          isPurchased: t.Optional(t.Boolean()),
          isSubscribed: t.Optional(t.Boolean()),
          subscriptionInfo: t.Optional(
            t.Object({
              typeOf: t.Optional(t.String()),
              status: t.Optional(t.String()),
              statusFromBilling: t.Optional(t.Boolean()),
              isSeatBased: t.Optional(t.Boolean()),
              seats: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              maxSeats: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              license: t.Optional(
                t.Object({
                  license: t.Optional(t.String()),
                  version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                  expireDate: t.Optional(t.String()),
                }),
              ),
              startDate: t.Optional(t.String()),
              periodEnd: t.Optional(t.String()),
              endDate: t.Optional(t.String()),
              externallyManaged: t.Optional(t.Boolean()),
              isSubscribedViaBundle: t.Optional(t.Boolean()),
            }),
          ),
          addonId: t.Optional(t.String()),
          compileJobId: t.Optional(t.String()),
          compiled: t.Optional(t.Boolean()),
          isEnterpriseOnly: t.Optional(t.Boolean()),
          permissions: t.Optional(t.Array(t.Object({ name: t.Optional(t.String()) }))),
        }),
      ),
      isAddon: t.Optional(t.Boolean()),
      addonId: t.Optional(t.String()),
      isEnterpriseOnly: t.Optional(t.Boolean()),
      isBundle: t.Optional(t.Boolean()),
      bundledAppIds: t.Optional(t.Array(t.Object({}))),
      bundledIn: t.Optional(t.Array(t.Object({}))),
      isPurchased: t.Optional(t.Boolean()),
      isSubscribed: t.Optional(t.Boolean()),
      subscriptionInfo: t.Optional(
        t.Object({
          typeOf: t.Optional(t.String()),
          status: t.Optional(t.String()),
          statusFromBilling: t.Optional(t.Boolean()),
          isSeatBased: t.Optional(t.Boolean()),
          seats: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          maxSeats: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          license: t.Optional(
            t.Object({
              license: t.Optional(t.String()),
              version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              expireDate: t.Optional(t.String()),
            }),
          ),
          startDate: t.Optional(t.String()),
          periodEnd: t.Optional(t.String()),
          endDate: t.Optional(t.String()),
          externallyManaged: t.Optional(t.Boolean()),
          isSubscribedViaBundle: t.Optional(t.Boolean()),
        }),
      ),
      price: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      purchaseType: t.Optional(t.String()),
      isUsageBased: t.Optional(t.Boolean()),
      createdAt: t.Optional(t.String()),
      modifiedAt: t.Optional(t.String()),
    }),
  ),
  getApiAppsMarketplaceResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiAppsCategoriesHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiAppsCategoriesResponse200: t.Array(
    t.Object({
      id: t.Optional(t.String()),
      title: t.Optional(t.String()),
      description: t.Optional(t.String()),
      hidden: t.Optional(t.Boolean()),
      createdDate: t.Optional(t.String()),
      modifiedDate: t.Optional(t.String()),
    }),
  ),
  getApiAppsCategoriesResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiAppsInstalledHeaders: t.Object({ 'x-user-id': t.String(), 'x-auth-token': t.String() }),
  getApiAppsInstalledResponse200: t.Object({
    apps: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.String()),
          version: t.Optional(t.String()),
          requiredApiVersion: t.Optional(t.String()),
          iconFile: t.Optional(t.String()),
          author: t.Optional(
            t.Object({
              name: t.Optional(t.String()),
              homepage: t.Optional(t.String()),
              support: t.Optional(t.String()),
            }),
          ),
          name: t.Optional(t.String()),
          nameSlug: t.Optional(t.String()),
          classFile: t.Optional(t.String()),
          description: t.Optional(t.String()),
          implements: t.Optional(t.Array(t.Object({}))),
          iconFileContent: t.Optional(t.String()),
          status: t.Optional(t.String()),
          languages: t.Optional(
            t.Object({
              en: t.Optional(
                t.Object({
                  params_example: t.Optional(t.String()),
                  command_description: t.Optional(t.String()),
                  bbb_url: t.Optional(t.String()),
                  bbb_url_description: t.Optional(t.String()),
                  bbb_shared_secret: t.Optional(t.String()),
                  bbb_shared_secret_description: t.Optional(t.String()),
                  bbb_register_hook: t.Optional(t.String()),
                  bbb_register_hook_description: t.Optional(t.String()),
                  bbb_additional_params: t.Optional(t.String()),
                  bbb_additional_params_Description: t.Optional(t.String()),
                }),
              ),
              de: t.Optional(
                t.Object({
                  bbb_additional_params: t.Optional(t.String()),
                  bbb_additional_params_Description: t.Optional(t.String()),
                }),
              ),
            }),
          ),
          private: t.Optional(t.Boolean()),
          migrated: t.Optional(t.Boolean()),
        }),
      ),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiAppsInstalledResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiAppsParams: t.Object({
    appId: t.String({ example: 'd05142b1-60b6-4562-9940-86be9b548f43' }),
  }),
  getApiAppsHeaders: t.Object({ 'x-user-id': t.String(), 'x-auth-token': t.String() }),
  getApiAppsResponse200: t.Object({
    app: t.Optional(
      t.Object({
        id: t.Optional(t.String()),
        version: t.Optional(t.String()),
        requiredApiVersion: t.Optional(t.String()),
        iconFile: t.Optional(t.String()),
        author: t.Optional(
          t.Object({
            name: t.Optional(t.String()),
            homepage: t.Optional(t.String()),
            support: t.Optional(t.String()),
          }),
        ),
        name: t.Optional(t.String()),
        nameSlug: t.Optional(t.String()),
        classFile: t.Optional(t.String()),
        description: t.Optional(t.String()),
        implements: t.Optional(t.Array(t.Object({}))),
        permissions: t.Optional(t.Array(t.Object({ name: t.Optional(t.String()) }))),
        iconFileContent: t.Optional(t.String()),
        status: t.Optional(t.String()),
        languages: t.Optional(t.Object({})),
        private: t.Optional(t.Boolean()),
        migrated: t.Optional(t.Boolean()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiAppsResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  deleteApiAppsAppIdParams: t.Object({
    appId: t.String({ example: 'd05142b1-60b6-4562-9940-86be9b548f43' }),
  }),
  deleteApiAppsAppIdHeaders: t.Object({ 'x-user-id': t.String(), 'x-auth-token': t.String() }),
  deleteApiAppsAppIdResponse200: t.Object({
    app: t.Optional(
      t.Object({
        id: t.Optional(t.String()),
        version: t.Optional(t.String()),
        requiredApiVersion: t.Optional(t.String()),
        iconFile: t.Optional(t.String()),
        author: t.Optional(
          t.Object({
            name: t.Optional(t.String()),
            homepage: t.Optional(t.String()),
            support: t.Optional(t.String()),
          }),
        ),
        name: t.Optional(t.String()),
        nameSlug: t.Optional(t.String()),
        classFile: t.Optional(t.String()),
        description: t.Optional(t.String()),
        implements: t.Optional(t.Array(t.Object({}))),
        permissions: t.Optional(t.Array(t.Object({ name: t.Optional(t.String()) }))),
        iconFileContent: t.Optional(t.String()),
        status: t.Optional(t.String()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  deleteApiAppsAppIdResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
