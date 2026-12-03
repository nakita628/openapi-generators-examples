import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostAddStickerToSetKey() {
  return ['addStickerToSet', '/addStickerToSet', 'POST'] as const
}

export function usePostAddStickerToSet<
  TError = Exclude<Awaited<ReturnType<typeof client.addStickerToSet.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.addStickerToSet.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.addStickerToSet.post>[0]
      options?: Parameters<typeof client.addStickerToSet.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAddStickerToSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.addStickerToSet.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.addStickerToSet.post>[0]
        options?: Parameters<typeof client.addStickerToSet.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.addStickerToSet.post>[0]
            options?: Parameters<typeof client.addStickerToSet.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.addStickerToSet.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAnswerCallbackQueryKey() {
  return ['answerCallbackQuery', '/answerCallbackQuery', 'POST'] as const
}

export function usePostAnswerCallbackQuery<
  TError = Exclude<Awaited<ReturnType<typeof client.answerCallbackQuery.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.answerCallbackQuery.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.answerCallbackQuery.post>[0]
      options?: Parameters<typeof client.answerCallbackQuery.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAnswerCallbackQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.answerCallbackQuery.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.answerCallbackQuery.post>[0]
        options?: Parameters<typeof client.answerCallbackQuery.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.answerCallbackQuery.post>[0]
            options?: Parameters<typeof client.answerCallbackQuery.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.answerCallbackQuery.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAnswerInlineQueryKey() {
  return ['answerInlineQuery', '/answerInlineQuery', 'POST'] as const
}

export function usePostAnswerInlineQuery<
  TError = Exclude<Awaited<ReturnType<typeof client.answerInlineQuery.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.answerInlineQuery.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.answerInlineQuery.post>[0]
      options?: Parameters<typeof client.answerInlineQuery.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAnswerInlineQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.answerInlineQuery.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.answerInlineQuery.post>[0]
        options?: Parameters<typeof client.answerInlineQuery.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.answerInlineQuery.post>[0]
            options?: Parameters<typeof client.answerInlineQuery.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.answerInlineQuery.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAnswerPreCheckoutQueryKey() {
  return ['answerPreCheckoutQuery', '/answerPreCheckoutQuery', 'POST'] as const
}

export function usePostAnswerPreCheckoutQuery<
  TError = Exclude<Awaited<ReturnType<typeof client.answerPreCheckoutQuery.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.answerPreCheckoutQuery.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.answerPreCheckoutQuery.post>[0]
      options?: Parameters<typeof client.answerPreCheckoutQuery.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAnswerPreCheckoutQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.answerPreCheckoutQuery.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.answerPreCheckoutQuery.post>[0]
        options?: Parameters<typeof client.answerPreCheckoutQuery.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.answerPreCheckoutQuery.post>[0]
            options?: Parameters<typeof client.answerPreCheckoutQuery.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.answerPreCheckoutQuery.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAnswerShippingQueryKey() {
  return ['answerShippingQuery', '/answerShippingQuery', 'POST'] as const
}

export function usePostAnswerShippingQuery<
  TError = Exclude<Awaited<ReturnType<typeof client.answerShippingQuery.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.answerShippingQuery.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.answerShippingQuery.post>[0]
      options?: Parameters<typeof client.answerShippingQuery.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAnswerShippingQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.answerShippingQuery.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.answerShippingQuery.post>[0]
        options?: Parameters<typeof client.answerShippingQuery.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.answerShippingQuery.post>[0]
            options?: Parameters<typeof client.answerShippingQuery.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.answerShippingQuery.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCloseKey() {
  return ['close', '/close', 'POST'] as const
}

export function usePostClose<
  TError = Exclude<Awaited<ReturnType<typeof client.close.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.close.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.close.post>[0]
      options?: Parameters<typeof client.close.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCloseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.close.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.close.post>[0]
        options?: Parameters<typeof client.close.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.close.post>[0]
            options?: Parameters<typeof client.close.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.close.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCopyMessageKey() {
  return ['copyMessage', '/copyMessage', 'POST'] as const
}

export function usePostCopyMessage<
  TError = Exclude<Awaited<ReturnType<typeof client.copyMessage.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.copyMessage.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.copyMessage.post>[0]
      options?: Parameters<typeof client.copyMessage.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCopyMessageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.copyMessage.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.copyMessage.post>[0]
        options?: Parameters<typeof client.copyMessage.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.copyMessage.post>[0]
            options?: Parameters<typeof client.copyMessage.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.copyMessage.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCreateNewStickerSetKey() {
  return ['createNewStickerSet', '/createNewStickerSet', 'POST'] as const
}

export function usePostCreateNewStickerSet<
  TError = Exclude<Awaited<ReturnType<typeof client.createNewStickerSet.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.createNewStickerSet.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.createNewStickerSet.post>[0]
      options?: Parameters<typeof client.createNewStickerSet.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreateNewStickerSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.createNewStickerSet.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.createNewStickerSet.post>[0]
        options?: Parameters<typeof client.createNewStickerSet.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.createNewStickerSet.post>[0]
            options?: Parameters<typeof client.createNewStickerSet.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.createNewStickerSet.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeleteChatPhotoKey() {
  return ['deleteChatPhoto', '/deleteChatPhoto', 'POST'] as const
}

