import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AuthTokenParamsSchema = Schema.String
export const UserIdParamsSchema = Schema.String
export const OffsetParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .annotate({ jsonSchemaExamples: [50] })
export const CountParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .annotate({ jsonSchemaExamples: [10] })
export const SortParamsSchema = Schema.String
export const StartDateParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['2025-05-25T06:06:45.954Z'],
})
export const EndDateParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['2025-05-25T06:06:45.954Z'],
})
export const MethodParamsSchema = Schema.String.annotate({ jsonSchemaExamples: ['app:construct'] })
export const LogLevelParamsSchema = Schema.String.annotate({ jsonSchemaExamples: ['1'] })

export const TrueSuccessResponse = {
  description: 'OK',
  content: {
    'application/json': {
      schema: Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
      examples: { Success: { value: { success: true } } },
    },
  },
}
export const AuthorizationErrorResponse = {
  description: 'Unauthorized',
  content: {
    'application/json': {
      schema: Schema.Struct({
        success: Schema.optionalKey(Schema.Boolean),
        error: Schema.optionalKey(Schema.String),
      }),
      examples: {
        'Authorization Error': {
          value: { success: false, error: 'You must be logged in to do this.' },
        },
      },
    },
  },
}
export const ForbiddenErrorResponse = {
  description: 'Forbidden',
  content: {
    'application/json': {
      schema: Schema.Struct({
        success: Schema.optionalKey(Schema.Boolean),
        error: Schema.optionalKey(Schema.String),
        errorType: Schema.optionalKey(Schema.String),
      }),
      examples: {
        'Permission Error': {
          value: {
            success: false,
            error: 'User does not have the permissions required for this action',
            errorType: 'error-forbidden',
          },
        },
      },
    },
  },
}

export const postApiAppsPublicAppIdIncomingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ 'app-id': Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.String.annotate({
        description: 'The action can either be `handover` or `close-chat`. ',
      }),
      sessionId: Schema.String.annotate({ description: 'The ID of the Rasa session.' }),
      actionData: Schema.optionalKey(
        Schema.Struct({
          targetDepartment: Schema.optionalKey(
            Schema.String.annotate({ description: 'The targeted department.' }),
          ),
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ msg: Schema.optionalKey(Schema.String) })),
})

