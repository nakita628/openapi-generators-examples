import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getAddStickerToSetKey() {
  return ['addStickerToSet'] as const
}

export function getAnswerCallbackQueryKey() {
  return ['answerCallbackQuery'] as const
}

export function getAnswerInlineQueryKey() {
  return ['answerInlineQuery'] as const
}

export function getAnswerPreCheckoutQueryKey() {
  return ['answerPreCheckoutQuery'] as const
}

export function getAnswerShippingQueryKey() {
  return ['answerShippingQuery'] as const
}

export function getCloseKey() {
  return ['close'] as const
}

export function getCopyMessageKey() {
  return ['copyMessage'] as const
}

export function getCreateNewStickerSetKey() {
  return ['createNewStickerSet'] as const
}

export function getDeleteChatPhotoKey() {
  return ['deleteChatPhoto'] as const
}

export function getDeleteChatStickerSetKey() {
  return ['deleteChatStickerSet'] as const
}

export function getDeleteMessageKey() {
  return ['deleteMessage'] as const
}

export function getDeleteStickerFromSetKey() {
  return ['deleteStickerFromSet'] as const
}

export function getDeleteWebhookKey() {
  return ['deleteWebhook'] as const
}

export function getEditMessageCaptionKey() {
  return ['editMessageCaption'] as const
}

export function getEditMessageLiveLocationKey() {
  return ['editMessageLiveLocation'] as const
}

export function getEditMessageMediaKey() {
  return ['editMessageMedia'] as const
}

export function getEditMessageReplyMarkupKey() {
  return ['editMessageReplyMarkup'] as const
}

export function getEditMessageTextKey() {
  return ['editMessageText'] as const
}

export function getExportChatInviteLinkKey() {
  return ['exportChatInviteLink'] as const
}

export function getForwardMessageKey() {
  return ['forwardMessage'] as const
}

export function getGetChatKey() {
  return ['getChat'] as const
}

export function getGetChatAdministratorsKey() {
  return ['getChatAdministrators'] as const
}

export function getGetChatMemberKey() {
  return ['getChatMember'] as const
}

export function getGetChatMembersCountKey() {
  return ['getChatMembersCount'] as const
}

export function getGetFileKey() {
  return ['getFile'] as const
}

export function getGetGameHighScoresKey() {
  return ['getGameHighScores'] as const
}

export function getGetMeKey() {
  return ['getMe'] as const
}

export function getGetMyCommandsKey() {
  return ['getMyCommands'] as const
}

export function getGetStickerSetKey() {
  return ['getStickerSet'] as const
}

export function getGetUpdatesKey() {
  return ['getUpdates'] as const
}

export function getGetUserProfilePhotosKey() {
  return ['getUserProfilePhotos'] as const
}

export function getGetWebhookInfoKey() {
  return ['getWebhookInfo'] as const
}

export function getKickChatMemberKey() {
  return ['kickChatMember'] as const
}

export function getLeaveChatKey() {
  return ['leaveChat'] as const
}

export function getLogOutKey() {
  return ['logOut'] as const
}

export function getPinChatMessageKey() {
  return ['pinChatMessage'] as const
}

export function getPromoteChatMemberKey() {
  return ['promoteChatMember'] as const
}

export function getRestrictChatMemberKey() {
  return ['restrictChatMember'] as const
}

export function getSendAnimationKey() {
  return ['sendAnimation'] as const
}

export function getSendAudioKey() {
  return ['sendAudio'] as const
}

export function getSendChatActionKey() {
  return ['sendChatAction'] as const
}

export function getSendContactKey() {
  return ['sendContact'] as const
}

export function getSendDiceKey() {
  return ['sendDice'] as const
}

export function getSendDocumentKey() {
  return ['sendDocument'] as const
}

export function getSendGameKey() {
  return ['sendGame'] as const
}

export function getSendInvoiceKey() {
  return ['sendInvoice'] as const
}

export function getSendLocationKey() {
  return ['sendLocation'] as const
}

export function getSendMediaGroupKey() {
  return ['sendMediaGroup'] as const
}

export function getSendMessageKey() {
  return ['sendMessage'] as const
}

export function getSendPhotoKey() {
  return ['sendPhoto'] as const
}

export function getSendPollKey() {
  return ['sendPoll'] as const
}

export function getSendStickerKey() {
  return ['sendSticker'] as const
}

export function getSendVenueKey() {
  return ['sendVenue'] as const
}

export function getSendVideoKey() {
  return ['sendVideo'] as const
}

export function getSendVideoNoteKey() {
  return ['sendVideoNote'] as const
}

export function getSendVoiceKey() {
  return ['sendVoice'] as const
}

export function getSetChatAdministratorCustomTitleKey() {
  return ['setChatAdministratorCustomTitle'] as const
}

export function getSetChatDescriptionKey() {
  return ['setChatDescription'] as const
}

export function getSetChatPermissionsKey() {
  return ['setChatPermissions'] as const
}

export function getSetChatPhotoKey() {
  return ['setChatPhoto'] as const
}

export function getSetChatStickerSetKey() {
  return ['setChatStickerSet'] as const
}

export function getSetChatTitleKey() {
  return ['setChatTitle'] as const
}

export function getSetGameScoreKey() {
  return ['setGameScore'] as const
}

export function getSetMyCommandsKey() {
  return ['setMyCommands'] as const
}

export function getSetPassportDataErrorsKey() {
  return ['setPassportDataErrors'] as const
}

export function getSetStickerPositionInSetKey() {
  return ['setStickerPositionInSet'] as const
}

export function getSetStickerSetThumbKey() {
  return ['setStickerSetThumb'] as const
}

export function getSetWebhookKey() {
  return ['setWebhook'] as const
}

export function getStopMessageLiveLocationKey() {
  return ['stopMessageLiveLocation'] as const
}

export function getStopPollKey() {
  return ['stopPoll'] as const
}

export function getUnbanChatMemberKey() {
  return ['unbanChatMember'] as const
}

export function getUnpinAllChatMessagesKey() {
  return ['unpinAllChatMessages'] as const
}

export function getUnpinChatMessageKey() {
  return ['unpinChatMessage'] as const
}

