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

export function getApiRegistryKey() {
  return ['api-registry'] as const
}

export function getApiSpecificationKey() {
  return ['api-specification'] as const
}

export function getApplyKey() {
  return ['apply'] as const
}

export function getCategoriesKey() {
  return ['categories'] as const
}

export function getChangelogsKey() {
  return ['changelogs'] as const
}

export function getCustompagesKey() {
  return ['custompages'] as const
}

export function getDocsKey() {
  return ['docs'] as const
}

export function getSchemaKey() {
  return ['schema'] as const
}

export function getVersionKey() {
  return ['version'] as const
}

export function getApiRegistryUuidQueryKey(params: Parameters<(typeof client)['api-registry']>[0]) {
  return ['api-registry', '/api-registry/{uuid}', params] as const
}

export function getApiRegistryUuidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['api-registry']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['api-registry']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['api-registry']>[0],
  options?: Parameters<ReturnType<(typeof client)['api-registry']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['api-registry']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRegistryUuidQueryKey>
  >({
    queryKey: getApiRegistryUuidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['api-registry'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiRegistryUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['api-registry']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['api-registry']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['api-registry']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['api-registry']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRegistryUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['api-registry']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiRegistryUuidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiRegistryUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['api-registry']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['api-registry']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['api-registry']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['api-registry']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRegistryUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['api-registry']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiRegistryUuidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiSpecificationQueryKey(
  options?: Parameters<(typeof client)['api-specification']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api-specification', '/api-specification', keyArgs] as const
}

export function getApiSpecificationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['api-specification']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['api-specification']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['api-specification']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['api-specification']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSpecificationQueryKey>
  >({
    queryKey: getApiSpecificationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['api-specification'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiSpecification<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['api-specification']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['api-specification']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['api-specification']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSpecificationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['api-specification']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiSpecificationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiSpecification<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['api-specification']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['api-specification']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['api-specification']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSpecificationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['api-specification']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiSpecificationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiSpecificationMutationKey() {
  return ['api-specification', '/api-specification', 'POST'] as const
}

export function getPostApiSpecificationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['api-specification']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['api-specification']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['api-specification']['post']>[0]
      options?: Parameters<(typeof client)['api-specification']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiSpecificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['api-specification'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiSpecification<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['api-specification']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['api-specification']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['api-specification']['post']>[0]
          options?: Parameters<(typeof client)['api-specification']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiSpecificationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutApiSpecificationIdMutationKey() {
  return ['api-specification', '/api-specification/{id}', 'PUT'] as const
}

export function getPutApiSpecificationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['api-specification']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['api-specification']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['api-specification']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['api-specification']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['api-specification']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiSpecificationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['api-specification'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiSpecificationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['api-specification']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['api-specification']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['api-specification']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['api-specification']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['api-specification']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiSpecificationIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiSpecificationIdMutationKey() {
  return ['api-specification', '/api-specification/{id}', 'DELETE'] as const
}

export function getDeleteApiSpecificationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['api-specification']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['api-specification']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['api-specification']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['api-specification']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['api-specification']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiSpecificationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['api-specification'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiSpecificationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['api-specification']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['api-specification']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['api-specification']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['api-specification']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['api-specification']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiSpecificationIdMutationOptions<TError, TOnMutateResult>(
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

export function getApplyQueryKey() {
  return ['apply', '/apply'] as const
}

export function getApplyQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.apply.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apply.get>>['error'], null>,
>(options?: Parameters<typeof client.apply.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.apply.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApplyQueryKey>
  >({
    queryKey: getApplyQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apply.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApply<
  TData = Extract<Awaited<ReturnType<typeof client.apply.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apply.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.apply.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApplyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apply.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApplyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApply<
  TData = Extract<Awaited<ReturnType<typeof client.apply.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apply.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.apply.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApplyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apply.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApplyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApplyMutationKey() {
  return ['apply', '/apply', 'POST'] as const
}

export function getPostApplyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.apply.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.apply.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.apply.post>[0]
      options?: Parameters<typeof client.apply.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApplyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apply.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApply<
  TError = Exclude<Awaited<ReturnType<typeof client.apply.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.apply.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.apply.post>[0]
          options?: Parameters<typeof client.apply.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApplyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCategoriesQueryKey(options?: Parameters<typeof client.categories.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['categories', '/categories', keyArgs] as const
}

export function getCategoriesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.categories.get>>['error'], null>,
>(options?: Parameters<typeof client.categories.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCategoriesQueryKey>
  >({
    queryKey: getCategoriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCategories<
  TData = Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.categories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCategories<
  TData = Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.categories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCategoriesMutationKey() {
  return ['categories', '/categories', 'POST'] as const
}

export function getPostCategoriesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.categories.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.categories.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.categories.post>[0]
      options?: Parameters<typeof client.categories.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCategoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.categories.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCategories<
  TError = Exclude<Awaited<ReturnType<typeof client.categories.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.categories.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.categories.post>[0]
          options?: Parameters<typeof client.categories.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCategoriesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCategoriesSlugQueryKey(params: Parameters<typeof client.categories>[0]) {
  return ['categories', '/categories/{slug}', params] as const
}

export function getCategoriesSlugQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.categories>[0],
  options?: Parameters<ReturnType<typeof client.categories>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCategoriesSlugQueryKey>
  >({
    queryKey: getCategoriesSlugQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .categories(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCategoriesSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.categories>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCategoriesSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.categories>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCategoriesSlugQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCategoriesSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.categories>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCategoriesSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.categories>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCategoriesSlugQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutCategoriesSlugMutationKey() {
  return ['categories', '/categories/{slug}', 'PUT'] as const
}

export function getPutCategoriesSlugMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.categories>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.categories>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.categories>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.categories>['put']>[0]
      options?: Parameters<ReturnType<typeof client.categories>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCategoriesSlugMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.categories(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCategoriesSlug<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.categories>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.categories>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.categories>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.categories>['put']>[0]
          options?: Parameters<ReturnType<typeof client.categories>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCategoriesSlugMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteCategoriesSlugMutationKey() {
  return ['categories', '/categories/{slug}', 'DELETE'] as const
}

export function getDeleteCategoriesSlugMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.categories>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.categories>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.categories>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.categories>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.categories>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCategoriesSlugMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.categories(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCategoriesSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.categories>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.categories>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.categories>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.categories>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.categories>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCategoriesSlugMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCategoriesSlugDocsQueryKey(params: Parameters<typeof client.categories>[0]) {
  return ['categories', '/categories/{slug}/docs', params] as const
}

export function getCategoriesSlugDocsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.categories>['docs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.categories>['docs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.categories>[0],
  options?: Parameters<ReturnType<typeof client.categories>['docs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.categories>['docs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCategoriesSlugDocsQueryKey>
  >({
    queryKey: getCategoriesSlugDocsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .categories(params)
        .docs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCategoriesSlugDocs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.categories>['docs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.categories>['docs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.categories>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.categories>['docs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCategoriesSlugDocsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.categories>['docs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCategoriesSlugDocsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCategoriesSlugDocs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.categories>['docs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.categories>['docs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.categories>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.categories>['docs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCategoriesSlugDocsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.categories>['docs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCategoriesSlugDocsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getChangelogsQueryKey(options?: Parameters<typeof client.changelogs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['changelogs', '/changelogs', keyArgs] as const
}

export function getChangelogsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.changelogs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.changelogs.get>>['error'], null>,
>(options?: Parameters<typeof client.changelogs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.changelogs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getChangelogsQueryKey>
  >({
    queryKey: getChangelogsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.changelogs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useChangelogs<
  TData = Extract<Awaited<ReturnType<typeof client.changelogs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.changelogs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.changelogs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getChangelogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.changelogs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getChangelogsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseChangelogs<
  TData = Extract<Awaited<ReturnType<typeof client.changelogs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.changelogs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.changelogs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getChangelogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.changelogs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getChangelogsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostChangelogsMutationKey() {
  return ['changelogs', '/changelogs', 'POST'] as const
}

export function getPostChangelogsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.changelogs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.changelogs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.changelogs.post>[0]
      options?: Parameters<typeof client.changelogs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChangelogsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.changelogs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChangelogs<
  TError = Exclude<Awaited<ReturnType<typeof client.changelogs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.changelogs.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.changelogs.post>[0]
          options?: Parameters<typeof client.changelogs.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChangelogsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getChangelogsSlugQueryKey(params: Parameters<typeof client.changelogs>[0]) {
  return ['changelogs', '/changelogs/{slug}', params] as const
}

export function getChangelogsSlugQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.changelogs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.changelogs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.changelogs>[0],
  options?: Parameters<ReturnType<typeof client.changelogs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.changelogs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChangelogsSlugQueryKey>
  >({
    queryKey: getChangelogsSlugQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .changelogs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useChangelogsSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.changelogs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.changelogs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.changelogs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.changelogs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChangelogsSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.changelogs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getChangelogsSlugQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseChangelogsSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.changelogs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.changelogs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.changelogs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.changelogs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChangelogsSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.changelogs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getChangelogsSlugQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutChangelogsSlugMutationKey() {
  return ['changelogs', '/changelogs/{slug}', 'PUT'] as const
}

export function getPutChangelogsSlugMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.changelogs>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.changelogs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.changelogs>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.changelogs>['put']>[0]
      options?: Parameters<ReturnType<typeof client.changelogs>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutChangelogsSlugMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.changelogs(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutChangelogsSlug<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.changelogs>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.changelogs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.changelogs>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.changelogs>['put']>[0]
          options?: Parameters<ReturnType<typeof client.changelogs>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutChangelogsSlugMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteChangelogsSlugMutationKey() {
  return ['changelogs', '/changelogs/{slug}', 'DELETE'] as const
}

export function getDeleteChangelogsSlugMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.changelogs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.changelogs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.changelogs>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.changelogs>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.changelogs>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteChangelogsSlugMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.changelogs(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteChangelogsSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.changelogs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.changelogs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.changelogs>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.changelogs>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.changelogs>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteChangelogsSlugMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCustompagesQueryKey(options?: Parameters<typeof client.custompages.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['custompages', '/custompages', keyArgs] as const
}

export function getCustompagesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.custompages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.custompages.get>>['error'], null>,
>(options?: Parameters<typeof client.custompages.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.custompages.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCustompagesQueryKey>
  >({
    queryKey: getCustompagesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.custompages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCustompages<
  TData = Extract<Awaited<ReturnType<typeof client.custompages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.custompages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.custompages.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCustompagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.custompages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCustompagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCustompages<
  TData = Extract<Awaited<ReturnType<typeof client.custompages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.custompages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.custompages.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCustompagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.custompages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCustompagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCustompagesMutationKey() {
  return ['custompages', '/custompages', 'POST'] as const
}

export function getPostCustompagesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.custompages.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.custompages.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.custompages.post>[0]
      options?: Parameters<typeof client.custompages.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCustompagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.custompages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCustompages<
  TError = Exclude<Awaited<ReturnType<typeof client.custompages.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.custompages.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.custompages.post>[0]
          options?: Parameters<typeof client.custompages.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCustompagesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCustompagesSlugQueryKey(params: Parameters<typeof client.custompages>[0]) {
  return ['custompages', '/custompages/{slug}', params] as const
}

export function getCustompagesSlugQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.custompages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custompages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.custompages>[0],
  options?: Parameters<ReturnType<typeof client.custompages>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.custompages>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustompagesSlugQueryKey>
  >({
    queryKey: getCustompagesSlugQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .custompages(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCustompagesSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.custompages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custompages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.custompages>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.custompages>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustompagesSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.custompages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCustompagesSlugQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCustompagesSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.custompages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custompages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.custompages>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.custompages>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustompagesSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.custompages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCustompagesSlugQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutCustompagesSlugMutationKey() {
  return ['custompages', '/custompages/{slug}', 'PUT'] as const
}

export function getPutCustompagesSlugMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custompages>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.custompages>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.custompages>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.custompages>['put']>[0]
      options?: Parameters<ReturnType<typeof client.custompages>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCustompagesSlugMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.custompages(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCustompagesSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custompages>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.custompages>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.custompages>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.custompages>['put']>[0]
          options?: Parameters<ReturnType<typeof client.custompages>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCustompagesSlugMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteCustompagesSlugMutationKey() {
  return ['custompages', '/custompages/{slug}', 'DELETE'] as const
}

export function getDeleteCustompagesSlugMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custompages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.custompages>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.custompages>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.custompages>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.custompages>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCustompagesSlugMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.custompages(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCustompagesSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custompages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.custompages>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.custompages>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.custompages>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.custompages>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCustompagesSlugMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDocsSlugQueryKey(params: Parameters<typeof client.docs>[0]) {
  return ['docs', '/docs/{slug}', params] as const
}

export function getDocsSlugQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.docs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.docs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.docs>[0],
  options?: Parameters<ReturnType<typeof client.docs>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.docs>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDocsSlugQueryKey>
  >({
    queryKey: getDocsSlugQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .docs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDocsSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.docs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.docs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.docs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.docs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocsSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.docs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDocsSlugQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDocsSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.docs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.docs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.docs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.docs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocsSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.docs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDocsSlugQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutDocsSlugMutationKey() {
  return ['docs', '/docs/{slug}', 'PUT'] as const
}

export function getPutDocsSlugMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.docs>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.docs>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.docs>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.docs>['put']>[0]
      options?: Parameters<ReturnType<typeof client.docs>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDocsSlugMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.docs(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDocsSlug<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.docs>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.docs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.docs>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.docs>['put']>[0]
          options?: Parameters<ReturnType<typeof client.docs>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDocsSlugMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteDocsSlugMutationKey() {
  return ['docs', '/docs/{slug}', 'DELETE'] as const
}

export function getDeleteDocsSlugMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.docs>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.docs>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.docs>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.docs>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.docs>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDocsSlugMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.docs(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDocsSlug<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.docs>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.docs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.docs>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.docs>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.docs>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDocsSlugMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDocsSlugProductionQueryKey(params: Parameters<typeof client.docs>[0]) {
  return ['docs', '/docs/{slug}/production', params] as const
}

export function getDocsSlugProductionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.docs>['production']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.docs>['production']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.docs>[0],
  options?: Parameters<ReturnType<typeof client.docs>['production']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.docs>['production']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDocsSlugProductionQueryKey>
  >({
    queryKey: getDocsSlugProductionQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .docs(params)
        .production.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDocsSlugProduction<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.docs>['production']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.docs>['production']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.docs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.docs>['production']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocsSlugProductionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.docs>['production']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDocsSlugProductionQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDocsSlugProduction<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.docs>['production']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.docs>['production']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.docs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.docs>['production']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocsSlugProductionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.docs>['production']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDocsSlugProductionQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDocsMutationKey() {
  return ['docs', '/docs', 'POST'] as const
}

export function getPostDocsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.docs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.docs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.docs.post>[0]
      options?: Parameters<typeof client.docs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDocsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.docs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDocs<
  TError = Exclude<Awaited<ReturnType<typeof client.docs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.docs.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.docs.post>[0]
          options?: Parameters<typeof client.docs.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDocsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDocsSearchMutationKey() {
  return ['docs', '/docs/search', 'POST'] as const
}

export function getPostDocsSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.docs.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.docs.search.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.docs.search.post>[0]
      options: Parameters<typeof client.docs.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDocsSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.docs.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDocsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.docs.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.docs.search.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.docs.search.post>[0]
          options: Parameters<typeof client.docs.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDocsSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIndexQueryKey() {
  return ['', '/'] as const
}

export function getIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(options?: Parameters<typeof client.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIndexQueryKey>
  >({
    queryKey: getIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSchemaQueryKey() {
  return ['schema', '/schema'] as const
}

export function getSchemaQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.schema.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schema.get>>['error'], null>,
>(options?: Parameters<typeof client.schema.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.schema.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSchemaQueryKey>
  >({
    queryKey: getSchemaQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.schema.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSchema<
  TData = Extract<Awaited<ReturnType<typeof client.schema.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schema.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.schema.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSchemaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.schema.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSchemaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSchema<
  TData = Extract<Awaited<ReturnType<typeof client.schema.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schema.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.schema.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSchemaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.schema.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSchemaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getVersionQueryKey() {
  return ['version', '/version'] as const
}

export function getVersionQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.version.get>>['error'], null>,
>(options?: Parameters<typeof client.version.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVersionQueryKey>
  >({
    queryKey: getVersionQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVersion<
  TData = Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getVersionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVersion<
  TData = Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getVersionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostVersionMutationKey() {
  return ['version', '/version', 'POST'] as const
}

export function getPostVersionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.version.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.version.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.version.post>[0]
      options?: Parameters<typeof client.version.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.version.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersion<
  TError = Exclude<Awaited<ReturnType<typeof client.version.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.version.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.version.post>[0]
          options?: Parameters<typeof client.version.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getVersionVersionIdQueryKey(params: Parameters<typeof client.version>[0]) {
  return ['version', '/version/{versionId}', params] as const
}

export function getVersionVersionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.version>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.version>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.version>[0],
  options?: Parameters<ReturnType<typeof client.version>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.version>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVersionVersionIdQueryKey>
  >({
    queryKey: getVersionVersionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .version(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useVersionVersionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.version>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.version>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.version>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.version>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionVersionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.version>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getVersionVersionIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVersionVersionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.version>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.version>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.version>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.version>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionVersionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.version>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getVersionVersionIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutVersionVersionIdMutationKey() {
  return ['version', '/version/{versionId}', 'PUT'] as const
}

export function getPutVersionVersionIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.version>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.version>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.version>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.version>['put']>[0]
      options?: Parameters<ReturnType<typeof client.version>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVersionVersionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.version(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutVersionVersionId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.version>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.version>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.version>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.version>['put']>[0]
          options?: Parameters<ReturnType<typeof client.version>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutVersionVersionIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteVersionVersionIdMutationKey() {
  return ['version', '/version/{versionId}', 'DELETE'] as const
}

export function getDeleteVersionVersionIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.version>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.version>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.version>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.version>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.version>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVersionVersionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.version(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVersionVersionId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.version>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.version>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.version>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.version>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.version>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteVersionVersionIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