export function usePostDeleteChatPhoto<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteChatPhoto.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.deleteChatPhoto.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.deleteChatPhoto.post>[0]
      options?: Parameters<typeof client.deleteChatPhoto.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeleteChatPhotoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.deleteChatPhoto.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.deleteChatPhoto.post>[0]
        options?: Parameters<typeof client.deleteChatPhoto.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.deleteChatPhoto.post>[0]
            options?: Parameters<typeof client.deleteChatPhoto.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.deleteChatPhoto.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeleteChatStickerSetKey() {
  return ['deleteChatStickerSet', '/deleteChatStickerSet', 'POST'] as const
}

export function usePostDeleteChatStickerSet<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteChatStickerSet.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.deleteChatStickerSet.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.deleteChatStickerSet.post>[0]
      options?: Parameters<typeof client.deleteChatStickerSet.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeleteChatStickerSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.deleteChatStickerSet.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.deleteChatStickerSet.post>[0]
        options?: Parameters<typeof client.deleteChatStickerSet.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.deleteChatStickerSet.post>[0]
            options?: Parameters<typeof client.deleteChatStickerSet.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.deleteChatStickerSet.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeleteMessageKey() {
  return ['deleteMessage', '/deleteMessage', 'POST'] as const
}

export function usePostDeleteMessage<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteMessage.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.deleteMessage.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.deleteMessage.post>[0]
      options?: Parameters<typeof client.deleteMessage.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeleteMessageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.deleteMessage.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.deleteMessage.post>[0]
        options?: Parameters<typeof client.deleteMessage.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.deleteMessage.post>[0]
            options?: Parameters<typeof client.deleteMessage.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.deleteMessage.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeleteStickerFromSetKey() {
  return ['deleteStickerFromSet', '/deleteStickerFromSet', 'POST'] as const
}

export function usePostDeleteStickerFromSet<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteStickerFromSet.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.deleteStickerFromSet.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.deleteStickerFromSet.post>[0]
      options?: Parameters<typeof client.deleteStickerFromSet.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeleteStickerFromSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.deleteStickerFromSet.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.deleteStickerFromSet.post>[0]
        options?: Parameters<typeof client.deleteStickerFromSet.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.deleteStickerFromSet.post>[0]
            options?: Parameters<typeof client.deleteStickerFromSet.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.deleteStickerFromSet.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeleteWebhookKey() {
  return ['deleteWebhook', '/deleteWebhook', 'POST'] as const
}

export function usePostDeleteWebhook<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteWebhook.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.deleteWebhook.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.deleteWebhook.post>[0]
      options?: Parameters<typeof client.deleteWebhook.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeleteWebhookKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.deleteWebhook.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.deleteWebhook.post>[0]
        options?: Parameters<typeof client.deleteWebhook.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.deleteWebhook.post>[0]
            options?: Parameters<typeof client.deleteWebhook.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.deleteWebhook.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEditMessageCaptionKey() {
  return ['editMessageCaption', '/editMessageCaption', 'POST'] as const
}

export function usePostEditMessageCaption<
  TError = Exclude<Awaited<ReturnType<typeof client.editMessageCaption.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.editMessageCaption.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.editMessageCaption.post>[0]
      options?: Parameters<typeof client.editMessageCaption.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEditMessageCaptionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.editMessageCaption.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.editMessageCaption.post>[0]
        options?: Parameters<typeof client.editMessageCaption.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.editMessageCaption.post>[0]
            options?: Parameters<typeof client.editMessageCaption.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.editMessageCaption.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEditMessageLiveLocationKey() {
  return ['editMessageLiveLocation', '/editMessageLiveLocation', 'POST'] as const
}

export function usePostEditMessageLiveLocation<
  TError = Exclude<Awaited<ReturnType<typeof client.editMessageLiveLocation.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.editMessageLiveLocation.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.editMessageLiveLocation.post>[0]
      options?: Parameters<typeof client.editMessageLiveLocation.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEditMessageLiveLocationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.editMessageLiveLocation.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.editMessageLiveLocation.post>[0]
        options?: Parameters<typeof client.editMessageLiveLocation.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.editMessageLiveLocation.post>[0]
            options?: Parameters<typeof client.editMessageLiveLocation.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.editMessageLiveLocation.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEditMessageMediaKey() {
  return ['editMessageMedia', '/editMessageMedia', 'POST'] as const
}

export function usePostEditMessageMedia<
  TError = Exclude<Awaited<ReturnType<typeof client.editMessageMedia.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.editMessageMedia.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.editMessageMedia.post>[0]
      options?: Parameters<typeof client.editMessageMedia.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEditMessageMediaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.editMessageMedia.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.editMessageMedia.post>[0]
        options?: Parameters<typeof client.editMessageMedia.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.editMessageMedia.post>[0]
            options?: Parameters<typeof client.editMessageMedia.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.editMessageMedia.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEditMessageReplyMarkupKey() {
  return ['editMessageReplyMarkup', '/editMessageReplyMarkup', 'POST'] as const
}

export function usePostEditMessageReplyMarkup<
  TError = Exclude<Awaited<ReturnType<typeof client.editMessageReplyMarkup.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.editMessageReplyMarkup.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.editMessageReplyMarkup.post>[0]
      options?: Parameters<typeof client.editMessageReplyMarkup.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEditMessageReplyMarkupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.editMessageReplyMarkup.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.editMessageReplyMarkup.post>[0]
        options?: Parameters<typeof client.editMessageReplyMarkup.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.editMessageReplyMarkup.post>[0]
            options?: Parameters<typeof client.editMessageReplyMarkup.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.editMessageReplyMarkup.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEditMessageTextKey() {
  return ['editMessageText', '/editMessageText', 'POST'] as const
}

