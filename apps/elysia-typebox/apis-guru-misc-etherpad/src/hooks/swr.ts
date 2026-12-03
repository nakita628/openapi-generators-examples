import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAppendChatMessageKey() {
  return ['appendChatMessage'] as const
}

export function getAppendTextKey() {
  return ['appendText'] as const
}

export function getCheckTokenKey() {
  return ['checkToken'] as const
}

export function getCopyPadKey() {
  return ['copyPad'] as const
}

export function getCopyPadWithoutHistoryKey() {
  return ['copyPadWithoutHistory'] as const
}

export function getCreateAuthorKey() {
  return ['createAuthor'] as const
}

export function getCreateAuthorIfNotExistsForKey() {
  return ['createAuthorIfNotExistsFor'] as const
}

export function getCreateDiffHTMLKey() {
  return ['createDiffHTML'] as const
}

export function getCreateGroupKey() {
  return ['createGroup'] as const
}

export function getCreateGroupIfNotExistsForKey() {
  return ['createGroupIfNotExistsFor'] as const
}

export function getCreateGroupPadKey() {
  return ['createGroupPad'] as const
}

export function getCreatePadKey() {
  return ['createPad'] as const
}

export function getCreateSessionKey() {
  return ['createSession'] as const
}

export function getDeleteGroupKey() {
  return ['deleteGroup'] as const
}

export function getDeletePadKey() {
  return ['deletePad'] as const
}

export function getDeleteSessionKey() {
  return ['deleteSession'] as const
}

export function getGetAttributePoolKey() {
  return ['getAttributePool'] as const
}

export function getGetAuthorNameKey() {
  return ['getAuthorName'] as const
}

export function getGetChatHeadKey() {
  return ['getChatHead'] as const
}

export function getGetChatHistoryKey() {
  return ['getChatHistory'] as const
}

export function getGetHTMLKey() {
  return ['getHTML'] as const
}

export function getGetLastEditedKey() {
  return ['getLastEdited'] as const
}

export function getGetPadIDKey() {
  return ['getPadID'] as const
}

export function getGetPublicStatusKey() {
  return ['getPublicStatus'] as const
}

export function getGetReadOnlyIDKey() {
  return ['getReadOnlyID'] as const
}

export function getGetRevisionChangesetKey() {
  return ['getRevisionChangeset'] as const
}

export function getGetRevisionsCountKey() {
  return ['getRevisionsCount'] as const
}

export function getGetSavedRevisionsCountKey() {
  return ['getSavedRevisionsCount'] as const
}

export function getGetSessionInfoKey() {
  return ['getSessionInfo'] as const
}

export function getGetStatsKey() {
  return ['getStats'] as const
}

export function getGetTextKey() {
  return ['getText'] as const
}

export function getListAllGroupsKey() {
  return ['listAllGroups'] as const
}

export function getListAllPadsKey() {
  return ['listAllPads'] as const
}

export function getListAuthorsOfPadKey() {
  return ['listAuthorsOfPad'] as const
}

export function getListPadsKey() {
  return ['listPads'] as const
}

export function getListPadsOfAuthorKey() {
  return ['listPadsOfAuthor'] as const
}

export function getListSavedRevisionsKey() {
  return ['listSavedRevisions'] as const
}

export function getListSessionsOfAuthorKey() {
  return ['listSessionsOfAuthor'] as const
}

export function getListSessionsOfGroupKey() {
  return ['listSessionsOfGroup'] as const
}

export function getMovePadKey() {
  return ['movePad'] as const
}

export function getPadUsersKey() {
  return ['padUsers'] as const
}

export function getPadUsersCountKey() {
  return ['padUsersCount'] as const
}

export function getRestoreRevisionKey() {
  return ['restoreRevision'] as const
}

export function getSaveRevisionKey() {
  return ['saveRevision'] as const
}

export function getSendClientsMessageKey() {
  return ['sendClientsMessage'] as const
}

export function getSetHTMLKey() {
  return ['setHTML'] as const
}

export function getSetPublicStatusKey() {
  return ['setPublicStatus'] as const
}

export function getSetTextKey() {
  return ['setText'] as const
}

export function getGetAppendChatMessageKey(
  options?: Parameters<typeof client.appendChatMessage.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appendChatMessage', '/appendChatMessage', keyArgs] as const
}

export function useGetAppendChatMessage<
  TError = Exclude<Awaited<ReturnType<typeof client.appendChatMessage.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.appendChatMessage.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.appendChatMessage.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppendChatMessageKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.appendChatMessage.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.appendChatMessage.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppendChatMessage<
  TError = Exclude<Awaited<ReturnType<typeof client.appendChatMessage.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.appendChatMessage.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.appendChatMessage.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppendChatMessageKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.appendChatMessage.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.appendChatMessage.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAppendChatMessageKey() {
  return ['appendChatMessage', '/appendChatMessage', 'POST'] as const
}

export function usePostAppendChatMessage<
  TError = Exclude<Awaited<ReturnType<typeof client.appendChatMessage.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.appendChatMessage.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.appendChatMessage.post>[0]
      options?: Parameters<typeof client.appendChatMessage.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppendChatMessageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.appendChatMessage.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.appendChatMessage.post>[0]
        options?: Parameters<typeof client.appendChatMessage.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.appendChatMessage.post>[0]
            options?: Parameters<typeof client.appendChatMessage.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.appendChatMessage.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAppendTextKey(options?: Parameters<typeof client.appendText.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appendText', '/appendText', keyArgs] as const
}

export function useGetAppendText<
  TError = Exclude<Awaited<ReturnType<typeof client.appendText.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.appendText.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.appendText.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppendTextKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.appendText.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.appendText.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppendText<
  TError = Exclude<Awaited<ReturnType<typeof client.appendText.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.appendText.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.appendText.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppendTextKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.appendText.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.appendText.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAppendTextKey() {
  return ['appendText', '/appendText', 'POST'] as const
}

export function usePostAppendText<
  TError = Exclude<Awaited<ReturnType<typeof client.appendText.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.appendText.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.appendText.post>[0]
      options?: Parameters<typeof client.appendText.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppendTextKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.appendText.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.appendText.post>[0]
        options?: Parameters<typeof client.appendText.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.appendText.post>[0]
            options?: Parameters<typeof client.appendText.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.appendText.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCheckTokenKey() {
  return ['checkToken', '/checkToken'] as const
}

export function useGetCheckToken<
  TError = Exclude<Awaited<ReturnType<typeof client.checkToken.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.checkToken.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.checkToken.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCheckTokenKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.checkToken.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.checkToken.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCheckToken<
  TError = Exclude<Awaited<ReturnType<typeof client.checkToken.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.checkToken.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.checkToken.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCheckTokenKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.checkToken.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.checkToken.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCheckTokenKey() {
  return ['checkToken', '/checkToken', 'POST'] as const
}

export function usePostCheckToken<
  TError = Exclude<Awaited<ReturnType<typeof client.checkToken.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.checkToken.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.checkToken.post>[0]
      options?: Parameters<typeof client.checkToken.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCheckTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.checkToken.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.checkToken.post>[0]
        options?: Parameters<typeof client.checkToken.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.checkToken.post>[0]
            options?: Parameters<typeof client.checkToken.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.checkToken.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCopyPadKey(options?: Parameters<typeof client.copyPad.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['copyPad', '/copyPad', keyArgs] as const
}