export function getUploadStickerFileKey() {
  return ['uploadStickerFile'] as const
}

export function getPostAddStickerToSetMutationKey() {
  return ['addStickerToSet', '/addStickerToSet', 'POST'] as const
}

export function getPostAddStickerToSetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.addStickerToSet.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.addStickerToSet.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.addStickerToSet.post>[0]
      options?: Parameters<typeof client.addStickerToSet.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAddStickerToSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.addStickerToSet.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAddStickerToSet<
  TError = Exclude<Awaited<ReturnType<typeof client.addStickerToSet.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.addStickerToSet.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.addStickerToSet.post>[0]
            options?: Parameters<typeof client.addStickerToSet.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAddStickerToSetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAnswerCallbackQueryMutationKey() {
  return ['answerCallbackQuery', '/answerCallbackQuery', 'POST'] as const
}

export function getPostAnswerCallbackQueryMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.answerCallbackQuery.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.answerCallbackQuery.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.answerCallbackQuery.post>[0]
      options?: Parameters<typeof client.answerCallbackQuery.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnswerCallbackQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.answerCallbackQuery.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAnswerCallbackQuery<
  TError = Exclude<Awaited<ReturnType<typeof client.answerCallbackQuery.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.answerCallbackQuery.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.answerCallbackQuery.post>[0]
            options?: Parameters<typeof client.answerCallbackQuery.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAnswerCallbackQueryMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAnswerInlineQueryMutationKey() {
  return ['answerInlineQuery', '/answerInlineQuery', 'POST'] as const
}

export function getPostAnswerInlineQueryMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.answerInlineQuery.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.answerInlineQuery.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.answerInlineQuery.post>[0]
      options?: Parameters<typeof client.answerInlineQuery.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnswerInlineQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.answerInlineQuery.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAnswerInlineQuery<
  TError = Exclude<Awaited<ReturnType<typeof client.answerInlineQuery.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.answerInlineQuery.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.answerInlineQuery.post>[0]
            options?: Parameters<typeof client.answerInlineQuery.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAnswerInlineQueryMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAnswerPreCheckoutQueryMutationKey() {
  return ['answerPreCheckoutQuery', '/answerPreCheckoutQuery', 'POST'] as const
}

export function getPostAnswerPreCheckoutQueryMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.answerPreCheckoutQuery.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.answerPreCheckoutQuery.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.answerPreCheckoutQuery.post>[0]
      options?: Parameters<typeof client.answerPreCheckoutQuery.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnswerPreCheckoutQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.answerPreCheckoutQuery.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAnswerPreCheckoutQuery<
  TError = Exclude<Awaited<ReturnType<typeof client.answerPreCheckoutQuery.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.answerPreCheckoutQuery.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.answerPreCheckoutQuery.post>[0]
            options?: Parameters<typeof client.answerPreCheckoutQuery.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAnswerPreCheckoutQueryMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAnswerShippingQueryMutationKey() {
  return ['answerShippingQuery', '/answerShippingQuery', 'POST'] as const
}

export function getPostAnswerShippingQueryMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.answerShippingQuery.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.answerShippingQuery.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.answerShippingQuery.post>[0]
      options?: Parameters<typeof client.answerShippingQuery.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnswerShippingQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.answerShippingQuery.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAnswerShippingQuery<
  TError = Exclude<Awaited<ReturnType<typeof client.answerShippingQuery.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.answerShippingQuery.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.answerShippingQuery.post>[0]
            options?: Parameters<typeof client.answerShippingQuery.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAnswerShippingQueryMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCloseMutationKey() {
  return ['close', '/close', 'POST'] as const
}

export function getPostCloseMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.close.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.close.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.close.post>[0]
      options?: Parameters<typeof client.close.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCloseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.close.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostClose<
  TError = Exclude<Awaited<ReturnType<typeof client.close.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.close.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.close.post>[0]
            options?: Parameters<typeof client.close.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCloseMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCopyMessageMutationKey() {
  return ['copyMessage', '/copyMessage', 'POST'] as const
}

export function getPostCopyMessageMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.copyMessage.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.copyMessage.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.copyMessage.post>[0]
      options?: Parameters<typeof client.copyMessage.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCopyMessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.copyMessage.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCopyMessage<
  TError = Exclude<Awaited<ReturnType<typeof client.copyMessage.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.copyMessage.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.copyMessage.post>[0]
            options?: Parameters<typeof client.copyMessage.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCopyMessageMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCreateNewStickerSetMutationKey() {
  return ['createNewStickerSet', '/createNewStickerSet', 'POST'] as const
}

export function getPostCreateNewStickerSetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.createNewStickerSet.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.createNewStickerSet.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.createNewStickerSet.post>[0]
      options?: Parameters<typeof client.createNewStickerSet.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreateNewStickerSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.createNewStickerSet.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCreateNewStickerSet<
  TError = Exclude<Awaited<ReturnType<typeof client.createNewStickerSet.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.createNewStickerSet.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.createNewStickerSet.post>[0]
            options?: Parameters<typeof client.createNewStickerSet.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCreateNewStickerSetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDeleteChatPhotoMutationKey() {
  return ['deleteChatPhoto', '/deleteChatPhoto', 'POST'] as const
}

export function getPostDeleteChatPhotoMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteChatPhoto.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.deleteChatPhoto.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.deleteChatPhoto.post>[0]
      options?: Parameters<typeof client.deleteChatPhoto.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeleteChatPhotoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deleteChatPhoto.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDeleteChatPhoto<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteChatPhoto.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.deleteChatPhoto.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.deleteChatPhoto.post>[0]
            options?: Parameters<typeof client.deleteChatPhoto.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDeleteChatPhotoMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDeleteChatStickerSetMutationKey() {
  return ['deleteChatStickerSet', '/deleteChatStickerSet', 'POST'] as const
}

export function getPostDeleteChatStickerSetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteChatStickerSet.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.deleteChatStickerSet.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.deleteChatStickerSet.post>[0]
      options?: Parameters<typeof client.deleteChatStickerSet.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeleteChatStickerSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deleteChatStickerSet.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDeleteChatStickerSet<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteChatStickerSet.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.deleteChatStickerSet.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.deleteChatStickerSet.post>[0]
            options?: Parameters<typeof client.deleteChatStickerSet.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDeleteChatStickerSetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDeleteMessageMutationKey() {
  return ['deleteMessage', '/deleteMessage', 'POST'] as const
}