export function usePostEditMessageText<
  TError = Exclude<Awaited<ReturnType<typeof client.editMessageText.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.editMessageText.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.editMessageText.post>[0]
      options?: Parameters<typeof client.editMessageText.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEditMessageTextKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.editMessageText.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.editMessageText.post>[0]
        options?: Parameters<typeof client.editMessageText.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.editMessageText.post>[0]
            options?: Parameters<typeof client.editMessageText.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.editMessageText.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostExportChatInviteLinkKey() {
  return ['exportChatInviteLink', '/exportChatInviteLink', 'POST'] as const
}

export function usePostExportChatInviteLink<
  TError = Exclude<Awaited<ReturnType<typeof client.exportChatInviteLink.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.exportChatInviteLink.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.exportChatInviteLink.post>[0]
      options?: Parameters<typeof client.exportChatInviteLink.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostExportChatInviteLinkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.exportChatInviteLink.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.exportChatInviteLink.post>[0]
        options?: Parameters<typeof client.exportChatInviteLink.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.exportChatInviteLink.post>[0]
            options?: Parameters<typeof client.exportChatInviteLink.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.exportChatInviteLink.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostForwardMessageKey() {
  return ['forwardMessage', '/forwardMessage', 'POST'] as const
}

export function usePostForwardMessage<
  TError = Exclude<Awaited<ReturnType<typeof client.forwardMessage.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.forwardMessage.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.forwardMessage.post>[0]
      options?: Parameters<typeof client.forwardMessage.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostForwardMessageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.forwardMessage.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.forwardMessage.post>[0]
        options?: Parameters<typeof client.forwardMessage.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.forwardMessage.post>[0]
            options?: Parameters<typeof client.forwardMessage.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.forwardMessage.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetChatKey() {
  return ['getChat', '/getChat', 'POST'] as const
}

export function usePostGetChat<
  TError = Exclude<Awaited<ReturnType<typeof client.getChat.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.getChat.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.getChat.post>[0]
      options?: Parameters<typeof client.getChat.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetChatKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.getChat.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.getChat.post>[0]
        options?: Parameters<typeof client.getChat.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.getChat.post>[0]
            options?: Parameters<typeof client.getChat.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.getChat.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetChatAdministratorsKey() {
  return ['getChatAdministrators', '/getChatAdministrators', 'POST'] as const
}

export function usePostGetChatAdministrators<
  TError = Exclude<Awaited<ReturnType<typeof client.getChatAdministrators.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.getChatAdministrators.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.getChatAdministrators.post>[0]
      options?: Parameters<typeof client.getChatAdministrators.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetChatAdministratorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.getChatAdministrators.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.getChatAdministrators.post>[0]
        options?: Parameters<typeof client.getChatAdministrators.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.getChatAdministrators.post>[0]
            options?: Parameters<typeof client.getChatAdministrators.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.getChatAdministrators.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetChatMemberKey() {
  return ['getChatMember', '/getChatMember', 'POST'] as const
}

export function usePostGetChatMember<
  TError = Exclude<Awaited<ReturnType<typeof client.getChatMember.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.getChatMember.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.getChatMember.post>[0]
      options?: Parameters<typeof client.getChatMember.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetChatMemberKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.getChatMember.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.getChatMember.post>[0]
        options?: Parameters<typeof client.getChatMember.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.getChatMember.post>[0]
            options?: Parameters<typeof client.getChatMember.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.getChatMember.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetChatMembersCountKey() {
  return ['getChatMembersCount', '/getChatMembersCount', 'POST'] as const
}

export function usePostGetChatMembersCount<
  TError = Exclude<Awaited<ReturnType<typeof client.getChatMembersCount.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.getChatMembersCount.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.getChatMembersCount.post>[0]
      options?: Parameters<typeof client.getChatMembersCount.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetChatMembersCountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.getChatMembersCount.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.getChatMembersCount.post>[0]
        options?: Parameters<typeof client.getChatMembersCount.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.getChatMembersCount.post>[0]
            options?: Parameters<typeof client.getChatMembersCount.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.getChatMembersCount.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetFileKey() {
  return ['getFile', '/getFile', 'POST'] as const
}

export function usePostGetFile<
  TError = Exclude<Awaited<ReturnType<typeof client.getFile.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.getFile.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.getFile.post>[0]
      options?: Parameters<typeof client.getFile.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetFileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.getFile.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.getFile.post>[0]
        options?: Parameters<typeof client.getFile.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.getFile.post>[0]
            options?: Parameters<typeof client.getFile.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.getFile.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetGameHighScoresKey() {
  return ['getGameHighScores', '/getGameHighScores', 'POST'] as const
}

export function usePostGetGameHighScores<
  TError = Exclude<Awaited<ReturnType<typeof client.getGameHighScores.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.getGameHighScores.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.getGameHighScores.post>[0]
      options?: Parameters<typeof client.getGameHighScores.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetGameHighScoresKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.getGameHighScores.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.getGameHighScores.post>[0]
        options?: Parameters<typeof client.getGameHighScores.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.getGameHighScores.post>[0]
            options?: Parameters<typeof client.getGameHighScores.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.getGameHighScores.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetMeKey() {
  return ['getMe', '/getMe', 'POST'] as const
}

export function usePostGetMe<
  TError = Exclude<Awaited<ReturnType<typeof client.getMe.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.getMe.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.getMe.post>[0]
      options?: Parameters<typeof client.getMe.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetMeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.getMe.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.getMe.post>[0]
        options?: Parameters<typeof client.getMe.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.getMe.post>[0]
            options?: Parameters<typeof client.getMe.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.getMe.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetMyCommandsKey() {
  return ['getMyCommands', '/getMyCommands', 'POST'] as const
}