export function useGetCopyPad<
  TError = Exclude<Awaited<ReturnType<typeof client.copyPad.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.copyPad.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.copyPad.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCopyPadKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.copyPad.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.copyPad.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCopyPad<
  TError = Exclude<Awaited<ReturnType<typeof client.copyPad.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.copyPad.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.copyPad.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCopyPadKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.copyPad.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.copyPad.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCopyPadKey() {
  return ['copyPad', '/copyPad', 'POST'] as const
}

export function usePostCopyPad<
  TError = Exclude<Awaited<ReturnType<typeof client.copyPad.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.copyPad.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.copyPad.post>[0]
      options?: Parameters<typeof client.copyPad.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCopyPadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.copyPad.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.copyPad.post>[0]
        options?: Parameters<typeof client.copyPad.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.copyPad.post>[0]
            options?: Parameters<typeof client.copyPad.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.copyPad.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCopyPadWithoutHistoryKey(
  options?: Parameters<typeof client.copyPadWithoutHistory.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['copyPadWithoutHistory', '/copyPadWithoutHistory', keyArgs] as const
}

export function useGetCopyPadWithoutHistory<
  TError = Exclude<Awaited<ReturnType<typeof client.copyPadWithoutHistory.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.copyPadWithoutHistory.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.copyPadWithoutHistory.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCopyPadWithoutHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.copyPadWithoutHistory.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.copyPadWithoutHistory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCopyPadWithoutHistory<
  TError = Exclude<Awaited<ReturnType<typeof client.copyPadWithoutHistory.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.copyPadWithoutHistory.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.copyPadWithoutHistory.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCopyPadWithoutHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.copyPadWithoutHistory.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.copyPadWithoutHistory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCopyPadWithoutHistoryKey() {
  return ['copyPadWithoutHistory', '/copyPadWithoutHistory', 'POST'] as const
}

export function usePostCopyPadWithoutHistory<
  TError = Exclude<Awaited<ReturnType<typeof client.copyPadWithoutHistory.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.copyPadWithoutHistory.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.copyPadWithoutHistory.post>[0]
      options?: Parameters<typeof client.copyPadWithoutHistory.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCopyPadWithoutHistoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.copyPadWithoutHistory.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.copyPadWithoutHistory.post>[0]
        options?: Parameters<typeof client.copyPadWithoutHistory.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.copyPadWithoutHistory.post>[0]
            options?: Parameters<typeof client.copyPadWithoutHistory.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.copyPadWithoutHistory.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCreateAuthorKey(options?: Parameters<typeof client.createAuthor.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['createAuthor', '/createAuthor', keyArgs] as const
}

export function useGetCreateAuthor<
  TError = Exclude<Awaited<ReturnType<typeof client.createAuthor.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.createAuthor.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.createAuthor.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCreateAuthorKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.createAuthor.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.createAuthor.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCreateAuthor<
  TError = Exclude<Awaited<ReturnType<typeof client.createAuthor.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.createAuthor.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.createAuthor.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCreateAuthorKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.createAuthor.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.createAuthor.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCreateAuthorKey() {
  return ['createAuthor', '/createAuthor', 'POST'] as const
}

export function usePostCreateAuthor<
  TError = Exclude<Awaited<ReturnType<typeof client.createAuthor.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.createAuthor.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.createAuthor.post>[0]
      options?: Parameters<typeof client.createAuthor.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreateAuthorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.createAuthor.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.createAuthor.post>[0]
        options?: Parameters<typeof client.createAuthor.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.createAuthor.post>[0]
            options?: Parameters<typeof client.createAuthor.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.createAuthor.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCreateAuthorIfNotExistsForKey(
  options?: Parameters<typeof client.createAuthorIfNotExistsFor.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['createAuthorIfNotExistsFor', '/createAuthorIfNotExistsFor', keyArgs] as const
}

export function useGetCreateAuthorIfNotExistsFor<
  TError = Exclude<
    Awaited<ReturnType<typeof client.createAuthorIfNotExistsFor.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.createAuthorIfNotExistsFor.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.createAuthorIfNotExistsFor.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCreateAuthorIfNotExistsForKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.createAuthorIfNotExistsFor.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.createAuthorIfNotExistsFor.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCreateAuthorIfNotExistsFor<
  TError = Exclude<
    Awaited<ReturnType<typeof client.createAuthorIfNotExistsFor.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.createAuthorIfNotExistsFor.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.createAuthorIfNotExistsFor.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCreateAuthorIfNotExistsForKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.createAuthorIfNotExistsFor.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.createAuthorIfNotExistsFor.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCreateAuthorIfNotExistsForKey() {
  return ['createAuthorIfNotExistsFor', '/createAuthorIfNotExistsFor', 'POST'] as const
}

export function usePostCreateAuthorIfNotExistsFor<
  TError = Exclude<
    Awaited<ReturnType<typeof client.createAuthorIfNotExistsFor.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.createAuthorIfNotExistsFor.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.createAuthorIfNotExistsFor.post>[0]
      options?: Parameters<typeof client.createAuthorIfNotExistsFor.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreateAuthorIfNotExistsForKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.createAuthorIfNotExistsFor.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.createAuthorIfNotExistsFor.post>[0]
        options?: Parameters<typeof client.createAuthorIfNotExistsFor.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.createAuthorIfNotExistsFor.post>[0]
            options?: Parameters<typeof client.createAuthorIfNotExistsFor.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.createAuthorIfNotExistsFor.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCreateDiffHTMLKey(options?: Parameters<typeof client.createDiffHTML.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['createDiffHTML', '/createDiffHTML', keyArgs] as const
}

export function useGetCreateDiffHTML<
  TError = Exclude<Awaited<ReturnType<typeof client.createDiffHTML.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.createDiffHTML.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.createDiffHTML.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCreateDiffHTMLKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.createDiffHTML.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.createDiffHTML.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCreateDiffHTML<
  TError = Exclude<Awaited<ReturnType<typeof client.createDiffHTML.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.createDiffHTML.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.createDiffHTML.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCreateDiffHTMLKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.createDiffHTML.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.createDiffHTML.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCreateDiffHTMLKey() {
  return ['createDiffHTML', '/createDiffHTML', 'POST'] as const
}

export function usePostCreateDiffHTML<
  TError = Exclude<Awaited<ReturnType<typeof client.createDiffHTML.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.createDiffHTML.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.createDiffHTML.post>[0]
      options?: Parameters<typeof client.createDiffHTML.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreateDiffHTMLKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.createDiffHTML.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.createDiffHTML.post>[0]
        options?: Parameters<typeof client.createDiffHTML.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.createDiffHTML.post>[0]
            options?: Parameters<typeof client.createDiffHTML.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.createDiffHTML.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCreateGroupKey() {
  return ['createGroup', '/createGroup'] as const
}

export function useGetCreateGroup<
  TError = Exclude<Awaited<ReturnType<typeof client.createGroup.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.createGroup.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.createGroup.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCreateGroupKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.createGroup.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.createGroup.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCreateGroup<
  TError = Exclude<Awaited<ReturnType<typeof client.createGroup.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.createGroup.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.createGroup.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCreateGroupKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.createGroup.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.createGroup.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCreateGroupKey() {
  return ['createGroup', '/createGroup', 'POST'] as const
}

