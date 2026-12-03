import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function getAppendChatMessageQueryKey(
  options?: Parameters<typeof client.appendChatMessage.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appendChatMessage', '/appendChatMessage', keyArgs] as const
}

export function getAppendChatMessageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.appendChatMessage.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.appendChatMessage.get>>['error'], null>,
>(options?: Parameters<typeof client.appendChatMessage.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.appendChatMessage.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAppendChatMessageQueryKey>
  >({
    queryKey: getAppendChatMessageQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.appendChatMessage.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAppendChatMessage<
  TData = Extract<
    Awaited<ReturnType<typeof client.appendChatMessage.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.appendChatMessage.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.appendChatMessage.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppendChatMessageQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.appendChatMessage.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAppendChatMessageQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostAppendChatMessageMutationKey() {
  return ['appendChatMessage', '/appendChatMessage', 'POST'] as const
}

export function getPostAppendChatMessageMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.appendChatMessage.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.appendChatMessage.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.appendChatMessage.post>[0]
      options?: Parameters<typeof client.appendChatMessage.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppendChatMessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.appendChatMessage.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppendChatMessage<
  TError = Exclude<Awaited<ReturnType<typeof client.appendChatMessage.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.appendChatMessage.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.appendChatMessage.post>[0]
            options?: Parameters<typeof client.appendChatMessage.post>[1]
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
    const mutationDefaults = getPostAppendChatMessageMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAppendTextQueryKey(options?: Parameters<typeof client.appendText.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appendText', '/appendText', keyArgs] as const
}

export function getAppendTextQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.appendText.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.appendText.get>>['error'], null>,
>(options?: Parameters<typeof client.appendText.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.appendText.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAppendTextQueryKey>
  >({
    queryKey: getAppendTextQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.appendText.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAppendText<
  TData = Extract<Awaited<ReturnType<typeof client.appendText.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.appendText.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.appendText.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAppendTextQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.appendText.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAppendTextQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostAppendTextMutationKey() {
  return ['appendText', '/appendText', 'POST'] as const
}

export function getPostAppendTextMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.appendText.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.appendText.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.appendText.post>[0]
      options?: Parameters<typeof client.appendText.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppendTextMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.appendText.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppendText<
  TError = Exclude<Awaited<ReturnType<typeof client.appendText.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.appendText.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.appendText.post>[0]
            options?: Parameters<typeof client.appendText.post>[1]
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
    const mutationDefaults = getPostAppendTextMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getCheckTokenQueryKey() {
  return ['checkToken', '/checkToken'] as const
}

export function getCheckTokenQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.checkToken.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.checkToken.get>>['error'], null>,
>(options?: Parameters<typeof client.checkToken.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.checkToken.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCheckTokenQueryKey>
  >({
    queryKey: getCheckTokenQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.checkToken.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCheckToken<
  TData = Extract<Awaited<ReturnType<typeof client.checkToken.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.checkToken.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.checkToken.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCheckTokenQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.checkToken.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCheckTokenQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostCheckTokenMutationKey() {
  return ['checkToken', '/checkToken', 'POST'] as const
}

export function getPostCheckTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.checkToken.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.checkToken.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.checkToken.post>[0]
      options?: Parameters<typeof client.checkToken.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCheckTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.checkToken.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCheckToken<
  TError = Exclude<Awaited<ReturnType<typeof client.checkToken.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.checkToken.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.checkToken.post>[0]
            options?: Parameters<typeof client.checkToken.post>[1]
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
    const mutationDefaults = getPostCheckTokenMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getCopyPadQueryKey(options?: Parameters<typeof client.copyPad.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['copyPad', '/copyPad', keyArgs] as const
}

export function getCopyPadQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.copyPad.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.copyPad.get>>['error'], null>,
>(options?: Parameters<typeof client.copyPad.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.copyPad.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCopyPadQueryKey>
  >({
    queryKey: getCopyPadQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.copyPad.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCopyPad<
  TData = Extract<Awaited<ReturnType<typeof client.copyPad.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.copyPad.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.copyPad.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCopyPadQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.copyPad.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCopyPadQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostCopyPadMutationKey() {
  return ['copyPad', '/copyPad', 'POST'] as const
}

export function getPostCopyPadMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.copyPad.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.copyPad.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.copyPad.post>[0]
      options?: Parameters<typeof client.copyPad.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCopyPadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.copyPad.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCopyPad<
  TError = Exclude<Awaited<ReturnType<typeof client.copyPad.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.copyPad.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.copyPad.post>[0]
            options?: Parameters<typeof client.copyPad.post>[1]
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
    const mutationDefaults = getPostCopyPadMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getCopyPadWithoutHistoryQueryKey(
  options?: Parameters<typeof client.copyPadWithoutHistory.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['copyPadWithoutHistory', '/copyPadWithoutHistory', keyArgs] as const
}

export function getCopyPadWithoutHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.copyPadWithoutHistory.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.copyPadWithoutHistory.get>>['error'], null>,
>(options?: Parameters<typeof client.copyPadWithoutHistory.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.copyPadWithoutHistory.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCopyPadWithoutHistoryQueryKey>
  >({
    queryKey: getCopyPadWithoutHistoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.copyPadWithoutHistory.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCopyPadWithoutHistory<
  TData = Extract<
    Awaited<ReturnType<typeof client.copyPadWithoutHistory.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.copyPadWithoutHistory.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.copyPadWithoutHistory.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCopyPadWithoutHistoryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.copyPadWithoutHistory.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCopyPadWithoutHistoryQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostCopyPadWithoutHistoryMutationKey() {
  return ['copyPadWithoutHistory', '/copyPadWithoutHistory', 'POST'] as const
}

export function getPostCopyPadWithoutHistoryMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.copyPadWithoutHistory.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.copyPadWithoutHistory.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.copyPadWithoutHistory.post>[0]
      options?: Parameters<typeof client.copyPadWithoutHistory.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCopyPadWithoutHistoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.copyPadWithoutHistory.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCopyPadWithoutHistory<
  TError = Exclude<Awaited<ReturnType<typeof client.copyPadWithoutHistory.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.copyPadWithoutHistory.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.copyPadWithoutHistory.post>[0]
            options?: Parameters<typeof client.copyPadWithoutHistory.post>[1]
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
    const mutationDefaults = getPostCopyPadWithoutHistoryMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getCreateAuthorQueryKey(options?: Parameters<typeof client.createAuthor.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['createAuthor', '/createAuthor', keyArgs] as const
}

export function getCreateAuthorQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.createAuthor.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.createAuthor.get>>['error'], null>,
>(options?: Parameters<typeof client.createAuthor.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.createAuthor.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCreateAuthorQueryKey>
  >({
    queryKey: getCreateAuthorQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.createAuthor.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCreateAuthor<
  TData = Extract<Awaited<ReturnType<typeof client.createAuthor.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.createAuthor.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.createAuthor.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCreateAuthorQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.createAuthor.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCreateAuthorQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostCreateAuthorMutationKey() {
  return ['createAuthor', '/createAuthor', 'POST'] as const
}

export function getPostCreateAuthorMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.createAuthor.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.createAuthor.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.createAuthor.post>[0]
      options?: Parameters<typeof client.createAuthor.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreateAuthorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.createAuthor.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCreateAuthor<
  TError = Exclude<Awaited<ReturnType<typeof client.createAuthor.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.createAuthor.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.createAuthor.post>[0]
            options?: Parameters<typeof client.createAuthor.post>[1]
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
    const mutationDefaults = getPostCreateAuthorMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getCreateAuthorIfNotExistsForQueryKey(
  options?: Parameters<typeof client.createAuthorIfNotExistsFor.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['createAuthorIfNotExistsFor', '/createAuthorIfNotExistsFor', keyArgs] as const
}

export function getCreateAuthorIfNotExistsForQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.createAuthorIfNotExistsFor.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.createAuthorIfNotExistsFor.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.createAuthorIfNotExistsFor.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.createAuthorIfNotExistsFor.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCreateAuthorIfNotExistsForQueryKey>
  >({
    queryKey: getCreateAuthorIfNotExistsForQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.createAuthorIfNotExistsFor.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCreateAuthorIfNotExistsFor<
  TData = Extract<
    Awaited<ReturnType<typeof client.createAuthorIfNotExistsFor.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.createAuthorIfNotExistsFor.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.createAuthorIfNotExistsFor.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCreateAuthorIfNotExistsForQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.createAuthorIfNotExistsFor.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCreateAuthorIfNotExistsForQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostCreateAuthorIfNotExistsForMutationKey() {
  return ['createAuthorIfNotExistsFor', '/createAuthorIfNotExistsFor', 'POST'] as const
}

export function getPostCreateAuthorIfNotExistsForMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.createAuthorIfNotExistsFor.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.createAuthorIfNotExistsFor.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.createAuthorIfNotExistsFor.post>[0]
      options?: Parameters<typeof client.createAuthorIfNotExistsFor.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreateAuthorIfNotExistsForMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.createAuthorIfNotExistsFor.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCreateAuthorIfNotExistsFor<
  TError = Exclude<
    Awaited<ReturnType<typeof client.createAuthorIfNotExistsFor.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.createAuthorIfNotExistsFor.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.createAuthorIfNotExistsFor.post>[0]
            options?: Parameters<typeof client.createAuthorIfNotExistsFor.post>[1]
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
    const mutationDefaults = getPostCreateAuthorIfNotExistsForMutationOptions<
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

export function getCreateDiffHTMLQueryKey(
  options?: Parameters<typeof client.createDiffHTML.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['createDiffHTML', '/createDiffHTML', keyArgs] as const
}

export function getCreateDiffHTMLQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.createDiffHTML.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.createDiffHTML.get>>['error'], null>,
>(options?: Parameters<typeof client.createDiffHTML.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.createDiffHTML.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCreateDiffHTMLQueryKey>
  >({
    queryKey: getCreateDiffHTMLQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.createDiffHTML.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCreateDiffHTML<
  TData = Extract<Awaited<ReturnType<typeof client.createDiffHTML.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.createDiffHTML.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.createDiffHTML.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCreateDiffHTMLQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.createDiffHTML.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCreateDiffHTMLQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostCreateDiffHTMLMutationKey() {
  return ['createDiffHTML', '/createDiffHTML', 'POST'] as const
}

export function getPostCreateDiffHTMLMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.createDiffHTML.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.createDiffHTML.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.createDiffHTML.post>[0]
      options?: Parameters<typeof client.createDiffHTML.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreateDiffHTMLMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.createDiffHTML.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCreateDiffHTML<
  TError = Exclude<Awaited<ReturnType<typeof client.createDiffHTML.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.createDiffHTML.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.createDiffHTML.post>[0]
            options?: Parameters<typeof client.createDiffHTML.post>[1]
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
    const mutationDefaults = getPostCreateDiffHTMLMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getCreateGroupQueryKey() {
  return ['createGroup', '/createGroup'] as const
}

export function getCreateGroupQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.createGroup.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.createGroup.get>>['error'], null>,
>(options?: Parameters<typeof client.createGroup.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.createGroup.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCreateGroupQueryKey>
  >({
    queryKey: getCreateGroupQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.createGroup.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCreateGroup<
  TData = Extract<Awaited<ReturnType<typeof client.createGroup.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.createGroup.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.createGroup.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCreateGroupQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.createGroup.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCreateGroupQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostCreateGroupMutationKey() {
  return ['createGroup', '/createGroup', 'POST'] as const
}

export function getPostCreateGroupMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.createGroup.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.createGroup.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.createGroup.post>[0]
      options?: Parameters<typeof client.createGroup.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreateGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.createGroup.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCreateGroup<
  TError = Exclude<Awaited<ReturnType<typeof client.createGroup.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.createGroup.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.createGroup.post>[0]
            options?: Parameters<typeof client.createGroup.post>[1]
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
    const mutationDefaults = getPostCreateGroupMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getCreateGroupIfNotExistsForQueryKey(
  options?: Parameters<typeof client.createGroupIfNotExistsFor.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['createGroupIfNotExistsFor', '/createGroupIfNotExistsFor', keyArgs] as const
}

export function getCreateGroupIfNotExistsForQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.createGroupIfNotExistsFor.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.createGroupIfNotExistsFor.get>>['error'], null>,
>(options?: Parameters<typeof client.createGroupIfNotExistsFor.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.createGroupIfNotExistsFor.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCreateGroupIfNotExistsForQueryKey>
  >({
    queryKey: getCreateGroupIfNotExistsForQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.createGroupIfNotExistsFor.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCreateGroupIfNotExistsFor<
  TData = Extract<
    Awaited<ReturnType<typeof client.createGroupIfNotExistsFor.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.createGroupIfNotExistsFor.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.createGroupIfNotExistsFor.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCreateGroupIfNotExistsForQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.createGroupIfNotExistsFor.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCreateGroupIfNotExistsForQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostCreateGroupIfNotExistsForMutationKey() {
  return ['createGroupIfNotExistsFor', '/createGroupIfNotExistsFor', 'POST'] as const
}

export function getPostCreateGroupIfNotExistsForMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.createGroupIfNotExistsFor.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.createGroupIfNotExistsFor.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.createGroupIfNotExistsFor.post>[0]
      options?: Parameters<typeof client.createGroupIfNotExistsFor.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreateGroupIfNotExistsForMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.createGroupIfNotExistsFor.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCreateGroupIfNotExistsFor<
  TError = Exclude<
    Awaited<ReturnType<typeof client.createGroupIfNotExistsFor.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.createGroupIfNotExistsFor.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.createGroupIfNotExistsFor.post>[0]
            options?: Parameters<typeof client.createGroupIfNotExistsFor.post>[1]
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
    const mutationDefaults = getPostCreateGroupIfNotExistsForMutationOptions<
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

export function getCreateGroupPadQueryKey(
  options?: Parameters<typeof client.createGroupPad.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['createGroupPad', '/createGroupPad', keyArgs] as const
}

export function getCreateGroupPadQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.createGroupPad.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.createGroupPad.get>>['error'], null>,
>(options?: Parameters<typeof client.createGroupPad.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.createGroupPad.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCreateGroupPadQueryKey>
  >({
    queryKey: getCreateGroupPadQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.createGroupPad.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCreateGroupPad<
  TData = Extract<Awaited<ReturnType<typeof client.createGroupPad.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.createGroupPad.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.createGroupPad.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCreateGroupPadQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.createGroupPad.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCreateGroupPadQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostCreateGroupPadMutationKey() {
  return ['createGroupPad', '/createGroupPad', 'POST'] as const
}

export function getPostCreateGroupPadMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.createGroupPad.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.createGroupPad.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.createGroupPad.post>[0]
      options?: Parameters<typeof client.createGroupPad.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreateGroupPadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.createGroupPad.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCreateGroupPad<
  TError = Exclude<Awaited<ReturnType<typeof client.createGroupPad.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.createGroupPad.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.createGroupPad.post>[0]
            options?: Parameters<typeof client.createGroupPad.post>[1]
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
    const mutationDefaults = getPostCreateGroupPadMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getCreatePadQueryKey(options?: Parameters<typeof client.createPad.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['createPad', '/createPad', keyArgs] as const
}

export function getCreatePadQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.createPad.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.createPad.get>>['error'], null>,
>(options?: Parameters<typeof client.createPad.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.createPad.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCreatePadQueryKey>
  >({
    queryKey: getCreatePadQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.createPad.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCreatePad<
  TData = Extract<Awaited<ReturnType<typeof client.createPad.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.createPad.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.createPad.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCreatePadQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.createPad.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCreatePadQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostCreatePadMutationKey() {
  return ['createPad', '/createPad', 'POST'] as const
}

export function getPostCreatePadMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.createPad.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.createPad.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.createPad.post>[0]
      options?: Parameters<typeof client.createPad.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreatePadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.createPad.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCreatePad<
  TError = Exclude<Awaited<ReturnType<typeof client.createPad.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.createPad.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.createPad.post>[0]
            options?: Parameters<typeof client.createPad.post>[1]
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
    const mutationDefaults = getPostCreatePadMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getCreateSessionQueryKey(options?: Parameters<typeof client.createSession.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['createSession', '/createSession', keyArgs] as const
}

export function getCreateSessionQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.createSession.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.createSession.get>>['error'], null>,
>(options?: Parameters<typeof client.createSession.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.createSession.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCreateSessionQueryKey>
  >({
    queryKey: getCreateSessionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.createSession.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCreateSession<
  TData = Extract<Awaited<ReturnType<typeof client.createSession.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.createSession.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.createSession.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCreateSessionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.createSession.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCreateSessionQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostCreateSessionMutationKey() {
  return ['createSession', '/createSession', 'POST'] as const
}

export function getPostCreateSessionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.createSession.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.createSession.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.createSession.post>[0]
      options?: Parameters<typeof client.createSession.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreateSessionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.createSession.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCreateSession<
  TError = Exclude<Awaited<ReturnType<typeof client.createSession.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.createSession.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.createSession.post>[0]
            options?: Parameters<typeof client.createSession.post>[1]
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
    const mutationDefaults = getPostCreateSessionMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteGroupQueryKey(options?: Parameters<typeof client.deleteGroup.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['deleteGroup', '/deleteGroup', keyArgs] as const
}

export function getDeleteGroupQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.deleteGroup.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.deleteGroup.get>>['error'], null>,
>(options?: Parameters<typeof client.deleteGroup.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.deleteGroup.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDeleteGroupQueryKey>
  >({
    queryKey: getDeleteGroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.deleteGroup.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDeleteGroup<
  TData = Extract<Awaited<ReturnType<typeof client.deleteGroup.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.deleteGroup.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.deleteGroup.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getDeleteGroupQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.deleteGroup.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDeleteGroupQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostDeleteGroupMutationKey() {
  return ['deleteGroup', '/deleteGroup', 'POST'] as const
}

export function getPostDeleteGroupMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteGroup.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.deleteGroup.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.deleteGroup.post>[0]
      options?: Parameters<typeof client.deleteGroup.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeleteGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deleteGroup.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDeleteGroup<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteGroup.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.deleteGroup.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.deleteGroup.post>[0]
            options?: Parameters<typeof client.deleteGroup.post>[1]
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
    const mutationDefaults = getPostDeleteGroupMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeletePadQueryKey(options?: Parameters<typeof client.deletePad.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['deletePad', '/deletePad', keyArgs] as const
}

export function getDeletePadQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.deletePad.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.deletePad.get>>['error'], null>,
>(options?: Parameters<typeof client.deletePad.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.deletePad.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDeletePadQueryKey>
  >({
    queryKey: getDeletePadQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.deletePad.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDeletePad<
  TData = Extract<Awaited<ReturnType<typeof client.deletePad.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.deletePad.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.deletePad.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getDeletePadQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.deletePad.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDeletePadQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostDeletePadMutationKey() {
  return ['deletePad', '/deletePad', 'POST'] as const
}

export function getPostDeletePadMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.deletePad.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.deletePad.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.deletePad.post>[0]
      options?: Parameters<typeof client.deletePad.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeletePadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deletePad.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDeletePad<
  TError = Exclude<Awaited<ReturnType<typeof client.deletePad.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.deletePad.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.deletePad.post>[0]
            options?: Parameters<typeof client.deletePad.post>[1]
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
    const mutationDefaults = getPostDeletePadMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteSessionQueryKey(options?: Parameters<typeof client.deleteSession.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['deleteSession', '/deleteSession', keyArgs] as const
}

export function getDeleteSessionQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.deleteSession.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.deleteSession.get>>['error'], null>,
>(options?: Parameters<typeof client.deleteSession.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.deleteSession.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDeleteSessionQueryKey>
  >({
    queryKey: getDeleteSessionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.deleteSession.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSession<
  TData = Extract<Awaited<ReturnType<typeof client.deleteSession.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.deleteSession.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.deleteSession.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getDeleteSessionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.deleteSession.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDeleteSessionQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostDeleteSessionMutationKey() {
  return ['deleteSession', '/deleteSession', 'POST'] as const
}

export function getPostDeleteSessionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteSession.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.deleteSession.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.deleteSession.post>[0]
      options?: Parameters<typeof client.deleteSession.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeleteSessionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deleteSession.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDeleteSession<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteSession.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.deleteSession.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.deleteSession.post>[0]
            options?: Parameters<typeof client.deleteSession.post>[1]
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
    const mutationDefaults = getPostDeleteSessionMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getGetAttributePoolQueryKey(
  options?: Parameters<typeof client.getAttributePool.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getAttributePool', '/getAttributePool', keyArgs] as const
}

export function getGetAttributePoolQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.getAttributePool.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getAttributePool.get>>['error'], null>,
>(options?: Parameters<typeof client.getAttributePool.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getAttributePool.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetAttributePoolQueryKey>
  >({
    queryKey: getGetAttributePoolQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getAttributePool.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGetAttributePool<
  TData = Extract<Awaited<ReturnType<typeof client.getAttributePool.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getAttributePool.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.getAttributePool.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGetAttributePoolQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.getAttributePool.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGetAttributePoolQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostGetAttributePoolMutationKey() {
  return ['getAttributePool', '/getAttributePool', 'POST'] as const
}

export function getPostGetAttributePoolMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.getAttributePool.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.getAttributePool.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.getAttributePool.post>[0]
      options?: Parameters<typeof client.getAttributePool.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetAttributePoolMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getAttributePool.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetAttributePool<
  TError = Exclude<Awaited<ReturnType<typeof client.getAttributePool.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.getAttributePool.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.getAttributePool.post>[0]
            options?: Parameters<typeof client.getAttributePool.post>[1]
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
    const mutationDefaults = getPostGetAttributePoolMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getGetAuthorNameQueryKey(options?: Parameters<typeof client.getAuthorName.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getAuthorName', '/getAuthorName', keyArgs] as const
}

export function getGetAuthorNameQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.getAuthorName.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getAuthorName.get>>['error'], null>,
>(options?: Parameters<typeof client.getAuthorName.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getAuthorName.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetAuthorNameQueryKey>
  >({
    queryKey: getGetAuthorNameQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getAuthorName.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGetAuthorName<
  TData = Extract<Awaited<ReturnType<typeof client.getAuthorName.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getAuthorName.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.getAuthorName.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGetAuthorNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.getAuthorName.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGetAuthorNameQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostGetAuthorNameMutationKey() {
  return ['getAuthorName', '/getAuthorName', 'POST'] as const
}

export function getPostGetAuthorNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.getAuthorName.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.getAuthorName.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.getAuthorName.post>[0]
      options?: Parameters<typeof client.getAuthorName.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetAuthorNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getAuthorName.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetAuthorName<
  TError = Exclude<Awaited<ReturnType<typeof client.getAuthorName.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.getAuthorName.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.getAuthorName.post>[0]
            options?: Parameters<typeof client.getAuthorName.post>[1]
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
    const mutationDefaults = getPostGetAuthorNameMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getGetChatHeadQueryKey(options?: Parameters<typeof client.getChatHead.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getChatHead', '/getChatHead', keyArgs] as const
}

export function getGetChatHeadQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.getChatHead.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getChatHead.get>>['error'], null>,
>(options?: Parameters<typeof client.getChatHead.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getChatHead.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetChatHeadQueryKey>
  >({
    queryKey: getGetChatHeadQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getChatHead.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGetChatHead<
  TData = Extract<Awaited<ReturnType<typeof client.getChatHead.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getChatHead.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.getChatHead.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGetChatHeadQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.getChatHead.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGetChatHeadQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostGetChatHeadMutationKey() {
  return ['getChatHead', '/getChatHead', 'POST'] as const
}

export function getPostGetChatHeadMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.getChatHead.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.getChatHead.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.getChatHead.post>[0]
      options?: Parameters<typeof client.getChatHead.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetChatHeadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getChatHead.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetChatHead<
  TError = Exclude<Awaited<ReturnType<typeof client.getChatHead.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.getChatHead.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.getChatHead.post>[0]
            options?: Parameters<typeof client.getChatHead.post>[1]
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
    const mutationDefaults = getPostGetChatHeadMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getGetChatHistoryQueryKey(
  options?: Parameters<typeof client.getChatHistory.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getChatHistory', '/getChatHistory', keyArgs] as const
}

export function getGetChatHistoryQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.getChatHistory.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getChatHistory.get>>['error'], null>,
>(options?: Parameters<typeof client.getChatHistory.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getChatHistory.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetChatHistoryQueryKey>
  >({
    queryKey: getGetChatHistoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getChatHistory.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGetChatHistory<
  TData = Extract<Awaited<ReturnType<typeof client.getChatHistory.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getChatHistory.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.getChatHistory.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGetChatHistoryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.getChatHistory.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGetChatHistoryQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostGetChatHistoryMutationKey() {
  return ['getChatHistory', '/getChatHistory', 'POST'] as const
}

export function getPostGetChatHistoryMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.getChatHistory.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.getChatHistory.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.getChatHistory.post>[0]
      options?: Parameters<typeof client.getChatHistory.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetChatHistoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getChatHistory.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetChatHistory<
  TError = Exclude<Awaited<ReturnType<typeof client.getChatHistory.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.getChatHistory.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.getChatHistory.post>[0]
            options?: Parameters<typeof client.getChatHistory.post>[1]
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
    const mutationDefaults = getPostGetChatHistoryMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getGetHTMLQueryKey(options?: Parameters<typeof client.getHTML.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getHTML', '/getHTML', keyArgs] as const
}

export function getGetHTMLQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.getHTML.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getHTML.get>>['error'], null>,
>(options?: Parameters<typeof client.getHTML.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getHTML.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetHTMLQueryKey>
  >({
    queryKey: getGetHTMLQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getHTML.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGetHTML<
  TData = Extract<Awaited<ReturnType<typeof client.getHTML.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getHTML.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.getHTML.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGetHTMLQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.getHTML.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGetHTMLQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostGetHTMLMutationKey() {
  return ['getHTML', '/getHTML', 'POST'] as const
}

export function getPostGetHTMLMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.getHTML.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.getHTML.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.getHTML.post>[0]
      options?: Parameters<typeof client.getHTML.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetHTMLMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getHTML.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetHTML<
  TError = Exclude<Awaited<ReturnType<typeof client.getHTML.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.getHTML.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.getHTML.post>[0]
            options?: Parameters<typeof client.getHTML.post>[1]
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
    const mutationDefaults = getPostGetHTMLMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getGetLastEditedQueryKey(options?: Parameters<typeof client.getLastEdited.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getLastEdited', '/getLastEdited', keyArgs] as const
}

export function getGetLastEditedQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.getLastEdited.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getLastEdited.get>>['error'], null>,
>(options?: Parameters<typeof client.getLastEdited.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getLastEdited.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetLastEditedQueryKey>
  >({
    queryKey: getGetLastEditedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getLastEdited.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGetLastEdited<
  TData = Extract<Awaited<ReturnType<typeof client.getLastEdited.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getLastEdited.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.getLastEdited.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGetLastEditedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.getLastEdited.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGetLastEditedQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostGetLastEditedMutationKey() {
  return ['getLastEdited', '/getLastEdited', 'POST'] as const
}

export function getPostGetLastEditedMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.getLastEdited.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.getLastEdited.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.getLastEdited.post>[0]
      options?: Parameters<typeof client.getLastEdited.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetLastEditedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getLastEdited.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetLastEdited<
  TError = Exclude<Awaited<ReturnType<typeof client.getLastEdited.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.getLastEdited.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.getLastEdited.post>[0]
            options?: Parameters<typeof client.getLastEdited.post>[1]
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
    const mutationDefaults = getPostGetLastEditedMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getGetPadIDQueryKey(options?: Parameters<typeof client.getPadID.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getPadID', '/getPadID', keyArgs] as const
}

export function getGetPadIDQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.getPadID.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getPadID.get>>['error'], null>,
>(options?: Parameters<typeof client.getPadID.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getPadID.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetPadIDQueryKey>
  >({
    queryKey: getGetPadIDQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getPadID.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGetPadID<
  TData = Extract<Awaited<ReturnType<typeof client.getPadID.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getPadID.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.getPadID.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGetPadIDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.getPadID.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGetPadIDQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostGetPadIDMutationKey() {
  return ['getPadID', '/getPadID', 'POST'] as const
}

export function getPostGetPadIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.getPadID.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.getPadID.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.getPadID.post>[0]
      options?: Parameters<typeof client.getPadID.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetPadIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getPadID.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetPadID<
  TError = Exclude<Awaited<ReturnType<typeof client.getPadID.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.getPadID.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.getPadID.post>[0]
            options?: Parameters<typeof client.getPadID.post>[1]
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
    const mutationDefaults = getPostGetPadIDMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getGetPublicStatusQueryKey(
  options?: Parameters<typeof client.getPublicStatus.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getPublicStatus', '/getPublicStatus', keyArgs] as const
}

export function getGetPublicStatusQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.getPublicStatus.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getPublicStatus.get>>['error'], null>,
>(options?: Parameters<typeof client.getPublicStatus.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getPublicStatus.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetPublicStatusQueryKey>
  >({
    queryKey: getGetPublicStatusQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getPublicStatus.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGetPublicStatus<
  TData = Extract<Awaited<ReturnType<typeof client.getPublicStatus.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getPublicStatus.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.getPublicStatus.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGetPublicStatusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.getPublicStatus.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGetPublicStatusQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostGetPublicStatusMutationKey() {
  return ['getPublicStatus', '/getPublicStatus', 'POST'] as const
}

export function getPostGetPublicStatusMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.getPublicStatus.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.getPublicStatus.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.getPublicStatus.post>[0]
      options?: Parameters<typeof client.getPublicStatus.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetPublicStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getPublicStatus.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetPublicStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.getPublicStatus.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.getPublicStatus.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.getPublicStatus.post>[0]
            options?: Parameters<typeof client.getPublicStatus.post>[1]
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
    const mutationDefaults = getPostGetPublicStatusMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getGetReadOnlyIDQueryKey(options?: Parameters<typeof client.getReadOnlyID.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getReadOnlyID', '/getReadOnlyID', keyArgs] as const
}

export function getGetReadOnlyIDQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.getReadOnlyID.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getReadOnlyID.get>>['error'], null>,
>(options?: Parameters<typeof client.getReadOnlyID.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getReadOnlyID.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetReadOnlyIDQueryKey>
  >({
    queryKey: getGetReadOnlyIDQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getReadOnlyID.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGetReadOnlyID<
  TData = Extract<Awaited<ReturnType<typeof client.getReadOnlyID.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getReadOnlyID.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.getReadOnlyID.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGetReadOnlyIDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.getReadOnlyID.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGetReadOnlyIDQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostGetReadOnlyIDMutationKey() {
  return ['getReadOnlyID', '/getReadOnlyID', 'POST'] as const
}

export function getPostGetReadOnlyIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.getReadOnlyID.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.getReadOnlyID.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.getReadOnlyID.post>[0]
      options?: Parameters<typeof client.getReadOnlyID.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetReadOnlyIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getReadOnlyID.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetReadOnlyID<
  TError = Exclude<Awaited<ReturnType<typeof client.getReadOnlyID.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.getReadOnlyID.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.getReadOnlyID.post>[0]
            options?: Parameters<typeof client.getReadOnlyID.post>[1]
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
    const mutationDefaults = getPostGetReadOnlyIDMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getGetRevisionChangesetQueryKey(
  options?: Parameters<typeof client.getRevisionChangeset.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getRevisionChangeset', '/getRevisionChangeset', keyArgs] as const
}

export function getGetRevisionChangesetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.getRevisionChangeset.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getRevisionChangeset.get>>['error'], null>,
>(options?: Parameters<typeof client.getRevisionChangeset.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getRevisionChangeset.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetRevisionChangesetQueryKey>
  >({
    queryKey: getGetRevisionChangesetQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getRevisionChangeset.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGetRevisionChangeset<
  TData = Extract<
    Awaited<ReturnType<typeof client.getRevisionChangeset.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getRevisionChangeset.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.getRevisionChangeset.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGetRevisionChangesetQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.getRevisionChangeset.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGetRevisionChangesetQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostGetRevisionChangesetMutationKey() {
  return ['getRevisionChangeset', '/getRevisionChangeset', 'POST'] as const
}

export function getPostGetRevisionChangesetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.getRevisionChangeset.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.getRevisionChangeset.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.getRevisionChangeset.post>[0]
      options?: Parameters<typeof client.getRevisionChangeset.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetRevisionChangesetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getRevisionChangeset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetRevisionChangeset<
  TError = Exclude<Awaited<ReturnType<typeof client.getRevisionChangeset.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.getRevisionChangeset.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.getRevisionChangeset.post>[0]
            options?: Parameters<typeof client.getRevisionChangeset.post>[1]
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
    const mutationDefaults = getPostGetRevisionChangesetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getGetRevisionsCountQueryKey(
  options?: Parameters<typeof client.getRevisionsCount.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getRevisionsCount', '/getRevisionsCount', keyArgs] as const
}

export function getGetRevisionsCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.getRevisionsCount.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getRevisionsCount.get>>['error'], null>,
>(options?: Parameters<typeof client.getRevisionsCount.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getRevisionsCount.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetRevisionsCountQueryKey>
  >({
    queryKey: getGetRevisionsCountQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getRevisionsCount.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGetRevisionsCount<
  TData = Extract<
    Awaited<ReturnType<typeof client.getRevisionsCount.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getRevisionsCount.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.getRevisionsCount.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGetRevisionsCountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.getRevisionsCount.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGetRevisionsCountQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostGetRevisionsCountMutationKey() {
  return ['getRevisionsCount', '/getRevisionsCount', 'POST'] as const
}

export function getPostGetRevisionsCountMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.getRevisionsCount.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.getRevisionsCount.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.getRevisionsCount.post>[0]
      options?: Parameters<typeof client.getRevisionsCount.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetRevisionsCountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getRevisionsCount.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetRevisionsCount<
  TError = Exclude<Awaited<ReturnType<typeof client.getRevisionsCount.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.getRevisionsCount.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.getRevisionsCount.post>[0]
            options?: Parameters<typeof client.getRevisionsCount.post>[1]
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
    const mutationDefaults = getPostGetRevisionsCountMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getGetSavedRevisionsCountQueryKey(
  options?: Parameters<typeof client.getSavedRevisionsCount.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getSavedRevisionsCount', '/getSavedRevisionsCount', keyArgs] as const
}

export function getGetSavedRevisionsCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.getSavedRevisionsCount.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getSavedRevisionsCount.get>>['error'], null>,
>(options?: Parameters<typeof client.getSavedRevisionsCount.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getSavedRevisionsCount.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetSavedRevisionsCountQueryKey>
  >({
    queryKey: getGetSavedRevisionsCountQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getSavedRevisionsCount.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGetSavedRevisionsCount<
  TData = Extract<
    Awaited<ReturnType<typeof client.getSavedRevisionsCount.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getSavedRevisionsCount.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.getSavedRevisionsCount.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGetSavedRevisionsCountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.getSavedRevisionsCount.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGetSavedRevisionsCountQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostGetSavedRevisionsCountMutationKey() {
  return ['getSavedRevisionsCount', '/getSavedRevisionsCount', 'POST'] as const
}

export function getPostGetSavedRevisionsCountMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.getSavedRevisionsCount.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.getSavedRevisionsCount.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.getSavedRevisionsCount.post>[0]
      options?: Parameters<typeof client.getSavedRevisionsCount.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetSavedRevisionsCountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getSavedRevisionsCount.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetSavedRevisionsCount<
  TError = Exclude<Awaited<ReturnType<typeof client.getSavedRevisionsCount.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.getSavedRevisionsCount.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.getSavedRevisionsCount.post>[0]
            options?: Parameters<typeof client.getSavedRevisionsCount.post>[1]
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
    const mutationDefaults = getPostGetSavedRevisionsCountMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getGetSessionInfoQueryKey(
  options?: Parameters<typeof client.getSessionInfo.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getSessionInfo', '/getSessionInfo', keyArgs] as const
}

export function getGetSessionInfoQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.getSessionInfo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getSessionInfo.get>>['error'], null>,
>(options?: Parameters<typeof client.getSessionInfo.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getSessionInfo.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetSessionInfoQueryKey>
  >({
    queryKey: getGetSessionInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getSessionInfo.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGetSessionInfo<
  TData = Extract<Awaited<ReturnType<typeof client.getSessionInfo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getSessionInfo.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.getSessionInfo.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGetSessionInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.getSessionInfo.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGetSessionInfoQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostGetSessionInfoMutationKey() {
  return ['getSessionInfo', '/getSessionInfo', 'POST'] as const
}

export function getPostGetSessionInfoMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.getSessionInfo.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.getSessionInfo.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.getSessionInfo.post>[0]
      options?: Parameters<typeof client.getSessionInfo.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetSessionInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getSessionInfo.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetSessionInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.getSessionInfo.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.getSessionInfo.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.getSessionInfo.post>[0]
            options?: Parameters<typeof client.getSessionInfo.post>[1]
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
    const mutationDefaults = getPostGetSessionInfoMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getGetStatsQueryKey() {
  return ['getStats', '/getStats'] as const
}

export function getGetStatsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.getStats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getStats.get>>['error'], null>,
>(options?: Parameters<typeof client.getStats.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getStats.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetStatsQueryKey>
  >({
    queryKey: getGetStatsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getStats.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGetStats<
  TData = Extract<Awaited<ReturnType<typeof client.getStats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getStats.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.getStats.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGetStatsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.getStats.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGetStatsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostGetStatsMutationKey() {
  return ['getStats', '/getStats', 'POST'] as const
}

export function getPostGetStatsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.getStats.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.getStats.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.getStats.post>[0]
      options?: Parameters<typeof client.getStats.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetStatsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getStats.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetStats<
  TError = Exclude<Awaited<ReturnType<typeof client.getStats.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.getStats.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.getStats.post>[0]
            options?: Parameters<typeof client.getStats.post>[1]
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
    const mutationDefaults = getPostGetStatsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getGetTextQueryKey(options?: Parameters<typeof client.getText.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getText', '/getText', keyArgs] as const
}

export function getGetTextQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.getText.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getText.get>>['error'], null>,
>(options?: Parameters<typeof client.getText.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getText.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetTextQueryKey>
  >({
    queryKey: getGetTextQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getText.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGetText<
  TData = Extract<Awaited<ReturnType<typeof client.getText.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getText.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.getText.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGetTextQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.getText.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGetTextQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostGetTextMutationKey() {
  return ['getText', '/getText', 'POST'] as const
}

export function getPostGetTextMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.getText.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.getText.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.getText.post>[0]
      options?: Parameters<typeof client.getText.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetTextMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getText.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetText<
  TError = Exclude<Awaited<ReturnType<typeof client.getText.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.getText.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.getText.post>[0]
            options?: Parameters<typeof client.getText.post>[1]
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
    const mutationDefaults = getPostGetTextMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getListAllGroupsQueryKey() {
  return ['listAllGroups', '/listAllGroups'] as const
}

export function getListAllGroupsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.listAllGroups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listAllGroups.get>>['error'], null>,
>(options?: Parameters<typeof client.listAllGroups.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.listAllGroups.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getListAllGroupsQueryKey>
  >({
    queryKey: getListAllGroupsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.listAllGroups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createListAllGroups<
  TData = Extract<Awaited<ReturnType<typeof client.listAllGroups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listAllGroups.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.listAllGroups.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getListAllGroupsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.listAllGroups.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getListAllGroupsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostListAllGroupsMutationKey() {
  return ['listAllGroups', '/listAllGroups', 'POST'] as const
}

export function getPostListAllGroupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.listAllGroups.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.listAllGroups.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.listAllGroups.post>[0]
      options?: Parameters<typeof client.listAllGroups.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListAllGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.listAllGroups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostListAllGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.listAllGroups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.listAllGroups.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.listAllGroups.post>[0]
            options?: Parameters<typeof client.listAllGroups.post>[1]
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
    const mutationDefaults = getPostListAllGroupsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getListAllPadsQueryKey() {
  return ['listAllPads', '/listAllPads'] as const
}

export function getListAllPadsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.listAllPads.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listAllPads.get>>['error'], null>,
>(options?: Parameters<typeof client.listAllPads.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.listAllPads.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getListAllPadsQueryKey>
  >({
    queryKey: getListAllPadsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.listAllPads.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createListAllPads<
  TData = Extract<Awaited<ReturnType<typeof client.listAllPads.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listAllPads.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.listAllPads.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getListAllPadsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.listAllPads.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getListAllPadsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostListAllPadsMutationKey() {
  return ['listAllPads', '/listAllPads', 'POST'] as const
}

export function getPostListAllPadsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.listAllPads.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.listAllPads.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.listAllPads.post>[0]
      options?: Parameters<typeof client.listAllPads.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListAllPadsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.listAllPads.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostListAllPads<
  TError = Exclude<Awaited<ReturnType<typeof client.listAllPads.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.listAllPads.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.listAllPads.post>[0]
            options?: Parameters<typeof client.listAllPads.post>[1]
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
    const mutationDefaults = getPostListAllPadsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getListAuthorsOfPadQueryKey(
  options?: Parameters<typeof client.listAuthorsOfPad.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listAuthorsOfPad', '/listAuthorsOfPad', keyArgs] as const
}

export function getListAuthorsOfPadQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.listAuthorsOfPad.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listAuthorsOfPad.get>>['error'], null>,
>(options?: Parameters<typeof client.listAuthorsOfPad.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.listAuthorsOfPad.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getListAuthorsOfPadQueryKey>
  >({
    queryKey: getListAuthorsOfPadQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.listAuthorsOfPad.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createListAuthorsOfPad<
  TData = Extract<Awaited<ReturnType<typeof client.listAuthorsOfPad.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listAuthorsOfPad.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.listAuthorsOfPad.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getListAuthorsOfPadQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.listAuthorsOfPad.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getListAuthorsOfPadQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostListAuthorsOfPadMutationKey() {
  return ['listAuthorsOfPad', '/listAuthorsOfPad', 'POST'] as const
}

export function getPostListAuthorsOfPadMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.listAuthorsOfPad.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.listAuthorsOfPad.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.listAuthorsOfPad.post>[0]
      options?: Parameters<typeof client.listAuthorsOfPad.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListAuthorsOfPadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.listAuthorsOfPad.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostListAuthorsOfPad<
  TError = Exclude<Awaited<ReturnType<typeof client.listAuthorsOfPad.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.listAuthorsOfPad.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.listAuthorsOfPad.post>[0]
            options?: Parameters<typeof client.listAuthorsOfPad.post>[1]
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
    const mutationDefaults = getPostListAuthorsOfPadMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getListPadsQueryKey(options?: Parameters<typeof client.listPads.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listPads', '/listPads', keyArgs] as const
}

export function getListPadsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.listPads.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listPads.get>>['error'], null>,
>(options?: Parameters<typeof client.listPads.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.listPads.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getListPadsQueryKey>
  >({
    queryKey: getListPadsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.listPads.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createListPads<
  TData = Extract<Awaited<ReturnType<typeof client.listPads.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listPads.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.listPads.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getListPadsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.listPads.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getListPadsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostListPadsMutationKey() {
  return ['listPads', '/listPads', 'POST'] as const
}

export function getPostListPadsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.listPads.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.listPads.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.listPads.post>[0]
      options?: Parameters<typeof client.listPads.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListPadsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.listPads.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostListPads<
  TError = Exclude<Awaited<ReturnType<typeof client.listPads.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.listPads.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.listPads.post>[0]
            options?: Parameters<typeof client.listPads.post>[1]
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
    const mutationDefaults = getPostListPadsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getListPadsOfAuthorQueryKey(
  options?: Parameters<typeof client.listPadsOfAuthor.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listPadsOfAuthor', '/listPadsOfAuthor', keyArgs] as const
}

export function getListPadsOfAuthorQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.listPadsOfAuthor.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listPadsOfAuthor.get>>['error'], null>,
>(options?: Parameters<typeof client.listPadsOfAuthor.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.listPadsOfAuthor.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getListPadsOfAuthorQueryKey>
  >({
    queryKey: getListPadsOfAuthorQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.listPadsOfAuthor.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createListPadsOfAuthor<
  TData = Extract<Awaited<ReturnType<typeof client.listPadsOfAuthor.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listPadsOfAuthor.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.listPadsOfAuthor.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getListPadsOfAuthorQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.listPadsOfAuthor.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getListPadsOfAuthorQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostListPadsOfAuthorMutationKey() {
  return ['listPadsOfAuthor', '/listPadsOfAuthor', 'POST'] as const
}

export function getPostListPadsOfAuthorMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.listPadsOfAuthor.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.listPadsOfAuthor.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.listPadsOfAuthor.post>[0]
      options?: Parameters<typeof client.listPadsOfAuthor.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListPadsOfAuthorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.listPadsOfAuthor.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostListPadsOfAuthor<
  TError = Exclude<Awaited<ReturnType<typeof client.listPadsOfAuthor.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.listPadsOfAuthor.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.listPadsOfAuthor.post>[0]
            options?: Parameters<typeof client.listPadsOfAuthor.post>[1]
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
    const mutationDefaults = getPostListPadsOfAuthorMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getListSavedRevisionsQueryKey(
  options?: Parameters<typeof client.listSavedRevisions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listSavedRevisions', '/listSavedRevisions', keyArgs] as const
}

export function getListSavedRevisionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.listSavedRevisions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listSavedRevisions.get>>['error'], null>,
>(options?: Parameters<typeof client.listSavedRevisions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.listSavedRevisions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getListSavedRevisionsQueryKey>
  >({
    queryKey: getListSavedRevisionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.listSavedRevisions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createListSavedRevisions<
  TData = Extract<
    Awaited<ReturnType<typeof client.listSavedRevisions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listSavedRevisions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.listSavedRevisions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getListSavedRevisionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.listSavedRevisions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getListSavedRevisionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostListSavedRevisionsMutationKey() {
  return ['listSavedRevisions', '/listSavedRevisions', 'POST'] as const
}

export function getPostListSavedRevisionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.listSavedRevisions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.listSavedRevisions.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.listSavedRevisions.post>[0]
      options?: Parameters<typeof client.listSavedRevisions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListSavedRevisionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.listSavedRevisions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostListSavedRevisions<
  TError = Exclude<Awaited<ReturnType<typeof client.listSavedRevisions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.listSavedRevisions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.listSavedRevisions.post>[0]
            options?: Parameters<typeof client.listSavedRevisions.post>[1]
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
    const mutationDefaults = getPostListSavedRevisionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getListSessionsOfAuthorQueryKey(
  options?: Parameters<typeof client.listSessionsOfAuthor.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listSessionsOfAuthor', '/listSessionsOfAuthor', keyArgs] as const
}

export function getListSessionsOfAuthorQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.listSessionsOfAuthor.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listSessionsOfAuthor.get>>['error'], null>,
>(options?: Parameters<typeof client.listSessionsOfAuthor.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.listSessionsOfAuthor.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getListSessionsOfAuthorQueryKey>
  >({
    queryKey: getListSessionsOfAuthorQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.listSessionsOfAuthor.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createListSessionsOfAuthor<
  TData = Extract<
    Awaited<ReturnType<typeof client.listSessionsOfAuthor.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listSessionsOfAuthor.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.listSessionsOfAuthor.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getListSessionsOfAuthorQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.listSessionsOfAuthor.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getListSessionsOfAuthorQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostListSessionsOfAuthorMutationKey() {
  return ['listSessionsOfAuthor', '/listSessionsOfAuthor', 'POST'] as const
}

export function getPostListSessionsOfAuthorMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.listSessionsOfAuthor.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.listSessionsOfAuthor.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.listSessionsOfAuthor.post>[0]
      options?: Parameters<typeof client.listSessionsOfAuthor.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListSessionsOfAuthorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.listSessionsOfAuthor.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostListSessionsOfAuthor<
  TError = Exclude<Awaited<ReturnType<typeof client.listSessionsOfAuthor.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.listSessionsOfAuthor.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.listSessionsOfAuthor.post>[0]
            options?: Parameters<typeof client.listSessionsOfAuthor.post>[1]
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
    const mutationDefaults = getPostListSessionsOfAuthorMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getListSessionsOfGroupQueryKey(
  options?: Parameters<typeof client.listSessionsOfGroup.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listSessionsOfGroup', '/listSessionsOfGroup', keyArgs] as const
}

export function getListSessionsOfGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.listSessionsOfGroup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listSessionsOfGroup.get>>['error'], null>,
>(options?: Parameters<typeof client.listSessionsOfGroup.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.listSessionsOfGroup.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getListSessionsOfGroupQueryKey>
  >({
    queryKey: getListSessionsOfGroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.listSessionsOfGroup.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createListSessionsOfGroup<
  TData = Extract<
    Awaited<ReturnType<typeof client.listSessionsOfGroup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listSessionsOfGroup.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.listSessionsOfGroup.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getListSessionsOfGroupQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.listSessionsOfGroup.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getListSessionsOfGroupQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostListSessionsOfGroupMutationKey() {
  return ['listSessionsOfGroup', '/listSessionsOfGroup', 'POST'] as const
}

export function getPostListSessionsOfGroupMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.listSessionsOfGroup.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.listSessionsOfGroup.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.listSessionsOfGroup.post>[0]
      options?: Parameters<typeof client.listSessionsOfGroup.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListSessionsOfGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.listSessionsOfGroup.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostListSessionsOfGroup<
  TError = Exclude<Awaited<ReturnType<typeof client.listSessionsOfGroup.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.listSessionsOfGroup.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.listSessionsOfGroup.post>[0]
            options?: Parameters<typeof client.listSessionsOfGroup.post>[1]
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
    const mutationDefaults = getPostListSessionsOfGroupMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMovePadQueryKey(options?: Parameters<typeof client.movePad.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['movePad', '/movePad', keyArgs] as const
}

export function getMovePadQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.movePad.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.movePad.get>>['error'], null>,
>(options?: Parameters<typeof client.movePad.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.movePad.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMovePadQueryKey>
  >({
    queryKey: getMovePadQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.movePad.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMovePad<
  TData = Extract<Awaited<ReturnType<typeof client.movePad.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.movePad.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.movePad.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMovePadQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.movePad.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMovePadQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostMovePadMutationKey() {
  return ['movePad', '/movePad', 'POST'] as const
}

export function getPostMovePadMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.movePad.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.movePad.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.movePad.post>[0]
      options?: Parameters<typeof client.movePad.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMovePadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.movePad.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMovePad<
  TError = Exclude<Awaited<ReturnType<typeof client.movePad.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.movePad.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.movePad.post>[0]
            options?: Parameters<typeof client.movePad.post>[1]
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
    const mutationDefaults = getPostMovePadMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPadUsersQueryKey(options?: Parameters<typeof client.padUsers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['padUsers', '/padUsers', keyArgs] as const
}

export function getPadUsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.padUsers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.padUsers.get>>['error'], null>,
>(options?: Parameters<typeof client.padUsers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.padUsers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPadUsersQueryKey>
  >({
    queryKey: getPadUsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.padUsers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPadUsers<
  TData = Extract<Awaited<ReturnType<typeof client.padUsers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.padUsers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.padUsers.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPadUsersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.padUsers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPadUsersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostPadUsersMutationKey() {
  return ['padUsers', '/padUsers', 'POST'] as const
}

export function getPostPadUsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.padUsers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.padUsers.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.padUsers.post>[0]
      options?: Parameters<typeof client.padUsers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPadUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.padUsers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPadUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.padUsers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.padUsers.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.padUsers.post>[0]
            options?: Parameters<typeof client.padUsers.post>[1]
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
    const mutationDefaults = getPostPadUsersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPadUsersCountQueryKey(options?: Parameters<typeof client.padUsersCount.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['padUsersCount', '/padUsersCount', keyArgs] as const
}

export function getPadUsersCountQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.padUsersCount.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.padUsersCount.get>>['error'], null>,
>(options?: Parameters<typeof client.padUsersCount.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.padUsersCount.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPadUsersCountQueryKey>
  >({
    queryKey: getPadUsersCountQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.padUsersCount.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPadUsersCount<
  TData = Extract<Awaited<ReturnType<typeof client.padUsersCount.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.padUsersCount.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.padUsersCount.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPadUsersCountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.padUsersCount.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPadUsersCountQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostPadUsersCountMutationKey() {
  return ['padUsersCount', '/padUsersCount', 'POST'] as const
}

export function getPostPadUsersCountMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.padUsersCount.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.padUsersCount.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.padUsersCount.post>[0]
      options?: Parameters<typeof client.padUsersCount.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPadUsersCountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.padUsersCount.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPadUsersCount<
  TError = Exclude<Awaited<ReturnType<typeof client.padUsersCount.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.padUsersCount.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.padUsersCount.post>[0]
            options?: Parameters<typeof client.padUsersCount.post>[1]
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
    const mutationDefaults = getPostPadUsersCountMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRestoreRevisionQueryKey(
  options?: Parameters<typeof client.restoreRevision.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['restoreRevision', '/restoreRevision', keyArgs] as const
}

export function getRestoreRevisionQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.restoreRevision.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.restoreRevision.get>>['error'], null>,
>(options?: Parameters<typeof client.restoreRevision.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.restoreRevision.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRestoreRevisionQueryKey>
  >({
    queryKey: getRestoreRevisionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.restoreRevision.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRestoreRevision<
  TData = Extract<Awaited<ReturnType<typeof client.restoreRevision.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.restoreRevision.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.restoreRevision.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getRestoreRevisionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.restoreRevision.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRestoreRevisionQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostRestoreRevisionMutationKey() {
  return ['restoreRevision', '/restoreRevision', 'POST'] as const
}

export function getPostRestoreRevisionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.restoreRevision.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.restoreRevision.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.restoreRevision.post>[0]
      options?: Parameters<typeof client.restoreRevision.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRestoreRevisionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.restoreRevision.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRestoreRevision<
  TError = Exclude<Awaited<ReturnType<typeof client.restoreRevision.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.restoreRevision.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.restoreRevision.post>[0]
            options?: Parameters<typeof client.restoreRevision.post>[1]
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
    const mutationDefaults = getPostRestoreRevisionMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSaveRevisionQueryKey(options?: Parameters<typeof client.saveRevision.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['saveRevision', '/saveRevision', keyArgs] as const
}

export function getSaveRevisionQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.saveRevision.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.saveRevision.get>>['error'], null>,
>(options?: Parameters<typeof client.saveRevision.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.saveRevision.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSaveRevisionQueryKey>
  >({
    queryKey: getSaveRevisionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.saveRevision.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSaveRevision<
  TData = Extract<Awaited<ReturnType<typeof client.saveRevision.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.saveRevision.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.saveRevision.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSaveRevisionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.saveRevision.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSaveRevisionQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostSaveRevisionMutationKey() {
  return ['saveRevision', '/saveRevision', 'POST'] as const
}

export function getPostSaveRevisionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.saveRevision.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.saveRevision.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.saveRevision.post>[0]
      options?: Parameters<typeof client.saveRevision.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSaveRevisionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.saveRevision.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSaveRevision<
  TError = Exclude<Awaited<ReturnType<typeof client.saveRevision.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.saveRevision.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.saveRevision.post>[0]
            options?: Parameters<typeof client.saveRevision.post>[1]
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
    const mutationDefaults = getPostSaveRevisionMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSendClientsMessageQueryKey(
  options?: Parameters<typeof client.sendClientsMessage.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sendClientsMessage', '/sendClientsMessage', keyArgs] as const
}

export function getSendClientsMessageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sendClientsMessage.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sendClientsMessage.get>>['error'], null>,
>(options?: Parameters<typeof client.sendClientsMessage.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sendClientsMessage.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSendClientsMessageQueryKey>
  >({
    queryKey: getSendClientsMessageQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sendClientsMessage.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSendClientsMessage<
  TData = Extract<
    Awaited<ReturnType<typeof client.sendClientsMessage.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sendClientsMessage.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.sendClientsMessage.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSendClientsMessageQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sendClientsMessage.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSendClientsMessageQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostSendClientsMessageMutationKey() {
  return ['sendClientsMessage', '/sendClientsMessage', 'POST'] as const
}

export function getPostSendClientsMessageMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sendClientsMessage.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sendClientsMessage.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.sendClientsMessage.post>[0]
      options?: Parameters<typeof client.sendClientsMessage.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSendClientsMessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sendClientsMessage.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSendClientsMessage<
  TError = Exclude<Awaited<ReturnType<typeof client.sendClientsMessage.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.sendClientsMessage.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.sendClientsMessage.post>[0]
            options?: Parameters<typeof client.sendClientsMessage.post>[1]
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
    const mutationDefaults = getPostSendClientsMessageMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSetHTMLQueryKey(options?: Parameters<typeof client.setHTML.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['setHTML', '/setHTML', keyArgs] as const
}

export function getSetHTMLQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.setHTML.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.setHTML.get>>['error'], null>,
>(options?: Parameters<typeof client.setHTML.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.setHTML.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSetHTMLQueryKey>
  >({
    queryKey: getSetHTMLQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.setHTML.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSetHTML<
  TData = Extract<Awaited<ReturnType<typeof client.setHTML.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.setHTML.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.setHTML.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSetHTMLQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.setHTML.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSetHTMLQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostSetHTMLMutationKey() {
  return ['setHTML', '/setHTML', 'POST'] as const
}

export function getPostSetHTMLMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.setHTML.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.setHTML.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.setHTML.post>[0]
      options?: Parameters<typeof client.setHTML.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSetHTMLMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setHTML.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSetHTML<
  TError = Exclude<Awaited<ReturnType<typeof client.setHTML.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.setHTML.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.setHTML.post>[0]
            options?: Parameters<typeof client.setHTML.post>[1]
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
    const mutationDefaults = getPostSetHTMLMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSetPublicStatusQueryKey(
  options?: Parameters<typeof client.setPublicStatus.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['setPublicStatus', '/setPublicStatus', keyArgs] as const
}

export function getSetPublicStatusQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.setPublicStatus.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.setPublicStatus.get>>['error'], null>,
>(options?: Parameters<typeof client.setPublicStatus.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.setPublicStatus.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSetPublicStatusQueryKey>
  >({
    queryKey: getSetPublicStatusQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.setPublicStatus.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSetPublicStatus<
  TData = Extract<Awaited<ReturnType<typeof client.setPublicStatus.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.setPublicStatus.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.setPublicStatus.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSetPublicStatusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.setPublicStatus.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSetPublicStatusQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostSetPublicStatusMutationKey() {
  return ['setPublicStatus', '/setPublicStatus', 'POST'] as const
}

export function getPostSetPublicStatusMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.setPublicStatus.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.setPublicStatus.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.setPublicStatus.post>[0]
      options?: Parameters<typeof client.setPublicStatus.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSetPublicStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setPublicStatus.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSetPublicStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.setPublicStatus.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.setPublicStatus.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.setPublicStatus.post>[0]
            options?: Parameters<typeof client.setPublicStatus.post>[1]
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
    const mutationDefaults = getPostSetPublicStatusMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSetTextQueryKey(options?: Parameters<typeof client.setText.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['setText', '/setText', keyArgs] as const
}

export function getSetTextQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.setText.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.setText.get>>['error'], null>,
>(options?: Parameters<typeof client.setText.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.setText.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSetTextQueryKey>
  >({
    queryKey: getSetTextQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.setText.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSetText<
  TData = Extract<Awaited<ReturnType<typeof client.setText.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.setText.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.setText.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSetTextQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.setText.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSetTextQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostSetTextMutationKey() {
  return ['setText', '/setText', 'POST'] as const
}

export function getPostSetTextMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.setText.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.setText.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.setText.post>[0]
      options?: Parameters<typeof client.setText.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSetTextMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setText.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSetText<
  TError = Exclude<Awaited<ReturnType<typeof client.setText.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.setText.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.setText.post>[0]
            options?: Parameters<typeof client.setText.post>[1]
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
    const mutationDefaults = getPostSetTextMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