export function usePostGetMyCommands<
  TError = Exclude<Awaited<ReturnType<typeof client.getMyCommands.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.getMyCommands.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.getMyCommands.post>[0]
      options?: Parameters<typeof client.getMyCommands.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetMyCommandsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.getMyCommands.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.getMyCommands.post>[0]
        options?: Parameters<typeof client.getMyCommands.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.getMyCommands.post>[0]
            options?: Parameters<typeof client.getMyCommands.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.getMyCommands.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetStickerSetKey() {
  return ['getStickerSet', '/getStickerSet', 'POST'] as const
}

export function usePostGetStickerSet<
  TError = Exclude<Awaited<ReturnType<typeof client.getStickerSet.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.getStickerSet.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.getStickerSet.post>[0]
      options?: Parameters<typeof client.getStickerSet.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetStickerSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.getStickerSet.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.getStickerSet.post>[0]
        options?: Parameters<typeof client.getStickerSet.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.getStickerSet.post>[0]
            options?: Parameters<typeof client.getStickerSet.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.getStickerSet.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetUpdatesKey() {
  return ['getUpdates', '/getUpdates', 'POST'] as const
}

export function usePostGetUpdates<
  TError = Exclude<Awaited<ReturnType<typeof client.getUpdates.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.getUpdates.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.getUpdates.post>[0]
      options?: Parameters<typeof client.getUpdates.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetUpdatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.getUpdates.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.getUpdates.post>[0]
        options?: Parameters<typeof client.getUpdates.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.getUpdates.post>[0]
            options?: Parameters<typeof client.getUpdates.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.getUpdates.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetUserProfilePhotosKey() {
  return ['getUserProfilePhotos', '/getUserProfilePhotos', 'POST'] as const
}

export function usePostGetUserProfilePhotos<
  TError = Exclude<Awaited<ReturnType<typeof client.getUserProfilePhotos.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.getUserProfilePhotos.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.getUserProfilePhotos.post>[0]
      options?: Parameters<typeof client.getUserProfilePhotos.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetUserProfilePhotosKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.getUserProfilePhotos.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.getUserProfilePhotos.post>[0]
        options?: Parameters<typeof client.getUserProfilePhotos.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.getUserProfilePhotos.post>[0]
            options?: Parameters<typeof client.getUserProfilePhotos.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.getUserProfilePhotos.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetWebhookInfoKey() {
  return ['getWebhookInfo', '/getWebhookInfo', 'POST'] as const
}

export function usePostGetWebhookInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.getWebhookInfo.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.getWebhookInfo.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.getWebhookInfo.post>[0]
      options?: Parameters<typeof client.getWebhookInfo.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetWebhookInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.getWebhookInfo.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.getWebhookInfo.post>[0]
        options?: Parameters<typeof client.getWebhookInfo.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.getWebhookInfo.post>[0]
            options?: Parameters<typeof client.getWebhookInfo.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.getWebhookInfo.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostKickChatMemberKey() {
  return ['kickChatMember', '/kickChatMember', 'POST'] as const
}

export function usePostKickChatMember<
  TError = Exclude<Awaited<ReturnType<typeof client.kickChatMember.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.kickChatMember.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.kickChatMember.post>[0]
      options?: Parameters<typeof client.kickChatMember.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKickChatMemberKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.kickChatMember.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.kickChatMember.post>[0]
        options?: Parameters<typeof client.kickChatMember.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.kickChatMember.post>[0]
            options?: Parameters<typeof client.kickChatMember.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.kickChatMember.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLeaveChatKey() {
  return ['leaveChat', '/leaveChat', 'POST'] as const
}

export function usePostLeaveChat<
  TError = Exclude<Awaited<ReturnType<typeof client.leaveChat.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.leaveChat.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.leaveChat.post>[0]
      options?: Parameters<typeof client.leaveChat.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLeaveChatKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.leaveChat.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.leaveChat.post>[0]
        options?: Parameters<typeof client.leaveChat.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.leaveChat.post>[0]
            options?: Parameters<typeof client.leaveChat.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.leaveChat.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLogOutKey() {
  return ['logOut', '/logOut', 'POST'] as const
}

export function usePostLogOut<
  TError = Exclude<Awaited<ReturnType<typeof client.logOut.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.logOut.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.logOut.post>[0]
      options?: Parameters<typeof client.logOut.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLogOutKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.logOut.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.logOut.post>[0]
        options?: Parameters<typeof client.logOut.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.logOut.post>[0]
            options?: Parameters<typeof client.logOut.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.logOut.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPinChatMessageKey() {
  return ['pinChatMessage', '/pinChatMessage', 'POST'] as const
}

export function usePostPinChatMessage<
  TError = Exclude<Awaited<ReturnType<typeof client.pinChatMessage.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.pinChatMessage.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.pinChatMessage.post>[0]
      options?: Parameters<typeof client.pinChatMessage.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPinChatMessageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.pinChatMessage.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.pinChatMessage.post>[0]
        options?: Parameters<typeof client.pinChatMessage.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.pinChatMessage.post>[0]
            options?: Parameters<typeof client.pinChatMessage.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.pinChatMessage.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPromoteChatMemberKey() {
  return ['promoteChatMember', '/promoteChatMember', 'POST'] as const
}