export function usePostCreateGroup<
  TError = Exclude<Awaited<ReturnType<typeof client.createGroup.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.createGroup.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.createGroup.post>[0]
      options?: Parameters<typeof client.createGroup.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreateGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.createGroup.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.createGroup.post>[0]
        options?: Parameters<typeof client.createGroup.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.createGroup.post>[0]
            options?: Parameters<typeof client.createGroup.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.createGroup.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCreateGroupIfNotExistsForKey(
  options?: Parameters<typeof client.createGroupIfNotExistsFor.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['createGroupIfNotExistsFor', '/createGroupIfNotExistsFor', keyArgs] as const
}

export function useGetCreateGroupIfNotExistsFor<
  TError = Exclude<Awaited<ReturnType<typeof client.createGroupIfNotExistsFor.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.createGroupIfNotExistsFor.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.createGroupIfNotExistsFor.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCreateGroupIfNotExistsForKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.createGroupIfNotExistsFor.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.createGroupIfNotExistsFor.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCreateGroupIfNotExistsFor<
  TError = Exclude<Awaited<ReturnType<typeof client.createGroupIfNotExistsFor.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.createGroupIfNotExistsFor.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.createGroupIfNotExistsFor.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCreateGroupIfNotExistsForKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.createGroupIfNotExistsFor.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.createGroupIfNotExistsFor.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCreateGroupIfNotExistsForKey() {
  return ['createGroupIfNotExistsFor', '/createGroupIfNotExistsFor', 'POST'] as const
}

export function usePostCreateGroupIfNotExistsFor<
  TError = Exclude<
    Awaited<ReturnType<typeof client.createGroupIfNotExistsFor.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.createGroupIfNotExistsFor.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.createGroupIfNotExistsFor.post>[0]
      options?: Parameters<typeof client.createGroupIfNotExistsFor.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreateGroupIfNotExistsForKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.createGroupIfNotExistsFor.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.createGroupIfNotExistsFor.post>[0]
        options?: Parameters<typeof client.createGroupIfNotExistsFor.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.createGroupIfNotExistsFor.post>[0]
            options?: Parameters<typeof client.createGroupIfNotExistsFor.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.createGroupIfNotExistsFor.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCreateGroupPadKey(options?: Parameters<typeof client.createGroupPad.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['createGroupPad', '/createGroupPad', keyArgs] as const
}

export function useGetCreateGroupPad<
  TError = Exclude<Awaited<ReturnType<typeof client.createGroupPad.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.createGroupPad.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.createGroupPad.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCreateGroupPadKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.createGroupPad.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.createGroupPad.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCreateGroupPad<
  TError = Exclude<Awaited<ReturnType<typeof client.createGroupPad.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.createGroupPad.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.createGroupPad.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCreateGroupPadKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.createGroupPad.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.createGroupPad.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCreateGroupPadKey() {
  return ['createGroupPad', '/createGroupPad', 'POST'] as const
}

export function usePostCreateGroupPad<
  TError = Exclude<Awaited<ReturnType<typeof client.createGroupPad.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.createGroupPad.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.createGroupPad.post>[0]
      options?: Parameters<typeof client.createGroupPad.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreateGroupPadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.createGroupPad.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.createGroupPad.post>[0]
        options?: Parameters<typeof client.createGroupPad.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.createGroupPad.post>[0]
            options?: Parameters<typeof client.createGroupPad.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.createGroupPad.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCreatePadKey(options?: Parameters<typeof client.createPad.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['createPad', '/createPad', keyArgs] as const
}

export function useGetCreatePad<
  TError = Exclude<Awaited<ReturnType<typeof client.createPad.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.createPad.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.createPad.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCreatePadKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.createPad.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.createPad.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCreatePad<
  TError = Exclude<Awaited<ReturnType<typeof client.createPad.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.createPad.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.createPad.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCreatePadKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.createPad.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.createPad.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCreatePadKey() {
  return ['createPad', '/createPad', 'POST'] as const
}

export function usePostCreatePad<
  TError = Exclude<Awaited<ReturnType<typeof client.createPad.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.createPad.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.createPad.post>[0]
      options?: Parameters<typeof client.createPad.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreatePadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.createPad.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.createPad.post>[0]
        options?: Parameters<typeof client.createPad.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.createPad.post>[0]
            options?: Parameters<typeof client.createPad.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.createPad.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCreateSessionKey(options?: Parameters<typeof client.createSession.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['createSession', '/createSession', keyArgs] as const
}

export function useGetCreateSession<
  TError = Exclude<Awaited<ReturnType<typeof client.createSession.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.createSession.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.createSession.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCreateSessionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.createSession.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.createSession.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCreateSession<
  TError = Exclude<Awaited<ReturnType<typeof client.createSession.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.createSession.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.createSession.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCreateSessionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.createSession.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.createSession.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCreateSessionKey() {
  return ['createSession', '/createSession', 'POST'] as const
}

export function usePostCreateSession<
  TError = Exclude<Awaited<ReturnType<typeof client.createSession.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.createSession.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.createSession.post>[0]
      options?: Parameters<typeof client.createSession.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreateSessionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.createSession.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.createSession.post>[0]
        options?: Parameters<typeof client.createSession.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.createSession.post>[0]
            options?: Parameters<typeof client.createSession.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.createSession.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDeleteGroupKey(options?: Parameters<typeof client.deleteGroup.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['deleteGroup', '/deleteGroup', keyArgs] as const
}

export function useGetDeleteGroup<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteGroup.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.deleteGroup.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.deleteGroup.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeleteGroupKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.deleteGroup.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.deleteGroup.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDeleteGroup<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteGroup.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.deleteGroup.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.deleteGroup.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeleteGroupKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.deleteGroup.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.deleteGroup.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDeleteGroupKey() {
  return ['deleteGroup', '/deleteGroup', 'POST'] as const
}

export function usePostDeleteGroup<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteGroup.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.deleteGroup.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.deleteGroup.post>[0]
      options?: Parameters<typeof client.deleteGroup.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeleteGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.deleteGroup.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.deleteGroup.post>[0]
        options?: Parameters<typeof client.deleteGroup.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.deleteGroup.post>[0]
            options?: Parameters<typeof client.deleteGroup.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.deleteGroup.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDeletePadKey(options?: Parameters<typeof client.deletePad.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['deletePad', '/deletePad', keyArgs] as const
}

export function useGetDeletePad<
  TError = Exclude<Awaited<ReturnType<typeof client.deletePad.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.deletePad.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.deletePad.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeletePadKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.deletePad.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.deletePad.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDeletePad<
  TError = Exclude<Awaited<ReturnType<typeof client.deletePad.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.deletePad.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.deletePad.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeletePadKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.deletePad.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.deletePad.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDeletePadKey() {
  return ['deletePad', '/deletePad', 'POST'] as const
}

export function usePostDeletePad<
  TError = Exclude<Awaited<ReturnType<typeof client.deletePad.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.deletePad.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.deletePad.post>[0]
      options?: Parameters<typeof client.deletePad.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeletePadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.deletePad.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.deletePad.post>[0]
        options?: Parameters<typeof client.deletePad.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.deletePad.post>[0]
            options?: Parameters<typeof client.deletePad.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.deletePad.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDeleteSessionKey(options?: Parameters<typeof client.deleteSession.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['deleteSession', '/deleteSession', keyArgs] as const
}

export function useGetDeleteSession<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteSession.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.deleteSession.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.deleteSession.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeleteSessionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.deleteSession.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.deleteSession.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDeleteSession<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteSession.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.deleteSession.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.deleteSession.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeleteSessionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.deleteSession.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.deleteSession.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDeleteSessionKey() {
  return ['deleteSession', '/deleteSession', 'POST'] as const
}

