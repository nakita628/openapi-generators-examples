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

export function getApiRegistryUuidQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['api-registry']>[0]>,
) {
  return ['api-registry', '/api-registry/{uuid}', toValue(params)] as const
}

export function getApiRegistryUuidQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['api-registry']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['api-registry']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiRegistryUuidQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['api-registry'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['api-registry']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['api-registry']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['api-registry']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiRegistryUuidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['api-registry']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiRegistryUuidQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['api-registry'](toValue(params)).get({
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

export function getApiSpecificationQueryKey(
  options?: Parameters<(typeof client)['api-specification']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api-specification', '/api-specification', keyArgs] as const
}

export function getApiSpecificationQueryOptions(
  options?: Parameters<(typeof client)['api-specification']['get']>[0],
) {
  return {
    queryKey: getApiSpecificationQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['api-specification'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['api-specification']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['api-specification']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiSpecificationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['api-specification']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiSpecificationQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['api-specification'].get({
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
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['api-specification']>[0]>) {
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
      const { data, error } = await client['api-specification'](toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['api-specification']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['api-specification']>[0]>) {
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
      const { data, error } = await client['api-specification'](toValue(params)).delete(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['api-specification']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getApplyQueryOptions(options?: Parameters<typeof client.apply.get>[0]) {
  return {
    queryKey: getApplyQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apply.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApply<
  TData = Extract<Awaited<ReturnType<typeof client.apply.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apply.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.apply.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.apply.get>>, { error: null }>['data'],
          ReturnType<typeof getApplyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apply.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApplyQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apply.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.apply.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.apply.post>[0]
            options?: Parameters<typeof client.apply.post>[1]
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

export function getCategoriesQueryOptions(options?: Parameters<typeof client.categories.get>[0]) {
  return {
    queryKey: getCategoriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCategories<
  TData = Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.categories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
          ReturnType<typeof getCategoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCategoriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.categories.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.categories.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.categories.post>[0]
            options?: Parameters<typeof client.categories.post>[1]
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

export function getCategoriesSlugQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.categories>[0]>,
) {
  return ['categories', '/categories/{slug}', toValue(params)] as const
}

export function getCategoriesSlugQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.categories>[0]>,
  options?: Parameters<ReturnType<typeof client.categories>['get']>[0],
) {
  return {
    queryKey: computed(() => getCategoriesSlugQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .categories(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCategoriesSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.categories>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCategoriesSlugQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.categories>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCategoriesSlugQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .categories(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutCategoriesSlugMutationKey() {
  return ['categories', '/categories/{slug}', 'PUT'] as const
}

export function getPutCategoriesSlugMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.categories>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.categories>[0]>) {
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
      const { data, error } = await client.categories(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCategoriesSlug<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.categories>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.categories>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.categories>[0]>) {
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
      const { data, error } = await client.categories(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.categories>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getCategoriesSlugDocsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.categories>[0]>,
) {
  return ['categories', '/categories/{slug}/docs', toValue(params)] as const
}

export function getCategoriesSlugDocsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.categories>[0]>,
  options?: Parameters<ReturnType<typeof client.categories>['docs']['get']>[0],
) {
  return {
    queryKey: computed(() => getCategoriesSlugDocsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .categories(toValue(params))
        .docs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.categories>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.categories>['docs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.categories>['docs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCategoriesSlugDocsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.categories>['docs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCategoriesSlugDocsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .categories(toValue(params))
          .docs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getChangelogsQueryKey(options?: Parameters<typeof client.changelogs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['changelogs', '/changelogs', keyArgs] as const
}

export function getChangelogsQueryOptions(options?: Parameters<typeof client.changelogs.get>[0]) {
  return {
    queryKey: getChangelogsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.changelogs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useChangelogs<
  TData = Extract<Awaited<ReturnType<typeof client.changelogs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.changelogs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.changelogs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.changelogs.get>>, { error: null }>['data'],
          ReturnType<typeof getChangelogsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.changelogs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getChangelogsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.changelogs.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.changelogs.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.changelogs.post>[0]
            options?: Parameters<typeof client.changelogs.post>[1]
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

export function getChangelogsSlugQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.changelogs>[0]>,
) {
  return ['changelogs', '/changelogs/{slug}', toValue(params)] as const
}

export function getChangelogsSlugQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.changelogs>[0]>,
  options?: Parameters<ReturnType<typeof client.changelogs>['get']>[0],
) {
  return {
    queryKey: computed(() => getChangelogsSlugQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .changelogs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useChangelogsSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.changelogs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.changelogs>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.changelogs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.changelogs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.changelogs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChangelogsSlugQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.changelogs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getChangelogsSlugQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .changelogs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutChangelogsSlugMutationKey() {
  return ['changelogs', '/changelogs/{slug}', 'PUT'] as const
}

export function getPutChangelogsSlugMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.changelogs>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.changelogs>[0]>) {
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
      const { data, error } = await client.changelogs(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutChangelogsSlug<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.changelogs>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.changelogs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.changelogs>[0]>) {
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
      const { data, error } = await client.changelogs(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.changelogs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getCustompagesQueryOptions(options?: Parameters<typeof client.custompages.get>[0]) {
  return {
    queryKey: getCustompagesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.custompages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCustompages<
  TData = Extract<Awaited<ReturnType<typeof client.custompages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.custompages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.custompages.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.custompages.get>>, { error: null }>['data'],
          ReturnType<typeof getCustompagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.custompages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCustompagesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.custompages.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.custompages.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.custompages.post>[0]
            options?: Parameters<typeof client.custompages.post>[1]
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

export function getCustompagesSlugQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.custompages>[0]>,
) {
  return ['custompages', '/custompages/{slug}', toValue(params)] as const
}

export function getCustompagesSlugQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.custompages>[0]>,
  options?: Parameters<ReturnType<typeof client.custompages>['get']>[0],
) {
  return {
    queryKey: computed(() => getCustompagesSlugQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .custompages(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.custompages>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.custompages>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.custompages>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCustompagesSlugQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.custompages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCustompagesSlugQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .custompages(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.custompages>[0]>) {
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
      const { data, error } = await client.custompages(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.custompages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.custompages>[0]>) {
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
      const { data, error } = await client.custompages(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.custompages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getDocsSlugQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.docs>[0]>) {
  return ['docs', '/docs/{slug}', toValue(params)] as const
}

export function getDocsSlugQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.docs>[0]>,
  options?: Parameters<ReturnType<typeof client.docs>['get']>[0],
) {
  return {
    queryKey: computed(() => getDocsSlugQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .docs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDocsSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.docs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.docs>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.docs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.docs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.docs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDocsSlugQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.docs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDocsSlugQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .docs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutDocsSlugMutationKey() {
  return ['docs', '/docs/{slug}', 'PUT'] as const
}

export function getPutDocsSlugMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.docs>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.docs>[0]>) {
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
      const { data, error } = await client.docs(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDocsSlug<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.docs>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.docs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.docs>[0]>) {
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
      const { data, error } = await client.docs(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDocsSlug<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.docs>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.docs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getDocsSlugProductionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.docs>[0]>,
) {
  return ['docs', '/docs/{slug}/production', toValue(params)] as const
}

export function getDocsSlugProductionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.docs>[0]>,
  options?: Parameters<ReturnType<typeof client.docs>['production']['get']>[0],
) {
  return {
    queryKey: computed(() => getDocsSlugProductionQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .docs(toValue(params))
        .production.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.docs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.docs>['production']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.docs>['production']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDocsSlugProductionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.docs>['production']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDocsSlugProductionQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .docs(toValue(params))
          .production.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.docs.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.docs.post>[0]
            options?: Parameters<typeof client.docs.post>[1]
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.docs.search.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.docs.search.post>[0]
            options: Parameters<typeof client.docs.search.post>[1]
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

export function getIndexQueryOptions(options?: Parameters<typeof client.get>[0]) {
  return {
    queryKey: getIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
          ReturnType<typeof getIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.get({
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

export function getSchemaQueryKey() {
  return ['schema', '/schema'] as const
}

export function getSchemaQueryOptions(options?: Parameters<typeof client.schema.get>[0]) {
  return {
    queryKey: getSchemaQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.schema.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSchema<
  TData = Extract<Awaited<ReturnType<typeof client.schema.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schema.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.schema.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.schema.get>>, { error: null }>['data'],
          ReturnType<typeof getSchemaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.schema.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSchemaQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.schema.get({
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

export function getVersionQueryKey() {
  return ['version', '/version'] as const
}

export function getVersionQueryOptions(options?: Parameters<typeof client.version.get>[0]) {
  return {
    queryKey: getVersionQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVersion<
  TData = Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
          ReturnType<typeof getVersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getVersionQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.version.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.version.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.version.post>[0]
            options?: Parameters<typeof client.version.post>[1]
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

export function getVersionVersionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.version>[0]>,
) {
  return ['version', '/version/{versionId}', toValue(params)] as const
}

export function getVersionVersionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.version>[0]>,
  options?: Parameters<ReturnType<typeof client.version>['get']>[0],
) {
  return {
    queryKey: computed(() => getVersionVersionIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .version(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVersionVersionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.version>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.version>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.version>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.version>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.version>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVersionVersionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.version>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getVersionVersionIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .version(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutVersionVersionIdMutationKey() {
  return ['version', '/version/{versionId}', 'PUT'] as const
}

export function getPutVersionVersionIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.version>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.version>[0]>) {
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
      const { data, error } = await client.version(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutVersionVersionId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.version>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.version>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.version>[0]>) {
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
      const { data, error } = await client.version(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVersionVersionId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.version>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.version>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