export function usePostPromoteChatMember<
  TError = Exclude<Awaited<ReturnType<typeof client.promoteChatMember.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.promoteChatMember.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.promoteChatMember.post>[0]
      options?: Parameters<typeof client.promoteChatMember.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPromoteChatMemberKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.promoteChatMember.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.promoteChatMember.post>[0]
        options?: Parameters<typeof client.promoteChatMember.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.promoteChatMember.post>[0]
            options?: Parameters<typeof client.promoteChatMember.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.promoteChatMember.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRestrictChatMemberKey() {
  return ['restrictChatMember', '/restrictChatMember', 'POST'] as const
}

export function usePostRestrictChatMember<
  TError = Exclude<Awaited<ReturnType<typeof client.restrictChatMember.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.restrictChatMember.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.restrictChatMember.post>[0]
      options?: Parameters<typeof client.restrictChatMember.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRestrictChatMemberKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.restrictChatMember.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.restrictChatMember.post>[0]
        options?: Parameters<typeof client.restrictChatMember.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.restrictChatMember.post>[0]
            options?: Parameters<typeof client.restrictChatMember.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.restrictChatMember.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSendAnimationKey() {
  return ['sendAnimation', '/sendAnimation', 'POST'] as const
}

export function usePostSendAnimation<
  TError = Exclude<Awaited<ReturnType<typeof client.sendAnimation.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sendAnimation.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sendAnimation.post>[0]
      options?: Parameters<typeof client.sendAnimation.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSendAnimationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sendAnimation.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sendAnimation.post>[0]
        options?: Parameters<typeof client.sendAnimation.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sendAnimation.post>[0]
            options?: Parameters<typeof client.sendAnimation.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sendAnimation.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSendAudioKey() {
  return ['sendAudio', '/sendAudio', 'POST'] as const
}

export function usePostSendAudio<
  TError = Exclude<Awaited<ReturnType<typeof client.sendAudio.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sendAudio.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sendAudio.post>[0]
      options?: Parameters<typeof client.sendAudio.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSendAudioKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sendAudio.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sendAudio.post>[0]
        options?: Parameters<typeof client.sendAudio.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sendAudio.post>[0]
            options?: Parameters<typeof client.sendAudio.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sendAudio.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSendChatActionKey() {
  return ['sendChatAction', '/sendChatAction', 'POST'] as const
}

export function usePostSendChatAction<
  TError = Exclude<Awaited<ReturnType<typeof client.sendChatAction.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sendChatAction.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sendChatAction.post>[0]
      options?: Parameters<typeof client.sendChatAction.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSendChatActionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sendChatAction.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sendChatAction.post>[0]
        options?: Parameters<typeof client.sendChatAction.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sendChatAction.post>[0]
            options?: Parameters<typeof client.sendChatAction.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sendChatAction.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSendContactKey() {
  return ['sendContact', '/sendContact', 'POST'] as const
}

export function usePostSendContact<
  TError = Exclude<Awaited<ReturnType<typeof client.sendContact.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sendContact.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sendContact.post>[0]
      options?: Parameters<typeof client.sendContact.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSendContactKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sendContact.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sendContact.post>[0]
        options?: Parameters<typeof client.sendContact.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sendContact.post>[0]
            options?: Parameters<typeof client.sendContact.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sendContact.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSendDiceKey() {
  return ['sendDice', '/sendDice', 'POST'] as const
}

export function usePostSendDice<
  TError = Exclude<Awaited<ReturnType<typeof client.sendDice.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sendDice.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sendDice.post>[0]
      options?: Parameters<typeof client.sendDice.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSendDiceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sendDice.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sendDice.post>[0]
        options?: Parameters<typeof client.sendDice.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sendDice.post>[0]
            options?: Parameters<typeof client.sendDice.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sendDice.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSendDocumentKey() {
  return ['sendDocument', '/sendDocument', 'POST'] as const
}

export function usePostSendDocument<
  TError = Exclude<Awaited<ReturnType<typeof client.sendDocument.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sendDocument.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sendDocument.post>[0]
      options?: Parameters<typeof client.sendDocument.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSendDocumentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sendDocument.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sendDocument.post>[0]
        options?: Parameters<typeof client.sendDocument.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sendDocument.post>[0]
            options?: Parameters<typeof client.sendDocument.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sendDocument.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSendGameKey() {
  return ['sendGame', '/sendGame', 'POST'] as const
}

export function usePostSendGame<
  TError = Exclude<Awaited<ReturnType<typeof client.sendGame.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sendGame.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sendGame.post>[0]
      options?: Parameters<typeof client.sendGame.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSendGameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sendGame.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sendGame.post>[0]
        options?: Parameters<typeof client.sendGame.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sendGame.post>[0]
            options?: Parameters<typeof client.sendGame.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sendGame.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSendInvoiceKey() {
  return ['sendInvoice', '/sendInvoice', 'POST'] as const
}

export function usePostSendInvoice<
  TError = Exclude<Awaited<ReturnType<typeof client.sendInvoice.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sendInvoice.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sendInvoice.post>[0]
      options?: Parameters<typeof client.sendInvoice.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSendInvoiceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sendInvoice.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sendInvoice.post>[0]
        options?: Parameters<typeof client.sendInvoice.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sendInvoice.post>[0]
            options?: Parameters<typeof client.sendInvoice.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sendInvoice.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSendLocationKey() {
  return ['sendLocation', '/sendLocation', 'POST'] as const
}

export function usePostSendLocation<
  TError = Exclude<Awaited<ReturnType<typeof client.sendLocation.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sendLocation.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sendLocation.post>[0]
      options?: Parameters<typeof client.sendLocation.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSendLocationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sendLocation.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sendLocation.post>[0]
        options?: Parameters<typeof client.sendLocation.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sendLocation.post>[0]
            options?: Parameters<typeof client.sendLocation.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sendLocation.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSendMediaGroupKey() {
  return ['sendMediaGroup', '/sendMediaGroup', 'POST'] as const
}