export function usePostDeleteSession<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteSession.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.deleteSession.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.deleteSession.post>[0]
      options?: Parameters<typeof client.deleteSession.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeleteSessionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.deleteSession.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.deleteSession.post>[0]
        options?: Parameters<typeof client.deleteSession.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.deleteSession.post>[0]
            options?: Parameters<typeof client.deleteSession.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.deleteSession.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGetAttributePoolKey(
  options?: Parameters<typeof client.getAttributePool.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getAttributePool', '/getAttributePool', keyArgs] as const
}

export function useGetGetAttributePool<
  TError = Exclude<Awaited<ReturnType<typeof client.getAttributePool.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.getAttributePool.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.getAttributePool.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetAttributePoolKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.getAttributePool.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.getAttributePool.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGetAttributePool<
  TError = Exclude<Awaited<ReturnType<typeof client.getAttributePool.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.getAttributePool.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.getAttributePool.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetAttributePoolKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.getAttributePool.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.getAttributePool.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGetAttributePoolKey() {
  return ['getAttributePool', '/getAttributePool', 'POST'] as const
}

export function usePostGetAttributePool<
  TError = Exclude<Awaited<ReturnType<typeof client.getAttributePool.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.getAttributePool.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.getAttributePool.post>[0]
      options?: Parameters<typeof client.getAttributePool.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetAttributePoolKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.getAttributePool.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.getAttributePool.post>[0]
        options?: Parameters<typeof client.getAttributePool.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.getAttributePool.post>[0]
            options?: Parameters<typeof client.getAttributePool.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.getAttributePool.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGetAuthorNameKey(options?: Parameters<typeof client.getAuthorName.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getAuthorName', '/getAuthorName', keyArgs] as const
}

export function useGetGetAuthorName<
  TError = Exclude<Awaited<ReturnType<typeof client.getAuthorName.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.getAuthorName.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.getAuthorName.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetAuthorNameKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.getAuthorName.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.getAuthorName.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGetAuthorName<
  TError = Exclude<Awaited<ReturnType<typeof client.getAuthorName.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.getAuthorName.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.getAuthorName.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetAuthorNameKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.getAuthorName.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.getAuthorName.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGetAuthorNameKey() {
  return ['getAuthorName', '/getAuthorName', 'POST'] as const
}

export function usePostGetAuthorName<
  TError = Exclude<Awaited<ReturnType<typeof client.getAuthorName.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.getAuthorName.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.getAuthorName.post>[0]
      options?: Parameters<typeof client.getAuthorName.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetAuthorNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.getAuthorName.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.getAuthorName.post>[0]
        options?: Parameters<typeof client.getAuthorName.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.getAuthorName.post>[0]
            options?: Parameters<typeof client.getAuthorName.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.getAuthorName.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGetChatHeadKey(options?: Parameters<typeof client.getChatHead.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getChatHead', '/getChatHead', keyArgs] as const
}

export function useGetGetChatHead<
  TError = Exclude<Awaited<ReturnType<typeof client.getChatHead.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.getChatHead.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.getChatHead.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetChatHeadKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.getChatHead.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.getChatHead.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGetChatHead<
  TError = Exclude<Awaited<ReturnType<typeof client.getChatHead.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.getChatHead.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.getChatHead.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetChatHeadKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.getChatHead.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.getChatHead.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGetChatHeadKey() {
  return ['getChatHead', '/getChatHead', 'POST'] as const
}

export function usePostGetChatHead<
  TError = Exclude<Awaited<ReturnType<typeof client.getChatHead.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.getChatHead.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.getChatHead.post>[0]
      options?: Parameters<typeof client.getChatHead.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetChatHeadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.getChatHead.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.getChatHead.post>[0]
        options?: Parameters<typeof client.getChatHead.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.getChatHead.post>[0]
            options?: Parameters<typeof client.getChatHead.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.getChatHead.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGetChatHistoryKey(options?: Parameters<typeof client.getChatHistory.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getChatHistory', '/getChatHistory', keyArgs] as const
}

export function useGetGetChatHistory<
  TError = Exclude<Awaited<ReturnType<typeof client.getChatHistory.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.getChatHistory.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.getChatHistory.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetChatHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.getChatHistory.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.getChatHistory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGetChatHistory<
  TError = Exclude<Awaited<ReturnType<typeof client.getChatHistory.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.getChatHistory.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.getChatHistory.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetChatHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.getChatHistory.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.getChatHistory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGetChatHistoryKey() {
  return ['getChatHistory', '/getChatHistory', 'POST'] as const
}

export function usePostGetChatHistory<
  TError = Exclude<Awaited<ReturnType<typeof client.getChatHistory.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.getChatHistory.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.getChatHistory.post>[0]
      options?: Parameters<typeof client.getChatHistory.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetChatHistoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.getChatHistory.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.getChatHistory.post>[0]
        options?: Parameters<typeof client.getChatHistory.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.getChatHistory.post>[0]
            options?: Parameters<typeof client.getChatHistory.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.getChatHistory.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGetHTMLKey(options?: Parameters<typeof client.getHTML.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getHTML', '/getHTML', keyArgs] as const
}

export function useGetGetHTML<
  TError = Exclude<Awaited<ReturnType<typeof client.getHTML.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.getHTML.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.getHTML.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetHTMLKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.getHTML.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.getHTML.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGetHTML<
  TError = Exclude<Awaited<ReturnType<typeof client.getHTML.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.getHTML.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.getHTML.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetHTMLKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.getHTML.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.getHTML.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGetHTMLKey() {
  return ['getHTML', '/getHTML', 'POST'] as const
}

export function usePostGetHTML<
  TError = Exclude<Awaited<ReturnType<typeof client.getHTML.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.getHTML.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.getHTML.post>[0]
      options?: Parameters<typeof client.getHTML.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetHTMLKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.getHTML.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.getHTML.post>[0]
        options?: Parameters<typeof client.getHTML.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.getHTML.post>[0]
            options?: Parameters<typeof client.getHTML.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.getHTML.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGetLastEditedKey(options?: Parameters<typeof client.getLastEdited.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getLastEdited', '/getLastEdited', keyArgs] as const
}

export function useGetGetLastEdited<
  TError = Exclude<Awaited<ReturnType<typeof client.getLastEdited.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.getLastEdited.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.getLastEdited.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetLastEditedKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.getLastEdited.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.getLastEdited.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGetLastEdited<
  TError = Exclude<Awaited<ReturnType<typeof client.getLastEdited.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.getLastEdited.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.getLastEdited.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetLastEditedKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.getLastEdited.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.getLastEdited.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGetLastEditedKey() {
  return ['getLastEdited', '/getLastEdited', 'POST'] as const
}

export function usePostGetLastEdited<
  TError = Exclude<Awaited<ReturnType<typeof client.getLastEdited.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.getLastEdited.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.getLastEdited.post>[0]
      options?: Parameters<typeof client.getLastEdited.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetLastEditedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.getLastEdited.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.getLastEdited.post>[0]
        options?: Parameters<typeof client.getLastEdited.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.getLastEdited.post>[0]
            options?: Parameters<typeof client.getLastEdited.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.getLastEdited.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGetPadIDKey(options?: Parameters<typeof client.getPadID.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getPadID', '/getPadID', keyArgs] as const
}

