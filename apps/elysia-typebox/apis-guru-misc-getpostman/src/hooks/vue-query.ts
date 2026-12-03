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

export function getApisKey() {
  return ['apis'] as const
}

export function getCollectionsKey() {
  return ['collections'] as const
}

export function getEnvironmentsKey() {
  return ['environments'] as const
}

export function getImportKey() {
  return ['import'] as const
}

export function getMeKey() {
  return ['me'] as const
}

export function getMocksKey() {
  return ['mocks'] as const
}

export function getMonitorsKey() {
  return ['monitors'] as const
}

export function getWebhooksKey() {
  return ['webhooks'] as const
}

export function getWorkspacesKey() {
  return ['workspaces'] as const
}

export function getApisQueryKey(options?: Parameters<typeof client.apis.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis', keyArgs] as const
}

export function getApisQueryOptions(options?: Parameters<typeof client.apis.get>[0]) {
  return {
    queryKey: getApisQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApis<
  TData = Extract<Awaited<ReturnType<typeof client.apis.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apis.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.apis.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.apis.get>>, { error: null }>['data'],
          ReturnType<typeof getApisQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apis.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis.get({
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

export function getPostApisMutationKey() {
  return ['apis', '/apis', 'POST'] as const
}

export function getPostApisMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.apis.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.apis.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.apis.post>[0]
      options?: Parameters<typeof client.apis.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApis<
  TError = Exclude<Awaited<ReturnType<typeof client.apis.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.apis.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.apis.post>[0]
            options?: Parameters<typeof client.apis.post>[1]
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
  const mutationDefaults = getPostApisMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApisApiIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.apis>[0]>) {
  return ['apis', '/apis/{apiId}', toValue(params)] as const
}

export function getApisApiIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apis>[0]>,
  options?: Parameters<ReturnType<typeof client.apis>['get']>[0],
) {
  return {
    queryKey: computed(() => getApisApiIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apis(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisApiId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apis>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.apis>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apis>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apis>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apis>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApisApiIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apis>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApisApiIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apis(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApisApiIdMutationKey() {
  return ['apis', '/apis/{apiId}', 'PUT'] as const
}

export function getPutApisApiIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.apis>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apis>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.apis>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.apis>['put']>[0]
      options?: Parameters<ReturnType<typeof client.apis>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisApiIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisApiId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.apis>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apis>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apis>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.apis>['put']>[0]
            options?: Parameters<ReturnType<typeof client.apis>['put']>[1]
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
  const mutationDefaults = getPutApisApiIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApisApiIdMutationKey() {
  return ['apis', '/apis/{apiId}', 'DELETE'] as const
}

export function getDeleteApisApiIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.apis>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apis>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.apis>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apis>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.apis>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisApiIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisApiId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.apis>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apis>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apis>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apis>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.apis>['delete']>[1]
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
  const mutationDefaults = getDeleteApisApiIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApisApiIdVersionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apis>[0]>,
) {
  return ['apis', '/apis/{apiId}/versions', toValue(params)] as const
}

export function getApisApiIdVersionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apis>[0]>,
  options?: Parameters<ReturnType<typeof client.apis>['versions']['get']>[0],
) {
  return {
    queryKey: computed(() => getApisApiIdVersionsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apis(toValue(params))
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisApiIdVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apis>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apis>['versions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apis>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apis>['versions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apis>['versions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApisApiIdVersionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apis>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApisApiIdVersionsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apis(toValue(params))
          .versions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApisApiIdVersionsMutationKey() {
  return ['apis', '/apis/{apiId}/versions', 'POST'] as const
}

export function getPostApisApiIdVersionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apis>['versions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apis>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apis>['versions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.apis>['versions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.apis>['versions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisApiIdVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis(toValue(params)).versions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApisApiIdVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apis>['versions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apis>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apis>['versions']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.apis>['versions']['post']>[0]
            options?: Parameters<ReturnType<typeof client.apis>['versions']['post']>[1]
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
  const mutationDefaults = getPostApisApiIdVersionsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApisApiIdVersionsApiVersionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apis>['versions']>[0]>,
) {
  return [
    'apis',
    '/apis/{apiId}/versions/{apiVersionId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApisApiIdVersionsApiVersionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apis>['versions']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.apis>['versions']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApisApiIdVersionsApiVersionIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apis(toValue(params))
        .versions(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisApiIdVersionsApiVersionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apis>['versions']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApisApiIdVersionsApiVersionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apis>['versions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApisApiIdVersionsApiVersionIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apis(toValue(params))
          .versions(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApisApiIdVersionsApiVersionIdMutationKey() {
  return ['apis', '/apis/{apiId}/versions/{apiVersionId}', 'PUT'] as const
}

export function getPutApisApiIdVersionsApiVersionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apis>['versions']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.apis>['versions']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apis>['versions']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisApiIdVersionsApiVersionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apis(toValue(params))
        .versions(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisApiIdVersionsApiVersionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apis>['versions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.apis>['versions']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.apis>['versions']>['put']>[1]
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
  const mutationDefaults = getPutApisApiIdVersionsApiVersionIdMutationOptions<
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

export function getDeleteApisApiIdVersionsApiVersionIdMutationKey() {
  return ['apis', '/apis/{apiId}/versions/{apiVersionId}', 'DELETE'] as const
}

export function getDeleteApisApiIdVersionsApiVersionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apis>['versions']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apis>['versions']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apis>['versions']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisApiIdVersionsApiVersionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apis(toValue(params))
        .versions(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisApiIdVersionsApiVersionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apis>['versions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.apis>['versions']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apis>['versions']>['delete']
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
  const mutationDefaults = getDeleteApisApiIdVersionsApiVersionIdMutationOptions<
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

export function getApisApiIdVersionsApiVersionIdContracttestQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apis>['versions']>[0]>,
) {
  return [
    'apis',
    '/apis/{apiId}/versions/{apiVersionId}/contracttest',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApisApiIdVersionsApiVersionIdContracttestQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apis>['versions']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apis>['versions']>['contracttest']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApisApiIdVersionsApiVersionIdContracttestQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apis(toValue(params))
        .versions(toValue(params2))
        .contracttest.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisApiIdVersionsApiVersionIdContracttest<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['contracttest']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['contracttest']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apis>['versions']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apis>['versions']>['contracttest']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apis>['versions']>['contracttest']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisApiIdVersionsApiVersionIdContracttestQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis>['versions']>['contracttest']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApisApiIdVersionsApiVersionIdContracttestQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apis(toValue(params))
          .versions(toValue(params2))
          .contracttest.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApisApiIdVersionsApiVersionIdDocumentationQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apis>['versions']>[0]>,
) {
  return [
    'apis',
    '/apis/{apiId}/versions/{apiVersionId}/documentation',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApisApiIdVersionsApiVersionIdDocumentationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apis>['versions']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apis>['versions']>['documentation']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisApiIdVersionsApiVersionIdDocumentationQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apis(toValue(params))
        .versions(toValue(params2))
        .documentation.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisApiIdVersionsApiVersionIdDocumentation<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['documentation']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['documentation']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apis>['versions']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apis>['versions']>['documentation']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apis>['versions']>['documentation']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisApiIdVersionsApiVersionIdDocumentationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis>['versions']>['documentation']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApisApiIdVersionsApiVersionIdDocumentationQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apis(toValue(params))
          .versions(toValue(params2))
          .documentation.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApisApiIdVersionsApiVersionIdEnvironmentQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apis>['versions']>[0]>,
) {
  return [
    'apis',
    '/apis/{apiId}/versions/{apiVersionId}/environment',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApisApiIdVersionsApiVersionIdEnvironmentQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apis>['versions']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apis>['versions']>['environment']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApisApiIdVersionsApiVersionIdEnvironmentQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apis(toValue(params))
        .versions(toValue(params2))
        .environment.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisApiIdVersionsApiVersionIdEnvironment<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['environment']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['environment']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apis>['versions']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apis>['versions']>['environment']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apis>['versions']>['environment']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisApiIdVersionsApiVersionIdEnvironmentQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis>['versions']>['environment']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApisApiIdVersionsApiVersionIdEnvironmentQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apis(toValue(params))
          .versions(toValue(params2))
          .environment.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApisApiIdVersionsApiVersionIdIntegrationtestQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apis>['versions']>[0]>,
) {
  return [
    'apis',
    '/apis/{apiId}/versions/{apiVersionId}/integrationtest',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApisApiIdVersionsApiVersionIdIntegrationtestQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apis>['versions']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apis>['versions']>['integrationtest']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisApiIdVersionsApiVersionIdIntegrationtestQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apis(toValue(params))
        .versions(toValue(params2))
        .integrationtest.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisApiIdVersionsApiVersionIdIntegrationtest<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['integrationtest']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['integrationtest']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apis>['versions']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apis>['versions']>['integrationtest']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apis>['versions']>['integrationtest']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisApiIdVersionsApiVersionIdIntegrationtestQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis>['versions']>['integrationtest']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApisApiIdVersionsApiVersionIdIntegrationtestQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apis(toValue(params))
          .versions(toValue(params2))
          .integrationtest.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApisApiIdVersionsApiVersionIdMonitorQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apis>['versions']>[0]>,
) {
  return [
    'apis',
    '/apis/{apiId}/versions/{apiVersionId}/monitor',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApisApiIdVersionsApiVersionIdMonitorQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apis>['versions']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.apis>['versions']>['monitor']['get']>[0],
) {
  return {
    queryKey: computed(() => getApisApiIdVersionsApiVersionIdMonitorQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apis(toValue(params))
        .versions(toValue(params2))
        .monitor.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisApiIdVersionsApiVersionIdMonitor<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['monitor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['monitor']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apis>['versions']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['monitor']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['monitor']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisApiIdVersionsApiVersionIdMonitorQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis>['versions']>['monitor']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApisApiIdVersionsApiVersionIdMonitorQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apis(toValue(params))
          .versions(toValue(params2))
          .monitor.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApisApiIdVersionsApiVersionIdRelationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apis>['versions']>[0]>,
) {
  return [
    'apis',
    '/apis/{apiId}/versions/{apiVersionId}/relations',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApisApiIdVersionsApiVersionIdRelationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apis>['versions']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apis>['versions']>['relations']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApisApiIdVersionsApiVersionIdRelationsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apis(toValue(params))
        .versions(toValue(params2))
        .relations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisApiIdVersionsApiVersionIdRelations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['relations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['relations']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apis>['versions']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['relations']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['relations']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisApiIdVersionsApiVersionIdRelationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis>['versions']>['relations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApisApiIdVersionsApiVersionIdRelationsQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apis(toValue(params))
          .versions(toValue(params2))
          .relations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApisApiIdVersionsApiVersionIdRelationsMutationKey() {
  return ['apis', '/apis/{apiId}/versions/{apiVersionId}/relations', 'POST'] as const
}

export function getPostApisApiIdVersionsApiVersionIdRelationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['relations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apis>['versions']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['relations']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.apis>['versions']>['relations']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apis>['versions']>['relations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisApiIdVersionsApiVersionIdRelationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apis(toValue(params))
        .versions(toValue(params2))
        .relations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApisApiIdVersionsApiVersionIdRelations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['relations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apis>['versions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apis>['versions']>['relations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.apis>['versions']>['relations']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apis>['versions']>['relations']['post']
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
  const mutationDefaults = getPostApisApiIdVersionsApiVersionIdRelationsMutationOptions<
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

export function getPostApisApiIdVersionsApiVersionIdSchemasMutationKey() {
  return ['apis', '/apis/{apiId}/versions/{apiVersionId}/schemas', 'POST'] as const
}

export function getPostApisApiIdVersionsApiVersionIdSchemasMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apis>['versions']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisApiIdVersionsApiVersionIdSchemasMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apis(toValue(params))
        .versions(toValue(params2))
        .schemas.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApisApiIdVersionsApiVersionIdSchemas<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apis>['versions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']['post']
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
  const mutationDefaults = getPostApisApiIdVersionsApiVersionIdSchemasMutationOptions<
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

export function getApisApiIdVersionsApiVersionIdSchemasSchemaIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apis>['versions']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']>[0]
  >,
) {
  return [
    'apis',
    '/apis/{apiId}/versions/{apiVersionId}/schemas/{schemaId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getApisApiIdVersionsApiVersionIdSchemasSchemaIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apis>['versions']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisApiIdVersionsApiVersionIdSchemasSchemaIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apis(toValue(params))
        .versions(toValue(params2))
        .schemas(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisApiIdVersionsApiVersionIdSchemasSchemaId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apis>['versions']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisApiIdVersionsApiVersionIdSchemasSchemaIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApisApiIdVersionsApiVersionIdSchemasSchemaIdQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apis(toValue(params))
          .versions(toValue(params2))
          .schemas(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApisApiIdVersionsApiVersionIdSchemasSchemaIdMutationKey() {
  return ['apis', '/apis/{apiId}/versions/{apiVersionId}/schemas/{schemaId}', 'PUT'] as const
}

export function getPutApisApiIdVersionsApiVersionIdSchemasSchemaIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apis>['versions']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisApiIdVersionsApiVersionIdSchemasSchemaIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apis(toValue(params))
        .versions(toValue(params2))
        .schemas(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisApiIdVersionsApiVersionIdSchemasSchemaId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apis>['versions']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']>['put']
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
  const mutationDefaults = getPutApisApiIdVersionsApiVersionIdSchemasSchemaIdMutationOptions<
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

export function getPostApisApiIdVersionsApiVersionIdSchemasSchemaIdCollectionsMutationKey() {
  return [
    'apis',
    '/apis/{apiId}/versions/{apiVersionId}/schemas/{schemaId}/collections',
    'POST',
  ] as const
}

export function getPostApisApiIdVersionsApiVersionIdSchemasSchemaIdCollectionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']
        >['collections']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apis>['versions']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']
          >['collections']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']
        >['collections']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']
        >['collections']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisApiIdVersionsApiVersionIdSchemasSchemaIdCollectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apis(toValue(params))
        .versions(toValue(params2))
        .schemas(toValue(params3))
        .collections.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApisApiIdVersionsApiVersionIdSchemasSchemaIdCollections<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']
        >['collections']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apis>['versions']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']
                >['collections']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']
              >['collections']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']
              >['collections']['post']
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
  const mutationDefaults =
    getPostApisApiIdVersionsApiVersionIdSchemasSchemaIdCollectionsMutationOptions<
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

export function getApisApiIdVersionsApiVersionIdTestsuiteQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apis>['versions']>[0]>,
) {
  return [
    'apis',
    '/apis/{apiId}/versions/{apiVersionId}/testsuite',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApisApiIdVersionsApiVersionIdTestsuiteQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apis>['versions']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apis>['versions']>['testsuite']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApisApiIdVersionsApiVersionIdTestsuiteQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apis(toValue(params))
        .versions(toValue(params2))
        .testsuite.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisApiIdVersionsApiVersionIdTestsuite<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['testsuite']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['testsuite']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apis>['versions']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['testsuite']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['testsuite']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisApiIdVersionsApiVersionIdTestsuiteQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis>['versions']>['testsuite']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApisApiIdVersionsApiVersionIdTestsuiteQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apis(toValue(params))
          .versions(toValue(params2))
          .testsuite.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApisApiIdVersionsApiVersionIdEntityTypeEntityIdSyncWithSchemaMutationKey() {
  return [
    'apis',
    '/apis/{apiId}/versions/{apiVersionId}/{entityType}/{entityId}/syncWithSchema',
    'PUT',
  ] as const
}

export function getPutApisApiIdVersionsApiVersionIdEntityTypeEntityIdSyncWithSchemaMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>>
        >['syncWithSchema']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apis>['versions']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.apis>['versions']>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>>>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>>
          >['syncWithSchema']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>>
        >['syncWithSchema']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>>
        >['syncWithSchema']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisApiIdVersionsApiVersionIdEntityTypeEntityIdSyncWithSchemaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apis(toValue(params))
        .versions(toValue(params2))(toValue(params3))(toValue(params4))
        .syncWithSchema.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisApiIdVersionsApiVersionIdEntityTypeEntityIdSyncWithSchema<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>>
        >['syncWithSchema']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apis>['versions']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.apis>['versions']>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>>>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>>
                >['syncWithSchema']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>>
              >['syncWithSchema']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>>
              >['syncWithSchema']['put']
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
  const mutationDefaults =
    getPutApisApiIdVersionsApiVersionIdEntityTypeEntityIdSyncWithSchemaMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCollectionsQueryKey() {
  return ['collections', '/collections'] as const
}

export function getCollectionsQueryOptions(options?: Parameters<typeof client.collections.get>[0]) {
  return {
    queryKey: getCollectionsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.collections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCollections<
  TData = Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.collections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
          ReturnType<typeof getCollectionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.collections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCollectionsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.collections.get({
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

export function getPostCollectionsMutationKey() {
  return ['collections', '/collections', 'POST'] as const
}

export function getPostCollectionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.collections.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.collections.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.collections.post>[0]
      options?: Parameters<typeof client.collections.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.collections.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCollections<
  TError = Exclude<Awaited<ReturnType<typeof client.collections.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.collections.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.collections.post>[0]
            options?: Parameters<typeof client.collections.post>[1]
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
  const mutationDefaults = getPostCollectionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCollectionsForkCollectionUidMutationKey() {
  return ['collections', '/collections/fork/{collection_uid}', 'POST'] as const
}

export function getPostCollectionsForkCollectionUidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections.fork>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.collections.fork>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections.fork>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.collections.fork>['post']>[0]
      options?: Parameters<ReturnType<typeof client.collections.fork>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsForkCollectionUidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.collections.fork(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCollectionsForkCollectionUid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections.fork>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.collections.fork>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collections.fork>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.collections.fork>['post']>[0]
            options?: Parameters<ReturnType<typeof client.collections.fork>['post']>[1]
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
  const mutationDefaults = getPostCollectionsForkCollectionUidMutationOptions<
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

export function getPostCollectionsMergeMutationKey() {
  return ['collections', '/collections/merge', 'POST'] as const
}

export function getPostCollectionsMergeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.collections.merge.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.collections.merge.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.collections.merge.post>[0]
      options?: Parameters<typeof client.collections.merge.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsMergeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.collections.merge.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCollectionsMerge<
  TError = Exclude<Awaited<ReturnType<typeof client.collections.merge.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.collections.merge.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.collections.merge.post>[0]
            options?: Parameters<typeof client.collections.merge.post>[1]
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
  const mutationDefaults = getPostCollectionsMergeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCollectionsCollectionUidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
) {
  return ['collections', '/collections/{collection_uid}', toValue(params)] as const
}

export function getCollectionsCollectionUidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options?: Parameters<ReturnType<typeof client.collections>['get']>[0],
) {
  return {
    queryKey: computed(() => getCollectionsCollectionUidQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .collections(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCollectionsCollectionUid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCollectionsCollectionUidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCollectionsCollectionUidQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .collections(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutCollectionsCollectionUidMutationKey() {
  return ['collections', '/collections/{collection_uid}', 'PUT'] as const
}

export function getPutCollectionsCollectionUidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.collections>['put']>[0]
      options?: Parameters<ReturnType<typeof client.collections>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCollectionsCollectionUidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.collections(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCollectionsCollectionUid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collections>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.collections>['put']>[0]
            options?: Parameters<ReturnType<typeof client.collections>['put']>[1]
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
  const mutationDefaults = getPutCollectionsCollectionUidMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteCollectionsCollectionUidMutationKey() {
  return ['collections', '/collections/{collection_uid}', 'DELETE'] as const
}

export function getDeleteCollectionsCollectionUidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.collections>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.collections>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCollectionsCollectionUidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.collections(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCollectionsCollectionUid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collections>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.collections>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.collections>['delete']>[1]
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
  const mutationDefaults = getDeleteCollectionsCollectionUidMutationOptions<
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

export function getEnvironmentsQueryKey() {
  return ['environments', '/environments'] as const
}

export function getEnvironmentsQueryOptions(
  options?: Parameters<typeof client.environments.get>[0],
) {
  return {
    queryKey: getEnvironmentsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.environments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEnvironments<
  TData = Extract<Awaited<ReturnType<typeof client.environments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.environments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.environments.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.environments.get>>, { error: null }>['data'],
          ReturnType<typeof getEnvironmentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.environments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEnvironmentsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.environments.get({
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

export function getPostEnvironmentsMutationKey() {
  return ['environments', '/environments', 'POST'] as const
}

export function getPostEnvironmentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.environments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.environments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.environments.post>[0]
      options?: Parameters<typeof client.environments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEnvironmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.environments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEnvironments<
  TError = Exclude<Awaited<ReturnType<typeof client.environments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.environments.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.environments.post>[0]
            options?: Parameters<typeof client.environments.post>[1]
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
  const mutationDefaults = getPostEnvironmentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEnvironmentsEnvironmentUidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.environments>[0]>,
) {
  return ['environments', '/environments/{environment_uid}', toValue(params)] as const
}

export function getEnvironmentsEnvironmentUidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.environments>[0]>,
  options?: Parameters<ReturnType<typeof client.environments>['get']>[0],
) {
  return {
    queryKey: computed(() => getEnvironmentsEnvironmentUidQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .environments(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEnvironmentsEnvironmentUid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.environments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.environments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.environments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.environments>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEnvironmentsEnvironmentUidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.environments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEnvironmentsEnvironmentUidQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .environments(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutEnvironmentsEnvironmentUidMutationKey() {
  return ['environments', '/environments/{environment_uid}', 'PUT'] as const
}

export function getPutEnvironmentsEnvironmentUidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.environments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.environments>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.environments>['put']>[0]
      options?: Parameters<ReturnType<typeof client.environments>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutEnvironmentsEnvironmentUidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.environments(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutEnvironmentsEnvironmentUid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.environments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.environments>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.environments>['put']>[0]
            options?: Parameters<ReturnType<typeof client.environments>['put']>[1]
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
  const mutationDefaults = getPutEnvironmentsEnvironmentUidMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteEnvironmentsEnvironmentUidMutationKey() {
  return ['environments', '/environments/{environment_uid}', 'DELETE'] as const
}

export function getDeleteEnvironmentsEnvironmentUidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.environments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.environments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.environments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.environments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEnvironmentsEnvironmentUidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.environments(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteEnvironmentsEnvironmentUid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.environments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.environments>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.environments>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.environments>['delete']>[1]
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
  const mutationDefaults = getDeleteEnvironmentsEnvironmentUidMutationOptions<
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

export function getPostImportExportedMutationKey() {
  return ['import', '/import/exported', 'POST'] as const
}

export function getPostImportExportedMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.import.exported.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.import.exported.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.import.exported.post>[0]
      options?: Parameters<typeof client.import.exported.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostImportExportedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.import.exported.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostImportExported<
  TError = Exclude<Awaited<ReturnType<typeof client.import.exported.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.import.exported.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.import.exported.post>[0]
            options?: Parameters<typeof client.import.exported.post>[1]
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
  const mutationDefaults = getPostImportExportedMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostImportOpenapiMutationKey() {
  return ['import', '/import/openapi', 'POST'] as const
}

export function getPostImportOpenapiMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.import.openapi.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.import.openapi.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.import.openapi.post>[0]
      options?: Parameters<typeof client.import.openapi.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostImportOpenapiMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.import.openapi.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostImportOpenapi<
  TError = Exclude<Awaited<ReturnType<typeof client.import.openapi.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.import.openapi.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.import.openapi.post>[0]
            options?: Parameters<typeof client.import.openapi.post>[1]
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
  const mutationDefaults = getPostImportOpenapiMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMeQueryKey() {
  return ['me', '/me'] as const
}

export function getMeQueryOptions(options?: Parameters<typeof client.me.get>[0]) {
  return {
    queryKey: getMeQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMe<
  TData = Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
          ReturnType<typeof getMeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMeQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.me.get({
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

export function getMocksQueryKey() {
  return ['mocks', '/mocks'] as const
}

export function getMocksQueryOptions(options?: Parameters<typeof client.mocks.get>[0]) {
  return {
    queryKey: getMocksQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.mocks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMocks<
  TData = Extract<Awaited<ReturnType<typeof client.mocks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mocks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.mocks.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.mocks.get>>, { error: null }>['data'],
          ReturnType<typeof getMocksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mocks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMocksQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.mocks.get({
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

export function getPostMocksMutationKey() {
  return ['mocks', '/mocks', 'POST'] as const
}

export function getPostMocksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.mocks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.mocks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.mocks.post>[0]
      options?: Parameters<typeof client.mocks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMocksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mocks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMocks<
  TError = Exclude<Awaited<ReturnType<typeof client.mocks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.mocks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.mocks.post>[0]
            options?: Parameters<typeof client.mocks.post>[1]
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
  const mutationDefaults = getPostMocksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMocksMockUidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.mocks>[0]>,
) {
  return ['mocks', '/mocks/{mock_uid}', toValue(params)] as const
}

export function getMocksMockUidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.mocks>[0]>,
  options?: Parameters<ReturnType<typeof client.mocks>['get']>[0],
) {
  return {
    queryKey: computed(() => getMocksMockUidQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .mocks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMocksMockUid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.mocks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.mocks>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.mocks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.mocks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.mocks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMocksMockUidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.mocks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMocksMockUidQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .mocks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutMocksMockUidMutationKey() {
  return ['mocks', '/mocks/{mock_uid}', 'PUT'] as const
}

export function getPutMocksMockUidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.mocks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.mocks>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.mocks>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.mocks>['put']>[0]
      options?: Parameters<ReturnType<typeof client.mocks>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMocksMockUidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mocks(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMocksMockUid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.mocks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.mocks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.mocks>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.mocks>['put']>[0]
            options?: Parameters<ReturnType<typeof client.mocks>['put']>[1]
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
  const mutationDefaults = getPutMocksMockUidMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteMocksMockUidMutationKey() {
  return ['mocks', '/mocks/{mock_uid}', 'DELETE'] as const
}

export function getDeleteMocksMockUidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.mocks>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.mocks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.mocks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.mocks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.mocks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMocksMockUidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mocks(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMocksMockUid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.mocks>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.mocks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.mocks>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.mocks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.mocks>['delete']>[1]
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
  const mutationDefaults = getDeleteMocksMockUidMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMocksMockUidPublishMutationKey() {
  return ['mocks', '/mocks/{mock_uid}/publish', 'POST'] as const
}

export function getPostMocksMockUidPublishMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mocks>['publish']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.mocks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.mocks>['publish']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.mocks>['publish']['post']>[0]
      options?: Parameters<ReturnType<typeof client.mocks>['publish']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMocksMockUidPublishMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mocks(toValue(params)).publish.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMocksMockUidPublish<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mocks>['publish']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.mocks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.mocks>['publish']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.mocks>['publish']['post']>[0]
            options?: Parameters<ReturnType<typeof client.mocks>['publish']['post']>[1]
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
  const mutationDefaults = getPostMocksMockUidPublishMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteMocksMockUidUnpublishMutationKey() {
  return ['mocks', '/mocks/{mock_uid}/unpublish', 'DELETE'] as const
}

export function getDeleteMocksMockUidUnpublishMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mocks>['unpublish']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.mocks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.mocks>['unpublish']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.mocks>['unpublish']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.mocks>['unpublish']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMocksMockUidUnpublishMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mocks(toValue(params)).unpublish.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMocksMockUidUnpublish<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mocks>['unpublish']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.mocks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.mocks>['unpublish']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.mocks>['unpublish']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.mocks>['unpublish']['delete']>[1]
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
  const mutationDefaults = getDeleteMocksMockUidUnpublishMutationOptions<TError, TOnMutateResult>(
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

export function getMonitorsQueryKey() {
  return ['monitors', '/monitors'] as const
}

export function getMonitorsQueryOptions(options?: Parameters<typeof client.monitors.get>[0]) {
  return {
    queryKey: getMonitorsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.monitors.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMonitors<
  TData = Extract<Awaited<ReturnType<typeof client.monitors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.monitors.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.monitors.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.monitors.get>>, { error: null }>['data'],
          ReturnType<typeof getMonitorsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.monitors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMonitorsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.monitors.get({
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

export function getPostMonitorsMutationKey() {
  return ['monitors', '/monitors', 'POST'] as const
}

export function getPostMonitorsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.monitors.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.monitors.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.monitors.post>[0]
      options?: Parameters<typeof client.monitors.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMonitorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.monitors.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMonitors<
  TError = Exclude<Awaited<ReturnType<typeof client.monitors.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.monitors.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.monitors.post>[0]
            options?: Parameters<typeof client.monitors.post>[1]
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
  const mutationDefaults = getPostMonitorsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMonitorsMonitorUidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.monitors>[0]>,
) {
  return ['monitors', '/monitors/{monitor_uid}', toValue(params)] as const
}

export function getMonitorsMonitorUidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.monitors>[0]>,
  options?: Parameters<ReturnType<typeof client.monitors>['get']>[0],
) {
  return {
    queryKey: computed(() => getMonitorsMonitorUidQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .monitors(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMonitorsMonitorUid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.monitors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.monitors>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.monitors>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.monitors>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.monitors>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMonitorsMonitorUidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.monitors>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMonitorsMonitorUidQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .monitors(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutMonitorsMonitorUidMutationKey() {
  return ['monitors', '/monitors/{monitor_uid}', 'PUT'] as const
}

export function getPutMonitorsMonitorUidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.monitors>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.monitors>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.monitors>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.monitors>['put']>[0]
      options?: Parameters<ReturnType<typeof client.monitors>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMonitorsMonitorUidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.monitors(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMonitorsMonitorUid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.monitors>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.monitors>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.monitors>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.monitors>['put']>[0]
            options?: Parameters<ReturnType<typeof client.monitors>['put']>[1]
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
  const mutationDefaults = getPutMonitorsMonitorUidMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteMonitorsMonitorUidMutationKey() {
  return ['monitors', '/monitors/{monitor_uid}', 'DELETE'] as const
}

export function getDeleteMonitorsMonitorUidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.monitors>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.monitors>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.monitors>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.monitors>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.monitors>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMonitorsMonitorUidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.monitors(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMonitorsMonitorUid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.monitors>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.monitors>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.monitors>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.monitors>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.monitors>['delete']>[1]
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
  const mutationDefaults = getDeleteMonitorsMonitorUidMutationOptions<TError, TOnMutateResult>(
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

export function getPostMonitorsMonitorUidRunMutationKey() {
  return ['monitors', '/monitors/{monitor_uid}/run', 'POST'] as const
}

export function getPostMonitorsMonitorUidRunMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.monitors>['run']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.monitors>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.monitors>['run']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.monitors>['run']['post']>[0]
      options?: Parameters<ReturnType<typeof client.monitors>['run']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMonitorsMonitorUidRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.monitors(toValue(params)).run.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMonitorsMonitorUidRun<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.monitors>['run']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.monitors>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.monitors>['run']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.monitors>['run']['post']>[0]
            options?: Parameters<ReturnType<typeof client.monitors>['run']['post']>[1]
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
  const mutationDefaults = getPostMonitorsMonitorUidRunMutationOptions<TError, TOnMutateResult>(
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

export function getPostWebhooksMutationKey() {
  return ['webhooks', '/webhooks', 'POST'] as const
}

export function getPostWebhooksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.webhooks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.webhooks.post>[0]
      options?: Parameters<typeof client.webhooks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.webhooks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.webhooks.post>[0]
            options?: Parameters<typeof client.webhooks.post>[1]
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
  const mutationDefaults = getPostWebhooksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWorkspacesQueryKey() {
  return ['workspaces', '/workspaces'] as const
}

export function getWorkspacesQueryOptions(options?: Parameters<typeof client.workspaces.get>[0]) {
  return {
    queryKey: getWorkspacesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.workspaces.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWorkspaces<
  TData = Extract<Awaited<ReturnType<typeof client.workspaces.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.workspaces.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.workspaces.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.workspaces.get>>, { error: null }>['data'],
          ReturnType<typeof getWorkspacesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.workspaces.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWorkspacesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.workspaces.get({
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

export function getPostWorkspacesMutationKey() {
  return ['workspaces', '/workspaces', 'POST'] as const
}

export function getPostWorkspacesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.workspaces.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.workspaces.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.workspaces.post>[0]
      options?: Parameters<typeof client.workspaces.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorkspacesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workspaces.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWorkspaces<
  TError = Exclude<Awaited<ReturnType<typeof client.workspaces.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.workspaces.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.workspaces.post>[0]
            options?: Parameters<typeof client.workspaces.post>[1]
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
  const mutationDefaults = getPostWorkspacesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWorkspacesWorkspaceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
) {
  return ['workspaces', '/workspaces/{workspace_id}', toValue(params)] as const
}

export function getWorkspacesWorkspaceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: Parameters<ReturnType<typeof client.workspaces>['get']>[0],
) {
  return {
    queryKey: computed(() => getWorkspacesWorkspaceIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .workspaces(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWorkspacesWorkspaceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWorkspacesWorkspaceIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWorkspacesWorkspaceIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .workspaces(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutWorkspacesWorkspaceIdMutationKey() {
  return ['workspaces', '/workspaces/{workspace_id}', 'PUT'] as const
}

export function getPutWorkspacesWorkspaceIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workspaces>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.workspaces>['put']>[0]
      options?: Parameters<ReturnType<typeof client.workspaces>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWorkspacesWorkspaceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workspaces(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWorkspacesWorkspaceId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workspaces>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workspaces>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.workspaces>['put']>[0]
            options?: Parameters<ReturnType<typeof client.workspaces>['put']>[1]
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
  const mutationDefaults = getPutWorkspacesWorkspaceIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteWorkspacesWorkspaceIdMutationKey() {
  return ['workspaces', '/workspaces/{workspace_id}', 'DELETE'] as const
}

export function getDeleteWorkspacesWorkspaceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.workspaces>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.workspaces>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWorkspacesWorkspaceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workspaces(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWorkspacesWorkspaceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workspaces>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.workspaces>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.workspaces>['delete']>[1]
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
  const mutationDefaults = getDeleteWorkspacesWorkspaceIdMutationOptions<TError, TOnMutateResult>(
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