export function usePostSendMediaGroup<
  TError = Exclude<Awaited<ReturnType<typeof client.sendMediaGroup.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sendMediaGroup.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sendMediaGroup.post>[0]
      options?: Parameters<typeof client.sendMediaGroup.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSendMediaGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sendMediaGroup.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sendMediaGroup.post>[0]
        options?: Parameters<typeof client.sendMediaGroup.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sendMediaGroup.post>[0]
            options?: Parameters<typeof client.sendMediaGroup.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sendMediaGroup.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSendMessageKey() {
  return ['sendMessage', '/sendMessage', 'POST'] as const
}

export function usePostSendMessage<
  TError = Exclude<Awaited<ReturnType<typeof client.sendMessage.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sendMessage.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sendMessage.post>[0]
      options?: Parameters<typeof client.sendMessage.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSendMessageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sendMessage.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sendMessage.post>[0]
        options?: Parameters<typeof client.sendMessage.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sendMessage.post>[0]
            options?: Parameters<typeof client.sendMessage.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sendMessage.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSendPhotoKey() {
  return ['sendPhoto', '/sendPhoto', 'POST'] as const
}

export function usePostSendPhoto<
  TError = Exclude<Awaited<ReturnType<typeof client.sendPhoto.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sendPhoto.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sendPhoto.post>[0]
      options?: Parameters<typeof client.sendPhoto.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSendPhotoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sendPhoto.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sendPhoto.post>[0]
        options?: Parameters<typeof client.sendPhoto.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sendPhoto.post>[0]
            options?: Parameters<typeof client.sendPhoto.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sendPhoto.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSendPollKey() {
  return ['sendPoll', '/sendPoll', 'POST'] as const
}

export function usePostSendPoll<
  TError = Exclude<Awaited<ReturnType<typeof client.sendPoll.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sendPoll.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sendPoll.post>[0]
      options?: Parameters<typeof client.sendPoll.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSendPollKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sendPoll.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sendPoll.post>[0]
        options?: Parameters<typeof client.sendPoll.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sendPoll.post>[0]
            options?: Parameters<typeof client.sendPoll.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sendPoll.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSendStickerKey() {
  return ['sendSticker', '/sendSticker', 'POST'] as const
}

export function usePostSendSticker<
  TError = Exclude<Awaited<ReturnType<typeof client.sendSticker.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sendSticker.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sendSticker.post>[0]
      options?: Parameters<typeof client.sendSticker.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSendStickerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sendSticker.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sendSticker.post>[0]
        options?: Parameters<typeof client.sendSticker.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sendSticker.post>[0]
            options?: Parameters<typeof client.sendSticker.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sendSticker.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSendVenueKey() {
  return ['sendVenue', '/sendVenue', 'POST'] as const
}

export function usePostSendVenue<
  TError = Exclude<Awaited<ReturnType<typeof client.sendVenue.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sendVenue.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sendVenue.post>[0]
      options?: Parameters<typeof client.sendVenue.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSendVenueKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sendVenue.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sendVenue.post>[0]
        options?: Parameters<typeof client.sendVenue.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sendVenue.post>[0]
            options?: Parameters<typeof client.sendVenue.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sendVenue.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSendVideoKey() {
  return ['sendVideo', '/sendVideo', 'POST'] as const
}

export function usePostSendVideo<
  TError = Exclude<Awaited<ReturnType<typeof client.sendVideo.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sendVideo.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sendVideo.post>[0]
      options?: Parameters<typeof client.sendVideo.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSendVideoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sendVideo.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sendVideo.post>[0]
        options?: Parameters<typeof client.sendVideo.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sendVideo.post>[0]
            options?: Parameters<typeof client.sendVideo.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sendVideo.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSendVideoNoteKey() {
  return ['sendVideoNote', '/sendVideoNote', 'POST'] as const
}

export function usePostSendVideoNote<
  TError = Exclude<Awaited<ReturnType<typeof client.sendVideoNote.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sendVideoNote.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sendVideoNote.post>[0]
      options?: Parameters<typeof client.sendVideoNote.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSendVideoNoteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sendVideoNote.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sendVideoNote.post>[0]
        options?: Parameters<typeof client.sendVideoNote.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sendVideoNote.post>[0]
            options?: Parameters<typeof client.sendVideoNote.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sendVideoNote.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSendVoiceKey() {
  return ['sendVoice', '/sendVoice', 'POST'] as const
}

export function usePostSendVoice<
  TError = Exclude<Awaited<ReturnType<typeof client.sendVoice.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sendVoice.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sendVoice.post>[0]
      options?: Parameters<typeof client.sendVoice.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSendVoiceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sendVoice.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sendVoice.post>[0]
        options?: Parameters<typeof client.sendVoice.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sendVoice.post>[0]
            options?: Parameters<typeof client.sendVoice.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sendVoice.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSetChatAdministratorCustomTitleKey() {
  return ['setChatAdministratorCustomTitle', '/setChatAdministratorCustomTitle', 'POST'] as const
}

export function usePostSetChatAdministratorCustomTitle<
  TError = Exclude<
    Awaited<ReturnType<typeof client.setChatAdministratorCustomTitle.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.setChatAdministratorCustomTitle.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.setChatAdministratorCustomTitle.post>[0]
      options?: Parameters<typeof client.setChatAdministratorCustomTitle.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSetChatAdministratorCustomTitleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.setChatAdministratorCustomTitle.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.setChatAdministratorCustomTitle.post>[0]
        options?: Parameters<typeof client.setChatAdministratorCustomTitle.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.setChatAdministratorCustomTitle.post>[0]
            options?: Parameters<typeof client.setChatAdministratorCustomTitle.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.setChatAdministratorCustomTitle.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSetChatDescriptionKey() {
  return ['setChatDescription', '/setChatDescription', 'POST'] as const
}