export function useGetGetPadID<
  TError = Exclude<Awaited<ReturnType<typeof client.getPadID.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.getPadID.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.getPadID.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetPadIDKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.getPadID.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.getPadID.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGetPadID<
  TError = Exclude<Awaited<ReturnType<typeof client.getPadID.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.getPadID.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.getPadID.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetPadIDKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.getPadID.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.getPadID.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGetPadIDKey() {
  return ['getPadID', '/getPadID', 'POST'] as const
}

export function usePostGetPadID<
  TError = Exclude<Awaited<ReturnType<typeof client.getPadID.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.getPadID.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.getPadID.post>[0]
      options?: Parameters<typeof client.getPadID.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetPadIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.getPadID.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.getPadID.post>[0]
        options?: Parameters<typeof client.getPadID.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.getPadID.post>[0]
            options?: Parameters<typeof client.getPadID.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.getPadID.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGetPublicStatusKey(
  options?: Parameters<typeof client.getPublicStatus.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getPublicStatus', '/getPublicStatus', keyArgs] as const
}

export function useGetGetPublicStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.getPublicStatus.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.getPublicStatus.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.getPublicStatus.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetPublicStatusKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.getPublicStatus.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.getPublicStatus.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGetPublicStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.getPublicStatus.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.getPublicStatus.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.getPublicStatus.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetPublicStatusKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.getPublicStatus.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.getPublicStatus.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGetPublicStatusKey() {
  return ['getPublicStatus', '/getPublicStatus', 'POST'] as const
}

export function usePostGetPublicStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.getPublicStatus.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.getPublicStatus.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.getPublicStatus.post>[0]
      options?: Parameters<typeof client.getPublicStatus.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetPublicStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.getPublicStatus.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.getPublicStatus.post>[0]
        options?: Parameters<typeof client.getPublicStatus.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.getPublicStatus.post>[0]
            options?: Parameters<typeof client.getPublicStatus.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.getPublicStatus.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGetReadOnlyIDKey(options?: Parameters<typeof client.getReadOnlyID.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getReadOnlyID', '/getReadOnlyID', keyArgs] as const
}

export function useGetGetReadOnlyID<
  TError = Exclude<Awaited<ReturnType<typeof client.getReadOnlyID.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.getReadOnlyID.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.getReadOnlyID.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetReadOnlyIDKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.getReadOnlyID.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.getReadOnlyID.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGetReadOnlyID<
  TError = Exclude<Awaited<ReturnType<typeof client.getReadOnlyID.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.getReadOnlyID.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.getReadOnlyID.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetReadOnlyIDKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.getReadOnlyID.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.getReadOnlyID.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGetReadOnlyIDKey() {
  return ['getReadOnlyID', '/getReadOnlyID', 'POST'] as const
}

export function usePostGetReadOnlyID<
  TError = Exclude<Awaited<ReturnType<typeof client.getReadOnlyID.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.getReadOnlyID.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.getReadOnlyID.post>[0]
      options?: Parameters<typeof client.getReadOnlyID.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetReadOnlyIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.getReadOnlyID.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.getReadOnlyID.post>[0]
        options?: Parameters<typeof client.getReadOnlyID.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.getReadOnlyID.post>[0]
            options?: Parameters<typeof client.getReadOnlyID.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.getReadOnlyID.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGetRevisionChangesetKey(
  options?: Parameters<typeof client.getRevisionChangeset.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getRevisionChangeset', '/getRevisionChangeset', keyArgs] as const
}

export function useGetGetRevisionChangeset<
  TError = Exclude<Awaited<ReturnType<typeof client.getRevisionChangeset.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.getRevisionChangeset.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.getRevisionChangeset.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetRevisionChangesetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.getRevisionChangeset.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.getRevisionChangeset.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGetRevisionChangeset<
  TError = Exclude<Awaited<ReturnType<typeof client.getRevisionChangeset.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.getRevisionChangeset.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.getRevisionChangeset.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetRevisionChangesetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.getRevisionChangeset.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.getRevisionChangeset.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGetRevisionChangesetKey() {
  return ['getRevisionChangeset', '/getRevisionChangeset', 'POST'] as const
}

export function usePostGetRevisionChangeset<
  TError = Exclude<Awaited<ReturnType<typeof client.getRevisionChangeset.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.getRevisionChangeset.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.getRevisionChangeset.post>[0]
      options?: Parameters<typeof client.getRevisionChangeset.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetRevisionChangesetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.getRevisionChangeset.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.getRevisionChangeset.post>[0]
        options?: Parameters<typeof client.getRevisionChangeset.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.getRevisionChangeset.post>[0]
            options?: Parameters<typeof client.getRevisionChangeset.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.getRevisionChangeset.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGetRevisionsCountKey(
  options?: Parameters<typeof client.getRevisionsCount.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getRevisionsCount', '/getRevisionsCount', keyArgs] as const
}

export function useGetGetRevisionsCount<
  TError = Exclude<Awaited<ReturnType<typeof client.getRevisionsCount.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.getRevisionsCount.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.getRevisionsCount.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetRevisionsCountKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.getRevisionsCount.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.getRevisionsCount.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGetRevisionsCount<
  TError = Exclude<Awaited<ReturnType<typeof client.getRevisionsCount.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.getRevisionsCount.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.getRevisionsCount.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetRevisionsCountKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.getRevisionsCount.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.getRevisionsCount.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGetRevisionsCountKey() {
  return ['getRevisionsCount', '/getRevisionsCount', 'POST'] as const
}

export function usePostGetRevisionsCount<
  TError = Exclude<Awaited<ReturnType<typeof client.getRevisionsCount.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.getRevisionsCount.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.getRevisionsCount.post>[0]
      options?: Parameters<typeof client.getRevisionsCount.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetRevisionsCountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.getRevisionsCount.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.getRevisionsCount.post>[0]
        options?: Parameters<typeof client.getRevisionsCount.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.getRevisionsCount.post>[0]
            options?: Parameters<typeof client.getRevisionsCount.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.getRevisionsCount.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGetSavedRevisionsCountKey(
  options?: Parameters<typeof client.getSavedRevisionsCount.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getSavedRevisionsCount', '/getSavedRevisionsCount', keyArgs] as const
}

export function useGetGetSavedRevisionsCount<
  TError = Exclude<Awaited<ReturnType<typeof client.getSavedRevisionsCount.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.getSavedRevisionsCount.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.getSavedRevisionsCount.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetSavedRevisionsCountKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.getSavedRevisionsCount.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.getSavedRevisionsCount.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGetSavedRevisionsCount<
  TError = Exclude<Awaited<ReturnType<typeof client.getSavedRevisionsCount.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.getSavedRevisionsCount.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.getSavedRevisionsCount.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetSavedRevisionsCountKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.getSavedRevisionsCount.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.getSavedRevisionsCount.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGetSavedRevisionsCountKey() {
  return ['getSavedRevisionsCount', '/getSavedRevisionsCount', 'POST'] as const
}

export function usePostGetSavedRevisionsCount<
  TError = Exclude<Awaited<ReturnType<typeof client.getSavedRevisionsCount.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.getSavedRevisionsCount.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.getSavedRevisionsCount.post>[0]
      options?: Parameters<typeof client.getSavedRevisionsCount.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetSavedRevisionsCountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.getSavedRevisionsCount.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.getSavedRevisionsCount.post>[0]
        options?: Parameters<typeof client.getSavedRevisionsCount.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.getSavedRevisionsCount.post>[0]
            options?: Parameters<typeof client.getSavedRevisionsCount.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.getSavedRevisionsCount.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGetSessionInfoKey(options?: Parameters<typeof client.getSessionInfo.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getSessionInfo', '/getSessionInfo', keyArgs] as const
}

