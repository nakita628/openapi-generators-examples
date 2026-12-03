import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AuthTokenParamsSchema = type('string')
export const UserIdParamsSchema = type('string')
export const OffsetParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
    ? Number(data)
    : Number.NaN
  return Number.isFinite(value) ? value : ctx.error('a number')
})
export const CountParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
    ? Number(data)
    : Number.NaN
  return Number.isFinite(value) ? value : ctx.error('a number')
})
export const SortParamsSchema = type('string')
export const StartDateParamsSchema = type('string')
export const EndDateParamsSchema = type('string')
export const MethodParamsSchema = type('string')
export const LogLevelParamsSchema = type('string')

export const TrueSuccessResponse = {
  description: 'OK',
  content: {
    'application/json': {
      schema: type({ 'success?': 'boolean' }),
      examples: { Success: { value: { success: true } } },
    },
  },
}
export const AuthorizationErrorResponse = {
  description: 'Unauthorized',
  content: {
    'application/json': {
      schema: type({ 'success?': 'boolean', 'error?': 'string' }),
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
      schema: type({ 'success?': 'boolean', 'error?': 'string', 'errorType?': 'string' }),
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
  param: { '~standard': type({ 'app-id': 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      action: type('string').describe('The action can either be `handover` or `close-chat`. '),
      sessionId: type('string').describe('The ID of the Rasa session.'),
      'actionData?': type({
        'targetDepartment?': type('string').describe('The targeted department.'),
      }),
    })['~standard'],
  },
  response: { '~standard': type({ 'msg?': 'string' })['~standard'] },
})

export const postApiAppsPublicAppIdTemplateMessageHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiAppsHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  form: {
    '~standard': type({
      'url?': type('string').describe('The app URL where the zip file is located.'),
      'app?': type('File').describe('The zip file containing the app.'),
      'permissions?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type({ 'name?': 'string' })).array(),
        )
        .describe(
          'An array of the [permissions](https://developer.rocket.chat/docs/app-permission-system) required for your app. This is required if permissions are defined in your `app.json` file.',
        ),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getApiAppsLogsHandler = defineHandler({
  query: {
    '~standard': type({
      'appId?': 'string',
      'logLevel?': 'string',
      'method?': 'string',
      'startDate?': 'string',
      'endDate?': 'string',
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'sort?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const postApiV1VideoConferenceJitsiUpdateTimeoutHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  json: {
    '~standard': type({
      roomId: type('string').describe('The room Id of the room to update the jitsi timeout.'),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'jitsiTimeout?': 'string', 'success?': 'boolean' })['~standard'],
  },
})

export const getApiAppsMarketplaceHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  response: {
    '~standard': type(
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
    ).array()['~standard'],
  },
})

export const getApiAppsCategoriesHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({
        'id?': 'string',
        'title?': 'string',
        'description?': 'string',
        'hidden?': 'boolean',
        'createdDate?': 'string',
        'modifiedDate?': 'string',
      }),
    ).array()['~standard'],
  },
})

export const getApiAppsInstalledHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getApiAppsAppIdHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const deleteApiAppsAppIdHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getAppIdLogsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'method?': 'string',
      'logLevel?': 'string',
      'startDate?': 'string',
      'endDate?': 'string',
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'sort?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getAppsCountHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'totalMarketplaceEnabled?': 'number.integer',
      'totalPrivateEnabled?': 'number.integer',
      'maxMarketplaceApps?': 'number.integer',
      'maxPrivateApps?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getAppsBuildExternalAppRequestHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: { '~standard': type({ 'url?': 'string', 'success?': 'boolean' })['~standard'] },
})