export function usePostSetChatDescription<
  TError = Exclude<Awaited<ReturnType<typeof client.setChatDescription.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.setChatDescription.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.setChatDescription.post>[0]
      options?: Parameters<typeof client.setChatDescription.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSetChatDescriptionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.setChatDescription.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.setChatDescription.post>[0]
        options?: Parameters<typeof client.setChatDescription.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.setChatDescription.post>[0]
            options?: Parameters<typeof client.setChatDescription.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.setChatDescription.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSetChatPermissionsKey() {
  return ['setChatPermissions', '/setChatPermissions', 'POST'] as const
}

export function usePostSetChatPermissions<
  TError = Exclude<Awaited<ReturnType<typeof client.setChatPermissions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.setChatPermissions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.setChatPermissions.post>[0]
      options?: Parameters<typeof client.setChatPermissions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSetChatPermissionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.setChatPermissions.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.setChatPermissions.post>[0]
        options?: Parameters<typeof client.setChatPermissions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.setChatPermissions.post>[0]
            options?: Parameters<typeof client.setChatPermissions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.setChatPermissions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSetChatPhotoKey() {
  return ['setChatPhoto', '/setChatPhoto', 'POST'] as const
}

export function usePostSetChatPhoto<
  TError = Exclude<Awaited<ReturnType<typeof client.setChatPhoto.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.setChatPhoto.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.setChatPhoto.post>[0]
      options?: Parameters<typeof client.setChatPhoto.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSetChatPhotoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.setChatPhoto.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.setChatPhoto.post>[0]
        options?: Parameters<typeof client.setChatPhoto.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.setChatPhoto.post>[0]
            options?: Parameters<typeof client.setChatPhoto.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.setChatPhoto.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSetChatStickerSetKey() {
  return ['setChatStickerSet', '/setChatStickerSet', 'POST'] as const
}

export function usePostSetChatStickerSet<
  TError = Exclude<Awaited<ReturnType<typeof client.setChatStickerSet.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.setChatStickerSet.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.setChatStickerSet.post>[0]
      options?: Parameters<typeof client.setChatStickerSet.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSetChatStickerSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.setChatStickerSet.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.setChatStickerSet.post>[0]
        options?: Parameters<typeof client.setChatStickerSet.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.setChatStickerSet.post>[0]
            options?: Parameters<typeof client.setChatStickerSet.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.setChatStickerSet.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSetChatTitleKey() {
  return ['setChatTitle', '/setChatTitle', 'POST'] as const
}

export function usePostSetChatTitle<
  TError = Exclude<Awaited<ReturnType<typeof client.setChatTitle.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.setChatTitle.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.setChatTitle.post>[0]
      options?: Parameters<typeof client.setChatTitle.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSetChatTitleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.setChatTitle.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.setChatTitle.post>[0]
        options?: Parameters<typeof client.setChatTitle.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.setChatTitle.post>[0]
            options?: Parameters<typeof client.setChatTitle.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.setChatTitle.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSetGameScoreKey() {
  return ['setGameScore', '/setGameScore', 'POST'] as const
}

export function usePostSetGameScore<
  TError = Exclude<Awaited<ReturnType<typeof client.setGameScore.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.setGameScore.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.setGameScore.post>[0]
      options?: Parameters<typeof client.setGameScore.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSetGameScoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.setGameScore.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.setGameScore.post>[0]
        options?: Parameters<typeof client.setGameScore.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.setGameScore.post>[0]
            options?: Parameters<typeof client.setGameScore.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.setGameScore.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSetMyCommandsKey() {
  return ['setMyCommands', '/setMyCommands', 'POST'] as const
}

export function usePostSetMyCommands<
  TError = Exclude<Awaited<ReturnType<typeof client.setMyCommands.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.setMyCommands.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.setMyCommands.post>[0]
      options?: Parameters<typeof client.setMyCommands.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSetMyCommandsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.setMyCommands.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.setMyCommands.post>[0]
        options?: Parameters<typeof client.setMyCommands.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.setMyCommands.post>[0]
            options?: Parameters<typeof client.setMyCommands.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.setMyCommands.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSetPassportDataErrorsKey() {
  return ['setPassportDataErrors', '/setPassportDataErrors', 'POST'] as const
}

export function usePostSetPassportDataErrors<
  TError = Exclude<Awaited<ReturnType<typeof client.setPassportDataErrors.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.setPassportDataErrors.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.setPassportDataErrors.post>[0]
      options?: Parameters<typeof client.setPassportDataErrors.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSetPassportDataErrorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.setPassportDataErrors.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.setPassportDataErrors.post>[0]
        options?: Parameters<typeof client.setPassportDataErrors.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.setPassportDataErrors.post>[0]
            options?: Parameters<typeof client.setPassportDataErrors.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.setPassportDataErrors.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSetStickerPositionInSetKey() {
  return ['setStickerPositionInSet', '/setStickerPositionInSet', 'POST'] as const
}