export function useGetGetSessionInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.getSessionInfo.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.getSessionInfo.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.getSessionInfo.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetSessionInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.getSessionInfo.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.getSessionInfo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGetSessionInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.getSessionInfo.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.getSessionInfo.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.getSessionInfo.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetSessionInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.getSessionInfo.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.getSessionInfo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGetSessionInfoKey() {
  return ['getSessionInfo', '/getSessionInfo', 'POST'] as const
}

export function usePostGetSessionInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.getSessionInfo.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.getSessionInfo.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.getSessionInfo.post>[0]
      options?: Parameters<typeof client.getSessionInfo.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetSessionInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.getSessionInfo.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.getSessionInfo.post>[0]
        options?: Parameters<typeof client.getSessionInfo.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.getSessionInfo.post>[0]
            options?: Parameters<typeof client.getSessionInfo.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.getSessionInfo.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGetStatsKey() {
  return ['getStats', '/getStats'] as const
}

export function useGetGetStats<
  TError = Exclude<Awaited<ReturnType<typeof client.getStats.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.getStats.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.getStats.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetGetStatsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.getStats.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.getStats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGetStats<
  TError = Exclude<Awaited<ReturnType<typeof client.getStats.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.getStats.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.getStats.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetGetStatsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.getStats.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.getStats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGetStatsKey() {
  return ['getStats', '/getStats', 'POST'] as const
}

export function usePostGetStats<
  TError = Exclude<Awaited<ReturnType<typeof client.getStats.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.getStats.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.getStats.post>[0]
      options?: Parameters<typeof client.getStats.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetStatsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.getStats.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.getStats.post>[0]
        options?: Parameters<typeof client.getStats.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.getStats.post>[0]
            options?: Parameters<typeof client.getStats.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.getStats.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGetTextKey(options?: Parameters<typeof client.getText.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getText', '/getText', keyArgs] as const
}

export function useGetGetText<
  TError = Exclude<Awaited<ReturnType<typeof client.getText.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.getText.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.getText.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetTextKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.getText.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.getText.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGetText<
  TError = Exclude<Awaited<ReturnType<typeof client.getText.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.getText.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.getText.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetTextKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.getText.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.getText.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGetTextKey() {
  return ['getText', '/getText', 'POST'] as const
}

export function usePostGetText<
  TError = Exclude<Awaited<ReturnType<typeof client.getText.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.getText.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.getText.post>[0]
      options?: Parameters<typeof client.getText.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetTextKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.getText.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.getText.post>[0]
        options?: Parameters<typeof client.getText.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.getText.post>[0]
            options?: Parameters<typeof client.getText.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.getText.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetListAllGroupsKey() {
  return ['listAllGroups', '/listAllGroups'] as const
}

export function useGetListAllGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.listAllGroups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.listAllGroups.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.listAllGroups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetListAllGroupsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.listAllGroups.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.listAllGroups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetListAllGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.listAllGroups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.listAllGroups.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.listAllGroups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetListAllGroupsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.listAllGroups.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.listAllGroups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostListAllGroupsKey() {
  return ['listAllGroups', '/listAllGroups', 'POST'] as const
}

export function usePostListAllGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.listAllGroups.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.listAllGroups.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.listAllGroups.post>[0]
      options?: Parameters<typeof client.listAllGroups.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListAllGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.listAllGroups.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.listAllGroups.post>[0]
        options?: Parameters<typeof client.listAllGroups.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.listAllGroups.post>[0]
            options?: Parameters<typeof client.listAllGroups.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.listAllGroups.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetListAllPadsKey() {
  return ['listAllPads', '/listAllPads'] as const
}

export function useGetListAllPads<
  TError = Exclude<Awaited<ReturnType<typeof client.listAllPads.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.listAllPads.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.listAllPads.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetListAllPadsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.listAllPads.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.listAllPads.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetListAllPads<
  TError = Exclude<Awaited<ReturnType<typeof client.listAllPads.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.listAllPads.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.listAllPads.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetListAllPadsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.listAllPads.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.listAllPads.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostListAllPadsKey() {
  return ['listAllPads', '/listAllPads', 'POST'] as const
}

export function usePostListAllPads<
  TError = Exclude<Awaited<ReturnType<typeof client.listAllPads.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.listAllPads.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.listAllPads.post>[0]
      options?: Parameters<typeof client.listAllPads.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListAllPadsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.listAllPads.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.listAllPads.post>[0]
        options?: Parameters<typeof client.listAllPads.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.listAllPads.post>[0]
            options?: Parameters<typeof client.listAllPads.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.listAllPads.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetListAuthorsOfPadKey(
  options?: Parameters<typeof client.listAuthorsOfPad.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listAuthorsOfPad', '/listAuthorsOfPad', keyArgs] as const
}

export function useGetListAuthorsOfPad<
  TError = Exclude<Awaited<ReturnType<typeof client.listAuthorsOfPad.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.listAuthorsOfPad.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.listAuthorsOfPad.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetListAuthorsOfPadKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.listAuthorsOfPad.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.listAuthorsOfPad.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetListAuthorsOfPad<
  TError = Exclude<Awaited<ReturnType<typeof client.listAuthorsOfPad.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.listAuthorsOfPad.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.listAuthorsOfPad.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetListAuthorsOfPadKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.listAuthorsOfPad.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.listAuthorsOfPad.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostListAuthorsOfPadKey() {
  return ['listAuthorsOfPad', '/listAuthorsOfPad', 'POST'] as const
}

export function usePostListAuthorsOfPad<
  TError = Exclude<Awaited<ReturnType<typeof client.listAuthorsOfPad.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.listAuthorsOfPad.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.listAuthorsOfPad.post>[0]
      options?: Parameters<typeof client.listAuthorsOfPad.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListAuthorsOfPadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.listAuthorsOfPad.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.listAuthorsOfPad.post>[0]
        options?: Parameters<typeof client.listAuthorsOfPad.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.listAuthorsOfPad.post>[0]
            options?: Parameters<typeof client.listAuthorsOfPad.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.listAuthorsOfPad.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetListPadsKey(options?: Parameters<typeof client.listPads.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listPads', '/listPads', keyArgs] as const
}

export function useGetListPads<
  TError = Exclude<Awaited<ReturnType<typeof client.listPads.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.listPads.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.listPads.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetListPadsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.listPads.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.listPads.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetListPads<
  TError = Exclude<Awaited<ReturnType<typeof client.listPads.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.listPads.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.listPads.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetListPadsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.listPads.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.listPads.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostListPadsKey() {
  return ['listPads', '/listPads', 'POST'] as const
}

export function usePostListPads<
  TError = Exclude<Awaited<ReturnType<typeof client.listPads.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.listPads.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.listPads.post>[0]
      options?: Parameters<typeof client.listPads.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListPadsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.listPads.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.listPads.post>[0]
        options?: Parameters<typeof client.listPads.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.listPads.post>[0]
            options?: Parameters<typeof client.listPads.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.listPads.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetListPadsOfAuthorKey(
  options?: Parameters<typeof client.listPadsOfAuthor.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listPadsOfAuthor', '/listPadsOfAuthor', keyArgs] as const
}

