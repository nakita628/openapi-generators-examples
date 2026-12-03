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

export function getBotsKey() {
  return ['bots'] as const
}

export function getBuiltinsKey() {
  return ['builtins'] as const
}

export function getExportsKey() {
  return ['exports'] as const
}

export function getImportsKey() {
  return ['imports'] as const
}

export function getIntentsKey() {
  return ['intents'] as const
}

export function getMigrationsKey() {
  return ['migrations'] as const
}

export function getSlottypesKey() {
  return ['slottypes'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getPostBotsNameVersionsMutationKey() {
  return ['bots', '/bots/{name}/versions', 'POST'] as const
}

export function getPostBotsNameVersionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bots>['versions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.bots>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bots>['versions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.bots>['versions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.bots>['versions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBotsNameVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bots(params).versions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBotsNameVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bots>['versions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.bots>['versions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.bots>['versions']['post']>[0]
          options?: Parameters<ReturnType<typeof client.bots>['versions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBotsNameVersionsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostIntentsNameVersionsMutationKey() {
  return ['intents', '/intents/{name}/versions', 'POST'] as const
}

export function getPostIntentsNameVersionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.intents>['versions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.intents>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.intents>['versions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.intents>['versions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.intents>['versions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIntentsNameVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.intents(params).versions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIntentsNameVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.intents>['versions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.intents>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.intents>['versions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.intents>['versions']['post']>[0]
          options?: Parameters<ReturnType<typeof client.intents>['versions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIntentsNameVersionsMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSlottypesNameVersionsMutationKey() {
  return ['slottypes', '/slottypes/{name}/versions', 'POST'] as const
}

export function getPostSlottypesNameVersionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.slottypes>['versions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.slottypes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.slottypes>['versions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.slottypes>['versions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.slottypes>['versions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSlottypesNameVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.slottypes(params).versions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSlottypesNameVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.slottypes>['versions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.slottypes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.slottypes>['versions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.slottypes>['versions']['post']>[0]
          options?: Parameters<ReturnType<typeof client.slottypes>['versions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSlottypesNameVersionsMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteBotsNameMutationKey() {
  return ['bots', '/bots/{name}', 'DELETE'] as const
}

export function getDeleteBotsNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bots>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.bots>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.bots>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.bots>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.bots>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBotsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bots(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBotsName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bots>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.bots>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.bots>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.bots>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteBotsNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBotsBotNameAliasesNameQueryKey(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['aliases']>[0],
) {
  return ['bots', '/bots/{botName}/aliases/{name}', params, params2] as const
}

export function getBotsBotNameAliasesNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['aliases']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['aliases']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['aliases']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.bots>['aliases']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['aliases']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBotsBotNameAliasesNameQueryKey>
  >({
    queryKey: getBotsBotNameAliasesNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .bots(params)
        .aliases(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBotsBotNameAliasesName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['aliases']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['aliases']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['aliases']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['aliases']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBotsBotNameAliasesNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.bots>['aliases']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBotsBotNameAliasesNameQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBotsBotNameAliasesName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['aliases']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['aliases']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['aliases']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['aliases']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBotsBotNameAliasesNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.bots>['aliases']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBotsBotNameAliasesNameQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutBotsBotNameAliasesNameMutationKey() {
  return ['bots', '/bots/{botName}/aliases/{name}', 'PUT'] as const
}

export function getPutBotsBotNameAliasesNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['aliases']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['aliases']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['aliases']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.bots>['aliases']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.bots>['aliases']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBotsBotNameAliasesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bots(params).aliases(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBotsBotNameAliasesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['aliases']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['aliases']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['aliases']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.bots>['aliases']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.bots>['aliases']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBotsBotNameAliasesNameMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteBotsBotNameAliasesNameMutationKey() {
  return ['bots', '/bots/{botName}/aliases/{name}', 'DELETE'] as const
}

export function getDeleteBotsBotNameAliasesNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['aliases']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['aliases']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['aliases']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.bots>['aliases']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.bots>['aliases']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBotsBotNameAliasesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bots(params).aliases(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBotsBotNameAliasesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['aliases']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['aliases']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['aliases']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.bots>['aliases']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.bots>['aliases']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteBotsBotNameAliasesNameMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBotsBotNameAliasesAliasNameChannelsNameQueryKey(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['aliases']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['aliases']>['channels']>[0],
) {
  return [
    'bots',
    '/bots/{botName}/aliases/{aliasName}/channels/{name}',
    params,
    params2,
    params3,
  ] as const
}

export function getBotsBotNameAliasesAliasNameChannelsNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.bots>['aliases']>['channels']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.bots>['aliases']>['channels']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['aliases']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['aliases']>['channels']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bots>['aliases']>['channels']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.bots>['aliases']>['channels']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBotsBotNameAliasesAliasNameChannelsNameQueryKey>
  >({
    queryKey: getBotsBotNameAliasesAliasNameChannelsNameQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .bots(params)
        .aliases(params2)
        .channels(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBotsBotNameAliasesAliasNameChannelsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.bots>['aliases']>['channels']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.bots>['aliases']>['channels']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['aliases']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['aliases']>['channels']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.bots>['aliases']>['channels']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBotsBotNameAliasesAliasNameChannelsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.bots>['aliases']>['channels']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBotsBotNameAliasesAliasNameChannelsNameQueryOptions<TData, TError>(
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

export function useSuspenseBotsBotNameAliasesAliasNameChannelsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.bots>['aliases']>['channels']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.bots>['aliases']>['channels']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['aliases']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['aliases']>['channels']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.bots>['aliases']>['channels']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBotsBotNameAliasesAliasNameChannelsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.bots>['aliases']>['channels']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBotsBotNameAliasesAliasNameChannelsNameQueryOptions<TData, TError>(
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

export function getDeleteBotsBotNameAliasesAliasNameChannelsNameMutationKey() {
  return ['bots', '/bots/{botName}/aliases/{aliasName}/channels/{name}', 'DELETE'] as const
}

export function getDeleteBotsBotNameAliasesAliasNameChannelsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.bots>['aliases']>['channels']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['aliases']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['aliases']>['channels']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.bots>['aliases']>['channels']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.bots>['aliases']>['channels']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.bots>['aliases']>['channels']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBotsBotNameAliasesAliasNameChannelsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .bots(params)
        .aliases(params2)
        .channels(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBotsBotNameAliasesAliasNameChannelsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.bots>['aliases']>['channels']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['aliases']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bots>['aliases']>['channels']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['aliases']>['channels']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.bots>['aliases']>['channels']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.bots>['aliases']>['channels']>['delete']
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
  const mutationDefaults = getDeleteBotsBotNameAliasesAliasNameChannelsNameMutationOptions<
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

export function getDeleteBotsNameVersionsVersionMutationKey() {
  return ['bots', '/bots/{name}/versions/{version}', 'DELETE'] as const
}

export function getDeleteBotsNameVersionsVersionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['versions']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['versions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['versions']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.bots>['versions']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.bots>['versions']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBotsNameVersionsVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bots(params).versions(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBotsNameVersionsVersion<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['versions']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['versions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['versions']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.bots>['versions']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.bots>['versions']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteBotsNameVersionsVersionMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteIntentsNameMutationKey() {
  return ['intents', '/intents/{name}', 'DELETE'] as const
}

export function getDeleteIntentsNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.intents>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.intents>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.intents>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.intents>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.intents>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIntentsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.intents(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIntentsName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.intents>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.intents>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.intents>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.intents>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.intents>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteIntentsNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIntentsNameVersionsVersionQueryKey(
  params: Parameters<typeof client.intents>[0],
  params2: Parameters<ReturnType<typeof client.intents>['versions']>[0],
) {
  return ['intents', '/intents/{name}/versions/{version}', params, params2] as const
}

export function getIntentsNameVersionsVersionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.intents>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.intents>['versions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.intents>[0],
  params2: Parameters<ReturnType<typeof client.intents>['versions']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.intents>['versions']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.intents>['versions']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIntentsNameVersionsVersionQueryKey>
  >({
    queryKey: getIntentsNameVersionsVersionQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .intents(params)
        .versions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIntentsNameVersionsVersion<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.intents>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.intents>['versions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.intents>[0],
  params2: Parameters<ReturnType<typeof client.intents>['versions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.intents>['versions']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIntentsNameVersionsVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.intents>['versions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIntentsNameVersionsVersionQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIntentsNameVersionsVersion<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.intents>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.intents>['versions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.intents>[0],
  params2: Parameters<ReturnType<typeof client.intents>['versions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.intents>['versions']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIntentsNameVersionsVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.intents>['versions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIntentsNameVersionsVersionQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteIntentsNameVersionsVersionMutationKey() {
  return ['intents', '/intents/{name}/versions/{version}', 'DELETE'] as const
}

export function getDeleteIntentsNameVersionsVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.intents>['versions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.intents>[0],
  params2: Parameters<ReturnType<typeof client.intents>['versions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.intents>['versions']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.intents>['versions']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.intents>['versions']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIntentsNameVersionsVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.intents(params).versions(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIntentsNameVersionsVersion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.intents>['versions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.intents>[0],
  params2: Parameters<ReturnType<typeof client.intents>['versions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.intents>['versions']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.intents>['versions']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.intents>['versions']>['delete']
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
  const mutationDefaults = getDeleteIntentsNameVersionsVersionMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSlottypesNameMutationKey() {
  return ['slottypes', '/slottypes/{name}', 'DELETE'] as const
}

export function getDeleteSlottypesNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.slottypes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.slottypes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.slottypes>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.slottypes>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.slottypes>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSlottypesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.slottypes(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSlottypesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.slottypes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.slottypes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.slottypes>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.slottypes>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.slottypes>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSlottypesNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSlottypesNameVersionVersionMutationKey() {
  return ['slottypes', '/slottypes/{name}/version/{version}', 'DELETE'] as const
}

export function getDeleteSlottypesNameVersionVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.slottypes>['version']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.slottypes>[0],
  params2: Parameters<ReturnType<typeof client.slottypes>['version']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.slottypes>['version']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.slottypes>['version']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.slottypes>['version']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSlottypesNameVersionVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.slottypes(params).version(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSlottypesNameVersionVersion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.slottypes>['version']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.slottypes>[0],
  params2: Parameters<ReturnType<typeof client.slottypes>['version']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.slottypes>['version']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.slottypes>['version']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.slottypes>['version']>['delete']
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
  const mutationDefaults = getDeleteSlottypesNameVersionVersionMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteBotsBotNameUtterancesUserIdMutationKey() {
  return ['bots', '/bots/{botName}/utterances/{userId}', 'DELETE'] as const
}

export function getDeleteBotsBotNameUtterancesUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.bots>['utterances']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['utterances']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['utterances']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.bots>['utterances']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.bots>['utterances']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBotsBotNameUtterancesUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bots(params).utterances(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBotsBotNameUtterancesUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.bots>['utterances']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['utterances']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['utterances']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.bots>['utterances']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.bots>['utterances']>['delete']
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
  const mutationDefaults = getDeleteBotsBotNameUtterancesUserIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBotsNameVersionsVersionoraliasQueryKey(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['versions']>[0],
) {
  return ['bots', '/bots/{name}/versions/{versionoralias}', params, params2] as const
}

export function getBotsNameVersionsVersionoraliasQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['versions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['versions']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.bots>['versions']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['versions']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBotsNameVersionsVersionoraliasQueryKey>
  >({
    queryKey: getBotsNameVersionsVersionoraliasQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .bots(params)
        .versions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBotsNameVersionsVersionoralias<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['versions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['versions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['versions']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBotsNameVersionsVersionoraliasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.bots>['versions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBotsNameVersionsVersionoraliasQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBotsNameVersionsVersionoralias<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['versions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['versions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['versions']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBotsNameVersionsVersionoraliasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.bots>['versions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBotsNameVersionsVersionoraliasQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBotsBotNameAliasesIndexQueryKey(
  params: Parameters<typeof client.bots>[0],
  options?: Parameters<ReturnType<typeof client.bots>['aliases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bots', '/bots/{botName}/aliases/', params, keyArgs] as const
}

export function getBotsBotNameAliasesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bots>['aliases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bots>['aliases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  options?: Parameters<ReturnType<typeof client.bots>['aliases']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bots>['aliases']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBotsBotNameAliasesIndexQueryKey>
  >({
    queryKey: getBotsBotNameAliasesIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .bots(params)
        .aliases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBotsBotNameAliasesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bots>['aliases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bots>['aliases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.bots>['aliases']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBotsBotNameAliasesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bots>['aliases']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBotsBotNameAliasesIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBotsBotNameAliasesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bots>['aliases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bots>['aliases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.bots>['aliases']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBotsBotNameAliasesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bots>['aliases']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBotsBotNameAliasesIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBotsBotNameAliasesAliasNameChannelsIndexQueryKey(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['aliases']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.bots>['aliases']>['channels']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'bots',
    '/bots/{botName}/aliases/{aliasName}/channels/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getBotsBotNameAliasesAliasNameChannelsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['aliases']>['channels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.bots>['aliases']>['channels']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['aliases']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.bots>['aliases']>['channels']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['aliases']>['channels']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBotsBotNameAliasesAliasNameChannelsIndexQueryKey>
  >({
    queryKey: getBotsBotNameAliasesAliasNameChannelsIndexQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .bots(params)
        .aliases(params2)
        .channels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBotsBotNameAliasesAliasNameChannelsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['aliases']>['channels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.bots>['aliases']>['channels']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['aliases']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.bots>['aliases']>['channels']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBotsBotNameAliasesAliasNameChannelsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.bots>['aliases']>['channels']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBotsBotNameAliasesAliasNameChannelsIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBotsBotNameAliasesAliasNameChannelsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['aliases']>['channels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.bots>['aliases']>['channels']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  params2: Parameters<ReturnType<typeof client.bots>['aliases']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.bots>['aliases']>['channels']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBotsBotNameAliasesAliasNameChannelsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.bots>['aliases']>['channels']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBotsBotNameAliasesAliasNameChannelsIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBotsNameVersionsIndexQueryKey(
  params: Parameters<typeof client.bots>[0],
  options?: Parameters<ReturnType<typeof client.bots>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bots', '/bots/{name}/versions/', params, keyArgs] as const
}

export function getBotsNameVersionsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bots>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bots>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  options?: Parameters<ReturnType<typeof client.bots>['versions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bots>['versions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBotsNameVersionsIndexQueryKey>
  >({
    queryKey: getBotsNameVersionsIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .bots(params)
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBotsNameVersionsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bots>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bots>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.bots>['versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBotsNameVersionsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bots>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBotsNameVersionsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBotsNameVersionsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bots>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bots>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.bots>['versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBotsNameVersionsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bots>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBotsNameVersionsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBotsIndexQueryKey(options?: Parameters<typeof client.bots.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bots', '/bots/', keyArgs] as const
}

export function getBotsIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.bots.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bots.get>>['error'], null>,
>(options?: Parameters<typeof client.bots.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.bots.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBotsIndexQueryKey>
  >({
    queryKey: getBotsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bots.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBotsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.bots.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bots.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.bots.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBotsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bots.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBotsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBotsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.bots.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bots.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.bots.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBotsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bots.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBotsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBuiltinsIntentsSignatureQueryKey(
  params: Parameters<typeof client.builtins.intents>[0],
) {
  return ['builtins', '/builtins/intents/{signature}', params] as const
}

export function getBuiltinsIntentsSignatureQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.builtins.intents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.builtins.intents>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.builtins.intents>[0],
  options?: Parameters<ReturnType<typeof client.builtins.intents>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.builtins.intents>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBuiltinsIntentsSignatureQueryKey>
  >({
    queryKey: getBuiltinsIntentsSignatureQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.builtins
        .intents(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBuiltinsIntentsSignature<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.builtins.intents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.builtins.intents>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.builtins.intents>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.builtins.intents>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBuiltinsIntentsSignatureQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.builtins.intents>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBuiltinsIntentsSignatureQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBuiltinsIntentsSignature<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.builtins.intents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.builtins.intents>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.builtins.intents>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.builtins.intents>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBuiltinsIntentsSignatureQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.builtins.intents>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBuiltinsIntentsSignatureQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBuiltinsIntentsIndexQueryKey(
  options?: Parameters<typeof client.builtins.intents.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['builtins', '/builtins/intents/', keyArgs] as const
}

export function getBuiltinsIntentsIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.builtins.intents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.builtins.intents.get>>['error'], null>,
>(options?: Parameters<typeof client.builtins.intents.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.builtins.intents.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBuiltinsIntentsIndexQueryKey>
  >({
    queryKey: getBuiltinsIntentsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.builtins.intents.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBuiltinsIntentsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.builtins.intents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.builtins.intents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.builtins.intents.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBuiltinsIntentsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.builtins.intents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBuiltinsIntentsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBuiltinsIntentsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.builtins.intents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.builtins.intents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.builtins.intents.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBuiltinsIntentsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.builtins.intents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBuiltinsIntentsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBuiltinsSlottypesIndexQueryKey(
  options?: Parameters<typeof client.builtins.slottypes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['builtins', '/builtins/slottypes/', keyArgs] as const
}

export function getBuiltinsSlottypesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.builtins.slottypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.builtins.slottypes.get>>['error'], null>,
>(options?: Parameters<typeof client.builtins.slottypes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.builtins.slottypes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBuiltinsSlottypesIndexQueryKey>
  >({
    queryKey: getBuiltinsSlottypesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.builtins.slottypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBuiltinsSlottypesIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.builtins.slottypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.builtins.slottypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.builtins.slottypes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBuiltinsSlottypesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.builtins.slottypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBuiltinsSlottypesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBuiltinsSlottypesIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.builtins.slottypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.builtins.slottypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.builtins.slottypes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBuiltinsSlottypesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.builtins.slottypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBuiltinsSlottypesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getExportsNameVersionResourceTypeExportTypeQueryKey(
  options: Parameters<(typeof client.exports)['#name&version&resourceType&exportType']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['exports', '/exports/#name&version&resourceType&exportType', keyArgs] as const
}

export function getExportsNameVersionResourceTypeExportTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.exports)['#name&version&resourceType&exportType']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.exports)['#name&version&resourceType&exportType']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client.exports)['#name&version&resourceType&exportType']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.exports)['#name&version&resourceType&exportType']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getExportsNameVersionResourceTypeExportTypeQueryKey>
  >({
    queryKey: getExportsNameVersionResourceTypeExportTypeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.exports['#name&version&resourceType&exportType'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useExportsNameVersionResourceTypeExportType<
  TData = Extract<
    Awaited<ReturnType<(typeof client.exports)['#name&version&resourceType&exportType']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.exports)['#name&version&resourceType&exportType']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.exports)['#name&version&resourceType&exportType']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportsNameVersionResourceTypeExportTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.exports)['#name&version&resourceType&exportType']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getExportsNameVersionResourceTypeExportTypeQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseExportsNameVersionResourceTypeExportType<
  TData = Extract<
    Awaited<ReturnType<(typeof client.exports)['#name&version&resourceType&exportType']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.exports)['#name&version&resourceType&exportType']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.exports)['#name&version&resourceType&exportType']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportsNameVersionResourceTypeExportTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.exports)['#name&version&resourceType&exportType']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getExportsNameVersionResourceTypeExportTypeQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getImportsImportIdQueryKey(params: Parameters<typeof client.imports>[0]) {
  return ['imports', '/imports/{importId}', params] as const
}

export function getImportsImportIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.imports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.imports>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.imports>[0],
  options?: Parameters<ReturnType<typeof client.imports>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.imports>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getImportsImportIdQueryKey>
  >({
    queryKey: getImportsImportIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .imports(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useImportsImportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.imports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.imports>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.imports>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.imports>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getImportsImportIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.imports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getImportsImportIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseImportsImportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.imports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.imports>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.imports>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.imports>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getImportsImportIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.imports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getImportsImportIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getIntentsNameVersionsIndexQueryKey(
  params: Parameters<typeof client.intents>[0],
  options?: Parameters<ReturnType<typeof client.intents>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['intents', '/intents/{name}/versions/', params, keyArgs] as const
}

export function getIntentsNameVersionsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.intents>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.intents>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.intents>[0],
  options?: Parameters<ReturnType<typeof client.intents>['versions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.intents>['versions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIntentsNameVersionsIndexQueryKey>
  >({
    queryKey: getIntentsNameVersionsIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .intents(params)
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIntentsNameVersionsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.intents>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.intents>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.intents>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.intents>['versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIntentsNameVersionsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.intents>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIntentsNameVersionsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIntentsNameVersionsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.intents>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.intents>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.intents>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.intents>['versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIntentsNameVersionsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.intents>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIntentsNameVersionsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getIntentsIndexQueryKey(options?: Parameters<typeof client.intents.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['intents', '/intents/', keyArgs] as const
}

export function getIntentsIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.intents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.intents.get>>['error'], null>,
>(options?: Parameters<typeof client.intents.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.intents.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIntentsIndexQueryKey>
  >({
    queryKey: getIntentsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.intents.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIntentsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.intents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.intents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.intents.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIntentsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.intents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIntentsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIntentsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.intents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.intents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.intents.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIntentsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.intents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIntentsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMigrationsMigrationIdQueryKey(params: Parameters<typeof client.migrations>[0]) {
  return ['migrations', '/migrations/{migrationId}', params] as const
}

export function getMigrationsMigrationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.migrations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.migrations>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.migrations>[0],
  options?: Parameters<ReturnType<typeof client.migrations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.migrations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMigrationsMigrationIdQueryKey>
  >({
    queryKey: getMigrationsMigrationIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .migrations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMigrationsMigrationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.migrations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.migrations>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.migrations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.migrations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMigrationsMigrationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.migrations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMigrationsMigrationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMigrationsMigrationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.migrations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.migrations>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.migrations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.migrations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMigrationsMigrationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.migrations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMigrationsMigrationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMigrationsQueryKey(options?: Parameters<typeof client.migrations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['migrations', '/migrations', keyArgs] as const
}

export function getMigrationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.migrations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.migrations.get>>['error'], null>,
>(options?: Parameters<typeof client.migrations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.migrations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMigrationsQueryKey>
  >({
    queryKey: getMigrationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.migrations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMigrations<
  TData = Extract<Awaited<ReturnType<typeof client.migrations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.migrations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.migrations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMigrationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.migrations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMigrationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMigrations<
  TData = Extract<Awaited<ReturnType<typeof client.migrations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.migrations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.migrations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMigrationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.migrations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMigrationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostMigrationsMutationKey() {
  return ['migrations', '/migrations', 'POST'] as const
}

export function getPostMigrationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.migrations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.migrations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.migrations.post>[0]
      options?: Parameters<typeof client.migrations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMigrationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.migrations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMigrations<
  TError = Exclude<Awaited<ReturnType<typeof client.migrations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.migrations.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.migrations.post>[0]
          options?: Parameters<typeof client.migrations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMigrationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSlottypesNameVersionsVersionQueryKey(
  params: Parameters<typeof client.slottypes>[0],
  params2: Parameters<ReturnType<typeof client.slottypes>['versions']>[0],
) {
  return ['slottypes', '/slottypes/{name}/versions/{version}', params, params2] as const
}

export function getSlottypesNameVersionsVersionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.slottypes>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.slottypes>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.slottypes>[0],
  params2: Parameters<ReturnType<typeof client.slottypes>['versions']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.slottypes>['versions']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.slottypes>['versions']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSlottypesNameVersionsVersionQueryKey>
  >({
    queryKey: getSlottypesNameVersionsVersionQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .slottypes(params)
        .versions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSlottypesNameVersionsVersion<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.slottypes>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.slottypes>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.slottypes>[0],
  params2: Parameters<ReturnType<typeof client.slottypes>['versions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.slottypes>['versions']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSlottypesNameVersionsVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.slottypes>['versions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSlottypesNameVersionsVersionQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSlottypesNameVersionsVersion<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.slottypes>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.slottypes>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.slottypes>[0],
  params2: Parameters<ReturnType<typeof client.slottypes>['versions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.slottypes>['versions']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSlottypesNameVersionsVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.slottypes>['versions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSlottypesNameVersionsVersionQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSlottypesNameVersionsIndexQueryKey(
  params: Parameters<typeof client.slottypes>[0],
  options?: Parameters<ReturnType<typeof client.slottypes>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['slottypes', '/slottypes/{name}/versions/', params, keyArgs] as const
}

export function getSlottypesNameVersionsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.slottypes>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.slottypes>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.slottypes>[0],
  options?: Parameters<ReturnType<typeof client.slottypes>['versions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.slottypes>['versions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSlottypesNameVersionsIndexQueryKey>
  >({
    queryKey: getSlottypesNameVersionsIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .slottypes(params)
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSlottypesNameVersionsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.slottypes>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.slottypes>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.slottypes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.slottypes>['versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSlottypesNameVersionsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.slottypes>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSlottypesNameVersionsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSlottypesNameVersionsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.slottypes>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.slottypes>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.slottypes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.slottypes>['versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSlottypesNameVersionsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.slottypes>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSlottypesNameVersionsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSlottypesIndexQueryKey(options?: Parameters<typeof client.slottypes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['slottypes', '/slottypes/', keyArgs] as const
}

export function getSlottypesIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.slottypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.slottypes.get>>['error'], null>,
>(options?: Parameters<typeof client.slottypes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.slottypes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSlottypesIndexQueryKey>
  >({
    queryKey: getSlottypesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.slottypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSlottypesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.slottypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.slottypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.slottypes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSlottypesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.slottypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSlottypesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSlottypesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.slottypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.slottypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.slottypes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSlottypesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.slottypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSlottypesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBotsBotnameUtterancesViewAggregationBotVersionsStatusTypeQueryKey(
  params: Parameters<typeof client.bots>[0],
  options: Parameters<
    ReturnType<typeof client.bots>['utterances#view=aggregation&bot_versions&status_type']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'bots',
    '/bots/{botname}/utterances#view=aggregation&bot_versions&status_type',
    params,
    keyArgs,
  ] as const
}

export function getBotsBotnameUtterancesViewAggregationBotVersionsStatusTypeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.bots
        >['utterances#view=aggregation&bot_versions&status_type']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.bots
        >['utterances#view=aggregation&bot_versions&status_type']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  options: Parameters<
    ReturnType<typeof client.bots>['utterances#view=aggregation&bot_versions&status_type']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.bots
          >['utterances#view=aggregation&bot_versions&status_type']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBotsBotnameUtterancesViewAggregationBotVersionsStatusTypeQueryKey>
  >({
    queryKey: getBotsBotnameUtterancesViewAggregationBotVersionsStatusTypeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .bots(params)
        ['utterances#view=aggregation&bot_versions&status_type'].get({
          ...options,
          fetch: { ...options.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function useBotsBotnameUtterancesViewAggregationBotVersionsStatusType<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.bots
        >['utterances#view=aggregation&bot_versions&status_type']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.bots
        >['utterances#view=aggregation&bot_versions&status_type']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.bots
              >['utterances#view=aggregation&bot_versions&status_type']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBotsBotnameUtterancesViewAggregationBotVersionsStatusTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.bots>['utterances#view=aggregation&bot_versions&status_type']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getBotsBotnameUtterancesViewAggregationBotVersionsStatusTypeQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBotsBotnameUtterancesViewAggregationBotVersionsStatusType<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.bots
        >['utterances#view=aggregation&bot_versions&status_type']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.bots
        >['utterances#view=aggregation&bot_versions&status_type']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.bots
              >['utterances#view=aggregation&bot_versions&status_type']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBotsBotnameUtterancesViewAggregationBotVersionsStatusTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.bots>['utterances#view=aggregation&bot_versions&status_type']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getBotsBotnameUtterancesViewAggregationBotVersionsStatusTypeQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTagsResourceArnQueryKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{resourceArn}', params] as const
}

export function getTagsResourceArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTagsResourceArnQueryKey>
  >({
    queryKey: getTagsResourceArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTagsResourceArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTagsResourceArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTagsResourceArnMutationKey() {
  return ['tags', '/tags/{resourceArn}', 'POST'] as const
}

export function getPostTagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tags>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tags>['post']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tags>['post']>[0]
          options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTagsResourceArnMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutBotsNameVersionsLATESTMutationKey() {
  return ['bots', '/bots/{name}/versions/$LATEST', 'PUT'] as const
}

export function getPutBotsNameVersionsLATESTMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bots>['versions']['$LATEST']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.bots>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bots>['versions']['$LATEST']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.bots>['versions']['$LATEST']['put']>[0]
      options?: Parameters<ReturnType<typeof client.bots>['versions']['$LATEST']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBotsNameVersionsLATESTMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bots(params).versions.$LATEST.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBotsNameVersionsLATEST<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bots>['versions']['$LATEST']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.bots>['versions']['$LATEST']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.bots>['versions']['$LATEST']['put']>[0]
          options?: Parameters<ReturnType<typeof client.bots>['versions']['$LATEST']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBotsNameVersionsLATESTMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutIntentsNameVersionsLATESTMutationKey() {
  return ['intents', '/intents/{name}/versions/$LATEST', 'PUT'] as const
}

export function getPutIntentsNameVersionsLATESTMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.intents>['versions']['$LATEST']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.intents>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.intents>['versions']['$LATEST']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.intents>['versions']['$LATEST']['put']>[0]
      options?: Parameters<ReturnType<typeof client.intents>['versions']['$LATEST']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIntentsNameVersionsLATESTMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.intents(params).versions.$LATEST.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutIntentsNameVersionsLATEST<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.intents>['versions']['$LATEST']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.intents>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.intents>['versions']['$LATEST']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.intents>['versions']['$LATEST']['put']>[0]
          options?: Parameters<ReturnType<typeof client.intents>['versions']['$LATEST']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutIntentsNameVersionsLATESTMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutSlottypesNameVersionsLATESTMutationKey() {
  return ['slottypes', '/slottypes/{name}/versions/$LATEST', 'PUT'] as const
}

export function getPutSlottypesNameVersionsLATESTMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.slottypes>['versions']['$LATEST']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.slottypes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.slottypes>['versions']['$LATEST']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.slottypes>['versions']['$LATEST']['put']>[0]
      options?: Parameters<ReturnType<typeof client.slottypes>['versions']['$LATEST']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSlottypesNameVersionsLATESTMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.slottypes(params).versions.$LATEST.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSlottypesNameVersionsLATEST<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.slottypes>['versions']['$LATEST']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.slottypes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.slottypes>['versions']['$LATEST']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.slottypes>['versions']['$LATEST']['put']>[0]
          options?: Parameters<ReturnType<typeof client.slottypes>['versions']['$LATEST']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSlottypesNameVersionsLATESTMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostImportsIndexMutationKey() {
  return ['imports', '/imports/', 'POST'] as const
}

export function getPostImportsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.imports.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.imports.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.imports.post>[0]
      options?: Parameters<typeof client.imports.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostImportsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.imports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostImportsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.imports.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.imports.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.imports.post>[0]
          options?: Parameters<typeof client.imports.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostImportsIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