export const postApiAppsPublicAppIdTemplateMessageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      phoneNumbers: Schema.Array(Schema.String).annotate({
        description:
          'Recipient WhatsApp IDs where you want to send the template message. You can validate a WhatsApp id from <a href="https://developers.facebook.com/docs/whatsapp/on-premises/reference/contacts" target="_blank">here</a>.',
      }),
      connectedWhatsAppNo: Schema.String.annotate({
        description:
          'The WhatsApp Number from which you want to send this template message. The WhatsApp number connected to your workspace via the app.',
      }),
      targetAgent: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Username of the agent you want to transfer the chat to when the WhatsApp user replies.',
        }),
      ),
      targetDepartment: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Department name or ID where you want to transfer the chat to when the WhatsApp user replies.',
        }),
      ),
      template: Schema.Struct({
        namespace: Schema.optionalKey(Schema.String),
        name: Schema.optionalKey(Schema.String),
        language: Schema.optionalKey(
          Schema.Struct({
            code: Schema.optionalKey(Schema.String),
            policy: Schema.optionalKey(Schema.String),
          }),
        ),
        components: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              type: Schema.optionalKey(Schema.String),
              parameters: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    type: Schema.optionalKey(Schema.String),
                    text: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            }),
          ),
        ),
      }).annotate({
        description:
          'Provide the details of the template message you want to send. The structure of the template object may differ depending on the template defined within your WhatsApp provider account. For further clarification, refer to the official guide on <a href="https://developer.rocket.chat/docs/whatsapp-business-template-messages#api-endpoint" target="_blank">sending template messages via API in Rocket.Chat</a>. The example template object provided here is based on the configuration outlined in the official guide for the <a href="https://developer.rocket.chat/docs/whatsapp-business-template-messages#whatsapp-cloud" target="_blank">WhatsApp Cloud App</a>.\n\nIf your template message includes parameters, make sure to replace all of them with the appropriate information before sending. Failure to do so may lead to an error.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiAppsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      url: Schema.optionalKey(
        Schema.String.annotate({ description: 'The app URL where the zip file is located.' }),
      ),
      app: Schema.optionalKey(
        Schema.instanceOf(File).annotate({ description: 'The zip file containing the app.' }),
      ),
      permissions: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Struct({ name: Schema.optionalKey(Schema.String) }))),
        ).annotate({
          description:
            'An array of the [permissions](https://developer.rocket.chat/docs/app-permission-system) required for your app. This is required if permissions are defined in your `app.json` file.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      app: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.String),
          requiredApiVersion: Schema.optionalKey(Schema.String),
          iconFile: Schema.optionalKey(Schema.String),
          author: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(Schema.String),
              homepage: Schema.optionalKey(Schema.String),
              support: Schema.optionalKey(Schema.String),
            }),
          ),
          name: Schema.optionalKey(Schema.String),
          nameSlug: Schema.optionalKey(Schema.String),
          classFile: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          implements: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
          iconFileContent: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
        }),
      ),
      implemented: Schema.optionalKey(
        Schema.Struct({
          IPreMessageSentPrevent: Schema.optionalKey(Schema.Boolean),
          IPreMessageSentExtend: Schema.optionalKey(Schema.Boolean),
          IPreMessageSentModify: Schema.optionalKey(Schema.Boolean),
          IPostMessageSent: Schema.optionalKey(Schema.Boolean),
          IPreMessageDeletePrevent: Schema.optionalKey(Schema.Boolean),
          IPostMessageDeleted: Schema.optionalKey(Schema.Boolean),
          IPreMessageUpdatedPrevent: Schema.optionalKey(Schema.Boolean),
          IPreMessageUpdatedExtend: Schema.optionalKey(Schema.Boolean),
          IPreMessageUpdatedModify: Schema.optionalKey(Schema.Boolean),
          IPostMessageUpdated: Schema.optionalKey(Schema.Boolean),
          IPostMessageReacted: Schema.optionalKey(Schema.Boolean),
          IPostMessageFollowed: Schema.optionalKey(Schema.Boolean),
          IPostMessagePinned: Schema.optionalKey(Schema.Boolean),
          IPostMessageStarred: Schema.optionalKey(Schema.Boolean),
          IPostMessageReported: Schema.optionalKey(Schema.Boolean),
          IPreRoomCreatePrevent: Schema.optionalKey(Schema.Boolean),
          IPreRoomCreateExtend: Schema.optionalKey(Schema.Boolean),
          IPreRoomCreateModify: Schema.optionalKey(Schema.Boolean),
          IPostRoomCreate: Schema.optionalKey(Schema.Boolean),
          IPreRoomDeletePrevent: Schema.optionalKey(Schema.Boolean),
          IPostRoomDeleted: Schema.optionalKey(Schema.Boolean),
          IPreRoomUserJoined: Schema.optionalKey(Schema.Boolean),
          IPostRoomUserJoined: Schema.optionalKey(Schema.Boolean),
          IPreRoomUserLeave: Schema.optionalKey(Schema.Boolean),
          IPostRoomUserLeave: Schema.optionalKey(Schema.Boolean),
          IPostExternalComponentOpened: Schema.optionalKey(Schema.Boolean),
          IPostExternalComponentClosed: Schema.optionalKey(Schema.Boolean),
          IUIKitInteractionHandler: Schema.optionalKey(Schema.Boolean),
          IUIKitLivechatInteractionHandler: Schema.optionalKey(Schema.Boolean),
          IPostLivechatRoomStarted: Schema.optionalKey(Schema.Boolean),
          IPostLivechatRoomClosed: Schema.optionalKey(Schema.Boolean),
          ILivechatRoomClosedHandler: Schema.optionalKey(Schema.Boolean),
          IPostLivechatAgentAssigned: Schema.optionalKey(Schema.Boolean),
          IPostLivechatAgentUnassigned: Schema.optionalKey(Schema.Boolean),
          IPostLivechatRoomTransferred: Schema.optionalKey(Schema.Boolean),
          IPostLivechatGuestSaved: Schema.optionalKey(Schema.Boolean),
          IPostLivechatRoomSaved: Schema.optionalKey(Schema.Boolean),
          IPreFileUpload: Schema.optionalKey(Schema.Boolean),
          IPreEmailSent: Schema.optionalKey(Schema.Boolean),
          IPostUserCreated: Schema.optionalKey(Schema.Boolean),
          IPostUserUpdated: Schema.optionalKey(Schema.Boolean),
          IPostUserDeleted: Schema.optionalKey(Schema.Boolean),
          IPostUserLoggedIn: Schema.optionalKey(Schema.Boolean),
          IPostUserLoggedOut: Schema.optionalKey(Schema.Boolean),
          IPostUserStatusChanged: Schema.optionalKey(Schema.Boolean),
        }),
      ),
      licenseValidation: Schema.optionalKey(
        Schema.Struct({
          errors: Schema.optionalKey(Schema.Struct({})),
          warnings: Schema.optionalKey(Schema.Struct({})),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiAppsLogsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      appId: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['4406213d-8624-4355-9641-29e65bf3e3bc'] }),
      ),
      logLevel: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
      method: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['app:construct'] })),
      startDate: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-05-25T06:06:45.954Z'] }),
      ),
      endDate: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-05-25T06:06:45.954Z'] }),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [50] }),
      ),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      sort: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      logs: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            appId: Schema.optionalKey(Schema.String),
            method: Schema.optionalKey(Schema.String),
            entries: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  caller: Schema.optionalKey(Schema.String),
                  severity: Schema.optionalKey(Schema.String),
                  method: Schema.optionalKey(Schema.String),
                  timestamp: Schema.optionalKey(Schema.String),
                  args: Schema.optionalKey(Schema.Array(Schema.String)),
                }),
              ),
            ),
            startTime: Schema.optionalKey(Schema.String),
            endTime: Schema.optionalKey(Schema.String),
            totalTime: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            _createdAt: Schema.optionalKey(Schema.String),
            instanceId: Schema.optionalKey(Schema.String),
            _updatedAt: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1VideoConferenceJitsiUpdateTimeoutHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String.annotate({
        description: 'The room Id of the room to update the jitsi timeout.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      jitsiTimeout: Schema.optionalKey(Schema.String),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiAppsMarketplaceHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        appId: Schema.optionalKey(Schema.String),
        latest: Schema.optionalKey(
          Schema.Struct({
            internalId: Schema.optionalKey(Schema.String),
            id: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            nameSlug: Schema.optionalKey(Schema.String),
            version: Schema.optionalKey(Schema.String),
            categories: Schema.optionalKey(Schema.Array(Schema.String)),
            languages: Schema.optionalKey(Schema.Array(Schema.String)),
            shortDescription: Schema.optionalKey(Schema.String),
            description: Schema.optionalKey(Schema.String),
            privacyPolicySummary: Schema.optionalKey(Schema.String),
            documentationUrl: Schema.optionalKey(Schema.String),
            detailedDescription: Schema.optionalKey(
              Schema.Struct({
                raw: Schema.optionalKey(Schema.String),
                rendered: Schema.optionalKey(Schema.String),
              }),
            ),
            detailedChangelog: Schema.optionalKey(
              Schema.Struct({
                raw: Schema.optionalKey(Schema.String),
                rendered: Schema.optionalKey(Schema.String),
              }),
            ),
            requiredApiVersion: Schema.optionalKey(Schema.String),
            author: Schema.optionalKey(
              Schema.Struct({
                name: Schema.optionalKey(Schema.String),
                support: Schema.optionalKey(Schema.String),
                homepage: Schema.optionalKey(Schema.String),
              }),
            ),
            classFile: Schema.optionalKey(Schema.String),
            iconFile: Schema.optionalKey(Schema.String),
            iconFileData: Schema.optionalKey(Schema.String),
            status: Schema.optionalKey(Schema.String),
            changesNote: Schema.optionalKey(Schema.String),
            internalChangesNote: Schema.optionalKey(Schema.String),
            isVisible: Schema.optionalKey(Schema.Boolean),
            createdDate: Schema.optionalKey(Schema.String),
            modifiedDate: Schema.optionalKey(Schema.String),
            isPurchased: Schema.optionalKey(Schema.Boolean),
            isSubscribed: Schema.optionalKey(Schema.Boolean),
            subscriptionInfo: Schema.optionalKey(
              Schema.Struct({
                typeOf: Schema.optionalKey(Schema.String),
                status: Schema.optionalKey(Schema.String),
                statusFromBilling: Schema.optionalKey(Schema.Boolean),
                isSeatBased: Schema.optionalKey(Schema.Boolean),
                seats: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                maxSeats: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                license: Schema.optionalKey(
                  Schema.Struct({
                    license: Schema.optionalKey(Schema.String),
                    version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    expireDate: Schema.optionalKey(Schema.String),
                  }),
                ),
                startDate: Schema.optionalKey(Schema.String),
                periodEnd: Schema.optionalKey(Schema.String),
                endDate: Schema.optionalKey(Schema.String),
                externallyManaged: Schema.optionalKey(Schema.Boolean),
                isSubscribedViaBundle: Schema.optionalKey(Schema.Boolean),
              }),
            ),
            addonId: Schema.optionalKey(Schema.String),
            compileJobId: Schema.optionalKey(Schema.String),
            compiled: Schema.optionalKey(Schema.Boolean),
            isEnterpriseOnly: Schema.optionalKey(Schema.Boolean),
            permissions: Schema.optionalKey(
              Schema.Array(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
            ),
          }),
        ),
        isAddon: Schema.optionalKey(Schema.Boolean),
        addonId: Schema.optionalKey(Schema.String),
        isEnterpriseOnly: Schema.optionalKey(Schema.Boolean),
        isBundle: Schema.optionalKey(Schema.Boolean),
        bundledAppIds: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
        bundledIn: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
        isPurchased: Schema.optionalKey(Schema.Boolean),
        isSubscribed: Schema.optionalKey(Schema.Boolean),
        subscriptionInfo: Schema.optionalKey(
          Schema.Struct({
            typeOf: Schema.optionalKey(Schema.String),
            status: Schema.optionalKey(Schema.String),
            statusFromBilling: Schema.optionalKey(Schema.Boolean),
            isSeatBased: Schema.optionalKey(Schema.Boolean),
            seats: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            maxSeats: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            license: Schema.optionalKey(
              Schema.Struct({
                license: Schema.optionalKey(Schema.String),
                version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                expireDate: Schema.optionalKey(Schema.String),
              }),
            ),
            startDate: Schema.optionalKey(Schema.String),
            periodEnd: Schema.optionalKey(Schema.String),
            endDate: Schema.optionalKey(Schema.String),
            externallyManaged: Schema.optionalKey(Schema.Boolean),
            isSubscribedViaBundle: Schema.optionalKey(Schema.Boolean),
          }),
        ),
        price: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        purchaseType: Schema.optionalKey(Schema.String),
        isUsageBased: Schema.optionalKey(Schema.Boolean),
        createdAt: Schema.optionalKey(Schema.String),
        modifiedAt: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
})

export const getApiAppsCategoriesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(Schema.String),
        title: Schema.optionalKey(Schema.String),
        description: Schema.optionalKey(Schema.String),
        hidden: Schema.optionalKey(Schema.Boolean),
        createdDate: Schema.optionalKey(Schema.String),
        modifiedDate: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
})

