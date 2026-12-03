import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
import { client } from '../lib'

export function getBotKey() {
  return ['bot'] as const
}

export function getPostBotBotNameAliasBotAliasUserUserIdSessionMutationKey() {
  return ['bot', '/bot/{botName}/alias/{botAlias}/user/{userId}/session', 'POST'] as const
}

export function getPostBotBotNameAliasBotAliasUserUserIdSessionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>['session']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bot>[0],
  params2: Parameters<ReturnType<typeof client.bot>['alias']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>['session']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>['session']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>['session']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBotBotNameAliasBotAliasUserUserIdSessionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .bot(params)
        .alias(params2)
        .user(params3)
        .session.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBotBotNameAliasBotAliasUserUserIdSession<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>['session']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bot>[0],
  params2: Parameters<ReturnType<typeof client.bot>['alias']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.bot>['alias']>['user']
              >['session']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.bot>['alias']>['user']
            >['session']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.bot>['alias']>['user']
            >['session']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBotBotNameAliasBotAliasUserUserIdSessionMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteBotBotNameAliasBotAliasUserUserIdSessionMutationKey() {
  return ['bot', '/bot/{botName}/alias/{botAlias}/user/{userId}/session', 'DELETE'] as const
}

export function getDeleteBotBotNameAliasBotAliasUserUserIdSessionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>['session']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bot>[0],
  params2: Parameters<ReturnType<typeof client.bot>['alias']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bot>['alias']>['user']
          >['session']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>['session']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>['session']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBotBotNameAliasBotAliasUserUserIdSessionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .bot(params)
        .alias(params2)
        .user(params3)
        .session.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBotBotNameAliasBotAliasUserUserIdSession<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>['session']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bot>[0],
  params2: Parameters<ReturnType<typeof client.bot>['alias']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.bot>['alias']>['user']
              >['session']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.bot>['alias']>['user']
            >['session']['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.bot>['alias']>['user']
            >['session']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteBotBotNameAliasBotAliasUserUserIdSessionMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBotBotNameAliasBotAliasUserUserIdSessionIndexQueryKey(
  params: Parameters<typeof client.bot>[0],
  params2: Parameters<ReturnType<typeof client.bot>['alias']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>['session']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'bot',
    '/bot/{botName}/alias/{botAlias}/user/{userId}/session/',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getBotBotNameAliasBotAliasUserUserIdSessionIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>['session']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>['session']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bot>[0],
  params2: Parameters<ReturnType<typeof client.bot>['alias']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>['session']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>['session']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBotBotNameAliasBotAliasUserUserIdSessionIndexQueryKey>
  >({
    queryKey: getBotBotNameAliasBotAliasUserUserIdSessionIndexQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .bot(params)
        .alias(params2)
        .user(params3)
        .session.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBotBotNameAliasBotAliasUserUserIdSessionIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>['session']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>['session']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bot>[0],
  params2: Parameters<ReturnType<typeof client.bot>['alias']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.bot>['alias']>['user']
              >['session']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBotBotNameAliasBotAliasUserUserIdSessionIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>['session']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBotBotNameAliasBotAliasUserUserIdSessionIndexQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBotBotNameAliasBotAliasUserUserIdSessionIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>['session']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>['session']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bot>[0],
  params2: Parameters<ReturnType<typeof client.bot>['alias']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.bot>['alias']>['user']
              >['session']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBotBotNameAliasBotAliasUserUserIdSessionIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>['session']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBotBotNameAliasBotAliasUserUserIdSessionIndexQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostBotBotNameAliasBotAliasUserUserIdContentContentTypeMutationKey() {
  return [
    'bot',
    '/bot/{botName}/alias/{botAlias}/user/{userId}/content#Content-Type',
    'POST',
  ] as const
}

export function getPostBotBotNameAliasBotAliasUserUserIdContentContentTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.bot>['alias']>['user']
        >['content#Content-Type']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bot>[0],
  params2: Parameters<ReturnType<typeof client.bot>['alias']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.bot>['alias']>['user']
          >['content#Content-Type']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.bot>['alias']>['user']
        >['content#Content-Type']['post']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.bot>['alias']>['user']
        >['content#Content-Type']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBotBotNameAliasBotAliasUserUserIdContentContentTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .bot(params)
        .alias(params2)
        .user(params3)
        ['content#Content-Type'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBotBotNameAliasBotAliasUserUserIdContentContentType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.bot>['alias']>['user']
        >['content#Content-Type']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bot>[0],
  params2: Parameters<ReturnType<typeof client.bot>['alias']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.bot>['alias']>['user']
              >['content#Content-Type']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.bot>['alias']>['user']
            >['content#Content-Type']['post']
          >[0]
          options: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.bot>['alias']>['user']
            >['content#Content-Type']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostBotBotNameAliasBotAliasUserUserIdContentContentTypeMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBotBotNameAliasBotAliasUserUserIdTextMutationKey() {
  return ['bot', '/bot/{botName}/alias/{botAlias}/user/{userId}/text', 'POST'] as const
}

export function getPostBotBotNameAliasBotAliasUserUserIdTextMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>['text']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bot>[0],
  params2: Parameters<ReturnType<typeof client.bot>['alias']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>['text']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>['text']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>['text']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBotBotNameAliasBotAliasUserUserIdTextMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .bot(params)
        .alias(params2)
        .user(params3)
        .text.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBotBotNameAliasBotAliasUserUserIdText<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>['text']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bot>[0],
  params2: Parameters<ReturnType<typeof client.bot>['alias']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>['text']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>['text']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.bot>['alias']>['user']>['text']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBotBotNameAliasBotAliasUserUserIdTextMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