export function usePostSetStickerPositionInSet<
  TError = Exclude<Awaited<ReturnType<typeof client.setStickerPositionInSet.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.setStickerPositionInSet.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.setStickerPositionInSet.post>[0]
      options?: Parameters<typeof client.setStickerPositionInSet.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSetStickerPositionInSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.setStickerPositionInSet.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.setStickerPositionInSet.post>[0]
        options?: Parameters<typeof client.setStickerPositionInSet.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.setStickerPositionInSet.post>[0]
            options?: Parameters<typeof client.setStickerPositionInSet.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.setStickerPositionInSet.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSetStickerSetThumbKey() {
  return ['setStickerSetThumb', '/setStickerSetThumb', 'POST'] as const
}

export function usePostSetStickerSetThumb<
  TError = Exclude<Awaited<ReturnType<typeof client.setStickerSetThumb.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.setStickerSetThumb.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.setStickerSetThumb.post>[0]
      options?: Parameters<typeof client.setStickerSetThumb.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSetStickerSetThumbKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.setStickerSetThumb.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.setStickerSetThumb.post>[0]
        options?: Parameters<typeof client.setStickerSetThumb.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.setStickerSetThumb.post>[0]
            options?: Parameters<typeof client.setStickerSetThumb.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.setStickerSetThumb.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSetWebhookKey() {
  return ['setWebhook', '/setWebhook', 'POST'] as const
}

export function usePostSetWebhook<
  TError = Exclude<Awaited<ReturnType<typeof client.setWebhook.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.setWebhook.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.setWebhook.post>[0]
      options?: Parameters<typeof client.setWebhook.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSetWebhookKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.setWebhook.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.setWebhook.post>[0]
        options?: Parameters<typeof client.setWebhook.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.setWebhook.post>[0]
            options?: Parameters<typeof client.setWebhook.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.setWebhook.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostStopMessageLiveLocationKey() {
  return ['stopMessageLiveLocation', '/stopMessageLiveLocation', 'POST'] as const
}

export function usePostStopMessageLiveLocation<
  TError = Exclude<Awaited<ReturnType<typeof client.stopMessageLiveLocation.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.stopMessageLiveLocation.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.stopMessageLiveLocation.post>[0]
      options?: Parameters<typeof client.stopMessageLiveLocation.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStopMessageLiveLocationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.stopMessageLiveLocation.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.stopMessageLiveLocation.post>[0]
        options?: Parameters<typeof client.stopMessageLiveLocation.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.stopMessageLiveLocation.post>[0]
            options?: Parameters<typeof client.stopMessageLiveLocation.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.stopMessageLiveLocation.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostStopPollKey() {
  return ['stopPoll', '/stopPoll', 'POST'] as const
}

export function usePostStopPoll<
  TError = Exclude<Awaited<ReturnType<typeof client.stopPoll.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.stopPoll.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.stopPoll.post>[0]
      options?: Parameters<typeof client.stopPoll.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStopPollKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.stopPoll.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.stopPoll.post>[0]
        options?: Parameters<typeof client.stopPoll.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.stopPoll.post>[0]
            options?: Parameters<typeof client.stopPoll.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.stopPoll.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUnbanChatMemberKey() {
  return ['unbanChatMember', '/unbanChatMember', 'POST'] as const
}

export function usePostUnbanChatMember<
  TError = Exclude<Awaited<ReturnType<typeof client.unbanChatMember.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.unbanChatMember.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.unbanChatMember.post>[0]
      options?: Parameters<typeof client.unbanChatMember.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUnbanChatMemberKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.unbanChatMember.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.unbanChatMember.post>[0]
        options?: Parameters<typeof client.unbanChatMember.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.unbanChatMember.post>[0]
            options?: Parameters<typeof client.unbanChatMember.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.unbanChatMember.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUnpinAllChatMessagesKey() {
  return ['unpinAllChatMessages', '/unpinAllChatMessages', 'POST'] as const
}

export function usePostUnpinAllChatMessages<
  TError = Exclude<Awaited<ReturnType<typeof client.unpinAllChatMessages.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.unpinAllChatMessages.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.unpinAllChatMessages.post>[0]
      options?: Parameters<typeof client.unpinAllChatMessages.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUnpinAllChatMessagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.unpinAllChatMessages.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.unpinAllChatMessages.post>[0]
        options?: Parameters<typeof client.unpinAllChatMessages.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.unpinAllChatMessages.post>[0]
            options?: Parameters<typeof client.unpinAllChatMessages.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.unpinAllChatMessages.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUnpinChatMessageKey() {
  return ['unpinChatMessage', '/unpinChatMessage', 'POST'] as const
}

export function usePostUnpinChatMessage<
  TError = Exclude<Awaited<ReturnType<typeof client.unpinChatMessage.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.unpinChatMessage.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.unpinChatMessage.post>[0]
      options?: Parameters<typeof client.unpinChatMessage.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUnpinChatMessageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.unpinChatMessage.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.unpinChatMessage.post>[0]
        options?: Parameters<typeof client.unpinChatMessage.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.unpinChatMessage.post>[0]
            options?: Parameters<typeof client.unpinChatMessage.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.unpinChatMessage.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUploadStickerFileKey() {
  return ['uploadStickerFile', '/uploadStickerFile', 'POST'] as const
}

export function usePostUploadStickerFile<
  TError = Exclude<Awaited<ReturnType<typeof client.uploadStickerFile.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.uploadStickerFile.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.uploadStickerFile.post>[0]
      options?: Parameters<typeof client.uploadStickerFile.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUploadStickerFileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.uploadStickerFile.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.uploadStickerFile.post>[0]
        options?: Parameters<typeof client.uploadStickerFile.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.uploadStickerFile.post>[0]
            options?: Parameters<typeof client.uploadStickerFile.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.uploadStickerFile.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