export function getPostDeleteMessageMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteMessage.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.deleteMessage.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.deleteMessage.post>[0]
      options?: Parameters<typeof client.deleteMessage.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeleteMessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deleteMessage.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDeleteMessage<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteMessage.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.deleteMessage.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.deleteMessage.post>[0]
            options?: Parameters<typeof client.deleteMessage.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDeleteMessageMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDeleteStickerFromSetMutationKey() {
  return ['deleteStickerFromSet', '/deleteStickerFromSet', 'POST'] as const
}

export function getPostDeleteStickerFromSetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteStickerFromSet.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.deleteStickerFromSet.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.deleteStickerFromSet.post>[0]
      options?: Parameters<typeof client.deleteStickerFromSet.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeleteStickerFromSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deleteStickerFromSet.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDeleteStickerFromSet<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteStickerFromSet.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.deleteStickerFromSet.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.deleteStickerFromSet.post>[0]
            options?: Parameters<typeof client.deleteStickerFromSet.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDeleteStickerFromSetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDeleteWebhookMutationKey() {
  return ['deleteWebhook', '/deleteWebhook', 'POST'] as const
}

export function getPostDeleteWebhookMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteWebhook.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.deleteWebhook.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.deleteWebhook.post>[0]
      options?: Parameters<typeof client.deleteWebhook.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeleteWebhookMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deleteWebhook.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDeleteWebhook<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteWebhook.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.deleteWebhook.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.deleteWebhook.post>[0]
            options?: Parameters<typeof client.deleteWebhook.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDeleteWebhookMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostEditMessageCaptionMutationKey() {
  return ['editMessageCaption', '/editMessageCaption', 'POST'] as const
}

export function getPostEditMessageCaptionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.editMessageCaption.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.editMessageCaption.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.editMessageCaption.post>[0]
      options?: Parameters<typeof client.editMessageCaption.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEditMessageCaptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.editMessageCaption.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEditMessageCaption<
  TError = Exclude<Awaited<ReturnType<typeof client.editMessageCaption.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.editMessageCaption.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.editMessageCaption.post>[0]
            options?: Parameters<typeof client.editMessageCaption.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostEditMessageCaptionMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostEditMessageLiveLocationMutationKey() {
  return ['editMessageLiveLocation', '/editMessageLiveLocation', 'POST'] as const
}

export function getPostEditMessageLiveLocationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.editMessageLiveLocation.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.editMessageLiveLocation.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.editMessageLiveLocation.post>[0]
      options?: Parameters<typeof client.editMessageLiveLocation.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEditMessageLiveLocationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.editMessageLiveLocation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEditMessageLiveLocation<
  TError = Exclude<Awaited<ReturnType<typeof client.editMessageLiveLocation.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.editMessageLiveLocation.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.editMessageLiveLocation.post>[0]
            options?: Parameters<typeof client.editMessageLiveLocation.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostEditMessageLiveLocationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostEditMessageMediaMutationKey() {
  return ['editMessageMedia', '/editMessageMedia', 'POST'] as const
}

export function getPostEditMessageMediaMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.editMessageMedia.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.editMessageMedia.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.editMessageMedia.post>[0]
      options?: Parameters<typeof client.editMessageMedia.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEditMessageMediaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.editMessageMedia.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEditMessageMedia<
  TError = Exclude<Awaited<ReturnType<typeof client.editMessageMedia.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.editMessageMedia.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.editMessageMedia.post>[0]
            options?: Parameters<typeof client.editMessageMedia.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostEditMessageMediaMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostEditMessageReplyMarkupMutationKey() {
  return ['editMessageReplyMarkup', '/editMessageReplyMarkup', 'POST'] as const
}

export function getPostEditMessageReplyMarkupMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.editMessageReplyMarkup.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.editMessageReplyMarkup.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.editMessageReplyMarkup.post>[0]
      options?: Parameters<typeof client.editMessageReplyMarkup.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEditMessageReplyMarkupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.editMessageReplyMarkup.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEditMessageReplyMarkup<
  TError = Exclude<Awaited<ReturnType<typeof client.editMessageReplyMarkup.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.editMessageReplyMarkup.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.editMessageReplyMarkup.post>[0]
            options?: Parameters<typeof client.editMessageReplyMarkup.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostEditMessageReplyMarkupMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostEditMessageTextMutationKey() {
  return ['editMessageText', '/editMessageText', 'POST'] as const
}

export function getPostEditMessageTextMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.editMessageText.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.editMessageText.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.editMessageText.post>[0]
      options?: Parameters<typeof client.editMessageText.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEditMessageTextMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.editMessageText.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEditMessageText<
  TError = Exclude<Awaited<ReturnType<typeof client.editMessageText.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.editMessageText.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.editMessageText.post>[0]
            options?: Parameters<typeof client.editMessageText.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostEditMessageTextMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostExportChatInviteLinkMutationKey() {
  return ['exportChatInviteLink', '/exportChatInviteLink', 'POST'] as const
}

export function getPostExportChatInviteLinkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.exportChatInviteLink.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.exportChatInviteLink.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.exportChatInviteLink.post>[0]
      options?: Parameters<typeof client.exportChatInviteLink.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostExportChatInviteLinkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.exportChatInviteLink.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostExportChatInviteLink<
  TError = Exclude<Awaited<ReturnType<typeof client.exportChatInviteLink.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.exportChatInviteLink.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.exportChatInviteLink.post>[0]
            options?: Parameters<typeof client.exportChatInviteLink.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostExportChatInviteLinkMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostForwardMessageMutationKey() {
  return ['forwardMessage', '/forwardMessage', 'POST'] as const
}

export function getPostForwardMessageMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.forwardMessage.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.forwardMessage.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.forwardMessage.post>[0]
      options?: Parameters<typeof client.forwardMessage.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostForwardMessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.forwardMessage.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostForwardMessage<
  TError = Exclude<Awaited<ReturnType<typeof client.forwardMessage.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.forwardMessage.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.forwardMessage.post>[0]
            options?: Parameters<typeof client.forwardMessage.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostForwardMessageMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGetChatMutationKey() {
  return ['getChat', '/getChat', 'POST'] as const
}