export function useGetListPadsOfAuthor<
  TError = Exclude<Awaited<ReturnType<typeof client.listPadsOfAuthor.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.listPadsOfAuthor.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.listPadsOfAuthor.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetListPadsOfAuthorKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.listPadsOfAuthor.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.listPadsOfAuthor.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetListPadsOfAuthor<
  TError = Exclude<Awaited<ReturnType<typeof client.listPadsOfAuthor.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.listPadsOfAuthor.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.listPadsOfAuthor.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetListPadsOfAuthorKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.listPadsOfAuthor.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.listPadsOfAuthor.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostListPadsOfAuthorKey() {
  return ['listPadsOfAuthor', '/listPadsOfAuthor', 'POST'] as const
}

export function usePostListPadsOfAuthor<
  TError = Exclude<Awaited<ReturnType<typeof client.listPadsOfAuthor.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.listPadsOfAuthor.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.listPadsOfAuthor.post>[0]
      options?: Parameters<typeof client.listPadsOfAuthor.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListPadsOfAuthorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.listPadsOfAuthor.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.listPadsOfAuthor.post>[0]
        options?: Parameters<typeof client.listPadsOfAuthor.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.listPadsOfAuthor.post>[0]
            options?: Parameters<typeof client.listPadsOfAuthor.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.listPadsOfAuthor.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetListSavedRevisionsKey(
  options?: Parameters<typeof client.listSavedRevisions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listSavedRevisions', '/listSavedRevisions', keyArgs] as const
}

export function useGetListSavedRevisions<
  TError = Exclude<Awaited<ReturnType<typeof client.listSavedRevisions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.listSavedRevisions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.listSavedRevisions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetListSavedRevisionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.listSavedRevisions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.listSavedRevisions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetListSavedRevisions<
  TError = Exclude<Awaited<ReturnType<typeof client.listSavedRevisions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.listSavedRevisions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.listSavedRevisions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetListSavedRevisionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.listSavedRevisions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.listSavedRevisions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostListSavedRevisionsKey() {
  return ['listSavedRevisions', '/listSavedRevisions', 'POST'] as const
}

export function usePostListSavedRevisions<
  TError = Exclude<Awaited<ReturnType<typeof client.listSavedRevisions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.listSavedRevisions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.listSavedRevisions.post>[0]
      options?: Parameters<typeof client.listSavedRevisions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListSavedRevisionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.listSavedRevisions.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.listSavedRevisions.post>[0]
        options?: Parameters<typeof client.listSavedRevisions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.listSavedRevisions.post>[0]
            options?: Parameters<typeof client.listSavedRevisions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.listSavedRevisions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetListSessionsOfAuthorKey(
  options?: Parameters<typeof client.listSessionsOfAuthor.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listSessionsOfAuthor', '/listSessionsOfAuthor', keyArgs] as const
}

export function useGetListSessionsOfAuthor<
  TError = Exclude<Awaited<ReturnType<typeof client.listSessionsOfAuthor.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.listSessionsOfAuthor.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.listSessionsOfAuthor.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetListSessionsOfAuthorKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.listSessionsOfAuthor.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.listSessionsOfAuthor.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetListSessionsOfAuthor<
  TError = Exclude<Awaited<ReturnType<typeof client.listSessionsOfAuthor.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.listSessionsOfAuthor.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.listSessionsOfAuthor.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetListSessionsOfAuthorKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.listSessionsOfAuthor.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.listSessionsOfAuthor.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostListSessionsOfAuthorKey() {
  return ['listSessionsOfAuthor', '/listSessionsOfAuthor', 'POST'] as const
}

export function usePostListSessionsOfAuthor<
  TError = Exclude<Awaited<ReturnType<typeof client.listSessionsOfAuthor.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.listSessionsOfAuthor.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.listSessionsOfAuthor.post>[0]
      options?: Parameters<typeof client.listSessionsOfAuthor.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListSessionsOfAuthorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.listSessionsOfAuthor.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.listSessionsOfAuthor.post>[0]
        options?: Parameters<typeof client.listSessionsOfAuthor.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.listSessionsOfAuthor.post>[0]
            options?: Parameters<typeof client.listSessionsOfAuthor.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.listSessionsOfAuthor.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetListSessionsOfGroupKey(
  options?: Parameters<typeof client.listSessionsOfGroup.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listSessionsOfGroup', '/listSessionsOfGroup', keyArgs] as const
}

export function useGetListSessionsOfGroup<
  TError = Exclude<Awaited<ReturnType<typeof client.listSessionsOfGroup.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.listSessionsOfGroup.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.listSessionsOfGroup.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetListSessionsOfGroupKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.listSessionsOfGroup.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.listSessionsOfGroup.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetListSessionsOfGroup<
  TError = Exclude<Awaited<ReturnType<typeof client.listSessionsOfGroup.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.listSessionsOfGroup.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.listSessionsOfGroup.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetListSessionsOfGroupKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.listSessionsOfGroup.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.listSessionsOfGroup.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostListSessionsOfGroupKey() {
  return ['listSessionsOfGroup', '/listSessionsOfGroup', 'POST'] as const
}

export function usePostListSessionsOfGroup<
  TError = Exclude<Awaited<ReturnType<typeof client.listSessionsOfGroup.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.listSessionsOfGroup.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.listSessionsOfGroup.post>[0]
      options?: Parameters<typeof client.listSessionsOfGroup.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListSessionsOfGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.listSessionsOfGroup.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.listSessionsOfGroup.post>[0]
        options?: Parameters<typeof client.listSessionsOfGroup.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.listSessionsOfGroup.post>[0]
            options?: Parameters<typeof client.listSessionsOfGroup.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.listSessionsOfGroup.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMovePadKey(options?: Parameters<typeof client.movePad.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['movePad', '/movePad', keyArgs] as const
}

export function useGetMovePad<
  TError = Exclude<Awaited<ReturnType<typeof client.movePad.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.movePad.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.movePad.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMovePadKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.movePad.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.movePad.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMovePad<
  TError = Exclude<Awaited<ReturnType<typeof client.movePad.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.movePad.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.movePad.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMovePadKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.movePad.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.movePad.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMovePadKey() {
  return ['movePad', '/movePad', 'POST'] as const
}

export function usePostMovePad<
  TError = Exclude<Awaited<ReturnType<typeof client.movePad.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.movePad.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.movePad.post>[0]
      options?: Parameters<typeof client.movePad.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMovePadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.movePad.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.movePad.post>[0]
        options?: Parameters<typeof client.movePad.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.movePad.post>[0]
            options?: Parameters<typeof client.movePad.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.movePad.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPadUsersKey(options?: Parameters<typeof client.padUsers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['padUsers', '/padUsers', keyArgs] as const
}

export function useGetPadUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.padUsers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.padUsers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.padUsers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPadUsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.padUsers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.padUsers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPadUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.padUsers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.padUsers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.padUsers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPadUsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.padUsers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.padUsers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPadUsersKey() {
  return ['padUsers', '/padUsers', 'POST'] as const
}

export function usePostPadUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.padUsers.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.padUsers.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.padUsers.post>[0]
      options?: Parameters<typeof client.padUsers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPadUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.padUsers.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.padUsers.post>[0]
        options?: Parameters<typeof client.padUsers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.padUsers.post>[0]
            options?: Parameters<typeof client.padUsers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.padUsers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPadUsersCountKey(options?: Parameters<typeof client.padUsersCount.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['padUsersCount', '/padUsersCount', keyArgs] as const
}