export const getApiAppsInstalledHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      apps: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.String),
            version: Schema.optionalKey(Schema.String),
            requiredApiVersion: Schema.optionalKey(Schema.String),
            iconFile: Schema.optionalKey(Schema.String),
            author: Schema.optionalKey(
              Schema.Struct({
                name: Schema.optionalKey(Schema.String),
                homepage: Schema.optionalKey(Schema.String),
                support: Schema.optionalKey(Schema.String),
              }),
            ),
            name: Schema.optionalKey(Schema.String),
            nameSlug: Schema.optionalKey(Schema.String),
            classFile: Schema.optionalKey(Schema.String),
            description: Schema.optionalKey(Schema.String),
            implements: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
            iconFileContent: Schema.optionalKey(Schema.String),
            status: Schema.optionalKey(Schema.String),
            languages: Schema.optionalKey(
              Schema.Struct({
                en: Schema.optionalKey(
                  Schema.Struct({
                    params_example: Schema.optionalKey(Schema.String),
                    command_description: Schema.optionalKey(Schema.String),
                    bbb_url: Schema.optionalKey(Schema.String),
                    bbb_url_description: Schema.optionalKey(Schema.String),
                    bbb_shared_secret: Schema.optionalKey(Schema.String),
                    bbb_shared_secret_description: Schema.optionalKey(Schema.String),
                    bbb_register_hook: Schema.optionalKey(Schema.String),
                    bbb_register_hook_description: Schema.optionalKey(Schema.String),
                    bbb_additional_params: Schema.optionalKey(Schema.String),
                    bbb_additional_params_Description: Schema.optionalKey(Schema.String),
                  }),
                ),
                de: Schema.optionalKey(
                  Schema.Struct({
                    bbb_additional_params: Schema.optionalKey(Schema.String),
                    bbb_additional_params_Description: Schema.optionalKey(Schema.String),
                  }),
                ),
              }),
            ),
            private: Schema.optionalKey(Schema.Boolean),
            migrated: Schema.optionalKey(Schema.Boolean),
          }),
        ),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiAppsAppIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      appId: Schema.String.annotate({
        jsonSchemaExamples: ['d05142b1-60b6-4562-9940-86be9b548f43'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      app: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.String),
          requiredApiVersion: Schema.optionalKey(Schema.String),
          iconFile: Schema.optionalKey(Schema.String),
          author: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(Schema.String),
              homepage: Schema.optionalKey(Schema.String),
              support: Schema.optionalKey(Schema.String),
            }),
          ),
          name: Schema.optionalKey(Schema.String),
          nameSlug: Schema.optionalKey(Schema.String),
          classFile: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          implements: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
          permissions: Schema.optionalKey(
            Schema.Array(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
          ),
          iconFileContent: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          languages: Schema.optionalKey(Schema.Struct({})),
          private: Schema.optionalKey(Schema.Boolean),
          migrated: Schema.optionalKey(Schema.Boolean),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const deleteApiAppsAppIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      appId: Schema.String.annotate({
        jsonSchemaExamples: ['d05142b1-60b6-4562-9940-86be9b548f43'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      app: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.String),
          requiredApiVersion: Schema.optionalKey(Schema.String),
          iconFile: Schema.optionalKey(Schema.String),
          author: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(Schema.String),
              homepage: Schema.optionalKey(Schema.String),
              support: Schema.optionalKey(Schema.String),
            }),
          ),
          name: Schema.optionalKey(Schema.String),
          nameSlug: Schema.optionalKey(Schema.String),
          classFile: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          implements: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
          permissions: Schema.optionalKey(
            Schema.Array(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
          ),
          iconFileContent: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getAppIdLogsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['fc96e832-5472-49e4-aace-1521a7ebeaa6'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      method: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['app:construct'] })),
      logLevel: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
      startDate: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-05-25T06:06:45.954Z'] }),
      ),
      endDate: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-05-25T06:06:45.954Z'] }),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [50] }),
      ),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      sort: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      logs: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            appId: Schema.optionalKey(Schema.String),
            method: Schema.optionalKey(Schema.String),
            entries: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  caller: Schema.optionalKey(Schema.String),
                  severity: Schema.optionalKey(Schema.String),
                  method: Schema.optionalKey(Schema.String),
                  timestamp: Schema.optionalKey(Schema.String),
                  args: Schema.optionalKey(Schema.Array(Schema.String)),
                }),
              ),
            ),
            startTime: Schema.optionalKey(Schema.String),
            endTime: Schema.optionalKey(Schema.String),
            totalTime: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            _createdAt: Schema.optionalKey(Schema.String),
            instanceId: Schema.optionalKey(Schema.String),
            _updatedAt: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getAppsCountHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      totalMarketplaceEnabled: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      totalPrivateEnabled: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      maxMarketplaceApps: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      maxPrivateApps: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getAppsBuildExternalAppRequestHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      url: Schema.optionalKey(Schema.String),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})