export function getPostGetChatMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.getChat.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.getChat.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.getChat.post>[0]
      options?: Parameters<typeof client.getChat.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetChatMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getChat.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetChat<
  TError = Exclude<Awaited<ReturnType<typeof client.getChat.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.getChat.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.getChat.post>[0]
            options?: Parameters<typeof client.getChat.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGetChatMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGetChatAdministratorsMutationKey() {
  return ['getChatAdministrators', '/getChatAdministrators', 'POST'] as const
}

export function getPostGetChatAdministratorsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.getChatAdministrators.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.getChatAdministrators.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.getChatAdministrators.post>[0]
      options?: Parameters<typeof client.getChatAdministrators.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetChatAdministratorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getChatAdministrators.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetChatAdministrators<
  TError = Exclude<Awaited<ReturnType<typeof client.getChatAdministrators.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.getChatAdministrators.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.getChatAdministrators.post>[0]
            options?: Parameters<typeof client.getChatAdministrators.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGetChatAdministratorsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGetChatMemberMutationKey() {
  return ['getChatMember', '/getChatMember', 'POST'] as const
}

export function getPostGetChatMemberMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.getChatMember.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.getChatMember.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.getChatMember.post>[0]
      options?: Parameters<typeof client.getChatMember.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetChatMemberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getChatMember.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetChatMember<
  TError = Exclude<Awaited<ReturnType<typeof client.getChatMember.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.getChatMember.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.getChatMember.post>[0]
            options?: Parameters<typeof client.getChatMember.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGetChatMemberMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGetChatMembersCountMutationKey() {
  return ['getChatMembersCount', '/getChatMembersCount', 'POST'] as const
}

export function getPostGetChatMembersCountMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.getChatMembersCount.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.getChatMembersCount.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.getChatMembersCount.post>[0]
      options?: Parameters<typeof client.getChatMembersCount.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetChatMembersCountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getChatMembersCount.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetChatMembersCount<
  TError = Exclude<Awaited<ReturnType<typeof client.getChatMembersCount.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.getChatMembersCount.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.getChatMembersCount.post>[0]
            options?: Parameters<typeof client.getChatMembersCount.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGetChatMembersCountMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGetFileMutationKey() {
  return ['getFile', '/getFile', 'POST'] as const
}

export function getPostGetFileMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.getFile.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.getFile.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.getFile.post>[0]
      options?: Parameters<typeof client.getFile.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetFileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getFile.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetFile<
  TError = Exclude<Awaited<ReturnType<typeof client.getFile.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.getFile.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.getFile.post>[0]
            options?: Parameters<typeof client.getFile.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGetFileMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGetGameHighScoresMutationKey() {
  return ['getGameHighScores', '/getGameHighScores', 'POST'] as const
}

export function getPostGetGameHighScoresMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.getGameHighScores.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.getGameHighScores.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.getGameHighScores.post>[0]
      options?: Parameters<typeof client.getGameHighScores.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetGameHighScoresMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getGameHighScores.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetGameHighScores<
  TError = Exclude<Awaited<ReturnType<typeof client.getGameHighScores.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.getGameHighScores.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.getGameHighScores.post>[0]
            options?: Parameters<typeof client.getGameHighScores.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGetGameHighScoresMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGetMeMutationKey() {
  return ['getMe', '/getMe', 'POST'] as const
}

export function getPostGetMeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.getMe.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.getMe.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.getMe.post>[0]
      options?: Parameters<typeof client.getMe.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetMeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getMe.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetMe<
  TError = Exclude<Awaited<ReturnType<typeof client.getMe.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.getMe.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.getMe.post>[0]
            options?: Parameters<typeof client.getMe.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGetMeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGetMyCommandsMutationKey() {
  return ['getMyCommands', '/getMyCommands', 'POST'] as const
}

export function getPostGetMyCommandsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.getMyCommands.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.getMyCommands.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.getMyCommands.post>[0]
      options?: Parameters<typeof client.getMyCommands.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetMyCommandsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getMyCommands.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetMyCommands<
  TError = Exclude<Awaited<ReturnType<typeof client.getMyCommands.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.getMyCommands.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.getMyCommands.post>[0]
            options?: Parameters<typeof client.getMyCommands.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGetMyCommandsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGetStickerSetMutationKey() {
  return ['getStickerSet', '/getStickerSet', 'POST'] as const
}

export function getPostGetStickerSetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.getStickerSet.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.getStickerSet.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.getStickerSet.post>[0]
      options?: Parameters<typeof client.getStickerSet.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetStickerSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getStickerSet.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetStickerSet<
  TError = Exclude<Awaited<ReturnType<typeof client.getStickerSet.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.getStickerSet.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.getStickerSet.post>[0]
            options?: Parameters<typeof client.getStickerSet.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGetStickerSetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGetUpdatesMutationKey() {
  return ['getUpdates', '/getUpdates', 'POST'] as const
}

export function getPostGetUpdatesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.getUpdates.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.getUpdates.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.getUpdates.post>[0]
      options?: Parameters<typeof client.getUpdates.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetUpdatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getUpdates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetUpdates<
  TError = Exclude<Awaited<ReturnType<typeof client.getUpdates.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.getUpdates.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.getUpdates.post>[0]
            options?: Parameters<typeof client.getUpdates.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGetUpdatesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGetUserProfilePhotosMutationKey() {
  return ['getUserProfilePhotos', '/getUserProfilePhotos', 'POST'] as const
}

export function getPostGetUserProfilePhotosMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.getUserProfilePhotos.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.getUserProfilePhotos.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.getUserProfilePhotos.post>[0]
      options?: Parameters<typeof client.getUserProfilePhotos.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetUserProfilePhotosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getUserProfilePhotos.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetUserProfilePhotos<
  TError = Exclude<Awaited<ReturnType<typeof client.getUserProfilePhotos.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.getUserProfilePhotos.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.getUserProfilePhotos.post>[0]
            options?: Parameters<typeof client.getUserProfilePhotos.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGetUserProfilePhotosMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGetWebhookInfoMutationKey() {
  return ['getWebhookInfo', '/getWebhookInfo', 'POST'] as const
}

export function getPostGetWebhookInfoMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.getWebhookInfo.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.getWebhookInfo.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.getWebhookInfo.post>[0]
      options?: Parameters<typeof client.getWebhookInfo.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetWebhookInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getWebhookInfo.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetWebhookInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.getWebhookInfo.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.getWebhookInfo.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.getWebhookInfo.post>[0]
            options?: Parameters<typeof client.getWebhookInfo.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGetWebhookInfoMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostKickChatMemberMutationKey() {
  return ['kickChatMember', '/kickChatMember', 'POST'] as const
}

export function getPostKickChatMemberMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.kickChatMember.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.kickChatMember.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.kickChatMember.post>[0]
      options?: Parameters<typeof client.kickChatMember.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKickChatMemberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.kickChatMember.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostKickChatMember<
  TError = Exclude<Awaited<ReturnType<typeof client.kickChatMember.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.kickChatMember.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.kickChatMember.post>[0]
            options?: Parameters<typeof client.kickChatMember.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostKickChatMemberMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostLeaveChatMutationKey() {
  return ['leaveChat', '/leaveChat', 'POST'] as const
}

export function getPostLeaveChatMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.leaveChat.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.leaveChat.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.leaveChat.post>[0]
      options?: Parameters<typeof client.leaveChat.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLeaveChatMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.leaveChat.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLeaveChat<
  TError = Exclude<Awaited<ReturnType<typeof client.leaveChat.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.leaveChat.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.leaveChat.post>[0]
            options?: Parameters<typeof client.leaveChat.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostLeaveChatMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostLogOutMutationKey() {
  return ['logOut', '/logOut', 'POST'] as const
}

export function getPostLogOutMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.logOut.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.logOut.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.logOut.post>[0]
      options?: Parameters<typeof client.logOut.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLogOutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.logOut.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLogOut<
  TError = Exclude<Awaited<ReturnType<typeof client.logOut.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.logOut.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.logOut.post>[0]
            options?: Parameters<typeof client.logOut.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostLogOutMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPinChatMessageMutationKey() {
  return ['pinChatMessage', '/pinChatMessage', 'POST'] as const
}

export function getPostPinChatMessageMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.pinChatMessage.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.pinChatMessage.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.pinChatMessage.post>[0]
      options?: Parameters<typeof client.pinChatMessage.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPinChatMessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pinChatMessage.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPinChatMessage<
  TError = Exclude<Awaited<ReturnType<typeof client.pinChatMessage.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.pinChatMessage.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.pinChatMessage.post>[0]
            options?: Parameters<typeof client.pinChatMessage.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPinChatMessageMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPromoteChatMemberMutationKey() {
  return ['promoteChatMember', '/promoteChatMember', 'POST'] as const
}

export function getPostPromoteChatMemberMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.promoteChatMember.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.promoteChatMember.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.promoteChatMember.post>[0]
      options?: Parameters<typeof client.promoteChatMember.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPromoteChatMemberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.promoteChatMember.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPromoteChatMember<
  TError = Exclude<Awaited<ReturnType<typeof client.promoteChatMember.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.promoteChatMember.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.promoteChatMember.post>[0]
            options?: Parameters<typeof client.promoteChatMember.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPromoteChatMemberMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostRestrictChatMemberMutationKey() {
  return ['restrictChatMember', '/restrictChatMember', 'POST'] as const
}

export function getPostRestrictChatMemberMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.restrictChatMember.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.restrictChatMember.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.restrictChatMember.post>[0]
      options?: Parameters<typeof client.restrictChatMember.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRestrictChatMemberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.restrictChatMember.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRestrictChatMember<
  TError = Exclude<Awaited<ReturnType<typeof client.restrictChatMember.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.restrictChatMember.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.restrictChatMember.post>[0]
            options?: Parameters<typeof client.restrictChatMember.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRestrictChatMemberMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSendAnimationMutationKey() {
  return ['sendAnimation', '/sendAnimation', 'POST'] as const
}

export function getPostSendAnimationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sendAnimation.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sendAnimation.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sendAnimation.post>[0]
      options?: Parameters<typeof client.sendAnimation.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSendAnimationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sendAnimation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSendAnimation<
  TError = Exclude<Awaited<ReturnType<typeof client.sendAnimation.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sendAnimation.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sendAnimation.post>[0]
            options?: Parameters<typeof client.sendAnimation.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSendAnimationMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSendAudioMutationKey() {
  return ['sendAudio', '/sendAudio', 'POST'] as const
}

export function getPostSendAudioMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sendAudio.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sendAudio.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sendAudio.post>[0]
      options?: Parameters<typeof client.sendAudio.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSendAudioMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sendAudio.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSendAudio<
  TError = Exclude<Awaited<ReturnType<typeof client.sendAudio.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sendAudio.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sendAudio.post>[0]
            options?: Parameters<typeof client.sendAudio.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSendAudioMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSendChatActionMutationKey() {
  return ['sendChatAction', '/sendChatAction', 'POST'] as const
}

export function getPostSendChatActionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sendChatAction.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sendChatAction.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sendChatAction.post>[0]
      options?: Parameters<typeof client.sendChatAction.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSendChatActionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sendChatAction.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSendChatAction<
  TError = Exclude<Awaited<ReturnType<typeof client.sendChatAction.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sendChatAction.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sendChatAction.post>[0]
            options?: Parameters<typeof client.sendChatAction.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSendChatActionMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSendContactMutationKey() {
  return ['sendContact', '/sendContact', 'POST'] as const
}

export function getPostSendContactMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sendContact.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sendContact.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sendContact.post>[0]
      options?: Parameters<typeof client.sendContact.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSendContactMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sendContact.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSendContact<
  TError = Exclude<Awaited<ReturnType<typeof client.sendContact.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sendContact.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sendContact.post>[0]
            options?: Parameters<typeof client.sendContact.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSendContactMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSendDiceMutationKey() {
  return ['sendDice', '/sendDice', 'POST'] as const
}

