import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function createApiRegistryUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['api-registry']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['api-registry']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['api-registry']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['api-registry']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiRegistryUuidQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['api-registry']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiRegistryUuidQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createApiSpecification<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['api-specification']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['api-specification']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['api-specification']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiSpecificationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['api-specification']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiSpecificationQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiSpecification<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['api-specification']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiSpecificationMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPutApiSpecificationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['api-specification']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['api-specification']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiSpecificationIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteApiSpecificationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['api-specification']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['api-specification']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiSpecificationIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createApply<
  TData = Extract<Awaited<ReturnType<typeof client.apply.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apply.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.apply.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApplyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apply.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApplyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApply<
  TError = Exclude<Awaited<ReturnType<typeof client.apply.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.apply.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.apply.post>[0]
            options?: Parameters<typeof client.apply.post>[1]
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
    const mutationDefaults = getPostApplyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createCategories<
  TData = Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.categories.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCategoriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.categories.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCategoriesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostCategories<
  TError = Exclude<Awaited<ReturnType<typeof client.categories.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.categories.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.categories.post>[0]
            options?: Parameters<typeof client.categories.post>[1]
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
    const mutationDefaults = getPostCategoriesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createCategoriesSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.categories>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCategoriesSlugQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.categories>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCategoriesSlugQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPutCategoriesSlug<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.categories>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.categories>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutCategoriesSlugMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteCategoriesSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.categories>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.categories>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteCategoriesSlugMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createCategoriesSlugDocs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.categories>['docs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.categories>['docs']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.categories>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.categories>['docs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCategoriesSlugDocsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.categories>['docs']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCategoriesSlugDocsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createChangelogs<
  TData = Extract<Awaited<ReturnType<typeof client.changelogs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.changelogs.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.changelogs.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getChangelogsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.changelogs.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getChangelogsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostChangelogs<
  TError = Exclude<Awaited<ReturnType<typeof client.changelogs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.changelogs.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.changelogs.post>[0]
            options?: Parameters<typeof client.changelogs.post>[1]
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
    const mutationDefaults = getPostChangelogsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createChangelogsSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.changelogs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.changelogs>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.changelogs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.changelogs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getChangelogsSlugQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.changelogs>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getChangelogsSlugQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPutChangelogsSlug<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.changelogs>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.changelogs>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutChangelogsSlugMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteChangelogsSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.changelogs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.changelogs>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteChangelogsSlugMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createCustompages<
  TData = Extract<Awaited<ReturnType<typeof client.custompages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.custompages.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.custompages.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCustompagesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.custompages.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCustompagesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostCustompages<
  TError = Exclude<Awaited<ReturnType<typeof client.custompages.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.custompages.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.custompages.post>[0]
            options?: Parameters<typeof client.custompages.post>[1]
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
    const mutationDefaults = getPostCustompagesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createCustompagesSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.custompages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custompages>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.custompages>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.custompages>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCustompagesSlugQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.custompages>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCustompagesSlugQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPutCustompagesSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custompages>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.custompages>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutCustompagesSlugMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteCustompagesSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custompages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.custompages>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteCustompagesSlugMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDocsSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.docs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.docs>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.docs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.docs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDocsSlugQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.docs>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDocsSlugQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPutDocsSlug<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.docs>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.docs>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutDocsSlugMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteDocsSlug<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.docs>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.docs>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteDocsSlugMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDocsSlugProduction<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.docs>['production']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.docs>['production']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.docs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.docs>['production']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDocsSlugProductionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.docs>['production']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDocsSlugProductionQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostDocs<
  TError = Exclude<Awaited<ReturnType<typeof client.docs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.docs.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.docs.post>[0]
            options?: Parameters<typeof client.docs.post>[1]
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
    const mutationDefaults = getPostDocsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostDocsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.docs.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.docs.search.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.docs.search.post>[0]
            options: Parameters<typeof client.docs.search.post>[1]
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
    const mutationDefaults = getPostDocsSearchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createSchema<
  TData = Extract<Awaited<ReturnType<typeof client.schema.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schema.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.schema.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSchemaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.schema.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSchemaQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createVersion<
  TData = Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.version.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getVersionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.version.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getVersionQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostVersion<
  TError = Exclude<Awaited<ReturnType<typeof client.version.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.version.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.version.post>[0]
            options?: Parameters<typeof client.version.post>[1]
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
    const mutationDefaults = getPostVersionMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createVersionVersionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.version>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.version>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.version>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.version>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVersionVersionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.version>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getVersionVersionIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPutVersionVersionId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.version>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.version>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutVersionVersionIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteVersionVersionId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.version>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.version>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteVersionVersionIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
