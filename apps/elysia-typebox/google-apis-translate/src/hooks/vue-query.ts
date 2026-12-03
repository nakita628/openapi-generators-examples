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

export function getV3beta1Key() {
  return ['v3beta1'] as const
}

export function getV3beta1NameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
) {
  return ['v3beta1', '/v3beta1/{name}', toValue(params)] as const
}

export function getV3beta1NameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v3beta1>['get']>[0],
) {
  return {
    queryKey: computed(() => getV3beta1NameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v3beta1(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3beta1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3beta1>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3beta1NameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3beta1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3beta1NameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v3beta1(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV3beta1NameMutationKey() {
  return ['v3beta1', '/v3beta1/{name}', 'DELETE'] as const
}

export function getDeleteV3beta1NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3beta1>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3beta1>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v3beta1>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v3beta1>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV3beta1NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3beta1(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV3beta1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3beta1>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v3beta1>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v3beta1>['delete']>[1]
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
  const mutationDefaults = getDeleteV3beta1NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV3beta1NameLocationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v3beta1>['locations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{name}/locations', toValue(params), keyArgs] as const
}

export function getV3beta1NameLocationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v3beta1>['locations']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3beta1NameLocationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v3beta1(toValue(params))
        .locations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3beta1NameLocations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['locations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['locations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['locations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3beta1NameLocationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3beta1>['locations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3beta1NameLocationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v3beta1(toValue(params))
          .locations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3beta1NameOperationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v3beta1>['operations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{name}/operations', toValue(params), keyArgs] as const
}

export function getV3beta1NameOperationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v3beta1>['operations']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3beta1NameOperationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v3beta1(toValue(params))
        .operations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3beta1NameOperations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['operations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['operations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['operations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3beta1NameOperationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3beta1>['operations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3beta1NameOperationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v3beta1(toValue(params))
          .operations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3beta1ParentGlossariesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v3beta1>['glossaries']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{parent}/glossaries', toValue(params), keyArgs] as const
}

export function getV3beta1ParentGlossariesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v3beta1>['glossaries']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3beta1ParentGlossariesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v3beta1(toValue(params))
        .glossaries.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3beta1ParentGlossaries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['glossaries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['glossaries']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['glossaries']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['glossaries']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3beta1ParentGlossariesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3beta1>['glossaries']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3beta1ParentGlossariesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v3beta1(toValue(params))
          .glossaries.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV3beta1ParentGlossariesMutationKey() {
  return ['v3beta1', '/v3beta1/{parent}/glossaries', 'POST'] as const
}

export function getPostV3beta1ParentGlossariesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['glossaries']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3beta1>['glossaries']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3beta1>['glossaries']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3beta1>['glossaries']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3beta1ParentGlossariesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3beta1(toValue(params)).glossaries.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3beta1ParentGlossaries<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['glossaries']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['glossaries']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v3beta1>['glossaries']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3beta1>['glossaries']['post']>[1]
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
  const mutationDefaults = getPostV3beta1ParentGlossariesMutationOptions<TError, TOnMutateResult>(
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

export function getV3beta1ParentSupportedLanguagesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v3beta1>['supportedLanguages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{parent}/supportedLanguages', toValue(params), keyArgs] as const
}

export function getV3beta1ParentSupportedLanguagesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v3beta1>['supportedLanguages']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3beta1ParentSupportedLanguagesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v3beta1(toValue(params))
        .supportedLanguages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3beta1ParentSupportedLanguages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['supportedLanguages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['supportedLanguages']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['supportedLanguages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['supportedLanguages']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3beta1ParentSupportedLanguagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3beta1>['supportedLanguages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3beta1ParentSupportedLanguagesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v3beta1(toValue(params))
          .supportedLanguages.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