export function getPostSendDiceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sendDice.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sendDice.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sendDice.post>[0]
      options?: Parameters<typeof client.sendDice.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSendDiceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sendDice.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSendDice<
  TError = Exclude<Awaited<ReturnType<typeof client.sendDice.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sendDice.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sendDice.post>[0]
            options?: Parameters<typeof client.sendDice.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSendDiceMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSendDocumentMutationKey() {
  return ['sendDocument', '/sendDocument', 'POST'] as const
}

export function getPostSendDocumentMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sendDocument.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sendDocument.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sendDocument.post>[0]
      options?: Parameters<typeof client.sendDocument.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSendDocumentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sendDocument.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSendDocument<
  TError = Exclude<Awaited<ReturnType<typeof client.sendDocument.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sendDocument.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sendDocument.post>[0]
            options?: Parameters<typeof client.sendDocument.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSendDocumentMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSendGameMutationKey() {
  return ['sendGame', '/sendGame', 'POST'] as const
}

export function getPostSendGameMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sendGame.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sendGame.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sendGame.post>[0]
      options?: Parameters<typeof client.sendGame.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSendGameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sendGame.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSendGame<
  TError = Exclude<Awaited<ReturnType<typeof client.sendGame.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sendGame.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sendGame.post>[0]
            options?: Parameters<typeof client.sendGame.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSendGameMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSendInvoiceMutationKey() {
  return ['sendInvoice', '/sendInvoice', 'POST'] as const
}

export function getPostSendInvoiceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sendInvoice.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sendInvoice.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sendInvoice.post>[0]
      options?: Parameters<typeof client.sendInvoice.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSendInvoiceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sendInvoice.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSendInvoice<
  TError = Exclude<Awaited<ReturnType<typeof client.sendInvoice.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sendInvoice.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sendInvoice.post>[0]
            options?: Parameters<typeof client.sendInvoice.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSendInvoiceMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSendLocationMutationKey() {
  return ['sendLocation', '/sendLocation', 'POST'] as const
}

export function getPostSendLocationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sendLocation.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sendLocation.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sendLocation.post>[0]
      options?: Parameters<typeof client.sendLocation.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSendLocationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sendLocation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSendLocation<
  TError = Exclude<Awaited<ReturnType<typeof client.sendLocation.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sendLocation.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sendLocation.post>[0]
            options?: Parameters<typeof client.sendLocation.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSendLocationMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSendMediaGroupMutationKey() {
  return ['sendMediaGroup', '/sendMediaGroup', 'POST'] as const
}

export function getPostSendMediaGroupMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sendMediaGroup.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sendMediaGroup.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sendMediaGroup.post>[0]
      options?: Parameters<typeof client.sendMediaGroup.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSendMediaGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sendMediaGroup.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSendMediaGroup<
  TError = Exclude<Awaited<ReturnType<typeof client.sendMediaGroup.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sendMediaGroup.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sendMediaGroup.post>[0]
            options?: Parameters<typeof client.sendMediaGroup.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSendMediaGroupMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSendMessageMutationKey() {
  return ['sendMessage', '/sendMessage', 'POST'] as const
}

export function getPostSendMessageMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sendMessage.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sendMessage.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sendMessage.post>[0]
      options?: Parameters<typeof client.sendMessage.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSendMessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sendMessage.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSendMessage<
  TError = Exclude<Awaited<ReturnType<typeof client.sendMessage.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sendMessage.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sendMessage.post>[0]
            options?: Parameters<typeof client.sendMessage.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSendMessageMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSendPhotoMutationKey() {
  return ['sendPhoto', '/sendPhoto', 'POST'] as const
}

export function getPostSendPhotoMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sendPhoto.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sendPhoto.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sendPhoto.post>[0]
      options?: Parameters<typeof client.sendPhoto.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSendPhotoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sendPhoto.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSendPhoto<
  TError = Exclude<Awaited<ReturnType<typeof client.sendPhoto.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sendPhoto.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sendPhoto.post>[0]
            options?: Parameters<typeof client.sendPhoto.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSendPhotoMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSendPollMutationKey() {
  return ['sendPoll', '/sendPoll', 'POST'] as const
}

export function getPostSendPollMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sendPoll.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sendPoll.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sendPoll.post>[0]
      options?: Parameters<typeof client.sendPoll.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSendPollMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sendPoll.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSendPoll<
  TError = Exclude<Awaited<ReturnType<typeof client.sendPoll.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sendPoll.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sendPoll.post>[0]
            options?: Parameters<typeof client.sendPoll.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSendPollMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSendStickerMutationKey() {
  return ['sendSticker', '/sendSticker', 'POST'] as const
}

export function getPostSendStickerMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sendSticker.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sendSticker.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sendSticker.post>[0]
      options?: Parameters<typeof client.sendSticker.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSendStickerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sendSticker.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSendSticker<
  TError = Exclude<Awaited<ReturnType<typeof client.sendSticker.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sendSticker.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sendSticker.post>[0]
            options?: Parameters<typeof client.sendSticker.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSendStickerMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSendVenueMutationKey() {
  return ['sendVenue', '/sendVenue', 'POST'] as const
}

export function getPostSendVenueMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sendVenue.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sendVenue.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sendVenue.post>[0]
      options?: Parameters<typeof client.sendVenue.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSendVenueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sendVenue.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSendVenue<
  TError = Exclude<Awaited<ReturnType<typeof client.sendVenue.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sendVenue.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sendVenue.post>[0]
            options?: Parameters<typeof client.sendVenue.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSendVenueMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSendVideoMutationKey() {
  return ['sendVideo', '/sendVideo', 'POST'] as const
}

export function getPostSendVideoMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sendVideo.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sendVideo.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sendVideo.post>[0]
      options?: Parameters<typeof client.sendVideo.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSendVideoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sendVideo.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSendVideo<
  TError = Exclude<Awaited<ReturnType<typeof client.sendVideo.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sendVideo.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sendVideo.post>[0]
            options?: Parameters<typeof client.sendVideo.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSendVideoMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSendVideoNoteMutationKey() {
  return ['sendVideoNote', '/sendVideoNote', 'POST'] as const
}

