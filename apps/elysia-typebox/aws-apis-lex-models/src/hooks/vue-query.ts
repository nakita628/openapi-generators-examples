import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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
>(params: MaybeRefOrGetter<Parameters<typeof client.bots>[0]>) {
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
      const { data, error } = await client.bots(toValue(params)).versions.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.bots>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.intents>[0]>) {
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
      const { data, error } = await client.intents(toValue(params)).versions.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.intents>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.slottypes>[0]>) {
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
      const { data, error } = await client.slottypes(toValue(params)).versions.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.slottypes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.bots>[0]>) {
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
      const { data, error } = await client.bots(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBotsName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bots>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bots>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.bots>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bots>['aliases']>[0]>,
) {
  return ['bots', '/bots/{botName}/aliases/{name}', toValue(params), toValue(params2)] as const
}

export function getBotsBotNameAliasesNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bots>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bots>['aliases']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.bots>['aliases']>['get']>[0],
) {
  return {
    queryKey: computed(() => getBotsBotNameAliasesNameQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .bots(toValue(params))
        .aliases(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.bots>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bots>['aliases']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['aliases']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['aliases']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBotsBotNameAliasesNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBotsBotNameAliasesNameQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .bots(toValue(params))
          .aliases(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.bots>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bots>['aliases']>[0]>,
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
      const { data, error } = await client
        .bots(toValue(params))
        .aliases(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.bots>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bots>['aliases']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.bots>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bots>['aliases']>[0]>,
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
      const { data, error } = await client
        .bots(toValue(params))
        .aliases(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.bots>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bots>['aliases']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.bots>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bots>['aliases']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.bots>['aliases']>['channels']>[0]
  >,
) {
  return [
    'bots',
    '/bots/{botName}/aliases/{aliasName}/channels/{name}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getBotsBotNameAliasesAliasNameChannelsNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bots>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bots>['aliases']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.bots>['aliases']>['channels']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bots>['aliases']>['channels']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getBotsBotNameAliasesAliasNameChannelsNameQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .bots(toValue(params))
        .aliases(toValue(params2))
        .channels(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.bots>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bots>['aliases']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.bots>['aliases']>['channels']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.bots>['aliases']>['channels']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBotsBotNameAliasesAliasNameChannelsNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getBotsBotNameAliasesAliasNameChannelsNameQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .bots(toValue(params))
          .aliases(toValue(params2))
          .channels(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.bots>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bots>['aliases']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.bots>['aliases']>['channels']>[0]
  >,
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
        .bots(toValue(params))
        .aliases(toValue(params2))
        .channels(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.bots>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bots>['aliases']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.bots>['aliases']>['channels']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['aliases']>['channels']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.bots>['aliases']>['channels']
              >['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.bots>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bots>['versions']>[0]>,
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
      const { data, error } = await client
        .bots(toValue(params))
        .versions(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.bots>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bots>['versions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['versions']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.bots>['versions']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.bots>['versions']>['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.intents>[0]>) {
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
      const { data, error } = await client.intents(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIntentsName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.intents>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.intents>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.intents>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.intents>['versions']>[0]>,
) {
  return [
    'intents',
    '/intents/{name}/versions/{version}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getIntentsNameVersionsVersionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.intents>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.intents>['versions']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.intents>['versions']>['get']>[0],
) {
  return {
    queryKey: computed(() => getIntentsNameVersionsVersionQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .intents(toValue(params))
        .versions(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.intents>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.intents>['versions']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.intents>['versions']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.intents>['versions']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIntentsNameVersionsVersionQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getIntentsNameVersionsVersionQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .intents(toValue(params))
          .versions(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.intents>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.intents>['versions']>[0]>,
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
      const { data, error } = await client
        .intents(toValue(params))
        .versions(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.intents>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.intents>['versions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.intents>['versions']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.intents>['versions']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.intents>['versions']>['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.slottypes>[0]>) {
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
      const { data, error } = await client.slottypes(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.slottypes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.slottypes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.slottypes>['version']>[0]>,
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
      const { data, error } = await client
        .slottypes(toValue(params))
        .version(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.slottypes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.slottypes>['version']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.slottypes>['version']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.slottypes>['version']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.slottypes>['version']>['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.bots>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bots>['utterances']>[0]>,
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
      const { data, error } = await client
        .bots(toValue(params))
        .utterances(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.bots>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bots>['utterances']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.bots>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bots>['versions']>[0]>,
) {
  return [
    'bots',
    '/bots/{name}/versions/{versionoralias}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getBotsNameVersionsVersionoraliasQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bots>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bots>['versions']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.bots>['versions']>['get']>[0],
) {
  return {
    queryKey: computed(() => getBotsNameVersionsVersionoraliasQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .bots(toValue(params))
        .versions(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.bots>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bots>['versions']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['versions']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.bots>['versions']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBotsNameVersionsVersionoraliasQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBotsNameVersionsVersionoraliasQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .bots(toValue(params))
          .versions(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBotsBotNameAliasesIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bots>[0]>,
  options?: Parameters<ReturnType<typeof client.bots>['aliases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bots', '/bots/{botName}/aliases/', toValue(params), keyArgs] as const
}

export function getBotsBotNameAliasesIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bots>[0]>,
  options?: Parameters<ReturnType<typeof client.bots>['aliases']['get']>[0],
) {
  return {
    queryKey: computed(() => getBotsBotNameAliasesIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .bots(toValue(params))
        .aliases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.bots>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bots>['aliases']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bots>['aliases']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBotsBotNameAliasesIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBotsBotNameAliasesIndexQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .bots(toValue(params))
          .aliases.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBotsBotNameAliasesAliasNameChannelsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bots>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bots>['aliases']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.bots>['aliases']>['channels']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'bots',
    '/bots/{botName}/aliases/{aliasName}/channels/',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getBotsBotNameAliasesAliasNameChannelsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bots>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bots>['aliases']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.bots>['aliases']>['channels']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getBotsBotNameAliasesAliasNameChannelsIndexQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .bots(toValue(params))
        .aliases(toValue(params2))
        .channels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.bots>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bots>['aliases']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.bots>['aliases']>['channels']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.bots>['aliases']>['channels']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBotsBotNameAliasesAliasNameChannelsIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getBotsBotNameAliasesAliasNameChannelsIndexQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .bots(toValue(params))
          .aliases(toValue(params2))
          .channels.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBotsNameVersionsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bots>[0]>,
  options?: Parameters<ReturnType<typeof client.bots>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bots', '/bots/{name}/versions/', toValue(params), keyArgs] as const
}

export function getBotsNameVersionsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bots>[0]>,
  options?: Parameters<ReturnType<typeof client.bots>['versions']['get']>[0],
) {
  return {
    queryKey: computed(() => getBotsNameVersionsIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .bots(toValue(params))
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.bots>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bots>['versions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bots>['versions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBotsNameVersionsIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBotsNameVersionsIndexQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .bots(toValue(params))
          .versions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBotsIndexQueryKey(options?: Parameters<typeof client.bots.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bots', '/bots/', keyArgs] as const
}

export function getBotsIndexQueryOptions(options?: Parameters<typeof client.bots.get>[0]) {
  return {
    queryKey: getBotsIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bots.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBotsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.bots.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bots.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.bots.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.bots.get>>, { error: null }>['data'],
          ReturnType<typeof getBotsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bots.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBotsIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bots.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBuiltinsIntentsSignatureQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.builtins.intents>[0]>,
) {
  return ['builtins', '/builtins/intents/{signature}', toValue(params)] as const
}

export function getBuiltinsIntentsSignatureQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.builtins.intents>[0]>,
  options?: Parameters<ReturnType<typeof client.builtins.intents>['get']>[0],
) {
  return {
    queryKey: computed(() => getBuiltinsIntentsSignatureQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.builtins
        .intents(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.builtins.intents>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.builtins.intents>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.builtins.intents>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBuiltinsIntentsSignatureQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBuiltinsIntentsSignatureQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.builtins
          .intents(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getBuiltinsIntentsIndexQueryOptions(
  options?: Parameters<typeof client.builtins.intents.get>[0],
) {
  return {
    queryKey: getBuiltinsIntentsIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.builtins.intents.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBuiltinsIntentsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.builtins.intents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.builtins.intents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.builtins.intents.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.builtins.intents.get>>, { error: null }>['data'],
          ReturnType<typeof getBuiltinsIntentsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.builtins.intents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBuiltinsIntentsIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.builtins.intents.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBuiltinsSlottypesIndexQueryKey(
  options?: Parameters<typeof client.builtins.slottypes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['builtins', '/builtins/slottypes/', keyArgs] as const
}

export function getBuiltinsSlottypesIndexQueryOptions(
  options?: Parameters<typeof client.builtins.slottypes.get>[0],
) {
  return {
    queryKey: getBuiltinsSlottypesIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.builtins.slottypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.builtins.slottypes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.builtins.slottypes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBuiltinsSlottypesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.builtins.slottypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBuiltinsSlottypesIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.builtins.slottypes.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getExportsNameVersionResourceTypeExportTypeQueryKey(
  options: Parameters<(typeof client.exports)['#name&version&resourceType&exportType']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['exports', '/exports/#name&version&resourceType&exportType', keyArgs] as const
}

export function getExportsNameVersionResourceTypeExportTypeQueryOptions(
  options: Parameters<(typeof client.exports)['#name&version&resourceType&exportType']['get']>[0],
) {
  return {
    queryKey: getExportsNameVersionResourceTypeExportTypeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.exports['#name&version&resourceType&exportType'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.exports)['#name&version&resourceType&exportType']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.exports)['#name&version&resourceType&exportType']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getExportsNameVersionResourceTypeExportTypeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getExportsNameVersionResourceTypeExportTypeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.exports['#name&version&resourceType&exportType'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getImportsImportIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.imports>[0]>,
) {
  return ['imports', '/imports/{importId}', toValue(params)] as const
}

export function getImportsImportIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.imports>[0]>,
  options?: Parameters<ReturnType<typeof client.imports>['get']>[0],
) {
  return {
    queryKey: computed(() => getImportsImportIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .imports(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useImportsImportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.imports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.imports>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.imports>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.imports>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.imports>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getImportsImportIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.imports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getImportsImportIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .imports(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getIntentsNameVersionsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.intents>[0]>,
  options?: Parameters<ReturnType<typeof client.intents>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['intents', '/intents/{name}/versions/', toValue(params), keyArgs] as const
}

export function getIntentsNameVersionsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.intents>[0]>,
  options?: Parameters<ReturnType<typeof client.intents>['versions']['get']>[0],
) {
  return {
    queryKey: computed(() => getIntentsNameVersionsIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .intents(toValue(params))
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.intents>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.intents>['versions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.intents>['versions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIntentsNameVersionsIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getIntentsNameVersionsIndexQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .intents(toValue(params))
          .versions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getIntentsIndexQueryKey(options?: Parameters<typeof client.intents.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['intents', '/intents/', keyArgs] as const
}

export function getIntentsIndexQueryOptions(options?: Parameters<typeof client.intents.get>[0]) {
  return {
    queryKey: getIntentsIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.intents.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useIntentsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.intents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.intents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.intents.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.intents.get>>, { error: null }>['data'],
          ReturnType<typeof getIntentsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.intents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIntentsIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.intents.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMigrationsMigrationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.migrations>[0]>,
) {
  return ['migrations', '/migrations/{migrationId}', toValue(params)] as const
}

export function getMigrationsMigrationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.migrations>[0]>,
  options?: Parameters<ReturnType<typeof client.migrations>['get']>[0],
) {
  return {
    queryKey: computed(() => getMigrationsMigrationIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .migrations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMigrationsMigrationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.migrations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.migrations>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.migrations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.migrations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.migrations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMigrationsMigrationIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMigrationsMigrationIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .migrations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMigrationsQueryKey(options?: Parameters<typeof client.migrations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['migrations', '/migrations', keyArgs] as const
}

export function getMigrationsQueryOptions(options?: Parameters<typeof client.migrations.get>[0]) {
  return {
    queryKey: getMigrationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.migrations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMigrations<
  TData = Extract<Awaited<ReturnType<typeof client.migrations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.migrations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.migrations.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.migrations.get>>, { error: null }>['data'],
          ReturnType<typeof getMigrationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.migrations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMigrationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.migrations.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.migrations.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.migrations.post>[0]
            options?: Parameters<typeof client.migrations.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.slottypes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.slottypes>['versions']>[0]>,
) {
  return [
    'slottypes',
    '/slottypes/{name}/versions/{version}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSlottypesNameVersionsVersionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.slottypes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.slottypes>['versions']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.slottypes>['versions']>['get']>[0],
) {
  return {
    queryKey: computed(() => getSlottypesNameVersionsVersionQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .slottypes(toValue(params))
        .versions(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.slottypes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.slottypes>['versions']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.slottypes>['versions']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.slottypes>['versions']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSlottypesNameVersionsVersionQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSlottypesNameVersionsVersionQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .slottypes(toValue(params))
          .versions(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSlottypesNameVersionsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.slottypes>[0]>,
  options?: Parameters<ReturnType<typeof client.slottypes>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['slottypes', '/slottypes/{name}/versions/', toValue(params), keyArgs] as const
}

export function getSlottypesNameVersionsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.slottypes>[0]>,
  options?: Parameters<ReturnType<typeof client.slottypes>['versions']['get']>[0],
) {
  return {
    queryKey: computed(() => getSlottypesNameVersionsIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .slottypes(toValue(params))
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.slottypes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.slottypes>['versions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.slottypes>['versions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSlottypesNameVersionsIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSlottypesNameVersionsIndexQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .slottypes(toValue(params))
          .versions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSlottypesIndexQueryKey(options?: Parameters<typeof client.slottypes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['slottypes', '/slottypes/', keyArgs] as const
}

export function getSlottypesIndexQueryOptions(
  options?: Parameters<typeof client.slottypes.get>[0],
) {
  return {
    queryKey: getSlottypesIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.slottypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSlottypesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.slottypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.slottypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.slottypes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.slottypes.get>>, { error: null }>['data'],
          ReturnType<typeof getSlottypesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.slottypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSlottypesIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.slottypes.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBotsBotnameUtterancesViewAggregationBotVersionsStatusTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bots>[0]>,
  options: Parameters<
    ReturnType<typeof client.bots>['utterances#view=aggregation&bot_versions&status_type']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'bots',
    '/bots/{botname}/utterances#view=aggregation&bot_versions&status_type',
    toValue(params),
    keyArgs,
  ] as const
}

export function getBotsBotnameUtterancesViewAggregationBotVersionsStatusTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bots>[0]>,
  options: Parameters<
    ReturnType<typeof client.bots>['utterances#view=aggregation&bot_versions&status_type']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getBotsBotnameUtterancesViewAggregationBotVersionsStatusTypeQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .bots(toValue(params))
        ['utterances#view=aggregation&bot_versions&status_type'].get({
          ...options,
          fetch: { ...options.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.bots>[0]>,
  options: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getBotsBotnameUtterancesViewAggregationBotVersionsStatusTypeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getBotsBotnameUtterancesViewAggregationBotVersionsStatusTypeQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .bots(toValue(params))
          ['utterances#view=aggregation&bot_versions&status_type'].get({
            ...clientOptions,
            fetch: { ...clientOptions.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTagsResourceArnQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
) {
  return ['tags', '/tags/{resourceArn}', toValue(params)] as const
}

export function getTagsResourceArnQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return {
    queryKey: computed(() => getTagsResourceArnQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tags(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTagsResourceArnQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTagsResourceArnQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tags(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTagsResourceArnMutationKey() {
  return ['tags', '/tags/{resourceArn}', 'POST'] as const
}

export function getPostTagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>) {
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
      const { data, error } = await client.tags(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.bots>[0]>) {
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
      const { data, error } = await client.bots(toValue(params)).versions.$LATEST.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.bots>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.intents>[0]>) {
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
      const { data, error } = await client
        .intents(toValue(params))
        .versions.$LATEST.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.intents>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.slottypes>[0]>) {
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
      const { data, error } = await client
        .slottypes(toValue(params))
        .versions.$LATEST.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.slottypes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.slottypes>['versions']['$LATEST']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.slottypes>['versions']['$LATEST']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.slottypes>['versions']['$LATEST']['put']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.imports.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.imports.post>[0]
            options?: Parameters<typeof client.imports.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