export function useGetPadUsersCount<
  TError = Exclude<Awaited<ReturnType<typeof client.padUsersCount.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.padUsersCount.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.padUsersCount.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPadUsersCountKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.padUsersCount.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.padUsersCount.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPadUsersCount<
  TError = Exclude<Awaited<ReturnType<typeof client.padUsersCount.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.padUsersCount.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.padUsersCount.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPadUsersCountKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.padUsersCount.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.padUsersCount.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPadUsersCountKey() {
  return ['padUsersCount', '/padUsersCount', 'POST'] as const
}

export function usePostPadUsersCount<
  TError = Exclude<Awaited<ReturnType<typeof client.padUsersCount.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.padUsersCount.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.padUsersCount.post>[0]
      options?: Parameters<typeof client.padUsersCount.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPadUsersCountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.padUsersCount.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.padUsersCount.post>[0]
        options?: Parameters<typeof client.padUsersCount.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.padUsersCount.post>[0]
            options?: Parameters<typeof client.padUsersCount.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.padUsersCount.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRestoreRevisionKey(
  options?: Parameters<typeof client.restoreRevision.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['restoreRevision', '/restoreRevision', keyArgs] as const
}

export function useGetRestoreRevision<
  TError = Exclude<Awaited<ReturnType<typeof client.restoreRevision.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.restoreRevision.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.restoreRevision.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestoreRevisionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.restoreRevision.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.restoreRevision.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestoreRevision<
  TError = Exclude<Awaited<ReturnType<typeof client.restoreRevision.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.restoreRevision.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.restoreRevision.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestoreRevisionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.restoreRevision.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.restoreRevision.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRestoreRevisionKey() {
  return ['restoreRevision', '/restoreRevision', 'POST'] as const
}

export function usePostRestoreRevision<
  TError = Exclude<Awaited<ReturnType<typeof client.restoreRevision.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.restoreRevision.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.restoreRevision.post>[0]
      options?: Parameters<typeof client.restoreRevision.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRestoreRevisionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.restoreRevision.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.restoreRevision.post>[0]
        options?: Parameters<typeof client.restoreRevision.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.restoreRevision.post>[0]
            options?: Parameters<typeof client.restoreRevision.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.restoreRevision.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSaveRevisionKey(options?: Parameters<typeof client.saveRevision.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['saveRevision', '/saveRevision', keyArgs] as const
}

export function useGetSaveRevision<
  TError = Exclude<Awaited<ReturnType<typeof client.saveRevision.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.saveRevision.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.saveRevision.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSaveRevisionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.saveRevision.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.saveRevision.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSaveRevision<
  TError = Exclude<Awaited<ReturnType<typeof client.saveRevision.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.saveRevision.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.saveRevision.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSaveRevisionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.saveRevision.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.saveRevision.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSaveRevisionKey() {
  return ['saveRevision', '/saveRevision', 'POST'] as const
}

export function usePostSaveRevision<
  TError = Exclude<Awaited<ReturnType<typeof client.saveRevision.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.saveRevision.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.saveRevision.post>[0]
      options?: Parameters<typeof client.saveRevision.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSaveRevisionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.saveRevision.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.saveRevision.post>[0]
        options?: Parameters<typeof client.saveRevision.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.saveRevision.post>[0]
            options?: Parameters<typeof client.saveRevision.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.saveRevision.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSendClientsMessageKey(
  options?: Parameters<typeof client.sendClientsMessage.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sendClientsMessage', '/sendClientsMessage', keyArgs] as const
}

export function useGetSendClientsMessage<
  TError = Exclude<Awaited<ReturnType<typeof client.sendClientsMessage.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sendClientsMessage.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sendClientsMessage.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSendClientsMessageKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.sendClientsMessage.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sendClientsMessage.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSendClientsMessage<
  TError = Exclude<Awaited<ReturnType<typeof client.sendClientsMessage.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sendClientsMessage.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sendClientsMessage.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSendClientsMessageKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.sendClientsMessage.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sendClientsMessage.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSendClientsMessageKey() {
  return ['sendClientsMessage', '/sendClientsMessage', 'POST'] as const
}

export function usePostSendClientsMessage<
  TError = Exclude<Awaited<ReturnType<typeof client.sendClientsMessage.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sendClientsMessage.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.sendClientsMessage.post>[0]
      options?: Parameters<typeof client.sendClientsMessage.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSendClientsMessageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sendClientsMessage.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.sendClientsMessage.post>[0]
        options?: Parameters<typeof client.sendClientsMessage.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.sendClientsMessage.post>[0]
            options?: Parameters<typeof client.sendClientsMessage.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sendClientsMessage.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSetHTMLKey(options?: Parameters<typeof client.setHTML.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['setHTML', '/setHTML', keyArgs] as const
}

export function useGetSetHTML<
  TError = Exclude<Awaited<ReturnType<typeof client.setHTML.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.setHTML.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.setHTML.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetHTMLKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.setHTML.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setHTML.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSetHTML<
  TError = Exclude<Awaited<ReturnType<typeof client.setHTML.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.setHTML.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.setHTML.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetHTMLKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.setHTML.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setHTML.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSetHTMLKey() {
  return ['setHTML', '/setHTML', 'POST'] as const
}

export function usePostSetHTML<
  TError = Exclude<Awaited<ReturnType<typeof client.setHTML.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.setHTML.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.setHTML.post>[0]
      options?: Parameters<typeof client.setHTML.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSetHTMLKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.setHTML.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.setHTML.post>[0]
        options?: Parameters<typeof client.setHTML.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.setHTML.post>[0]
            options?: Parameters<typeof client.setHTML.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.setHTML.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSetPublicStatusKey(
  options?: Parameters<typeof client.setPublicStatus.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['setPublicStatus', '/setPublicStatus', keyArgs] as const
}

export function useGetSetPublicStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.setPublicStatus.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.setPublicStatus.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.setPublicStatus.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetPublicStatusKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.setPublicStatus.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setPublicStatus.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSetPublicStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.setPublicStatus.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.setPublicStatus.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.setPublicStatus.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetPublicStatusKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.setPublicStatus.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setPublicStatus.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSetPublicStatusKey() {
  return ['setPublicStatus', '/setPublicStatus', 'POST'] as const
}

export function usePostSetPublicStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.setPublicStatus.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.setPublicStatus.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.setPublicStatus.post>[0]
      options?: Parameters<typeof client.setPublicStatus.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSetPublicStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.setPublicStatus.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.setPublicStatus.post>[0]
        options?: Parameters<typeof client.setPublicStatus.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.setPublicStatus.post>[0]
            options?: Parameters<typeof client.setPublicStatus.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.setPublicStatus.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSetTextKey(options?: Parameters<typeof client.setText.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['setText', '/setText', keyArgs] as const
}

export function useGetSetText<
  TError = Exclude<Awaited<ReturnType<typeof client.setText.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.setText.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.setText.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetTextKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.setText.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setText.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSetText<
  TError = Exclude<Awaited<ReturnType<typeof client.setText.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.setText.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.setText.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetTextKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.setText.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setText.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSetTextKey() {
  return ['setText', '/setText', 'POST'] as const
}

export function usePostSetText<
  TError = Exclude<Awaited<ReturnType<typeof client.setText.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.setText.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.setText.post>[0]
      options?: Parameters<typeof client.setText.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSetTextKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.setText.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.setText.post>[0]
        options?: Parameters<typeof client.setText.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.setText.post>[0]
            options?: Parameters<typeof client.setText.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.setText.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