export function getPostSendVideoNoteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sendVideoNote.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sendVideoNote.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sendVideoNote.post>[0]
      options?: Parameters<typeof client.sendVideoNote.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSendVideoNoteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sendVideoNote.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSendVideoNote<
  TError = Exclude<Awaited<ReturnType<typeof client.sendVideoNote.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sendVideoNote.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sendVideoNote.post>[0]
            options?: Parameters<typeof client.sendVideoNote.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSendVideoNoteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSendVoiceMutationKey() {
  return ['sendVoice', '/sendVoice', 'POST'] as const
}

export function getPostSendVoiceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sendVoice.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sendVoice.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sendVoice.post>[0]
      options?: Parameters<typeof client.sendVoice.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSendVoiceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sendVoice.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSendVoice<
  TError = Exclude<Awaited<ReturnType<typeof client.sendVoice.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sendVoice.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sendVoice.post>[0]
            options?: Parameters<typeof client.sendVoice.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSendVoiceMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSetChatAdministratorCustomTitleMutationKey() {
  return ['setChatAdministratorCustomTitle', '/setChatAdministratorCustomTitle', 'POST'] as const
}

export function getPostSetChatAdministratorCustomTitleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.setChatAdministratorCustomTitle.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.setChatAdministratorCustomTitle.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.setChatAdministratorCustomTitle.post>[0]
      options?: Parameters<typeof client.setChatAdministratorCustomTitle.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSetChatAdministratorCustomTitleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setChatAdministratorCustomTitle.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSetChatAdministratorCustomTitle<
  TError = Exclude<
    Awaited<ReturnType<typeof client.setChatAdministratorCustomTitle.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.setChatAdministratorCustomTitle.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.setChatAdministratorCustomTitle.post>[0]
            options?: Parameters<typeof client.setChatAdministratorCustomTitle.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSetChatAdministratorCustomTitleMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSetChatDescriptionMutationKey() {
  return ['setChatDescription', '/setChatDescription', 'POST'] as const
}

export function getPostSetChatDescriptionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.setChatDescription.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.setChatDescription.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.setChatDescription.post>[0]
      options?: Parameters<typeof client.setChatDescription.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSetChatDescriptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setChatDescription.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSetChatDescription<
  TError = Exclude<Awaited<ReturnType<typeof client.setChatDescription.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.setChatDescription.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.setChatDescription.post>[0]
            options?: Parameters<typeof client.setChatDescription.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSetChatDescriptionMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSetChatPermissionsMutationKey() {
  return ['setChatPermissions', '/setChatPermissions', 'POST'] as const
}

export function getPostSetChatPermissionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.setChatPermissions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.setChatPermissions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.setChatPermissions.post>[0]
      options?: Parameters<typeof client.setChatPermissions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSetChatPermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setChatPermissions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSetChatPermissions<
  TError = Exclude<Awaited<ReturnType<typeof client.setChatPermissions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.setChatPermissions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.setChatPermissions.post>[0]
            options?: Parameters<typeof client.setChatPermissions.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSetChatPermissionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSetChatPhotoMutationKey() {
  return ['setChatPhoto', '/setChatPhoto', 'POST'] as const
}

export function getPostSetChatPhotoMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.setChatPhoto.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.setChatPhoto.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.setChatPhoto.post>[0]
      options?: Parameters<typeof client.setChatPhoto.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSetChatPhotoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setChatPhoto.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSetChatPhoto<
  TError = Exclude<Awaited<ReturnType<typeof client.setChatPhoto.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.setChatPhoto.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.setChatPhoto.post>[0]
            options?: Parameters<typeof client.setChatPhoto.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSetChatPhotoMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSetChatStickerSetMutationKey() {
  return ['setChatStickerSet', '/setChatStickerSet', 'POST'] as const
}

export function getPostSetChatStickerSetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.setChatStickerSet.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.setChatStickerSet.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.setChatStickerSet.post>[0]
      options?: Parameters<typeof client.setChatStickerSet.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSetChatStickerSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setChatStickerSet.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSetChatStickerSet<
  TError = Exclude<Awaited<ReturnType<typeof client.setChatStickerSet.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.setChatStickerSet.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.setChatStickerSet.post>[0]
            options?: Parameters<typeof client.setChatStickerSet.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSetChatStickerSetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSetChatTitleMutationKey() {
  return ['setChatTitle', '/setChatTitle', 'POST'] as const
}

export function getPostSetChatTitleMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.setChatTitle.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.setChatTitle.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.setChatTitle.post>[0]
      options?: Parameters<typeof client.setChatTitle.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSetChatTitleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setChatTitle.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSetChatTitle<
  TError = Exclude<Awaited<ReturnType<typeof client.setChatTitle.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.setChatTitle.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.setChatTitle.post>[0]
            options?: Parameters<typeof client.setChatTitle.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSetChatTitleMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSetGameScoreMutationKey() {
  return ['setGameScore', '/setGameScore', 'POST'] as const
}

export function getPostSetGameScoreMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.setGameScore.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.setGameScore.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.setGameScore.post>[0]
      options?: Parameters<typeof client.setGameScore.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSetGameScoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setGameScore.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSetGameScore<
  TError = Exclude<Awaited<ReturnType<typeof client.setGameScore.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.setGameScore.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.setGameScore.post>[0]
            options?: Parameters<typeof client.setGameScore.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSetGameScoreMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSetMyCommandsMutationKey() {
  return ['setMyCommands', '/setMyCommands', 'POST'] as const
}

export function getPostSetMyCommandsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.setMyCommands.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.setMyCommands.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.setMyCommands.post>[0]
      options?: Parameters<typeof client.setMyCommands.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSetMyCommandsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setMyCommands.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSetMyCommands<
  TError = Exclude<Awaited<ReturnType<typeof client.setMyCommands.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.setMyCommands.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.setMyCommands.post>[0]
            options?: Parameters<typeof client.setMyCommands.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSetMyCommandsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSetPassportDataErrorsMutationKey() {
  return ['setPassportDataErrors', '/setPassportDataErrors', 'POST'] as const
}

export function getPostSetPassportDataErrorsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.setPassportDataErrors.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.setPassportDataErrors.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.setPassportDataErrors.post>[0]
      options?: Parameters<typeof client.setPassportDataErrors.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSetPassportDataErrorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setPassportDataErrors.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSetPassportDataErrors<
  TError = Exclude<Awaited<ReturnType<typeof client.setPassportDataErrors.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.setPassportDataErrors.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.setPassportDataErrors.post>[0]
            options?: Parameters<typeof client.setPassportDataErrors.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSetPassportDataErrorsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSetStickerPositionInSetMutationKey() {
  return ['setStickerPositionInSet', '/setStickerPositionInSet', 'POST'] as const
}

export function getPostSetStickerPositionInSetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.setStickerPositionInSet.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.setStickerPositionInSet.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.setStickerPositionInSet.post>[0]
      options?: Parameters<typeof client.setStickerPositionInSet.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSetStickerPositionInSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setStickerPositionInSet.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSetStickerPositionInSet<
  TError = Exclude<Awaited<ReturnType<typeof client.setStickerPositionInSet.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.setStickerPositionInSet.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.setStickerPositionInSet.post>[0]
            options?: Parameters<typeof client.setStickerPositionInSet.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSetStickerPositionInSetMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSetStickerSetThumbMutationKey() {
  return ['setStickerSetThumb', '/setStickerSetThumb', 'POST'] as const
}

export function getPostSetStickerSetThumbMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.setStickerSetThumb.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.setStickerSetThumb.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.setStickerSetThumb.post>[0]
      options?: Parameters<typeof client.setStickerSetThumb.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSetStickerSetThumbMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setStickerSetThumb.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSetStickerSetThumb<
  TError = Exclude<Awaited<ReturnType<typeof client.setStickerSetThumb.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.setStickerSetThumb.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.setStickerSetThumb.post>[0]
            options?: Parameters<typeof client.setStickerSetThumb.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSetStickerSetThumbMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSetWebhookMutationKey() {
  return ['setWebhook', '/setWebhook', 'POST'] as const
}

export function getPostSetWebhookMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.setWebhook.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.setWebhook.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.setWebhook.post>[0]
      options?: Parameters<typeof client.setWebhook.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSetWebhookMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setWebhook.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSetWebhook<
  TError = Exclude<Awaited<ReturnType<typeof client.setWebhook.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.setWebhook.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.setWebhook.post>[0]
            options?: Parameters<typeof client.setWebhook.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSetWebhookMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostStopMessageLiveLocationMutationKey() {
  return ['stopMessageLiveLocation', '/stopMessageLiveLocation', 'POST'] as const
}

export function getPostStopMessageLiveLocationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.stopMessageLiveLocation.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.stopMessageLiveLocation.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.stopMessageLiveLocation.post>[0]
      options?: Parameters<typeof client.stopMessageLiveLocation.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStopMessageLiveLocationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.stopMessageLiveLocation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostStopMessageLiveLocation<
  TError = Exclude<Awaited<ReturnType<typeof client.stopMessageLiveLocation.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.stopMessageLiveLocation.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.stopMessageLiveLocation.post>[0]
            options?: Parameters<typeof client.stopMessageLiveLocation.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostStopMessageLiveLocationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostStopPollMutationKey() {
  return ['stopPoll', '/stopPoll', 'POST'] as const
}

export function getPostStopPollMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.stopPoll.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.stopPoll.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.stopPoll.post>[0]
      options?: Parameters<typeof client.stopPoll.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStopPollMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.stopPoll.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostStopPoll<
  TError = Exclude<Awaited<ReturnType<typeof client.stopPoll.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.stopPoll.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.stopPoll.post>[0]
            options?: Parameters<typeof client.stopPoll.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostStopPollMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUnbanChatMemberMutationKey() {
  return ['unbanChatMember', '/unbanChatMember', 'POST'] as const
}

export function getPostUnbanChatMemberMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.unbanChatMember.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.unbanChatMember.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.unbanChatMember.post>[0]
      options?: Parameters<typeof client.unbanChatMember.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUnbanChatMemberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.unbanChatMember.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUnbanChatMember<
  TError = Exclude<Awaited<ReturnType<typeof client.unbanChatMember.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.unbanChatMember.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.unbanChatMember.post>[0]
            options?: Parameters<typeof client.unbanChatMember.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUnbanChatMemberMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUnpinAllChatMessagesMutationKey() {
  return ['unpinAllChatMessages', '/unpinAllChatMessages', 'POST'] as const
}

export function getPostUnpinAllChatMessagesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.unpinAllChatMessages.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.unpinAllChatMessages.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.unpinAllChatMessages.post>[0]
      options?: Parameters<typeof client.unpinAllChatMessages.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUnpinAllChatMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.unpinAllChatMessages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUnpinAllChatMessages<
  TError = Exclude<Awaited<ReturnType<typeof client.unpinAllChatMessages.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.unpinAllChatMessages.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.unpinAllChatMessages.post>[0]
            options?: Parameters<typeof client.unpinAllChatMessages.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUnpinAllChatMessagesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUnpinChatMessageMutationKey() {
  return ['unpinChatMessage', '/unpinChatMessage', 'POST'] as const
}

export function getPostUnpinChatMessageMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.unpinChatMessage.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.unpinChatMessage.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.unpinChatMessage.post>[0]
      options?: Parameters<typeof client.unpinChatMessage.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUnpinChatMessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.unpinChatMessage.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUnpinChatMessage<
  TError = Exclude<Awaited<ReturnType<typeof client.unpinChatMessage.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.unpinChatMessage.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.unpinChatMessage.post>[0]
            options?: Parameters<typeof client.unpinChatMessage.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUnpinChatMessageMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUploadStickerFileMutationKey() {
  return ['uploadStickerFile', '/uploadStickerFile', 'POST'] as const
}

export function getPostUploadStickerFileMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.uploadStickerFile.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.uploadStickerFile.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.uploadStickerFile.post>[0]
      options?: Parameters<typeof client.uploadStickerFile.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUploadStickerFileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.uploadStickerFile.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUploadStickerFile<
  TError = Exclude<Awaited<ReturnType<typeof client.uploadStickerFile.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.uploadStickerFile.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.uploadStickerFile.post>[0]
            options?: Parameters<typeof client.uploadStickerFile.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUploadStickerFileMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
